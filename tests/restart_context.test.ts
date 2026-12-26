import { describe, expect, it } from 'vitest';
import { restartOptions } from '../src/game/restart';

describe('restart context', () => {
  it('keeps the championship target when restarting qualifying from pause', () => {
    expect(
      restartOptions({
        mode: 'qualifying',
        targetMode: 'championship',
        gridOrder: null,
        scoringRound: null,
      }),
    ).toEqual({ targetMode: 'championship' });
  });

  it('keeps the grid order and scoring state when restarting a race', () => {
    const grid = ['player', 'ai:A|B'];
    expect(
      restartOptions({
        mode: 'championship',
        targetMode: 'quick',
        gridOrder: grid,
        scoringRound: 2,
      }),
    ).toEqual({ gridOrder: grid, scoring: true });
    expect(
      restartOptions({
        mode: 'championship',
        targetMode: 'quick',
        gridOrder: grid,
        scoringRound: null,
      }),
    ).toEqual({ gridOrder: grid, scoring: false });
    expect(
      restartOptions({
        mode: 'quick',
        targetMode: 'quick',
        gridOrder: grid,
        scoringRound: null,
      }),
    ).toEqual({ gridOrder: grid, scoring: undefined });
  });
});
