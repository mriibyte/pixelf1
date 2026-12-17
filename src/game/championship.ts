import type { LiveryConfig, Pt, TrackDef } from '../types';
import { PRESETS } from '../track/presets';
import { ROSTER } from './roster';
import { STORAGE_KEYS, readRawJson, writeRaw } from '../core/storage';

export const POINTS_TABLE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

/** Stable identity for the human player, independent of display name/team. */
export const PLAYER_KEY = 'player';

export interface ChampDriver {
  key: string;
  name: string;
  team: string;
  number: string;
  points: number;
  isPlayer: boolean;
  wins?: number;
}

export interface ChampionshipState {
  season: TrackDef[];
  round: number;
  drivers: ChampDriver[];
  constructors: Record<string, number>;
  complete: boolean;
}

export function driverKey(name: string, team: string): string {
  return `ai:${name}|${team}`;
}

export function pointsFor(position: number): number {
  return POINTS_TABLE[position - 1] ?? 0;
}

function uniqueCircuits(list: TrackDef[]): TrackDef[] {
  const seen = new Set<string>();
  const out: TrackDef[] = [];
  for (const t of list) {
    if (!t || !t.id || seen.has(t.id)) continue;
    seen.add(t.id);
    out.push(t);
  }
  return out;
}

/** Default calendar: all presets then up to four custom circuits, no repeats. */
export function defaultCalendar(customs: TrackDef[]): TrackDef[] {
  const all = uniqueCircuits([...PRESETS, ...customs]);
  const presets = all.filter((t) => t.builtin);
  const custom = all.filter((t) => !t.builtin).slice(0, 4);
  return [...presets, ...custom];
}

export function createSeason(
  customs: TrackDef[],
  player: LiveryConfig,
  calendar?: TrackDef[],
): ChampionshipState {
  const chosen = calendar ? uniqueCircuits(calendar) : defaultCalendar(customs);
  const season = chosen.length ? chosen : defaultCalendar([]);
  const rosterKeys = new Set<string>();
  const drivers: ChampDriver[] = [];
  for (const r of ROSTER) {
    const key = driverKey(r.name, r.team);
    if (rosterKeys.has(key)) continue;
    rosterKeys.add(key);
    drivers.push({
      key,
      name: r.name,
      team: r.team,
      number: r.number,
      points: 0,
      isPlayer: false,
      wins: 0,
    });
  }
  drivers.push({
    key: PLAYER_KEY,
    name: player.driverName,
    team: player.teamName,
    number: player.number,
    points: 0,
    isPlayer: true,
    wins: 0,
  });
  const constructors: Record<string, number> = {};
  for (const d of drivers) constructors[d.team] = 0;
  return { season, round: 0, drivers, constructors, complete: false };
}

export interface RaceStandingLite {
  name: string;
  team: string;
  position: number;
  isPlayer: boolean;
  /** final classification fields; omitted means eligible finisher */
  finished?: boolean;
  retired?: boolean;
  disqualified?: boolean;
}

/** Rebuild constructor totals from driver points so both always agree. */
export function rebuildConstructors(drivers: ChampDriver[]): Record<string, number> {
  const constructors: Record<string, number> = {};
  for (const d of drivers) constructors[d.team] = (constructors[d.team] ?? 0) + d.points;
  return constructors;
}

function eligible(s: RaceStandingLite): boolean {
  if (s.retired || s.disqualified) return false;
  if (s.finished === false) return false;
  return s.position >= 1 && s.position <= POINTS_TABLE.length;
}

export function applyRaceResult(
  state: ChampionshipState,
  standings: RaceStandingLite[],
): ChampionshipState {
  const next: ChampionshipState = {
    ...state,
    drivers: state.drivers.map((d) => ({ ...d, wins: d.wins ?? 0 })),
    constructors: { ...state.constructors },
  };
  for (const s of standings) {
    const driver = s.isPlayer
      ? next.drivers.find((d) => d.isPlayer)
      : next.drivers.find((d) => d.key === driverKey(s.name, s.team));
    if (!driver) continue;
    if (!eligible(s)) continue;
    const pts = pointsFor(s.position);
    driver.points += pts;
    if (s.position === 1) driver.wins = (driver.wins ?? 0) + 1;
  }
  next.constructors = rebuildConstructors(next.drivers);
  next.round = Math.min(next.season.length, next.round + 1);
  next.complete = next.round >= next.season.length;
  return next;
}

/** Keep player championship progress when livery name/team/number changes. */
export function syncPlayerIdentity(
  state: ChampionshipState,
  livery: LiveryConfig,
): ChampionshipState {
  const drivers = state.drivers.map((d) => ({ ...d, wins: d.wins ?? 0 }));
  const player = drivers.find((d) => d.isPlayer || d.key === PLAYER_KEY);
  const changed = !player ||
    player.name !== livery.driverName ||
    player.team !== livery.teamName ||
    player.number !== livery.number;
  if (!changed) return state;
  if (player) {
    player.key = PLAYER_KEY;
    player.name = livery.driverName;
    player.team = livery.teamName;
    player.number = livery.number;
  } else {
    drivers.push({
      key: PLAYER_KEY,
      name: livery.driverName,
      team: livery.teamName,
      number: livery.number,
      points: 0,
      isPlayer: true,
      wins: 0,
    });
  }
  return {
    ...state,
    drivers,
    constructors: rebuildConstructors(drivers),
  };
}

export function sortedDrivers(state: ChampionshipState): ChampDriver[] {
  return [...state.drivers].sort(
    (a, b) =>
      b.points - a.points ||
      (b.wins ?? 0) - (a.wins ?? 0) ||
      a.name.localeCompare(b.name),
  );
}

export function sortedConstructors(state: ChampionshipState): Array<{ team: string; points: number }> {
  return Object.entries(state.constructors)
    .map(([team, points]) => ({ team, points }))
    .sort((a, b) => b.points - a.points || a.team.localeCompare(b.team));
}

// ------------------------------------------------------------- persistence
function validPoints(raw: unknown): Pt[] | null {
  if (!Array.isArray(raw)) return null;
  const pts: Pt[] = [];
  for (const p of raw) {
    if (!p || typeof p !== 'object') continue;
    const x = (p as { x?: unknown }).x;
    const z = (p as { z?: unknown }).z;
    if (typeof x === 'number' && typeof z === 'number' && Number.isFinite(x) && Number.isFinite(z)) {
      pts.push({ x, z });
    }
  }
  return pts.length >= 3 ? pts : null;
}

function validateSeasonTrack(raw: unknown, index: number): TrackDef | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const points = validPoints(r.points);
  if (!points) return null;
  const def: TrackDef = {
    id: typeof r.id === 'string' && r.id ? r.id : `season-round-${index + 1}`,
    name: typeof r.name === 'string' && r.name ? r.name.slice(0, 28) : `Round ${index + 1}`,
    points,
    elevation:
      typeof r.elevation === 'number' && Number.isFinite(r.elevation) ? r.elevation : 0.55,
    builtin: r.builtin === true,
  };
  if (Array.isArray(r.banking)) {
    def.banking = r.banking
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
      .slice(0, 64);
  }
  if (typeof r.width === 'number' && Number.isFinite(r.width)) def.width = r.width;
  if (r.kerb === 'redwhite' || r.kerb === 'bluewhite' || r.kerb === 'yellowblack') def.kerb = r.kerb;
  return def;
}

/** Load and repair a saved season; old or damaged records are migrated safely. */
export function validateChampionship(raw: unknown): ChampionshipState | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.season) || !Array.isArray(r.drivers)) return null;
  const season: TrackDef[] = [];
  r.season.forEach((t, i) => {
    const def = validateSeasonTrack(t, i);
    if (def) season.push(def);
  });
  if (!season.length) return null;
  const drivers: ChampDriver[] = [];
  const seen = new Set<string>();
  let hasPlayer = false;
  for (const rawD of r.drivers) {
    if (!rawD || typeof rawD !== 'object') continue;
    const d = rawD as Record<string, unknown>;
    const name = typeof d.name === 'string' ? d.name.slice(0, 28) : '';
    const team = typeof d.team === 'string' ? d.team.slice(0, 28) : '';
    if (!name || !team) continue;
    const isPlayer = d.isPlayer === true;
    const key = isPlayer
      ? PLAYER_KEY
      : typeof d.key === 'string' && d.key.startsWith('ai:')
        ? d.key
        : driverKey(name, team);
    if (seen.has(key)) continue;
    if (isPlayer && hasPlayer) continue;
    seen.add(key);
    if (isPlayer) hasPlayer = true;
    drivers.push({
      key,
      name,
      team,
      number: typeof d.number === 'string' ? d.number.slice(0, 2) : '',
      points:
        typeof d.points === 'number' && Number.isFinite(d.points) && d.points >= 0
          ? d.points
          : 0,
      isPlayer,
      wins:
        typeof d.wins === 'number' && Number.isFinite(d.wins) && d.wins >= 0
          ? Math.floor(d.wins)
          : 0,
    });
  }
  if (!drivers.length) return null;
  const roundRaw = typeof r.round === 'number' && Number.isFinite(r.round) ? Math.floor(r.round) : 0;
  const round = Math.max(0, Math.min(season.length, roundRaw));
  return {
    season,
    round,
    drivers,
    constructors: rebuildConstructors(drivers),
    complete: round >= season.length,
  };
}

export function loadChampionship(): ChampionshipState | null {
  const raw = readRawJson<unknown>(STORAGE_KEYS.champ, null);
  return validateChampionship(raw);
}

export function saveChampionship(state: ChampionshipState | null): boolean {
  try {
    if (state) return writeRaw(STORAGE_KEYS.champ, state);
    localStorage.removeItem(STORAGE_KEYS.champ);
    return true;
  } catch {
    return false;
  }
}
