import { describe, expect, it } from 'vitest';
import { sortQualifyingEntries } from '../src/game/qualifying';

describe('live qualifying order', () => {
  it('sorts completed best laps fastest first and leaves no-time drivers last', () => {
    const entries = [
      { name: 'Driver C', bestLap: 88.4 },
      { name: 'Driver A', bestLap: null },
      { name: 'Driver B', bestLap: 87.9 },
      { name: 'Driver D', bestLap: 89.1 },
    ];
    expect(sortQualifyingEntries(entries).map((row) => row.name)).toEqual(['Driver B', 'Driver C', 'Driver D', 'Driver A']);
  });
  it('uses name as stable tie-break when lap times are equal', () => {
    const entries = [{ name: 'Zulu', bestLap: 87.9 }, { name: 'Alpha', bestLap: 87.9 }];
    expect(sortQualifyingEntries(entries).map((row) => row.name)).toEqual(['Alpha', 'Zulu']);
  });
});
