import { describe, expect, it } from 'vitest';
import { PRESETS } from '../src/track/presets';
import { TrackPath } from '../src/track/path';
import { CarPhysics, maxLateralAcceleration } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import { AIDriver } from '../src/game/ai';
import type { Difficulty } from '../src/types';
import { prepareTrackPlan } from '../src/game/racingLine';
import { advanceProgress, progressFromIndex } from '../src/game/benchmark';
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

interface SimOptions {
  skill: number;
  difficulty: Difficulty;
  grip?: number;
  damage?: number;
  draft?: number;
  playerOffset?: number;
  leaderOffset?: number;
  startMetres?: number;
  startSpeed?: number;
  seconds?: number;
  trafficLead?: { gapMetres: number; speed: number; lateral: number };
  noOvertake?: boolean;
}

interface SimResult {
  minTarget: number;
  apexTarget: number;
  apexSpeed: number;
  startSpeed: number;
  maxLatFraction: number;
  maxTargetFraction: number;
  steps: number;
}

/** Simulate the real physics + real AI planner into Monza's slowest corner. */
function simulateCorner(opts: SimOptions): SimResult {
  const restore = useSeed(41);
  try {
    const path = monzaPath();
    const plan = prepareTrackPlan(path);
    let apex = 0;
    for (let i = 1; i < path.count; i++) if (plan.speed[i] < plan.speed[apex]) apex = i;
    const spacing = path.spacing;
    const start = path.wrap(apex - Math.round((opts.startMetres ?? 90) / spacing));
    const s0 = path.sample(start);
    const phys = new CarPhysics(96, 33);
    const yaw = Math.atan2(s0.tangent.x, s0.tangent.z);
    phys.reset(s0.pos.clone(), yaw);
    const initialSpeed = opts.startSpeed ?? 58;
    phys.vel.set(s0.tangent.x * initialSpeed, 0, s0.tangent.z * initialSpeed);
    const resolver = makeSurfaceResolver(path, 'daylight', null);
    const dt = 1 / 120;
    phys.step(
      { throttle: 0, brake: 0, steer: 0, ers: false, handbrake: false },
      resolver.resolve(phys.pos, start),
      dt,
    );
    const drivenStart = phys.speed;
    const driver = new AIDriver(opts.skill, 2, 0, 'aggressive');
    const gripBase = opts.grip ?? 1;
    const damage = opts.damage ?? 0;
    if (damage > 0) phys.addDamage(damage);
    let idx = start;
    let progress = progressFromIndex(start, path.count);
    let t = 0;
    const seconds = opts.seconds ?? 5;
    let minTarget = Infinity;
    let apexTarget = 0;
    let apexSpeed = Infinity;
    let passedApex = false;
    let apexMinDist = Infinity;
    let maxLatFraction = 0;
    let maxTargetFraction = 0;
    let steps = 0;
    while (t < seconds) {
      const surf = resolver.resolve(phys.pos, idx);
      const prev = idx;
      idx = surf.index;
      progress = advanceProgress(progress, prev, idx, path.count, spacing, path.length);
      if (opts.draft !== undefined) phys.draft = opts.draft;
      const cars: Array<{ progress: number; lateral: number; speed: number }> = [];
      if (opts.trafficLead) {
        cars.push({
          progress: progress + opts.trafficLead.gapMetres / path.length,
          lateral: opts.trafficLead.lateral,
          speed: opts.trafficLead.speed,
        });
      }
      const drive = driver.update(
        {
          path,
          phys,
          index: idx,
          lateral: surf.lateral,
          progress,
          playerProgress: progress + (opts.playerOffset ?? 0),
          cars,
          grip: gripBase,
          pit: null,
          launch: false,
          speedLimit: Number.POSITIVE_INFINITY,
          noOvertake: opts.noOvertake ?? false,
          leaderProgress: progress + (opts.leaderOffset ?? 0),
        },
        opts.difficulty,
        dt,
      );
      const target = driver.lastTargetSpeed;
      minTarget = Math.min(minTarget, target);
      const curv = Math.abs(plan.lineCurvature[idx]);
      if (curv > 1e-5) {
        const physicalLimit = Math.sqrt(maxLateralAcceleration(gripBase, damage) / curv);
        maxTargetFraction = Math.max(maxTargetFraction, target / physicalLimit);
      }
      phys.step(drive, { ...surf, grip: Math.min(1.12, surf.grip * gripBase) }, dt);
      const latLimit = maxLateralAcceleration(gripBase, damage);
      if (latLimit > 0) {
        maxLatFraction = Math.max(maxLatFraction, Math.abs(phys.speed * phys.yawRate) / latLimit);
      }
      // keep inside barriers as the race does
      const near = path.nearest(phys.pos, idx);
      const sign = Math.sign(near.lateral) || 1;
      const limit = resolver.barrierOffsetAt(near.index, sign) - 0.95;
      if (Math.abs(near.lateral) > limit) {
        const sample = path.sample(near.index);
        const excess = Math.abs(near.lateral) - limit;
        phys.pos.x -= sample.right.x * sign * excess;
        phys.pos.z -= sample.right.z * sign * excess;
      }
      const lapPos = ((idx - apex + path.count) % path.count);
      const dist = Math.min(lapPos, path.count - lapPos) * spacing;
      if (dist < apexMinDist) {
        apexMinDist = dist;
        apexTarget = target;
        apexSpeed = phys.speed;
      }
      if (dist <= spacing * 3 && idx !== start) passedApex = true;
      steps++;
      t += dt;
      if (passedApex && t > 0.2) break;
    }
    expect(steps).toBeGreaterThan(20);
    return { minTarget, apexTarget, apexSpeed, startSpeed: drivenStart, maxLatFraction, maxTargetFraction, steps };
  } finally {
    restore();
  }
}

describe('racing-line corner speed safety', () => {
  it('plans speeds from the offset racing line curvature, not the centreline', () => {
    const path = monzaPath();
    const plan = prepareTrackPlan(path);
    let maxCentreVsLine = 0;
    let cornerCount = 0;
    for (let i = 0; i < path.count; i++) {
      const lineCurv = Math.abs(plan.lineCurvature[i]);
      const centreCurv = Math.abs(plan.curvature[i]);
      maxCentreVsLine = Math.max(maxCentreVsLine, Math.abs(lineCurv - centreCurv));
      if (lineCurv > 1e-4) {
        cornerCount++;
        expect(plan.speed[i] ** 2 * lineCurv).toBeLessThanOrEqual(maxLateralAcceleration(1, 0) + 1e-3);
      }
    }
    expect(cornerCount).toBeGreaterThan(20);
    expect(maxCentreVsLine).toBeGreaterThan(1e-4);
  });

  it('does not let pace, form, compression, rubber-band or drafting exceed corner grip', () => {
    const boosts = simulateCorner({
      skill: 0.96,
      difficulty: 'ace',
      draft: 1,
      playerOffset: 0.7, // player is ahead: maximum positive rubber-band
      leaderOffset: 1.2, // maximum field compression
      startSpeed: 62,
    });
    expect(boosts.steps).toBeGreaterThan(40);
    expect(boosts.maxTargetFraction).toBeLessThanOrEqual(1.0001);
    expect(boosts.maxLatFraction).toBeLessThan(1.25);
    // The same boost on the straight raises target speed but corners stay safe.
    const neutral = simulateCorner({
      skill: 0.96,
      difficulty: 'ace',
      startSpeed: 62,
    });
    expect(neutral.maxTargetFraction).toBeLessThanOrEqual(1.0001);
    expect(boosts.minTarget).toBeLessThanOrEqual(neutral.minTarget + 0.5);
  });

  it('brakes for the hairpin and still respects lower grip, worn tyres and wet conditions', () => {
    const dry = simulateCorner({
      skill: 0.9,
      difficulty: 'ace',
      grip: 1,
      startSpeed: 58,
      seconds: 6,
    });
    const lowGrip = simulateCorner({
      skill: 0.9,
      difficulty: 'ace',
      grip: 0.68,
      startSpeed: 58,
      seconds: 6,
    });
    const damaged = simulateCorner({
      skill: 0.9,
      difficulty: 'ace',
      grip: 1,
      damage: 0.7,
      startSpeed: 58,
      seconds: 6,
    });
    // The car brakes substantially from the initial speed for the corner.
    expect(dry.apexSpeed).toBeLessThan(dry.startSpeed * 0.85);
    // Less grip (worn/wet) and damage lower the apex target; pace helpers do not.
    expect(lowGrip.apexTarget).toBeLessThan(dry.apexTarget);
    expect(damaged.apexTarget).toBeLessThan(dry.apexTarget);
    expect(lowGrip.maxTargetFraction).toBeLessThanOrEqual(1.0001);
    expect(dry.maxTargetFraction).toBeLessThanOrEqual(1.0001);
  });

  it('keeps Rookie, Pro and Ace distinct while all stay under the physical limit', () => {
    const rookie = simulateCorner({ skill: 0.35, difficulty: 'rookie', startSpeed: 50 });
    const pro = simulateCorner({ skill: 0.68, difficulty: 'pro', startSpeed: 50 });
    const ace = simulateCorner({ skill: 0.96, difficulty: 'ace', startSpeed: 50 });
    expect(ace.apexTarget).toBeGreaterThan(pro.apexTarget);
    expect(pro.apexTarget).toBeGreaterThan(rookie.apexTarget);
    for (const run of [rookie, pro, ace]) {
      expect(run.maxTargetFraction).toBeLessThanOrEqual(1.0001);
    }
  });

  it('follows slow traffic safely and preserves overtaking when allowed', () => {
    const following = simulateCorner({
      skill: 0.7,
      difficulty: 'pro',
      trafficLead: { gapMetres: 12, speed: 15, lateral: 0 },
      noOvertake: true,
      startSpeed: 45,
      seconds: 4,
    });
    const overtaking = simulateCorner({
      skill: 0.7,
      difficulty: 'pro',
      trafficLead: { gapMetres: 12, speed: 24, lateral: 0 },
      noOvertake: false,
      startSpeed: 45,
      seconds: 3,
    });
    expect(following.minTarget).toBeLessThan(45);
    expect(overtaking.steps).toBeGreaterThan(30);
    expect(overtaking.maxTargetFraction).toBeLessThanOrEqual(1.0001);
  });
});
