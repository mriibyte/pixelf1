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

describe('wall impact yaw kick', () => {
  it('turns the nose away from the right wall and the left wall', () => {
    const race = new Race({
      trackDef: PRESETS[0],
      settings: { ...DEFAULT_SETTINGS, laps: 1 },
      livery: DEFAULT_LIVERY,
      mode: 'practice',
      difficulty: 'pro',
      ghostFrames: null,
      ghostTimeMs: null,
      onPlayerFinished: () => {},
    });
    try {
      const car = race.cars[0];
      const index = Math.floor(race.path.count / 2);
      const s = race.path.sample(index);
      const internal = race as unknown as {
        handleWalls: (c: typeof car, dt: number) => void;
        resolver: { barrierOffsetAt: (i: number, side?: number) => number };
      };

      for (const side of [1, -1] as const) {
        const offset = internal.resolver.barrierOffsetAt(index, side);
        // Place the car just beyond the barrier and drive it into the wall.
        car.phys.pos.set(
          s.pos.x + s.right.x * side * (offset + 0.5),
          s.pos.y,
          s.pos.z + s.right.z * side * (offset + 0.5),
        );
        car.phys.yaw = Math.atan2(s.tangent.x, s.tangent.z);
        car.phys.vel.set(
          s.tangent.x * 15 + s.right.x * side * 10,
          0,
          s.tangent.z * 15 + s.right.z * side * 10,
        );
        car.phys.speed = Math.hypot(car.phys.vel.x, car.phys.vel.z);
        car.phys.yawRate = 0;
        car.hint = index;
        car.index = index;
        internal.handleWalls(car, 1 / 120);
        // Forward travel right wall => positive yaw (nose left, away from wall);
        // left wall => negative yaw (nose right, away from wall).
        expect(Math.sign(car.phys.yawRate)).toBe(side);

        // Reversing along the wall flips the kick so the car deflects away.
        car.phys.pos.set(
          s.pos.x + s.right.x * side * (offset + 0.5),
          s.pos.y,
          s.pos.z + s.right.z * side * (offset + 0.5),
        );
        car.phys.vel.set(
          -s.tangent.x * 15 + s.right.x * side * 10,
          0,
          -s.tangent.z * 15 + s.right.z * side * 10,
        );
        car.phys.speed = Math.hypot(car.phys.vel.x, car.phys.vel.z);
        car.phys.yawRate = 0;
        car.hint = index;
        car.index = index;
        internal.handleWalls(car, 1 / 120);
        expect(Math.sign(car.phys.yawRate)).toBe(-side);
      }
    } finally {
      race.dispose();
    }
  });
});
