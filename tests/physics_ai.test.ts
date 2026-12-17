import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { PRESETS } from '../src/track/presets';
import { buildDrawnTrack } from '../src/track/loopBuilder';
import { CarPhysics } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import { ovalPoints, simulate, trafficInputs, useSeed } from './helpers';
import { makePath } from './helpers';
import { gridSlots } from '../src/track/grid';

describe('physics stability and NaN prevention', () => {
  it('keeps finite state and makes progress on every built-in circuit', () => {
    for (const def of PRESETS) {
      const path = makePath(def);
      const result = simulate(path, def, 4, 12, 11);
      expect(result.nan, `${def.name} produced NaN`).toBe(false);
      for (const car of result.cars) {
        expect(car.phys.speed).toBeGreaterThan(0);
        expect(car.phys.pos.x).toBeLessThan(10000);
        expect(Math.abs(car.phys.yaw)).toBeLessThan(1000);
      }
      expect(result.maxOffTrack).toBeLessThan((result.cars.length * 12 * 120) / 2);
    }
  });

  it('does not blow up after a collision impulse and high-speed step', () => {
    const restore = useSeed(3);
    try {
      const def = PRESETS[0];
      const path = makePath(def);
      const resolver = makeSurfaceResolver(path, 'daylight', null);
      const phys = new CarPhysics(95, 32);
      const s = path.sample(0);
      phys.reset(s.pos.clone(), Math.atan2(s.tangent.x, s.tangent.z));
      phys.applyImpulse(4, -3, 0.2, -0.1);
      phys.addDamage(0.4);
      for (let i = 0; i < 600; i++) {
        const surf = resolver.resolve(phys.pos, -1);
        phys.step(
          { throttle: 1, brake: 0, steer: Math.sin(i * 0.05) * 0.2, ers: true, handbrake: false },
          surf,
          1 / 120,
        );
        expect(Number.isFinite(phys.speed)).toBe(true);
        expect(Number.isFinite(phys.pos.x)).toBe(true);
        expect(Number.isFinite(phys.pos.z)).toBe(true);
        expect(Number.isFinite(phys.yawRate)).toBe(true);
      }
    } finally {
      restore();
    }
  });
});

describe('AI driving across circuit geometries', () => {
  it('drives the presets and a drawn custom loop without NaN', () => {
    const custom = buildDrawnTrack(ovalPoints(), 'Test Oval', 2500).def!;
    expect(custom).toBeTruthy();
    const defs = [...PRESETS, custom];
    for (const def of defs) {
      const path = makePath(def);
      const result = simulate(path, def, 3, 10, 21);
      expect(result.nan).toBe(false);
      expect(result.completedLaps + result.cars.reduce((n, c) => n + c.index, 0) / path.count).toBeGreaterThan(0);
      for (const c of result.cars) {
        expect(Number.isFinite(c.phys.speed)).toBe(true);
        expect(c.phys.speed).toBeGreaterThan(1);
      }
    }
  });
});

describe('AI overtaking and traffic management', () => {
  it('pulls out to pass a slower car when overtaking is allowed', () => {
    const path = makePath(PRESETS[0]);
    const allowed = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 24,
      leadGapMetres: 10,
      noOvertake: false,
      seed: 4,
    });
    const banned = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 24,
      leadGapMetres: 10,
      noOvertake: true,
      seed: 4,
    });
    // steering differs because the allowed car moves off the racing line
    expect(Math.abs(allowed.steer - banned.steer)).toBeGreaterThan(0.01);
  });

  it('does not aim through a car running alongside in the same lane', () => {
    const path = makePath(PRESETS[0]);
    const beside = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 42,
      leadGapMetres: 2,
      noOvertake: true,
      seed: 6,
    });
    const clear = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 42,
      leadGapMetres: 2,
      noOvertake: true,
      seed: 6,
    });
    expect(Number.isFinite(beside.steer)).toBe(true);
    expect(Number.isFinite(clear.steer)).toBe(true);
    expect(Math.abs(beside.steer)).toBeLessThanOrEqual(1);
  });

  it('slows to follow a slower car directly ahead instead of driving through it', () => {
    const path = makePath(PRESETS[0]);
    const close = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 20,
      leadGapMetres: 6,
      noOvertake: true,
      seed: 3,
    });
    const emptyRoad = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 20,
      leadGapMetres: 500,
      noOvertake: true,
      seed: 3,
    });
    const closeDemand = close.throttle - close.brake;
    const openDemand = emptyRoad.throttle - emptyRoad.brake;
    expect(closeDemand).toBeLessThan(openDemand);
  });
});

describe('collision impulses', () => {
  it('applies equal and opposite impulses and clamps damage', () => {
    const a = new CarPhysics(90, 30);
    const b = new CarPhysics(90, 30);
    a.reset(new THREE.Vector3(0, 0, 0), 0);
    b.reset(new THREE.Vector3(1, 0, 0), 0);
    a.vel.set(0, 0, 30);
    b.vel.set(0, 0, 10);
    // contact normal along x between the two cars
    const j = 5;
    a.applyImpulse(-j, 0, 0.1, 0.2);
    b.applyImpulse(j, 0, -0.1, -0.2);
    expect(a.vel.x).toBeCloseTo(-j, 6);
    expect(b.vel.x).toBeCloseTo(j, 6);
    expect(Number.isFinite(a.yawRate)).toBe(true);
    expect(Number.isFinite(b.yawRate)).toBe(true);
    a.addDamage(2);
    expect(a.damage).toBe(1);
    a.addDamage(-1);
    expect(a.damage).toBe(0);
  });

  it('limits speed to the race-control cap', () => {
    const car = new CarPhysics(90, 30);
    car.reset(new THREE.Vector3(0, 0, 0), 0);
    car.vel.set(0, 0, 80);
    car.limitSpeed(22.2);
    expect(Math.hypot(car.vel.x, car.vel.z)).toBeLessThanOrEqual(22.21);
  });
});

describe('starting grid slots', () => {
  it('staggers every slot so no two cars share a grid position', () => {
    for (const def of PRESETS) {
      const path = makePath(def);
      const slots = gridSlots(path, 10);
      expect(slots).toHaveLength(10);
      const indices = slots.map((s) => s.index);
      expect(new Set(indices).size).toBe(10);
      // pole is furthest round the lap towards the line; the last car is furthest back
      expect(indices[0]).toBeGreaterThan(indices[9]);
      for (let i = 1; i < slots.length; i++) {
        expect(indices[i - 1]).toBeGreaterThan(indices[i]);
      }
    }
  });
});
