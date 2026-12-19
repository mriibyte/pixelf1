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
  number: strin¶»§q«^