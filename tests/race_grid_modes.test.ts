import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Race } from '../src/game/race';
import { PRESETS } from '../src/track/presets';
import { DEFAULT_LIVERY, DEFAULT_SETTINGS } from '../src/types';
import { ROSTER } from '../src/game/roster';
import { driverKey, PLAYER_KEY } from '../src/game/championship';
import { gridSlots } from '../src/track/grid';
import { buildDrawnTrack } from '../src/track/loopBuilder';
import { ovalPoints } from './helpers';

/** Minimal 2D canvas stub so Race can build its textures without a DOM. */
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
          if (prop === 'getImageData') {
            return () => ({ data: new Uint8ClampedArray(4) });
          }
          if (prop === 'canvas') return undefined;
          return () => undefined;
        },
        set() {
          return true;
        },
      },
    ) as unknown as CanvasRenderingContext2D;
  const canvas = () => ({
    width: 0,
    height: 0,
    style: {},
    getContext: () => context(),
  });
  vi.stubGlobal('document', {
    createElement: (tag: string) => (tag === 'canvas' ? canvas() : { style: {} }),
  });
}

beforeAll(() => installCanvasStub());
afterAll(() => vi¶»§q«^