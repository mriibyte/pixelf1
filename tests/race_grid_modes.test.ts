import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Race } from '../src/game/race';
import { PRESETS } from '../src/track/presets';
import { DEFAULT_LIVERY, DEFAULT_SETTINGS } from '../src/types';
import { ROSTER } from '../src/game/roster';
import { driverKey, PLAYER_KEY } from '../src/game/championship';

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
afterAll(() => vi.unstubAllGlobals());

function makeRace(
  mode: 'quick' | 'practice' | 'qualifying' | 'time' | 'championship',
  extra: Partial<ConstructorParameters<typeof Race>[0]> = {},
): Race {
  return new Race({
    trackDef: PRESETS[0],
    settings: { ...DEFAULT_SETTINGS, laps: 1 },
    livery: DEFAULT_LIVERY,
    mode,
    difficulty: 'pro',
    ghostFrames: null,
    ghostTimeMs: null,
    onPlayerFinished: () => {},
    ...extra,
  });
}

describe('race modes and grid placement', () => {
  it('puts the player on pole when the grid setting is 1', () => {
    const race = makeRace('quick', { settings: { ...DEFAULT_SETTINGS, laps: 1, grid: 1 } });
    try {
      expect(race.cars).toHaveLength(10);
      expect(race.player.gridPosition).toBe(1);
      const grids = race.cars.map((c) => c.gridPosition).sort((a, b) => a - b);
      expect(grids).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    } finally {
      race.dispose();
    }
  });

  it('uses a qualifying grid order for the race', () => {
    const order = [
      ...ROSTER.map((r) => driverKey(r.name, r.team)).reverse(),
      PLAYER_KEY,
    ];
    const race = makeRace('quick', { gridOrder: order });
    try {
      expect(race.player.gridPosition).toBe(10);
      const byKey = new Map(
        race.cars.map((c) => [
          c.isPlayer ? PLAYER_KEY : driverKey(c.name, c.team),
          c.gridPosition,
        ]),
      );
      order.forEach((key, i) => expect(byKey.get(key)).toBe(i + 1));
      const grids = race.cars.map((c) => c.gridPosition).sort((a, b) => a - b);
      expect(grids).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    } finally {
      race.dispose();
    }
  });

  it('runs practice with the full grid', () => {
    const race = makeRace('practice');
    try {
      expect(race.cars).toHaveLength(10);
      expect(race.mode).toBe('practice');
    } finally {
      race.dispose();
    }
  });

  it('runs qualifying solo and builds a ten-driver result with the player last', () => {
    const race = makeRace('qualifying');
    try {
      expect(race.cars).toHaveLength(1);
      const result = race.takeResult(false);
      expect(result.mode).toBe('qualifying');
      expect(result.provisional).toBe(false);
      expect(result.standings).toHaveLength(10);
      expect(result.standings.filter((s) => s.isPlayer)).toHaveLength(1);
      const player = result.standings.find((s) => s.isPlayer)!;
      expect(player.position).toBe(10);
      expect(player.bestLap).toBeNull();
      // every AI has a timed lap and they are sorted quickest first
      const ai = result.standings.filter((s) => !s.isPlayer);
      expect(ai.every((s) => typeof s.bestLap === 'number' && s.bestLap > 0)).toBe(true);
      for (let i = 1; i < ai.length; i++) {
        expect(ai[i - 1].bestLap!).toBeLessThanOrEqual(ai[i].bestLap!);
      }
      expect(result.fastestLap?.time).toBe(ai[0].bestLap);
    } finally {
      race.dispose();
    }
  });
});
