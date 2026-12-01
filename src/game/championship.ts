import type { LiveryConfig, TrackDef } from '../types';
import { PRESETS } from '../track/presets';
import { ROSTER } from './roster';

export const POINTS_TABLE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export interface ChampDriver {
  key: string;
  name: string;
  team: string;
  number: string;
  points: number;
  isPlayer: boolean;
}

export interface ChampionshipState {
  season: TrackDef[];
  round: number;
  drivers: ChampDriver[];
  constructors: Record<string, number>;
  complete: boolean;
}

const KEY = 'apexf1.championship.v1';

export function driverKey(name: string, team: string): string {
  return `${name}|${team}`;
}

export function pointsFor(position: number): number {
  return POINTS_TABLE[position - 1] ?? 0;
}

export function createSeason(customs: TrackDef[], player: LiveryConfig): ChampionshipState {
  const calendar: TrackDef[] = [...PRESETS, ...customs.slice(0, 4)];
  let extra = 0;
  while (calendar.length < 5) {
    calendar.push(PRESETS[extra % PRESETS.length]);
    extra++;
  }
  const drivers: ChampDriver[] = [
    ...ROSTER.map((r) => ({
      key: driverKey(r.name, r.team),
      name: r.name,
      team: r.team,
      number: r.number,
      points: 0,
      isPlayer: false,
    })),
    {
      key: driverKey(player.driverName, player.teamName),
      name: player.driverName,
      team: player.teamName,
      number: player.number,
      points: 0,
      isPlayer: true,
    },
  ];
  const constructors: Record<string, number> = {};
  for (const d of drivers) constructors[d.team] = 0;
  return { season: calendar.slice(0, 8), round: 0, drivers, constructors, complete: false };
}

export interface RaceStandingLite {
  name: string;
  team: string;
  position: number;
  isPlayer: boolean;
}

export function applyRaceResult(
  state: ChampionshipState,
  standings: RaceStandingLite[],
): ChampionshipState {
  const next: ChampionshipState = {
    ...state,
    drivers: state.drivers.map((d) => ({ ...d })),
    constructors: { ...state.constructors },
  };
  for (const s of standings) {
    const key = driverKey(s.name, s.team);
    const driver = next.drivers.find((d) => d.key === key);
    if (!driver) continue;
    const pts = pointsFor(s.position);
    driver.points += pts;
    next.constructors[driver.team] = (next.constructors[driver.team] ?? 0) + pts;
  }
  next.round = Math.min(next.season.length, next.round + 1);
  next.complete = next.round >= next.season.length;
  return next;
}

export function sortedDrivers(state: ChampionshipState): ChampDriver[] {
  return [...state.drivers].sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
}

export function sortedConstructors(state: ChampionshipState): Array<{ team: string; points: number }> {
  return Object.entries(state.constructors)
    .map(([team, points]) => ({ team, points }))
    .sort((a, b) => b.points - a.points || a.team.localeCompare(b.team));
}

export function loadChampionship(): ChampionshipState | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as ChampionshipState;
    if (!s.season || !Array.isArray(s.drivers)) return null;
    return s;
  } catch {
    return null;
  }
}

export function saveChampionship(state: ChampionshipState | null): void {
  try {
    if (state) localStorage.setItem(KEY, JSON.stringify(state));
    else localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
