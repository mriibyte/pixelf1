import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Race } from '../src/game/race';
import { applyRaceResult, createSeason, shouldScoreChampionship } from '../src/game/championship';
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

function makeChampRace(): Race {
  return new Race({
    trackDef: PRESETS[0],
    settings: { ...DEFAULT_SETTINGS, laps: 1, grid: 1 },
    livery: { ...DEFAULT_LIVERY, driverName: 'YOU', teamName: 'Pixel Racing' },
    mode: 'championship',
    difficulty: 'pro',
    ghostFrames: null,
    ghostTimeMs: null,
    onPlayerFinished: () => {},
  });
}

describe('early finalize and field timeout scoring', () => {
  it('returns an official projected classification with penalties and scores it once', () => {
    const race = makeChampRace();
    try {
      race.cars[1].penalty = 5;
      race.cars[1].penaltyLog.push({ reason: 'TEST', seconds: 5 });
      race.cars[2].retired = true;
      race.cars[2].finished = true;
      race.cars[2].finishTime = Number.POSITIVE_INFINITY;
      const result = race.takeResult(true);
      expect(result.provisional).toBe(false);
      expect(result.earlyFinalized).toBe(true);
      expect(result.standings.every((s) => s.retired || s.totalTime !== null)).toBe(true);
      const penalised = result.standings.find((s) => s.name === race.cars[1].name)!;
      expect(penalised.penalty).toBe(5);
      const retired = result.standings.find((s) => s.name === race.cars[2].name)!;
      expect(retired.totalTime).toBeNull();

      let state = createSeason([], DEFAULT_LIVERY);
      expect(shouldScoreChampionship(result, 0, state)).toBe(true);
      state = applyRaceResult(
        state,
        result.standings.map((s) => ({
          name: s.name,
          team: s.team,
          position: s.position,
          isPlayer: s.isPlayer,
          finished: s.finished,
          retired: s.retired,
          disqualified: s.disqualified,
        })),
      );
      expect(state.round).toBe(1);
      expect(state.drivers.find((d) => d.isPlayer)!.points).toBe(25);
      expect(state.drivers.find((d) => d.name === race.cars[2].name)!.points).toBe(0);
      // A second call for the same round does not score again.
      expect(shouldScoreChampionship(result, 0, state)).toBe(false);
      expect(shouldScoreChampionship(result, null, state)).toBe(false);
    } finally {
      race.dispose();
    }
  });

  it('makes the 120 s field timeout an official classification', () => {
    const race = makeChampRace();
    try {
      race.finishTimer = 121;
      const result = race.takeResult(false);
      expect(result.provisional).toBe(false);
      expect(result.earlyFinalized).toBe(false);
      expect(result.standings.some((s) => !s.finished && !s.retired)).toBe(true);
    } finally {
      race.dispose();
    }
  });
});
