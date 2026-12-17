import { describe, expect, it } from 'vitest';
import {
  aiQualiRows,
  qualifyingClassification,
  qualifyingGridPosition,
  simulatedQualiTime,
} from '../src/game/qualifying';
import { ROSTER } from '../src/game/roster';
import { driverKey } from '../src/game/championship';

describe('qualifying', () => {
  it('simulates deterministic AI lap times that follow difficulty', () => {
    const rookie = simulatedQualiTime(2400, 'rookie', 0);
    const pro = simulatedQualiTime(2400, 'pro', 0);
    const ace = simulatedQualiTime(2400, 'ace', 0);
    expect(pro).toBeGreaterThan(ace);
    expect(pro).toBeLessThan(rookie);
    // same inputs give the same time
    expect(simulatedQualiTime(2400, 'pro', 0)).toBe(pro);
    // a longer circuit takes longer
    expect(simulatedQualiTime(4800, 'pro', 0)).toBeGreaterThan(pro);
    expect(Number.isFinite(pro)).toBe(true);
  });

  it('builds one AI row per roster entry with matching championship keys', () => {
    const rows = aiQualiRows(2400, 'pro');
    expect(rows).toHaveLength(ROSTER.length);
    expect(rows[0].key).toBe(driverKey(ROSTER[0].name, ROSTER[0].team));
    expect(rows[0].isPlayer).toBe(false);
    for (const row of rows) expect(row.bestLap).toBeGreaterThan(0);
  });

  it('classifies by best lap and puts a driver with no time last', () => {
    const rows = aiQualiRows(2400, 'pro');
    const fastestAi = Math.min(...rows.map((r) => r.bestLap!));
    const player = { name: 'YOU', team: 'Pixel Racing', number: '07' };

    // a lap faster than every AI puts the player on pole
    const pole = qualifyingClassification({ ...player, bestLap: fastestAi - 0.5 }, 2400, 'pro');
    expect(pole).toHaveLength(ROSTER.length + 1);
    expect(pole[0].isPlayer).toBe(true);
    expect(pole[0].key).toBe('player');
    expect(qualifyingGridPosition(fastestAi - 0.5, 2400, 'pro')).toBe(1);

    // no time: classified last
    const noTime = qualifyingClassification({ ...player, bestLap: null }, 2400, 'pro');
    expect(noTime[noTime.length - 1].isPlayer).toBe(true);
    expect(noTime[noTime.length - 1].bestLap).toBeNull();
    expect(qualifyingGridPosition(null, 2400, 'pro')).toBe(ROSTER.length + 1);

    // a very slow lap still classifies behind every timed AI car
    const slow = qualifyingClassification({ ...player, bestLap: 999 }, 2400, 'pro');
    expect(slow[slow.length - 1].isPlayer).toBe(true);
    expect(slow[slow.length - 1].bestLap).toBe(999);
  });

  it('sorts every AI lap time ascending', () => {
    const rows = qualifyingClassification(
      { name: 'YOU', team: 'Pixel Racing', number: '07', bestLap: 20 },
      2400,
      'pro',
    );
    for (let i = 1; i < rows.length; i++) {
      expect(rows[i - 1].bestLap!).toBeLessThanOrEqual(rows[i].bestLap!);
    }
    // grid positions are 1..10 in classification order
    expect(rows.map((r) => r.key).filter((k) => k === 'player')).toHaveLength(1);
  });
});
