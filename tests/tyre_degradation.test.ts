import { describe, expect, it } from 'vitest';
import { CarPhysics } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import {
  TYRES,
  advanceTyreTemperature,
  advanceTyreWear,
  tyreGrip,
  tyreTemperatureTarget,
  tyreWearRate,
  type TyreCompound,
  type TyreWearInputs,
} from '../src/car/tyres';
import { PRESETS } from '../src/track/presets';
import { TrackPath } from '../src/track/path';
import { AIDriver } from '../src/game/ai';
import { prepareTrackPlan } from '../src/game/racingLine';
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

interface WearReading {
  lap: number;
  wear: number;
  lapSeconds: number;
  distance: number;
}

/**
 * Run an ordinary AI-driven dry stint on Monza with the real car physics,
 * tyre grip feedback and the race tyre-wear model. No pit stops, collisions
 * or weather: this isolates compound wear under normal driving.
 */
function simulateStint(compound: TyreCompound, laps: number, dt = 1 / 120): WearReading[] {
  const restore = useSeed(17);
  try {
    const path = monzaPath();
    prepareTrackPlan(path);
    const resolver = makeSurfaceResolver(path, 'daylight', null);
    const start = path.sample(0);
    const phys = new CarPhysics(96, 33);
    phys.reset(start.pos.clone(), Math.atan2(start.tangent.x, start.tangent.z));
    const driver = new AIDriver(0.68, 1, 0, 'balanced');
    const spec = TYRES[compound];
    let wear = 0;
    let temp = 0.64;
    let idx = 0;
    let prevIdx = 0;
    let progress = 0;
    let t = 0;
    let lapStart = 0;
    let completed = 0;
    const readings: WearReading[] = [];
    const wanted = new Set([1, 3, 5, 10, 20].filter((n) => n <= laps));
    const maxT = laps * 150 + 60;
    while (completed < laps && t < maxT) {
      const surf = resolver.resolve(phys.pos, idx);
      prevIdx = idx;
      idx = surf.index;
      progress += (idx - prevIdx < -path.count / 2 ? idx - prevIdx + path.count : idx - prevIdx) / path.count;
      if (prevIdx > path.count * 0.75 && idx < path.count * 0.25) {
        completed++;
        if (wanted.has(completed)) {
          readings.push({ lap: completed, wear, lapSeconds: t - lapStart, distance: path.length });
        }
        lapStart = t;
      }
      const grip = tyreGrip(spec, wear);
      const drive = driver.update(
        {
          path,
          phys,
          index: idx,
          lateral: surf.lateral,
          progress,
          playerProgress: progress,
          cars: [],
          grip,
          pit: null,
          launch: t < 1,
          speedLimit: Number.POSITIVE_INFINITY,
          noOvertake: false,
          leaderProgress: progress,
        },
        'pro',
        dt,
      );
      if (t < 1) drive.throttle *= Math.min(1, 0.42 + t * 0.55);
      phys.step(drive, { ...surf, grip: Math.min(1.12, surf.grip * grip) }, dt);
      // keep the car inside the barriers like Race/benchmark do
      const near = path.nearest(phys.pos, idx);
      const sign = Math.sign(near.lateral) || 1;
      const limit = resolver.barrierOffsetAt(near.index, sign) - 0.95;
      if (Math.abs(near.lateral) > limit) {
        const sample = path.sample(near.index);
        const excess = Math.abs(near.lateral) - limit;
        phys.pos.x -= sample.right.x * sign * excess;
        phys.pos.z -= sample.right.z * sign * excess;
      }
      const speedRatio = Math.min(1, phys.speed / Math.max(10, phys.maxSpeed));
      const lateralLoad = Math.min(1.4, phys.lateralLoad);
      const target = tyreTemperatureTarget({
        lateralLoad,
        wheelspin: phys.wheelspin,
        locking: phys.locking,
        wet: false,
        speedRatio,
      });
      temp = advanceTyreTemperature(temp, target, dt, 5);
      const inputs: TyreWearInputs = {
        speedRatio,
        lateralLoad,
        wheelspin: phys.wheelspin,
        locking: phys.locking,
        temperature: temp,
        offTrack: !surf.onTrack,
        kerb: surf.onKerb,
        wet: false,
        damage: phys.damage,
        style: driver.tyreWearFactor,
      };
      wear = advanceTyreWear(wear, spec, inputs, dt);
      t += dt;
    }
    return readings;
  } finally {
    restore();
  }
}

describe('tyre degradation model', () => {
  it('is deterministic and independent of update frequency', () => {
    const inputs: TyreWearInputs = {
      speedRatio: 0.8,
      lateralLoad: 0.45,
      wheelspin: 0.05,
      locking: 0.1,
      temperature: 0.8,
      offTrack: false,
      kerb: false,
      wet: false,
      damage: 0.1,
      style: 1,
    };
    for (const compound of ['soft', 'medium', 'hard'] as TyreCompound[]) {
      const spec = TYRES[compound];
      const a = advanceTyreWear(0, spec, inputs, 20);
      let b = 0;
      for (let i = 0; i < 2400; i++) b = advanceTyreWear(b, spec, inputs, 20 / 2400);
      expect(b).toBeCloseTo(a, 6);
      expect(advanceTyreWear(0.2, spec, inputs, 0)).toBeCloseTo(0.2, 12);
    }
    // temperature relaxation is also exact for a fixed target
    const tempA = advanceTyreTemperature(0.6, 0.85, 12, 5);
    let tempB = 0.6;
    for (let i = 0; i < 720; i++) tempB = advanceTyreTemperature(tempB, 0.85, 12 / 720, 5);
    expect(tempB).toBeCloseTo(tempA, 8);
  });

  it('prices cornering, wheelspin, locking, temperature, damage and wet weather', () => {
    const base: TyreWearInputs = {
      speedRatio: 0.7,
      lateralLoad: 0.25,
      wheelspin: 0,
      locking: 0,
      temperature: 0.78,
      offTrack: false,
      kerb: false,
      wet: false,
      damage: 0,
      style: 1,
    };
    const spec = TYRES.medium;
    const normal = tyreWearRate(spec, base);
    expect(tyreWearRate(spec, { ...base, lateralLoad: 0.9 })).toBeGreaterThan(normal);
    expect(tyreWearRate(spec, { ...base, wheelspin: 0.8 })).toBeGreaterThan(normal);
    expect(tyreWearRate(spec, { ...base, locking: 0.8 })).toBeGreaterThan(normal);
    expect(tyreWearRate(spec, { ...base, temperature: 1.05 })).toBeGreaterThan(normal);
    expect(tyreWearRate(spec, { ...base, damage: 0.7 })).toBeGreaterThan(normal);
    expect(tyreWearRate(spec, { ...base, wet: true })).toBeLessThan(normal);
    expect(tyreWearRate(spec, { ...base, offTrack: true })).toBeGreaterThan(normal);
  });

  it('measures ordinary-driving wear over 1, 3, 5, 10 and 20 laps for all compounds', () => {
    const compounds: TyreCompound[] = ['soft', 'medium', 'hard'];
    const results: Record<string, WearReading[]> = {};
    for (const compound of compounds) {
      results[compound] = simulateStint(compound, 20);
    }
    // eslint-disable-next-line no-console
    console.table(
      Object.fromEntries(
        compounds.map((compound) => [
          compound,
          Object.fromEntries(results[compound].map((r) => [`${r.lap} lap`, `${(r.wear * 100).toFixed(1)}%`])),
        ]),
      ),
    );
    for (const compound of compounds) {
      const readings = results[compound];
      expect(readings.map((r) => r.lap)).toEqual([1, 3, 5, 10, 20]);
    }
    const at = (compound: TyreCompound, lap: number) =>
      results[compound].find((r) => r.lap === lap)!.wear;
    // Soft must survive ordinary first laps, but wears clearly faster.
    expect(at('soft', 1)).toBeGreaterThan(0.08);
    expect(at('soft', 1)).toBeLessThan(0.4);
    for (const lap of [1, 3, 5, 10]) {
      expect(at('soft', lap), `soft > medium at ${lap}`).toBeGreaterThan(at('medium', lap));
      expect(at('medium', lap), `medium > hard at ${lap}`).toBeGreaterThan(at('hard', lap));
    }
    // Hard is the durable choice over a long stint.
    expect(at('hard', 20)).toBeLessThan(1);
    expect(at('hard', 10)).toBeLessThan(at('medium', 10));
    expect(at('soft', 5)).toBeLessThanOrEqual(1);
  }, 30_000);
});
