import type { Difficulty } from '../types';
import { aiRaceMaxSpeed, aiSkill } from './ai';
import { driverKey, PLAYER_KEY } from './championship';
import { ROSTER } from './roster';

export interface QualiRow {
  key: string;
  name: string;
  team: string;
  number: string;
  isPlayer: boolean;
  /** best lap in seconds; null when the driver set no time */
  bestLap: number | null;
}

/**
 * Deterministic one-lap time for an AI driver. It follows the same skill and
 * top-speed spread the race grid uses, so qualifying order matches real pace.
 */
export function simulatedQualiTime(
  trackLength: number,
  difficulty: Difficulty,
  index: number,
): number {
  const skill = Math.min(1.05, aiSkill(difficulty) * (0.93 + ((index * 13) % 9) * 0.018));
  const topSpeed = aiRaceMaxSpeed(difficulty) * (0.994 + ((index * 7) % 10) * 0.0009);
  const avgSpeed = topSpeed * (0.70 + 0.06 * skill);
  const base = Math.max(5, trackLength / Math.max(15, avgSpeed));
  return base * (0.985 + ((index * 17) % 11) * 0.003);
}

/** Simulated best laps for the nine AI drivers on the grid. */
export function aiQualiRows(trackLength: number, difficulty: Difficulty): QualiRow[] {
  return ROSTER.map((entry, i) => ({
    key: driverKey(entry.name, entry.team),
    name: entry.name,
    team: entry.team,
    number: entry.number,
    isPlayer: false,
    bestLap: simulatedQualiTime(trackLength, difficulty, i),
  }));
}

export interface PlayerQualiInfo {
  name: string;
  team: string;
  number: string;
  bestLap: number | null;
}

/** Qualifying classification: quickest lap first, drivers with no time last. */
export function qualifyingClassification(
  player: PlayerQualiInfo,
  trackLength: number,
  difficulty: Difficulty,
): QualiRow[] {
  const rows: QualiRow[] = [
    {
      key: PLAYER_KEY,
      name: player.name,
      team: player.team,
      number: player.number,
      isPlayer: true,
      bestLap: player.bestLap,
    },
    ...aiQualiRows(trackLength, difficulty),
  ];
  return rows.sort((a, b) => {
    if (a.bestLap == null && b.bestLap == null) {
      if (a.isPlayer !== b.isPlayer) return a.isPlayer ? -1 : 1;
      return a.name.localeCompare(b.name);
    }
    if (a.bestLap == null) return 1;
    if (b.bestLap == null) return -1;
    return a.bestLap - b.bestLap || a.name.localeCompare(b.name);
  });
}

/** 1-based grid position the player earns with this qualifying best lap. */
export function qualifyingGridPosition(
  playerBestLap: number | null,
  trackLength: number,
  difficulty: Difficulty,
): number {
  const rows = qualifyingClassification(
    { name: 'YOU', team: '', number: '', bestLap: playerBestLap },
    trackLength,
    difficulty,
  );
  return rows.findIndex((r) => r.isPlayer) + 1;
}


/** Stable order for a live, time-based qualifying classification. */
export function sortQualifyingEntries<T extends { name: string; bestLap: number | null }>(entries: readonly T[]): T[] {
  return entries.slice().sort((a, b) => {
    if (a.bestLap == null && b.bestLap == null) return a.name.localeCompare(b.name);
    if (a.bestLap == null) return 1;
    if (b.bestLap == null) return -1;
    return a.bestLap - b.bestLap || a.name.localeCompare(b.name);
  });
}
