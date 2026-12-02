import type {
  Difficulty,
  GraphicsSettings,
  Keybinds,
  LiveryConfig,
  RaceRules,
  SavedTrack,
  TrackSettings,
} from '../types';
import {
  DEFAULT_GRAPHICS,
  DEFAULT_KEYBINDS,
  DEFAULT_LIVERY,
  DEFAULT_RACE_RULES,
  DEFAULT_SETTINGS,
} from '../types';

const KEYS = {
  tracks: 'apexf1.tracks.v1',
  livery: 'apexf1.livery.v1',
  bests: 'apexf1.bests.v1',
  ghosts: 'apexf1.ghosts.v1',
  champ: 'apexf1.champ.v1',
  settings: 'apexf1.settings.v1',
  difficulty: 'apexf1.difficulty.v1',
  keys: 'apexf1.keys.v1',
  graphics: 'apexf1.graphics.v1',
  rules: 'apexf1.rules.v1',
};

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage may be full or blocked */
  }
}

export function loadSavedTracks(): SavedTrack[] {
  const list = read<SavedTrack[]>(KEYS.tracks, []);
  return Array.isArray(list) ? list.filter((t) => t && Array.isArray(t.points)) : [];
}

export function saveSavedTracks(tracks: SavedTrack[]): void {
  write(KEYS.tracks, tracks);
}

export function loadLivery(): LiveryConfig {
  const l = read<LiveryConfig>(KEYS.livery, DEFAULT_LIVERY);
  return { ...DEFAULT_LIVERY, ...l };
}

export function saveLivery(l: LiveryConfig): void {
  write(KEYS.livery, l);
}

export function loadSettings(): TrackSettings {
  return { ...DEFAULT_SETTINGS, ...read<Partial<TrackSettings>>(KEYS.settings, {}) };
}

export function saveSettings(s: TrackSettings): void {
  write(KEYS.settings, s);
}

export function loadDifficulty(): Difficulty {
  return read<Difficulty>(KEYS.difficulty, 'pro');
}

export function saveDifficulty(d: Difficulty): void {
  write(KEYS.difficulty, d);
}

export function loadKeybinds(): Keybinds {
  return { ...DEFAULT_KEYBINDS, ...read<Partial<Keybinds>>(KEYS.keys, {}) };
}

export function saveKeybinds(k: Keybinds): void {
  write(KEYS.keys, k);
}

export function loadGraphics(): GraphicsSettings {
  return { ...DEFAULT_GRAPHICS, ...read<Partial<GraphicsSettings>>(KEYS.graphics, {}) };
}

export function saveGraphics(g: GraphicsSettings): void {
  write(KEYS.graphics, g);
}

export function loadRaceRules(): RaceRules {
  return { ...DEFAULT_RACE_RULES, ...read<Partial<RaceRules>>(KEYS.rules, {}) };
}

export function saveRaceRules(r: RaceRules): void {
  write(KEYS.rules, r);
}

export type BestMap = Record<string, number>;

export function loadBests(): BestMap {
  return read<BestMap>(KEYS.bests, {});
}

export function loadBest(trackId: string): number | null {
  const bests = loadBests();
  const v = bests[trackId];
  return typeof v === 'number' ? v : null;
}

export function saveBest(trackId: string, ms: number): boolean {
  const bests = loadBests();
  const prev = bests[trackId];
  if (prev && prev <= ms) return false;
  bests[trackId] = ms;
  write(KEYS.bests, bests);
  return true;
}

export interface GhostFrame {
  t: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export type GhostMap = Record<string, GhostFrame[]>;

export function loadGhosts(): GhostMap {
  return read<GhostMap>(KEYS.ghosts, {});
}

export function saveGhost(trackId: string, frames: GhostFrame[]): void {
  const ghosts = loadGhosts();
  ghosts[trackId] = frames;
  write(KEYS.ghosts, ghosts);
}

export function loadGhost(trackId: string): GhostFrame[] | null {
  const ghosts = loadGhosts();
  const g = ghosts[trackId];
  return Array.isArray(g) && g.length ? g : null;
}

export const STORAGE_KEYS = KEYS;
