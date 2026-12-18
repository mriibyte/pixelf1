import { describe, expect, it } from 'vitest';
import { pitGuidance, PIT_BRAKE_DECEL } from '../src/game/pitStop';
import { PIT_LIMIT, PIT_SERVICE_TIME, type PitLane } from '../src/track/pit';
import {
  COMPOUND_ORDER,
  TYRES,
  tyreGrip,
  tyreTopSpeed,
  tyreWeatherGrip,
} from '../src/car/tyres';
import { CarPhysics } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import { TrackPath } from '../src/track/path';

const pit: PitLane = {
  entry: 100,
  span: 120,
  boxIndex: 140,
  inner: 10,
  outer: 16,
  fastLane: 11,
  serviceLane: 14.5,
};

const COUNT = 1000;
const SPACING = 5;
const BOX = 140;

function query(index: number, speed: number, state: { pitPhase: string; pitRequest: boolean }, onLane = false) {
  return pitGuidance({
    pit,
    count: COUNT,
    spacing: SPACING,
    index,
    speed,
    onLane,
    box: BOX,
    bayMetres: 2,
    state: state as never,
  });
}

describe('pit entry, stopping, servicing and exit', () => {
  it('starts the approach only when the car can brake for the pit limit', () => {
    const state = { pitPhase: 'none', pitRequest: true };
    // far from the entry at racing speed: no guidance yet
    const far = query(40, 80, state);
    expect(far.phase).toBe('none');
    expect(far.cap).toBeNull();
    // close enough to slow down: approach guidance and a braking cap
    const near = query(95, 80, state);
    expect(near.phase).toBe('approach');
    expect(near.cap).not.toBeNull();
    expect(near.cap!).toBeGreaterThanOrEqual(PIT_LIMIT);
    expect(near.cap!).toBeLessThan(80);
  });

  it('does not pull a non-stopping car into the lane', () => {
    const state = { pitPhase: 'none', pitRequest: false };
    const res = query(110, 40, state);
    expect(res.phase).toBe('none');
    expect(res.offset).toBeNull();
    expect(res.cap).toBeNull();
  });

  it('brakes to the bay and holds on the marks', () => {
    const state = { pitPhase: 'none', pitRequest: true };
    const toBox = 14; // samples before the box (70 m)
    const approaching = query(BOX - toBox, 60, state);
    expect(approaching.phase).toBe('stopping');
    expect(approaching.offset).toBe(pit.serviceLane);
    expect(approaching.hold).toBe(false);
    expect(approaching.cap!).toBeLessThanOrEqual(PIT_LIMIT);
    const expectedCap = Math.sqrt(2 * PIT_BRAKE_DECEL * toBox * SPACING) + 0.5;
    expect(approaching.cap!).toBeCloseTo(Math.min(PIT_LIMIT, expectedCap), 4);

    const atBox = query(BOX, 1, state);
    expect(atBox.phase).toBe('stopping');
    expect(atBox.hold).toBe(true);
    expect(atBox.cap).toBe(0);
  });

  it('holds the car stationary during service, then exits at the limiter', () => {
    const service = { pitPhase: 'service', pitRequest: false };
    const hold = query(BOX, 0, service);
    expect(hold.phase).toBe('service');
    expect(hold.hold).toBe(true);
    expect(hold.cap).toBe(0);
    expect(PIT_SERVICE_TIME).toBeGreaterThan(0);

    const out = { pitPhase: 'out', pitRequest: false };
    const earlyExit = query(BOX + 10, 20, out);
    expect(earlyExit.phase).toBe('out');
    expect(earlyExit.cap).toBe(PIT_LIMIT);
    expect(earlyExit.offset).toBe(pit.fastLane);
    const nearExit = query(pit.entry + pit.span - 3, 20, out);
    expect(nearExit.offset).toBe(0);
  });

  it('gives up a missed box instead of stopping in the road', () => {
    const state = { pitPhase: 'stopping', pitRequest: true };
    const missed = query(BOX + 25, 20, state);
    expect(state.pitRequest).toBe(false);
    expect(missed.phase).toBe('out');
    expect(missed.hold).toBe(false);
  });
});

describe('pit-lane collision boundary', () => {
  it('moves the collision barrier out to match the widened pit lane', () => {
    const points = Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2;
      return { x: Math.cos(angle) * 420, z: Math.sin(angle) * 420 };
    });
    const path = new TrackPath(points, 10);
    const pitLane: PitLane = {
      entry: 20,
      span: 140,
      boxIndex: 58,
      inner: 12.2,
      outer: 21,
      fastLane: 15.8,
      serviceLane: 18,
    };
    const resolver = makeSurfaceResolver(path, 'daylight', pitLane);

    // The visible outer guardrail is built at outer + 2.4 m. The collision
    // boundary must use the same offset so the car can reach the service marks.
    expect(resolver.barrierOffsetAt(pitLane.boxIndex)).toBeCloseTo(
      pitLane.outer + 2.4,
      1,
    );
    const normalResolver = makeSurfaceResolver(path, 'daylight');
    const outsidePit = path.wrap(pitLane.entry + pitLane.span + 20);
    expect(resolver.barrierOffsetAt(outsidePit)).toBeCloseTo(
      normalResolver.barrierOffsetAt(outsidePit),
      6,
    );
  });
});

describe('tyre wear and compound behaviour', () => {
  it('has all compounds with increasing wear rates from hard to soft', () => {
    expect(COMPOUND_ORDER).toEqual(['soft', 'medium', 'hard', 'inter', 'wet']);
    expect(TYRES.soft.wearRate).toBeGreaterThan(TYRES.medium.wearRate);
    expect(TYRES.medium.wearRate).toBeGreaterThan(TYRES.hard.wearRate);
    expect(TYRES.soft.grip).toBeGreaterThan(TYRES.hard.grip);
  });

  it('loses grip and top speed as wear rises', () => {
    for (const id of COMPOUND_ORDER) {
      const spec = TYRES[id];
      expect(tyreGrip(spec, 0.9)).toBeLessThan(tyreGrip(spec, 0));
      expect(tyreTopSpeed(spec, 1)).toBeLessThanOrEqual(tyreTopSpeed(spec, 0));
      expect(Number.isFinite(tyreGrip(spec, 1))).toBe(true);
    }
  });

  it('makes wet weather favour rain tyres and penalise dry rubber', () => {
    expect(tyreWeatherGrip(TYRES.wet, true)).toBeGreaterThan(tyreWeatherGrip(TYRES.wet, false));
    expect(tyreWeatherGrip(TYRES.soft, true)).toBeLessThan(tyreWeatherGrip(TYRES.inter, true));
    expect(tyreWeatherGrip(TYRES.soft, false)).toBe(1);
  });
});

describe('car collision response', () => {
  it('separates equal impulses and keeps yaw rate inside limits', () => {
    const a = new CarPhysics(90, 30);
    const b = new CarPhysics(90, 30);
    a.vel.set(0, 0, 30);
    b.vel.set(0, 0, 10);
    const j = 8;
    a.applyImpulse(-j, 0, 0.2, 0.5);
    b.applyImpulse(j, 0, -0.2, -0.5);
    expect(a.vel.x + b.vel.x).toBeCloseTo(0, 6);
    expect(a.yawRate).toBeGreaterThanOrEqual(-3);
    expect(a.yawRate).toBeLessThanOrEqual(3);
    expect(b.yawRate).toBeGreaterThanOrEqual(-3);
    expect(b.yawRate).toBeLessThanOrEqual(3);
  });

  it('accumulates damage up to a maximum of 1', () => {
    const car = new CarPhysics();
    car.addDamage(0.3);
    expect(car.damage).toBeCloseTo(0.3, 6);
    car.addDamage(5);
    expect(car.damage).toBe(1);
  });
});
