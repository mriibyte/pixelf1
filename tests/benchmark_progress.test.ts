import { describe, expect, it } from 'vitest';
import {
  advanceProgress,
  finishGapMetrics,
  progressFromIndex,
  progressGapMetres,
} from '../src/game/benchmark';
import { PRESETS } from '../src/track/presets';
import { TrackPath } from '../src/track/path';
import { prepareTrackPlan } from '../src/game/racingLine';
import { AIDriver } from '../src/game/ai';
import { CarPhysics } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import { useSeed } from './helpers';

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

function targetOnStraight(
  path: TrackPath,
  driver: AIDriver,
  progress: number,
  playerProgress: number,
): number {
  const plan = prepareTrackPlan(path);
  let idx = 0;
  for (let i = 1; i < path.count; i++) {
    if (
      plan.speed[i] > plan.speed[idx] &&
      Math.abs(plan.lineCurvature[i]) < 0.0015
    ) idx = i;
  }
  const s = path.sample(idx);
  const phys = new CarPhysics(96, 33);
  phys.reset(s.pos.clone(), Math.atan2(s.tangent.x, s.tangent.z));
  phys.vel.set(s.tangent.x * 75, 0, s.tangent.z * 75);
  const resolver = makeSurfaceResolver(path, 'daylight', null);
  const surf = resolver.resolve(phys.pos, idx);
  phys.step({ throttle: 0, brake: 0, steer: 0, ers: false, handbrake: false }, surf, 1 / 120);
  driver.update(
    {
      path,
      phys,
      index: idx,
      lateral: 0,
      progress: progressFromIndex(idx, path.count),
      playerProgress: progressFromIndex(idx, path.count) + (playerProgress - progress),
      cars: [],
      grip: 1,
      pit: null,
      launch: false,
      speedLimit: Number.POSITIVE_INFINITY,
      noOvertake: false,
      leaderProgress: progressFromIndex(idx, path.count),
    },
    'pro',
    1 / 120,
  );
  return driver.lastTargetSpeed;
}

describe('benchmark progress calculations', () => {
  it('uses one representation: self gap is zero and same-lap gaps are real distance', () => {
    const length = 5800;
    const count = 1000;
    const a = progressFromIndex(100, count);
    const b = progressFromIndex(300, count);
    expect(progressGapMetres(a, a, length)).toBe(0);
    expect(progressGapMetres(b, b, length)).toBe(0);
    expect(progressGapMetres(b, a, length)).toBeCloseTo(0.2 * length, 6);
    expect(progressGapMetres(a, b, length)).toBeCloseTo(-0.2 * length, 6);
  });

  it('crossing the start/finish line does not create a false lap-sized gap', () => {
    const count = 1000;
    const spacing = 2.6;
    const length = count * spacing;
    const before = progressFromIndex(count - 1, count);
    const after = advanceProgress(before, count - 1, 0, count, spacing, length);
    // Crossing from sample 999 to 0 is one sample step (~spacing metres),
    // not almost a full lap.
    expect(after - before).toBeCloseTo(spacing / length, 8);
    expect(Math.abs(progressGapMetres(after, before, length))).toBeCloseTo(spacing, 6);
    expect(Math.abs(progressGapMetres(after, before, length))).toBeLessThan(length * 0.01);
  });

  it('accumulates multiple completed laps without a jump', () => {
    const count = 500;
    const spacing = 2.6;
    const length = count * spacing;
    let progress = progressFromIndex(0, count); // -1 before crossing the line
    let prev = 0;
    let maxStep = 0;
    const laps = 3;
    for (let i = 0; i < laps * count; i++) {
      const idx = (i + 1) % count;
      const next = advanceProgress(progress, prev, idx, count, spacing, length);
      maxStep = Math.max(maxStep, Math.abs(next - progress));
      progress = next;
      prev = idx;
    }
    expect(progress).toBeCloseTo(-1 + laps, 6);
    expect(maxStep).toBeLessThan(0.005); // one sample, no lap-sized jumps
  });

  it('rubber-banding uses the corrected progress on the right side of the player', () => {
    const path = monzaPath();
    // Same driver seed, one behind the player and one ahead: the behind car
    // gets a small boost, the ahead car a small reduction, both bounded.
    const restoreA = useSeed(9);
    const behind = new AIDriver(0.68, 4, 0, 'balanced');
    restoreA();
    const restoreB = useSeed(9);
    const ahead = new AIDriver(0.68, 4, 0, 'balanced');
    restoreB();
    const base = progressFromIndex(100, path.count);
    const behindTarget = targetOnStraight(path, behind, base, base + 0.5);
    const aheadTarget = targetOnStraight(path, ahead, base, base - 0.5);
    expect(behindTarget).toBeGreaterThan(aheadTarget);
    expect(behindTarget / aheadTarget).toBeLessThan(1.05);
  });

  it('reports P1-last-finisher always and P1-P10 only when ten cars finish', () => {
    const eight = finishGapMetrics([90, 92, 94, 96, 98, 100, 102, 105]);
    expect(eight.winnerTime).toBe(90);
    expect(eight.lastFinisherTime).toBe(105);
    expect(eight.p1ToLastFinisherGap).toBe(15);
    expect(eight.p1ToP10Gap).toBeNull();

    const ten = finishGapMetrics([90, 91, 92, 93, 94, 95, 96, 97, 98, 103]);
    expect(ten.p1ToP10Gap).toBe(13);
    expect(ten.p1ToLastFinisherGap).toBe(13);

    const eleven = finishGapMetrics([90, 91, 92, 93, 94, 95, 96, 97, 98, 103, 120]);
    expect(eleven.p1ToP10Gap).toBe(13);
    expect(eleven.p1ToLastFinisherGap).toBe(30);

    const none = finishGapMetrics([Number.POSITIVE_INFINITY]);
    expect(none.winnerTime).toBeNull();
    expect(none.p1ToLastFinisherGap).toBeNull();
    expect(none.p1ToP10Gap).toBeNull();
  });
});
