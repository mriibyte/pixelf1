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

describe('bridge-deck collision separation', () => {
  it('skips contacts across different road heights but still collides on the same deck', () => {
    const race = new Race({
      trackDef: PRESETS[0],
      settings: { ...DEFAULT_SETTINGS, laps: 1 },
      livery: DEFAULT_LIVERY,
      mode: 'quick',
      difficulty: 'pro',
      ghostFrames: null,
      ghostTimeMs: null,
      onPlayerFinished: () => {},
    });
    try {
      const cars = race.cars;
      for (let i = 2; i < cars.length; i++) cars[i].finished = true;
      const a = cars[0];
      const b = cars[1];
      const s = race.path.sample(Math.floor(race.path.count / 2));
      a.index = Math.floor(race.path.count / 2);
      b.index = a.index;
      a.phys.pos.set(s.pos.x, s.pos.y, s.pos.z);
      b.phys.pos.set(s.pos.x, s.pos.y + 6, s.pos.z);
      a.phys.yaw = 0;
      b.phys.yaw = 0;
      a.phys.vel.set(0, 0, 20);
      b.phys.vel.set(0, 0, 10);
      const ax = a.phys.pos.x;
      const bx = b.phys.pos.x;
      const internal = race as unknown as { resolveCarCollisions: () => void };
      internal.resolveCarCollisions();
      expect(a.phys.pos.x).toBe(ax);
      expect(b.phys.pos.x).toBe(bx);
      expect(a.phys.damage).toBe(0);
      expect(b.phys.damage).toBe(0);

      // Same deck: the cars overlap and the collision resolver separates them.
      b.phys.pos.y = s.pos.y + 0.4;
      b.phys.pos.x = s.pos.x + 1;
      a.phys.pos.x = s.pos.x;
      internal.resolveCarCollisions();
      expect(Math.abs(a.phys.pos.x - s.pos.x) > 1e-6 || Math.abs(b.phys.pos.x - (s.pos.x + 1)) > 1e-6).toBe(true);
    } finally {
      race.dispose();
    }
  });
});
