import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { Race } from '../src/game/race';
import { PRESETS } from '../src/track/presets';
import { DEFAULT_LIVERY, DEFAULT_SETTINGS } from '../src/types';
import { loadBestForTrack, loadGhostForTrack } from '../src/core/storage';
import { installLocalStorage } from './helpers';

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
beforeEach(() => installLocalStorage());

function frames(start = 0): Array<{ t: number; x: number; y: number; z: number; yaw: number }> {
  return Array.from({ length: 10 }, (_, i) => ({ t: i * 0.1, x: start + i, y: 0, z: 0, yaw: 0 }));
}

describe('time-trial best saved on lap completion', () => {
  it('saves a faster best with its ghost immediately and ignores slower laps', () => {
    const race = new Race({
      trackDef: PRESETS[0],
      settings: { ...DEFAULT_SETTINGS, laps: 3 },
      livery: DEFAULT_LIVERY,
      mode: 'time',
      difficulty: 'pro',
      ghostFrames: null,
      ghostTimeMs: null,
      onPlayerFinished: () => {},
    });
    try {
      const internal = race as unknown as {
        onPlayerLap: (lapTime: number, car: typeof race.player) => void;
      };
      race.player.lapTrace = frames(1);
      internal.onPlayerLap(80, race.player);
      expect(loadBestForTrack(PRESETS[0])).toBe(80000);
      expect(loadGhostForTrack(PRESETS[0])).toEqual(frames(1));

      race.player.lapTrace = frames(2);
      internal.onPlayerLap(85, race.player);
      expect(loadBestForTrack(PRESETS[0])).toBe(80000);
      expect(loadGhostForTrack(PRESETS[0])).toEqual(frames(1));

      race.player.lapTrace = frames(3);
      internal.onPlayerLap(70, race.player);
      expect(loadBestForTrack(PRESETS[0])).toBe(70000);
      expect(loadGhostForTrack(PRESETS[0])).toEqual(frames(3));
    } finally {
      race.dispose();
    }
  });
});
