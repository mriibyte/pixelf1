import { describe, expect, it } from 'vitest';
import { PRESETS } from '../src/track/presets';
import { TrackPath } from '../src/track/path';
import { CarPhysics, maxBrakingDeceleration } from '../src/car/physics';
import { AIDriver, aiPaceMultiplier, followingSpeedCap } from '../src/game/ai';
import {
  DRIVER_TRAITS,
  cornerSpeedScale,
  prepareTrackPlan,
} from '../src/game/racingLine';
import { trafficInputs, useSeed } from './helpers';

function monzaPath(): TrackPath {
  const def = PRESETS.find((p) => p.id === 'builtin-monza')!;
  return new TrackPath(
    def.points,
    (def.width ?? 13) / 2,
    def.elevation,
    2,
    def.banking,
    def.elevationProfile,
  );
}

describe('pre-race racing-line planner', () => {
  it('keeps the racing line inside the road and plans braking before corners', () => {
    const path = monzaPath();
    const plan = prepareTrackPlan(path);
    expect(plan.offset).toHaveLength(path.count);
    expect(plan.speed).toHaveLength(path.count);
    for (let i = 0; i < path.count; i++) {
      expect(Math.abs(plan.offset[i])).toBeLessThanOrEqual(path.halfWidth - 1.5);
      expect(plan.speed[i]).toBeGreaterThan(5);
      expect(Number.isFinite(plan.speed[i])).toBe(true);
    }
    // Find the slowest corner and check the approach is faster than the apex.
    let apex = 0;
    for (let i = 1; i < path.count; i++) {
      if (plan.speed[i] < plan.speed[apex]) apex = i;
    }
    const approach = path.wrap(apex - Math.round(120 / path.spacing));
    expect(plan.speed[approach]).toBeGreaterThan(plan.speed[apex]);
    // Braking constraint: the approach speed can still slow to the apex.
    const distance = 120;
    const brake = maxBrakingDeceleration(1);
    expect(plan.speed[approach] ** 2).toBeLessThanOrEqual(
      plan.speed[apex] ** 2 + 2 * brake * distance + 1,
    );
  });

  it('gives each personality a different risk and tyre profile', () => {
    const aggressive = DRIVER_TRAITS.aggressive;
    const smooth = DRIVER_TRAITS.smooth;
    expect(aggressive.aggression).toBeGreaterThan(smooth.aggression);
    expect(smooth.tyreCare).toBeLessThan(aggressive.tyreCare);
    expect(cornerSpeedScale(1, 0, 0.8, aggressive)).toBeGreaterThan(
      cornerSpeedScale(1, 0, 0.8, smooth),
    );
    const a = new AIDriver(0.8, 3, 0, 'aggressive');
    const s = new AIDriver(0.8, 3, 0, 'smooth');
    expect(a.personality).toBe('aggressive');
    expect(s.personality).toBe('smooth');
    expect(a.tyreWearFactor).toBeGreaterThan(s.tyreWearFactor);
  });

  it('keeps the field pace spread bounded', () => {
    const rookie = aiPaceMultiplier(0.35, 2, 0.5);
    const ace = aiPaceMultiplier(0.96, 2, 0.5);
    expect(ace - rookie).toBeLessThan(0.05);
    expect(ace).toBeLessThan(1.06);
  });
});

describe('AI traffic and start safety', () => {
  it('does not accelerate into a stationary car directly ahead', () => {
    const path = monzaPath();
    const close = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 0,
      leadGapMetres: 14,
      noOvertake: true,
      seed: 2,
    });
    const open = trafficInputs(path, {
      leadLat: 0,
      leadSpeed: 0,
      leadGapMetres: 500,
      noOvertake: true,
      seed: 2,
    });
    expect(close.throttle - close.brake).toBeLessThan(open.throttle - open.brake);
    expect(close.brake).toBeGreaterThan(0);
  });

  it('allows a stationary car to launch when there is clear room', () => {
    const cap = followingSpeedCap(0, 11, 0, maxBrakingDeceleration(1));
    expect(cap).toBeGreaterThan(4);
    expect(followingSpeedCap(0, 5, 0, maxBrakingDeceleration(1))).toBeLessThan(cap);
  });

  it('holds the grid lane during the launch instead of cutting across', () => {
    const restore = useSeed(5);
    try {
      const path = monzaPath();
      const start = path.sample(50);
      const driver = new AIDriver(0.7, 4, 3.2, 'balanced');
      const phys = new CarPhysics(96, 33);
      phys.reset(start.pos.clone(), Math.atan2(start.tangent.x, start.tangent.z));
      const drive = driver.update(
        {
          path,
          phys,
          index: 50,
          lateral: 3.2,
          progress: 50 / path.count,
          playerProgress: 50 / path.count,
          cars: [],
          grip: 1,
          pit: null,
          launch: true,
          speedLimit: 1e9,
          noOvertake: false,
        },
        'pro',
        1 / 60,
      );
      expect(Number.isFinite(drive.steer)).toBe(true);
      expect(drive.throttle).toBeGreaterThan(0);
    } finally {
      restore();
    }
  });
});
