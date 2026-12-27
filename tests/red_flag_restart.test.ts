import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Race } from '../src/game/race';
import { PRESETS } from '../src/track/presets';
import { DEFAULT_LIVERY, DEFAULT_SETTINGS } from '../src/types';

function installCanvasStub(): void {
  const context = () =>
    new Proxy(
      {},
      {
        get(_target, prop) {
          if (prop === 'measureText') return () => ({ width: 0 });
          if (prop === 'createLinearGradient' || prop === 'createRadialGradient') {
            return () => ({ addColorStop() {} });
          }
          if (prop === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
          if (prop === 'canvas') return undefined;
          return () => undefined;
        },
        set() {
          return true;
        },
      },
    ) as unknown as CanvasRenderingContext2D;
  const canvas = () => ({ width: 0, height: 0, style: {}, getContext: () => context() });
  vi.stubGlobal('document', {
    createElement: (tag: string) => (tag === 'canvas' ? canvas() : { style: {} }),
  });
}

beforeAll(() => installCanvasStub());
afterAll(() => vi.unstubAllGlobals());

describe('red-flag grid restart progress', () => {
  it('keeps the classification order and lapped cars behind, and allows a physical pass', () => {
    const race = new Race({
      trackDef: PRESETS[0],
      settings: { ...DEFAULT_SETTINGS, laps: 5 },
      livery: DEFAULT_LIVERY,
      mode: 'quick',
      difficulty: 'pro',
      ghostFrames: null,
      ghostTimeMs: null,
      onPlayerFinished: () => {},
    });
    try {
      const cars = race.cars;
      // Two cars on the lead lap, one lapped car, the rest far behind.
      cars[0].crossings = 3;
      cars[0].progress = 2.4;
      cars[1].crossings = 3;
      cars[1].progress = 2.3;
      cars[2].crossings = 2;
      cars[2].progress = 1.2;
      for (let i = 3; i < cars.length; i++) {
        cars[i].crossings = 1;
        cars[i].progress = 0.1;
      }
      const before = [...cars].sort((a, b) => b.progress - a.progress).map((c) => c.id);
      const internal = race as unknown as {
        gridRestart: () => void;
        trackCar: (car: (typeof cars)[number], index: number, ev: unknown) => void;
      };
      internal.gridRestart();
      const after = [...cars].sort((a, b) => b.progress - a.progress).map((c) => c.id);
      expect(after).toEqual(before);
      expect(cars[0].position).toBe(1);
      expect(cars[1].position).toBe(2);
      expect(cars[2].position).toBe(3);
      // The lapped car stays a full lap behind the leader.
      expect(cars[0].progress - cars[2].progress).toBeGreaterThan(0.8);
      expect(cars[0].progress - cars[2].progress).toBeLessThan(1.2);

      // Car 1 physically passes car 0 on the road: positions swap.
      const aheadIndex = cars[0].index;
      const passIndex = aheadIndex + 2 < race.path.count ? aheadIndex + 2 : aheadIndex - 1;
      internal.trackCar(cars[1], passIndex, {
        wall: false,
        kerb: false,
        offTrack: false,
        boostActive: false,
        slide: 0,
      });
      expect(cars[1].progress).toBeGreaterThan(cars[0].progress);
      expect(cars[1].position).toBe(1);
      expect(cars[0].position).toBe(2);
    } finally {
      race.dispose();
    }
  });

  it('rebases progress for the skipped restart crossing and projects remaining laps', () => {
    const race = new Race({
      trackDef: PRESETS[0],
      settings: { ...DEFAULT_SETTINGS, laps: 3 },
      livery: DEFAULT_LIVERY,
      mode: 'quick',
      difficulty: 'pro',
      ghostFrames: null,
      ghostTimeMs: null,
      onPlayerFinished: () => {},
    });
    try {
      const cars = race.cars;
      const N = race.path.count;
      cars[0].crossings = 3;
      cars[0].progress = 2.4;
      cars[0].lastLap = 60;
      cars[1].crossings = 2;
      cars[1].progress = 1.2;
      cars[1].lastLap = 60;
      cars[2].crossings = 0;
      cars[2].progress = -0.4;
      cars[2].lastLap = 60;
      for (let i = 3; i < cars.length; i++) {
        cars[i].crossings = 0;
        cars[i].progress = -0.6 - i * 0.01;
      }
      const internal = race as unknown as {
        gridRestart: () => void;
        trackCar: (car: (typeof cars)[number], index: number, ev: unknown) => void;
        projectFinish: (car: (typeof cars)[number]) => number;
      };
      const ev = { wall: false, kerb: false, offTrack: false, boostActive: false, slide: 0 };
      internal.gridRestart();

      // After the re-grid the first crossing skips crossings++, so the base
      // must be crossings - 2, including for a car with 0 crossings.
      for (const car of cars.slice(0, 3)) {
        expect(car.progress).toBeCloseTo(car.crossings - 2 + car.index / N, 8);
      }

      for (const car of cars.slice(0, 2)) {
        internal.trackCar(car, 0, ev);
        expect(car.restartPending).toBe(false);
        for (let k = 1; k <= 4; k++) {
          internal.trackCar(car, Math.round((k / 4) * 0.64 * N), ev);
        }
        expect(car.progress).toBeCloseTo(car.crossings - 1 + (0.64 * N) / N, 1);
      }

      // The leader has 0.36 laps left, not zero. Old progress was one lap high
      // and gave the leader a finish time of "now".
      expect(cars[0].progress).toBeCloseTo(2.64, 1);
      expect(cars[1].progress).toBeCloseTo(1.64, 1);
      expect(internal.projectFinish(cars[0])).toBeGreaterThan(race.time + 5);
      expect(internal.projectFinish(cars[1])).toBeGreaterThan(internal.projectFinish(cars[0]));
    } finally {
      race.dispose();
    }
  });
});
