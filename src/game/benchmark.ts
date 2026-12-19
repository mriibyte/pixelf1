import { CarPhysics } from '../car/physics';
import { resolveVehicleCollision } from '../car/collision';
import { makeSurfaceResolver } from '../car/surface';
import type { TrackDef, Difficulty } from '../types';
import { TrackPath } from '../track/path';
import { gridSlots } from '../track/grid';
import { AIDriver, aiRaceMaxSpeed, aiSkill } from './ai';
import { prepareTrackPlan, type DriverPersonality } from './racingLine';
import { ROSTER } from './roster';

export interface DriverBenchmark {
  index: number;
  name: string;
  personality: DriverPersonality;
  finished: boolean;
  retired: boolean;
  lapsCompleted: number;
  finishTime: number | null;
  averageLapTime: number | null;
  bestLap: number | null;
  lapStdDev: number | null;
  averageSpeedKmh: number;
  maxSpeedKmh: number;
  brakingShare: number;
  partialThrottleShare: number;
  followingSeconds: number;
  offTrackIncidents: number;
  collisions: number;
  lapTimes: number[];
}

export interface BenchmarkResult {
  trackId: string;
  trackName: string;
  trackLength: number;
  laps: number;
  difficulty: Difficulty;
  drivers: DriverBenchmark[];
  winnerTime: number | null;
  lastFinisherTime: number | null;
  /** Winner to last classified finisher, valid with any number of DNFs. */
  p1ToLastFinisherGap: number | null;
  /** Winner to P10, only set when ten drivers actually finish. */
  p1ToP10Gap: number | null;
  overtakes: number;
  collisions: number;
  dnfCount: number;
  offTrackIncidents: number;
  averageLapTime: number | null;
  averageSpeedKmh: number;
  averageFollowingSeconds: number;
}

export interface BenchmarkOptions {
  trackDef: TrackDef;
  laps?: number;
  difficulty?: Difficulty;
  seed?: number;
  maxSeconds?: number;
  width?: number;
}

/** Consistent benchmark progress: grid starts slightly negative, line is 0. */
export function progressFromIndex(index: number, count: number): number {
  return -1 + index / Math.max(1, count);
}

/** Advance lap progress by the shortest signed change in sample index. */
export function advanceProgress(
  progress: number,
  prevIdx: number,
  idx: number,
  count: number,
  spacing: number,
  length: number,
): number {
  let d = idx - prevIdx;
  if (d > count / 2) d -= count;
  if (d < -count / 2) d += count;
  return progress + (d * spacing) / Math.max(1e-9, length);
}

/** Signed gap in metres using one shared progress representation. */
export function progressGapMetres(aProgress: number, bProgress: number, length: number): number {
  return (aProgress - bProgress) * length;
}

/** Truthful finish-gap metrics: P1-P10 exists only when ten drivers finish. */
export function finishGapMetrics(finishTimes: number[]): {
  winnerTime: number | null;
  lastFinisherTime: number | null;
  p1ToLastFinisherGap: number | null;
  p1ToP10Gap: number | null;
} {
  const times = finishTimes.filter((t) => Number.isFinite(t)).sort((a, b) => a - b);
  const winnerTime = times.length ? times[0] : null;
  const lastFinisherTime = times.length ? times[times.length - 1] : null;
  const tenth = times.length >= 10 ? times[9] : null;
  return {
    winnerTime,
    lastFinisherTime,
    p1ToLastFinisherGap:
      winnerTime !== null && lastFinisherTime !== null
        ? lastFinisherTime - winnerTime
        : null,
    p1ToP10Gap: winnerTime !== null && tenth !== null ? tenth - winnerTime : null,
  };
}

function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}



/**
 * Headless multi-car AI race used to measure the driving model. It runs the
 * real car physics, surface resolver, AI planner and car-to-car collisions,
 * with wall containment like the game. Pit stops and safety cars are not
 * part of this benchmark, so lap times reflect pure on-track pace.
 */
export function runBenchmark(options: BenchmarkOptions): BenchmarkResult {
  const { trackDef } = options;
  const laps = Math.max(1, options.laps ?? 3);
  const difficulty = options.difficulty ?? 'pro';
  const maxSeconds = options.maxSeconds ?? 900;
  const spacingWidth = options.width ?? trackDef.width ?? 18;
  const restoreRandom = Math.random;
  Math.random = seededRandom(options.seed ?? 11);
  try {
    const path = new TrackPath(
      trackDef.points,
      spacingWidth / 2,
      trackDef.elevation,
      2,
      trackDef.banking,
      trackDef.elevationProfile,
    );
    prepareTrackPlan(path);
    const resolver = makeSurfaceResolver(path, 'daylight', null);
    const slots = gridSlots(path, 10);
    const baseSkill = aiSkill(difficulty);

    interface SimCar {
      index: number;
      name: string;
      phys: CarPhysics;
      ai: AIDriver;
      idx: number;
      lateral: number;
      progress: number;
      crossings: number;
      lapStart: number;
      lapTimes: number[];
      finished: boolean;
      retired: boolean;
      finishTime: number | null;
      collisions: number;
      offIncidents: number;
      wasOff: boolean;
      followingSeconds: number;
      speedSum: number;
      speedMax: number;
      steps: number;
      brakeSteps: number;
      partialSteps: number;
    }

    const cars: SimCar[] = slots.map((slot, i) => {
      const phys = new CarPhysics(
        aiRaceMaxSpeed(difficulty) * (0.994 + ((i * 7) % 10) * 0.0009),
        33,
      );
      phys.reset(slot.pos.clone(), slot.yaw);
      const skill = Math.min(1.05, baseSkill * (0.93 + ((i * 13) % 9) * 0.018));
      const near = path.nearest(slot.pos, slot.index);
      const rosterEntry = ROSTER[i] ?? { name: 'R. CASTRO', personality: 'balanced' as DriverPersonality };
      const ai = new AIDriver(skill, i, near.lateral, rosterEntry.personality);
      return {
        index: i,
        name: rosterEntry.name,
        phys,
        ai,
        idx: near.index,
        lateral: near.lateral,
        progress: progressFromIndex(near.index, path.count),
        crossings: 0,
        lapStart: 0,
        lapTimes: [],
        finished: false,
        retired: false,
        finishTime: null,
        collisions: 0,
        offIncidents: 0,
        wasOff: false,
        followingSeconds: 0,
        speedSum: 0,
        speedMax: 0,
        steps: 0,
        brakeSteps: 0,
        partialSteps: 0,
      };
    });

    const dt = 1 / 120;
    let t = 0;
    let overtakes = 0;
    let totalCollisions = 0;
    const pairSide = new Map<number, number>();
    for (let a = 0; a < cars.length; a++) {
      for (let b = a + 1; b < cars.length; b++) {
        const gap = (cars[a].progress - cars[b].progress) * path.length;
        if (Math.abs(gap) > 2.5) pairSide.set(a * 100 + b, Math.sign(gap));
      }
    }
    const finishOrder: SimCar[] = [];

    const progressOf = (c: SimCar) => c.progress;

    while (t < maxSeconds) {
      if (cars.every((c) => c.finished || c.retired)) break;
      for (const car of cars) {
        if (car.finished || car.retired) continue;
        const surf = resolver.resolve(car.phys.pos, car.idx);
        const prevIdx = car.idx;
        car.idx = surf.index;
        car.lateral = surf.lateral;
        car.phys.pos.y = path.sample(surf.index).pos.y;

        car.progress = advanceProgress(
          car.progress,
          prevIdx,
          car.idx,
          path.count,
          path.spacing,
          path.length,
        );

        if (prevIdx > path.count * 0.75 && car.idx < path.count * 0.25) {
          car.crossings++;
          if (car.crossings > 1) {
            car.lapTimes.push(t - car.lapStart);
          }
          car.lapStart = t;
          if (car.crossings >= laps + 1) {
            car.finished = true;
            car.finishTime = t;
            finishOrder.push(car);
            continue;
          }
        }

        // reliability model matches the race's mechanical failure rate
        if (t > 1 && Math.random() < (1 - car.ai.reliability) * 0.02 * dt) {
          car.retired = true;
          car.finishTime = Number.POSITIVE_INFINITY;
          continue;
        }

        let leaderProgress = -Infinity;
        for (const o of cars) {
          if (!o.retired) leaderProgress = Math.max(leaderProgress, progressOf(o));
        }
        const worldCars = cars
          .filter((o) => o !== car && !o.retired)
          .map((o) => ({
            progress: progressOf(o),
            lateral: o.lateral,
            speed: o.phys.speed,
          }));
        const following = worldCars.some(
          (o) =>
            o.progress > progressOf(car) &&
            (o.progress - progressOf(car)) * path.length < 15 &&
            Math.abs(o.lateral - car.lateral) < 2.75,
        );
        if (following) car.followingSeconds += dt;

        const drive = car.ai.update(
          {
            path,
            phys: car.phys,
            index: car.idx,
            lateral: surf.lateral,
            progress: progressOf(car),
            playerProgress: cars[0].progress,
            cars: worldCars,
            grip: 1,
            pit: null,
            launch: t < 3,
            speedLimit: Number.POSITIVE_INFINITY,
            noOvertake: false,
            leaderProgress,
          },
          difficulty,
          dt,
        );
        if (t < 1.2) drive.throttle *= Math.min(1, 0.42 + t * 0.55);
        car.phys.step(drive, surf, dt);

        // keep cars inside the circuit barriers, like Race.handleWalls
        const near = path.nearest(car.phys.pos, car.idx);
        const sign = Math.sign(near.lateral) || 1;
        const limit = resolver.barrierOffsetAt(near.index, sign) - 0.95;
        if (Math.abs(near.lateral) > limit) {
          const sample = path.sample(near.index);
          const excess = Math.abs(near.lateral) - limit;
          car.phys.pos.x -= sample.right.x * sign * excess;
          car.phys.pos.z -= sample.right.z * sign * excess;
          const vn = car.phys.vel.x * sample.right.x + car.phys.vel.z * sample.right.z;
          if (vn * sign > 0) {
            car.phys.vel.x -= sample.right.x * vn * 1.25;
            car.phys.vel.z -= sample.right.z * vn * 1.25;
            const loss = Math.max(0.45, 1 - (0.3 + Math.abs(vn) * 1.2) * dt);
            car.phys.vel.multiplyScalar(loss);
          }
        }

        const off = Math.abs(surf.lateral) > path.halfWidth;
        if (off && !car.wasOff) car.offIncidents++;
        car.wasOff = off;

        car.speedSum += car.phys.speed;
        car.steps++;
        if (car.phys.speed > car.speedMax) car.speedMax = car.phys.speed;
        if (drive.brake > 0.15) car.brakeSteps++;
        if (drive.throttle > 0.05 && drive.throttle < 0.85) car.partialSteps++;
      }

      // car-to-car collisions
      for (let a = 0; a < cars.length; a++) {
        const A = cars[a];
        if (A.finished || A.retired) continue;
        for (let b = a + 1; b < cars.length; b++) {
          const B = cars[b];
          if (B.finished || B.retired) continue;
          const dx = B.phys.pos.x - A.phys.pos.x;
          const dz = B.phys.pos.z - A.phys.pos.z;
          if (dx * dx + dz * dz > 49) continue;
          if (Math.abs(A.phys.pos.y - B.phys.pos.y) > 3) continue;
          const hit = resolveVehicleCollision(A.phys, B.phys);
          if (hit.collided && hit.closingSpeed > 3) {
            A.collisions++;
            B.collisions++;
            totalCollisions++;
          }
        }
      }

      // count overtakes with a 2.5 m hysteresis so side-by-side duels do not
      // register as dozens of swaps while the cars trade tenths
      for (let a = 0; a < cars.length; a++) {
        const A = cars[a];
        if (A.finished || A.retired) continue;
        for (let b = a + 1; b < cars.length; b++) {
          const B = cars[b];
          if (B.finished || B.retired) continue;
          const gap = (progressOf(A) - progressOf(B)) * path.length;
          if (Math.abs(gap) < 2.5) continue;
          const side = Math.sign(gap);
          const key = a * 100 + b;
          const last = pairSide.get(key);
          if (last !== undefined && last !== side) overtakes++;
          pairSide.set(key, side);
        }
      }

      t += dt;
    }

    const driverResults: DriverBenchmark[] = cars.map((car) => {
      const validLaps = car.lapTimes.filter((x) => Number.isFinite(x) && x > 5);
      const averageLapTime = validLaps.length
        ? validLaps.reduce((s, x) => s + x, 0) / validLaps.length
        : null;
      let lapStdDev: number | null = null;
      if (validLaps.length > 1 && averageLapTime !== null) {
        const mean = averageLapTime;
        const variance =
          validLaps.reduce((sum, x) => sum + (x - mean) ** 2, 0) / validLaps.length;
        lapStdDev = Math.sqrt(variance);
      }
      return {
        index: car.index,
        name: car.name,
        personality: car.ai.personality,
        finished: car.finished,
        retired: car.retired,
        lapsCompleted: Math.max(0, car.crossings - 1),
        finishTime: car.finished ? car.finishTime : null,
        averageLapTime,
        bestLap: validLaps.length ? Math.min(...validLaps) : null,
        lapStdDev,
        averageSpeedKmh: car.steps ? (car.speedSum / car.steps) * 3.6 : 0,
        maxSpeedKmh: car.speedMax * 3.6,
        brakingShare: car.steps ? car.brakeSteps / car.steps : 0,
        partialThrottleShare: car.steps ? car.partialSteps / car.steps : 0,
        followingSeconds: car.followingSeconds,
        offTrackIncidents: car.offIncidents,
        collisions: car.collisions,
        lapTimes: validLaps,
      };
    });

    const finishers = driverResults
      .filter((d) => d.finished && d.finishTime !== null)
      .sort((a, b) => (a.finishTime ?? 0) - (b.finishTime ?? 0));
    const gaps = finishGapMetrics(
      finishers.map((d) => d.finishTime ?? Number.POSITIVE_INFINITY),
    );
    const { winnerTime, lastFinisherTime } = gaps;
    const allLapTimes = driverResults.flatMap((d) => d.lapTimes);

    return {
      trackId: trackDef.id,
      trackName: trackDef.name,
      trackLength: path.length,
      laps,
      difficulty,
      drivers: driverResults,
      winnerTime,
      lastFinisherTime,
      p1ToLastFinisherGap: gaps.p1ToLastFinisherGap,
      p1ToP10Gap: gaps.p1ToP10Gap,
      overtakes,
      collisions: totalCollisions,
      dnfCount: driverResults.filter((d) => d.retired).length,
      offTrackIncidents: driverResults.reduce((sum, d) => sum + d.offTrackIncidents, 0),
      averageLapTime: allLapTimes.length
        ? allLapTimes.reduce((sum, x) => sum + x, 0) / allLapTimes.length
        : null,
      averageSpeedKmh: driverResults.length
        ? driverResults.reduce((sum, d) => sum + d.averageSpeedKmh, 0) / driverResults.length
        : 0,
      averageFollowingSeconds: driverResults.length
        ? driverResults.reduce((sum, d) => sum + d.followingSeconds, 0) / driverResults.length
        : 0,
    };
  } finally {
    Math.random = restoreRandom;
  }
}
