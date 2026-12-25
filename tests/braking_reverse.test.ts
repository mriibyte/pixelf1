import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { CarPhysics } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import { TrackPath } from '../src/track/path';
import { PRESETS } from '../src/track/presets';

function setup(speed = 0, allowReverse = true) {
  const def = PRESETS[0];
  const path = new TrackPath(def.points, 9, def.elevation, 2);
  const resolver = makeSurfaceResolver(path, 'daylight', null);
  const sample = path.sample(40);
  const phys = new CarPhysics(90, 30);
  phys.allowReverse = allowReverse;
  phys.reset(new THREE.Vector3(sample.pos.x, sample.pos.y, sample.pos.z), Math.atan2(sample.tangent.x, sample.tangent.z));
  phys.vel.set(sample.tangent.x * speed, 0, sample.tangent.z * speed);
  phys.speed = speed;
  const surface = resolver.resolve(phys.pos, -1);
  return { path, resolver, phys, surface };
}

describe('braking and reverse', () => {
  it('stops at zero instead of reversing while the brake is held from speed', () => {
    const { phys, surface } = setup(8);
    const dt = 1 / 120;
    const drive = { throttle: 0, brake: 1, steer: 0, ers: false, handbrake: false };
    for (let i = 0; i < 240; i++) phys.step(drive, surface, dt);
    expect(phys.speed).toBeLessThan(0.01);
    const forward = Math.sin(phys.yaw) * phys.vel.x + Math.cos(phys.yaw) * phys.vel.z;
    expect(forward).toBeGreaterThanOrEqual(-0.01);
    // Still not reversing after another second of held brake.
    for (let i = 0; i < 120; i++) phys.step(drive, surface, dt);
    expect(phys.speed).toBeLessThan(0.01);
  });

  it('engages reverse from standstill at about 6 m/s²', () => {
    const { phys, surface } = setup(0);
    const dt = 1 / 120;
    const drive = { throttle: 0, brake: 1, steer: 0, ers: false, handbrake: false };
    for (let i = 0; i < 120; i++) phys.step(drive, surface, dt);
    const forward = Math.sin(phys.yaw) * phys.vel.x + Math.cos(phys.yaw) * phys.vel.z;
    expect(forward).toBeLessThan(-5);
    expect(forward).toBeGreaterThan(-7);
  });

  it('releasing the brake after stopping allows reverse again', () => {
    const { phys, surface } = setup(8);
    const dt = 1 / 120;
    const brake = { throttle: 0, brake: 1, steer: 0, ers: false, handbrake: false };
    const coast = { throttle: 0, brake: 0, steer: 0, ers: false, handbrake: false };
    for (let i = 0; i < 240; i++) phys.step(brake, surface, dt);
    for (let i = 0; i < 5; i++) phys.step(coast, surface, dt);
    for (let i = 0; i < 60; i++) phys.step(brake, surface, dt);
    const forward = Math.sin(phys.yaw) * phys.vel.x + Math.cos(phys.yaw) * phys.vel.z;
    expect(forward).toBeLessThan(-1);
  });

  it('never reverses an AI car', () => {
    const { phys, surface } = setup(0, false);
    const dt = 1 / 120;
    const drive = { throttle: 0, brake: 1, steer: 0, ers: false, handbrake: false };
    for (let i = 0; i < 240; i++) phys.step(drive, surface, dt);
    const forward = Math.sin(phys.yaw) * phys.vel.x + Math.cos(phys.yaw) * phys.vel.z;
    expect(forward).toBeGreaterThanOrEqual(-0.01);
  });
});
