import type {
  AudioSettings,
  ControllerSettings,
  Difficulty,
  GraphicsSettings,
  Keybinds,
  KerbStyle,
  LiveryConfig,
  PatternId,
  RaceRules,
  ResId,
  SavedTrack,
  ThemeId,
  TrackSettings,
  WeatherMode,
  BarrierStyle,
  KerbSection,
  KerbSide,
  ObjectType,
  PitConfig,
  SceneryKind,
  SceneryPlacement,
  SplineNode,
  TrackEnvironment,
  TrackObject,
} from '../types';
import {
  DEFAULT_AUDIO,
  DEFAULT_CONTROLLER,
  DEFAULT_GRAPHICS,
  DEFAULT_KEYBINDS,
  DEFAULT_LIVERY,
  DEFAULT_RACE_RULES,
  DEFAULT_SETTINGS,
} from '../types';
import { sanitizeKeybinds } from './keybinds';
import { PRESETS } from '../track/presets';
import { RES_ORDER } from './resolutions';
import type { TyreCompound } from '../car/tyres';

const KEYS = {
  tracks: 'apexf1.tracks.v1',
  tracksInvalid: 'apexf1.tracks.invalid.v1',
  livery: 'apexf1.livery.v1',
  bests: 'apexf1.bests.v1',
  ghosts: 'apexf1.ghosts.v1',
  champ: 'apexf1.champ.v1',
  settings: 'apexf1.settings.v1',
  difficulty: 'apexf1.difficulty.v1',
  keys: 'apexf1.keys.v1',
  graphics: 'apexf1.graphics.v1',
  rules: 'apexf1.rules.v1',
  audio: 'apexf1.audio.v1',
  controller: 'apexf1.controller.v1',
} as const;

const KERBS: KerbStyle[] = ['redwhite', 'bluewhite', 'yellowblack'];
const THEMES: ThemeId[] = ['daylight', 'sunset', 'night'];
const WEATHER_MODES: WeatherMode[] = ['dry', 'dynamic', 'wet'];
const BARRIER_STYLES: BarrierStyle[] = ['concrete', 'armco', 'tecpro', 'street'];
const DIFFICULTIES: Difficulty[] = ['rookie', 'pro', 'ace'];
const RESOLUTIONS: ResId[] = RES_ORDER;
const PATTERNS: PatternId[] = ['stripes', 'swoop', 'twotone', 'block'];
const TYRE_IDS: TyreCompound[] = ['soft', 'medium', 'hard', 'inter', 'wet'];

let storageErrorHandler: ((message: string) => void) | null = null;
let lastErrorAt = 0;

/** Let the app tell the player when a save fails. */
export function setStorageErrorHandler(fn: ((message: string) => void) | null): void {
  storageErrorHandler = fn;
}

function notifyWriteFailure(): void {
  const now = Date.now();
  if (now - lastErrorAt < 1500) return;
  lastErrorAt = now;
  storageErrorHandler?.('SAVE FAILED · STORAGE UNAVAILABLE OR FULL');
}

function readRaw<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    notifyWriteFailure();
    return false;
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

function num(v: unknown, fallback: number, min: number, max: number): number {
  const n = typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  return Math.min(max, Math.max(min, n));
}

function oneOf<T extends string>(v: unknown, list: readonly T[], fallback: T): T {
  return typeof v === 'string' && (list as readonly string[]).includes(v) ? (v as T) : fallback;
}

function color(v: unknown, fallback: string): string {
  return typeof v === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(v) ? v : fallback;
}

function clampText(v: unknown, fallback: string, max: number): string {
  if (typeof v !== 'string') return fallback;
  const t = v.trim().slice(0, max);
  return t || fallback;
}

function validPoints(raw: unknown, min = 3): Array<{ x: number; z: number }> | null {
  if (!Array.isArray(raw)) return null;
  const pts: Array<{ x: number; z: number }> = [];
  for (const p of raw) {
    if (!isRecord(p)) continue;
    const x = p.x;
    const z = p.z;
    if (
      typeof x !== 'number' ||
      typeof z !== 'number' ||
      !Number.isFinite(x) ||
      !Number.isFinite(z)
    ) {
      continue;
    }
    pts.push({ x, z });
  }
  return pts.length >= min ? pts : null;
}

// --------------------------------------------------------------- saved tracks
export interface ValidatedTrackData {
  id: string;
  name: string;
  points: Array<{ x: number; z: number }>;
  elevation: number;
  builtin?: boolean;
  width?: number;
  kerb?: KerbStyle;
  theme?: ThemeId;
  banking?: number[];
  elevationProfile?: number[];
  environment?: TrackEnvironment;
  nodes?: SplineNode[];
  startOffset?: number;
  kerbs?: KerbSection[];
  pit?: PitConfig;
  objects?: TrackObject[];
  version?: number;
}

/** One shared validator for saved custom circuits and championship rounds. */
export function validateTrackData(
  raw: unknown,
  fallback: { id: string; name: string },
): ValidatedTrackData | null {
  if (!isRecord(raw)) return null;
  const points = validPoints(raw.points, 3);
  if (!points) return null;
  const out: ValidatedTrackData = {
    id:
      typeof raw.id === 'string' && raw.id.trim()
        ? raw.id.trim().slice(0, 80)
        : fallback.id,
    name: clampText(raw.name, fallback.name, 28),
    points,
    elevation:
      typeof raw.elevation === 'number' && Number.isFinite(raw.elevation)
        ? Math.min(4, Math.max(0, raw.elevation))
        : 0.55,
  };
  if (typeof raw.builtin === 'boolean') out.builtin = raw.builtin;
  if (typeof raw.width === 'number' && Number.isFinite(raw.width)) {
    out.width = num(raw.width, DEFAULT_SETTINGS.width, 8, 40);
  }
  if (KERBS.includes(raw.kerb as KerbStyle)) out.kerb = raw.kerb as KerbStyle;
  if (THEMES.includes(raw.theme as ThemeId)) out.theme = raw.theme as ThemeId;
  if (Array.isArray(raw.banking)) {
    const banking = raw.banking
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
      .slice(0, 64)
      .map((v) => Math.min(12, Math.max(0, v)));
    if (banking.length) out.banking = banking;
  }
  if (Array.isArray(raw.elevationProfile)) {
    const profile = raw.elevationProfile
      .filter((v): v is number => typeof v === 'number' && Number.isFinite(v))
      .slice(0, 512)
      .map((v) => Math.min(60, Math.max(-60, v)));
    if (profile.length >= 8) out.elevationProfile = profile;
  }
  const environment = validEnvironment(raw.environment);
  if (environment) out.environment = environment;
  const nodes = validNodes(raw.nodes);
  if (nodes) out.nodes = nodes;
  if (typeof raw.startOffset === 'number' && Number.isFinite(raw.startOffset)) {
    out.startOffset = Math.max(0, Math.min(1e6, raw.startOffset));
  }
  const kerbs = validKerbs(raw.kerbs);
  if (kerbs) out.kerbs = kerbs;
  const pit = validPit(raw.pit);
  if (pit) out.pit = pit;
  const objects = validTrackObjects(raw.objects);
  if (objects) out.objects = objects;
  if (typeof raw.version === 'number' && Number.isFinite(raw.version)) {
    out.version = Math.max(0, Math.min(999, Math.round(raw.version)));
  }
  return out;
}

export function validateSavedTrack(raw: unknown): SavedTrack | null {
  const base = validateTrackData(raw, {
    id: `custom-${Date.now().toString(36)}`,
    name: 'Custom Circuit',
  });
  if (!base) return null;
  const out: SavedTrack = {
    id: base.id,
    name: base.name,
    points: base.points,
    width: base.width ?? num((raw as Record<string, unknown>).width, DEFAULT_SETTINGS.width, 8, 40),
    kerb: base.kerb ?? oneOf((raw as Record<string, unknown>).kerb, KERBS, DEFAULT_SETTINGS.kerb),
    updated: num((raw as Record<string, unknown>).updated, Date.now(), 0, Number.MAX_SAFE_INTEGER),
  };
  if (base.banking) out.banking = base.banking;
  if (typeof (raw as Record<string, unknown>).elevation === 'number') {
    out.elevation = base.elevation;
  }
  if (base.theme) out.theme = base.theme;
  if (base.elevationProfile) out.elevationProfile = base.elevationProfile;
  if (base.environment) out.environment = base.environment;
  if (base.nodes) out.nodes = base.nodes;
  if (base.startOffset !== undefined) out.startOffset = base.startOffset;
  if (base.kerbs) out.kerbs = base.kerbs;
  if (base.pit) out.pit = base.pit;
  if (base.objects) out.objects = base.objects;
  if (base.version !== undefined) out.version = base.version;
  return out;
}

const KERB_SIDES: KerbSide[] = ['left', 'right', 'both'];
const SCENERY_KINDS: SceneryKind[] = ['grandstand', 'billboard', 'building', 'hotel', 'tree', 'tunnel', 'water'];
const OBJECT_TYPES: ObjectType[] = [
  'grandstand', 'building', 'hotel', 'tree', 'adboard', 'bridge', 'tunnel', 'water', 'marshal',
];

function validEnvironment(raw: unknown): TrackEnvironment | undefined {
  if (!isRecord(raw)) return undefined;
  const env: TrackEnvironment = {};
  if (typeof raw.startOffset === 'number' && Number.isFinite(raw.startOffset)) {
    env.startOffset = Math.min(0.98, Math.max(0, raw.startOffset));
  }
  if (typeof raw.pitEntryPosition === 'number' && Number.isFinite(raw.pitEntryPosition)) {
    env.pitEntryPosition = Math.min(0.96, Math.max(0.72, raw.pitEntryPosition));
  }
  if (typeof raw.runoffWidth === 'number' && Number.isFinite(raw.runoffWidth)) {
    env.runoffWidth = Math.min(22, Math.max(2, raw.runoffWidth));
  }
  if (BARRIER_STYLES.includes(raw.barrierStyle as BarrierStyle)) {
    env.barrierStyle = raw.barrierStyle as BarrierStyle;
  }
  if (typeof raw.elevationScale === 'number' && Number.isFinite(raw.elevationScale)) {
    env.elevationScale = Math.min(2.5, Math.max(0.35, raw.elevationScale));
  }
  if (Array.isArray(raw.objects)) {
    const list: SceneryPlacement[] = [];
    for (const item of raw.objects) {
      if (!isRecord(item)) continue;
      if (typeof item.x !== 'number' || typeof item.z !== 'number') continue;
      if (!Number.isFinite(item.x) || !Number.isFinite(item.z)) continue;
      const kind = SCENERY_KINDS.includes(item.kind as SceneryKind)
        ? (item.kind as SceneryKind)
        : 'tree';
      const p: SceneryPlacement = {
        id: typeof item.id === 'string' && item.id ? item.id.slice(0, 80) : `placed-${list.length}`,
        kind,
        x: item.x,
        z: item.z,
        rotation: num(item.rotation, 0, -Math.PI * 4, Math.PI * 4),
        scale: num(item.scale, 1, 0.4, 5),
      };
      if (typeof item.length === 'number' && Number.isFinite(item.length)) {
        p.length = Math.min(400, Math.max(4, item.length));
      }
      if (typeof item.width === 'number' && Number.isFinite(item.width)) {
        p.width = Math.min(120, Math.max(4, item.width));
      }
      list.push(p);
    }
    env.objects = list;
  }
  return env;
}

function validVec(raw: unknown): { x: number; z: number } | undefined {
  if (!isRecord(raw)) return undefined;
  if (typeof raw.x !== 'number' || typeof raw.z !== 'number') return undefined;
  if (!Number.isFinite(raw.x) || !Number.isFinite(raw.z)) return undefined;
  return { x: raw.x, z: raw.z };
}

function validNodes(raw: unknown): SplineNode[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const nodes: SplineNode[] = [];
  for (const item of raw.slice(0, 400)) {
    if (!isRecord(item)) continue;
    if (typeof item.x !== 'number' || typeof item.z !== 'number') continue;
    if (!Number.isFinite(item.x) || !Number.isFinite(item.z)) continue;
    const node: SplineNode = { x: item.x, z: item.z };
    const hIn = validVec(item.hIn);
    const hOut = validVec(item.hOut);
    if (hIn) node.hIn = hIn;
    if (hOut) node.hOut = hOut;
    if (item.broken === true) node.broken = true;
    nodes.push(node);
  }
  return nodes.length >= 3 ? nodes : undefined;
}

function validKerbs(raw: unknown): KerbSection[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const kerbs: KerbSection[] = [];
  for (const item of raw.slice(0, 64)) {
    if (!isRecord(item)) continue;
    if (typeof item.from !== 'number' || typeof item.to !== 'number') continue;
    if (!Number.isFinite(item.from) || !Number.isFinite(item.to)) continue;
    const fraction = (v: number) => (v >= 0 && v <= 1 ? v : ((v % 1) + 1) % 1);
    kerbs.push({
      id: typeof item.id === 'string' && item.id ? item.id.slice(0, 80) : `kerb-${kerbs.length}`,
      from: fraction(item.from),
      to: fraction(item.to),
      sides: oneOf(item.sides, KERB_SIDES, 'both'),
      style: oneOf(item.style, KERBS, 'redwhite'),
      width: num(item.width, 1.5, 0.4, 4),
    });
  }
  return kerbs;
}

function validPit(raw: unknown): PitConfig | undefined {
  if (!isRecord(raw)) return undefined;
  if (typeof raw.entry !== 'number' || typeof raw.exit !== 'number' || typeof raw.outer !== 'number') {
    return undefined;
  }
  if (!Number.isFinite(raw.entry) || !Number.isFinite(raw.exit) || !Number.isFinite(raw.outer)) {
    return undefined;
  }
  const pit: PitConfig = {
    entry: Math.max(0, Math.min(1e6, raw.entry)),
    exit: Math.max(0, Math.min(1e6, raw.exit)),
    outer: Math.max(4, Math.min(80, raw.outer)),
  };
  if (typeof raw.inner === 'number' && Number.isFinite(raw.inner) && raw.inner > 0) {
    pit.inner = Math.max(1, Math.min(80, raw.inner));
  }
  return pit;
}

function validTrackObjects(raw: unknown): TrackObject[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const objects: TrackObject[] = [];
  for (const item of raw.slice(0, 500)) {
    if (!isRecord(item)) continue;
    if (!OBJECT_TYPES.includes(item.type as ObjectType)) continue;
    const type = item.type as ObjectType;
    const obj: TrackObject = {
      id: typeof item.id === 'string' && item.id ? item.id.slice(0, 80) : `${type}-${objects.length}`,
      type,
      x: num(item.x, 0, -10000, 10000),
      z: num(item.z, 0, -10000, 10000),
      rotY: num(item.rotY, 0, -Math.PI * 4, Math.PI * 4),
      sx: num(item.sx, 1, 0.05, 20),
      sy: num(item.sy, 1, 0.05, 20),
      sz: num(item.sz, 1, 0.05, 20),
      width: num(item.width, 12, 0.5, 300),
      length: num(item.length, 20, 0.5, 500),
      height: num(item.height, 8, 0.5, 200),
    };
    if (typeof item.y === 'number' && Number.isFinite(item.y)) {
      obj.y = Math.max(-50, Math.min(200, item.y));
    }
    if (isRecord(item.span)) {
      const s = item.span;
      if (typeof s.from === 'number' && typeof s.to === 'number' && typeof s.lateral === 'number') {
        if (Number.isFinite(s.from) && Number.isFinite(s.to) && Number.isFinite(s.lateral)) {
          obj.span = { from: s.from, to: s.to, lateral: Math.max(-500, Math.min(500, s.lateral)) };
        }
      }
    }
    objects.push(obj);
  }
  return objects;
}

export function loadSavedTracks(): SavedTrack[] {
  const raw = readRaw<unknown>(KEYS.tracks, []);
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: SavedTrack[] = [];
  const invalid: unknown[] = [];
  for (const item of raw) {
    const t = validateSavedTrack(item);
    if (!t) {
      invalid.push(item);
      continue;
    }
    if (seen.has(t.id)) continue;
    seen.add(t.id);
    out.push(t);
  }
  if (invalid.length) {
    // Keep invalid entries recoverable instead of letting the next save erase them.
    const previous = readRaw<unknown>(KEYS.tracksInvalid, []);
    const archive = Array.isArray(previous) ? previous : [];
    if (write(KEYS.tracksInvalid, [...archive, ...invalid])) write(KEYS.tracks, out);
  }
  return out;
}

export function saveSavedTracks(tracks: SavedTrack[]): boolean {
  return write(KEYS.tracks, tracks);
}

// --------------------------------------------------------------------- livery
export function loadLivery(): LiveryConfig {
  const raw = readRaw<unknown>(KEYS.livery, {});
  if (!isRecord(raw)) return { ...DEFAULT_LIVERY };
  const numberSource = typeof raw.number === 'string' ? raw.number : String(raw.number ?? '');
  const digits = numberSource.replace(/[^0-9]/g, '').slice(0, 2);
  return {
    teamName: clampText(raw.teamName, DEFAULT_LIVERY.teamName, 22),
    driverName: clampText(raw.driverName, DEFAULT_LIVERY.driverName, 16).toUpperCase(),
    number: digits || DEFAULT_LIVERY.number,
    primary: color(raw.primary, DEFAULT_LIVERY.primary),
    secondary: color(raw.secondary, DEFAULT_LIVERY.secondary),
    accent: color(raw.accent, DEFAULT_LIVERY.accent),
    pattern: oneOf(raw.pattern, PATTERNS, DEFAULT_LIVERY.pattern),
  };
}

export function saveLivery(l: LiveryConfig): boolean {
  return write(KEYS.livery, l);
}

// ------------------------------------------------------------------- settings
export function loadSettings(): TrackSettings {
  const raw = readRaw<unknown>(KEYS.settings, {});
  if (!isRecord(raw)) return { ...DEFAULT_SETTINGS };
  return {
    // The setup screen offers 14-24 m. Earlier builds could leak a custom
    // circuit width (8-40 m) into this global value, so repair it on load.
    width: num(raw.width, DEFAULT_SETTINGS.width, 14, 24),
    kerb: oneOf(raw.kerb, KERBS, DEFAULT_SETTINGS.kerb),
    laps: Math.round(num(raw.laps, DEFAULT_SETTINGS.laps, 1, 10)),
    theme: oneOf(raw.theme === 'wet' ? 'daylight' : raw.theme, THEMES, DEFAULT_SETTINGS.theme),
    tyre: oneOf(raw.tyre, TYRE_IDS, DEFAULT_SETTINGS.tyre),
    grid: Math.round(num(raw.grid, DEFAULT_SETTINGS.grid ?? 10, 1, 10)),
    weatherMode: oneOf(raw.weatherMode, WEATHER_MODES, raw.theme === 'wet' ? 'wet' : DEFAULT_SETTINGS.weatherMode ?? 'dynamic'),
    barrierStyle: oneOf(raw.barrierStyle, BARRIER_STYLES, DEFAULT_SETTINGS.barrierStyle ?? 'armco'),
    runoffWidth: num(raw.runoffWidth, DEFAULT_SETTINGS.runoffWidth ?? 6, 2, 22),
  };
}

export function saveSettings(s: TrackSettings): boolean {
  return write(KEYS.settings, s);
}

export function loadDifficulty(): Difficulty {
  return oneOf(readRaw<unknown>(KEYS.difficulty, 'pro'), DIFFICULTIES, 'pro');
}

export function saveDifficulty(d: Difficulty): boolean {
  return write(KEYS.difficulty, d);
}

export function loadKeybinds(): Keybinds {
  return sanitizeKeybinds(readRaw<Partial<Keybinds> | null>(KEYS.keys, null));
}

export function saveKeybinds(k: Keybinds): boolean {
  return write(KEYS.keys, sanitizeKeybinds(k));
}

export function loadGraphics(): GraphicsSettings {
  const raw = readRaw<unknown>(KEYS.graphics, {});
  if (!isRecord(raw)) return { ...DEFAULT_GRAPHICS };
  return {
    res: oneOf(raw.res, RESOLUTIONS, DEFAULT_GRAPHICS.res),
    crt: typeof raw.crt === 'boolean' ? raw.crt : DEFAULT_GRAPHICS.crt,
    steer: num(raw.steer, DEFAULT_GRAPHICS.steer, 0.3, 2),
    steerAssist: oneOf(raw.steerAssist, ['off', 'light', 'high'] as const, DEFAULT_GRAPHICS.steerAssist),
  };
}

export function saveGraphics(g: GraphicsSettings): boolean {
  return write(KEYS.graphics, g);
}

export function loadRaceRules(): RaceRules {
  const raw = readRaw<unknown>(KEYS.rules, {});
  if (!isRecord(raw)) return { ...DEFAULT_RACE_RULES };
  return {
    penalties: typeof raw.penalties === 'boolean' ? raw.penalties : DEFAULT_RACE_RULES.penalties,
    collisions: typeof raw.collisions === 'boolean' ? raw.collisions : DEFAULT_RACE_RULES.collisions,
  };
}

export function saveRaceRules(r: RaceRules): boolean {
  return write(KEYS.rules, r);
}

// ---------------------------------------------------------------------- audio
export function loadAudioSettings(): AudioSettings {
  const raw = readRaw<unknown>(KEYS.audio, null);
  if (isRecord(raw)) {
    return {
      master: num(raw.master, DEFAULT_AUDIO.master, 0, 1),
      engine: num(raw.engine, DEFAULT_AUDIO.engine, 0, 1),
      environment: num(raw.environment, DEFAULT_AUDIO.environment, 0, 1),
      effects: num(raw.effects, DEFAULT_AUDIO.effects, 0, 1),
      muted: typeof raw.muted === 'boolean' ? raw.muted : DEFAULT_AUDIO.muted,
    };
  }
  // migrate the older single mute flag
  let muted = DEFAULT_AUDIO.muted;
  try {
    muted = localStorage.getItem('apexf1.sound') === 'off';
  } catch {
    /* ignore */
  }
  return { ...DEFAULT_AUDIO, muted };
}

export function saveAudioSettings(a: AudioSettings): boolean {
  return write(KEYS.audio, a);
}

export function loadControllerSettings(): ControllerSettings {
  const raw = readRaw<unknown>(KEYS.controller, {});
  if (!isRecord(raw)) return { ...DEFAULT_CONTROLLER };
  return {
    enabled: typeof raw.enabled === 'boolean' ? raw.enabled : DEFAULT_CONTROLLER.enabled,
    deadzone: num(raw.deadzone, DEFAULT_CONTROLLER.deadzone, 0, 0.5),
    sensitivity: num(raw.sensitivity, DEFAULT_CONTROLLER.sensitivity, 0.3, 2),
  };
}

export function saveControllerSettings(c: ControllerSettings): boolean {
  return write(KEYS.controller, c);
}

// -------------------------------------------------------------------- records
export type BestMap = Record<string, number>;

function validLapMs(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0.5 && v < 3600 * 1000;
}

export function loadBests(): BestMap {
  const raw = readRaw<unknown>(KEYS.bests, {});
  if (!isRecord(raw)) return {};
  const out: BestMap = {};
  for (const [k, v] of Object.entries(raw)) {
    if (validLapMs(v)) out[k] = v;
  }
  return out;
}

export function saveBests(bests: BestMap): boolean {
  return write(KEYS.bests, bests);
}

export function loadBest(trackId: string): number | null {
  const bests = loadBests();
  const v = bests[trackId];
  return validLapMs(v) ? v : null;
}

export function saveBest(trackId: string, ms: number): boolean {
  if (!trackId || !validLapMs(ms)) return false;
  const bests = loadBests();
  const prev = bests[trackId];
  if (prev && prev <= ms) return false;
  bests[trackId] = ms;
  return saveBests(bests);
}

export interface RecordTrack {
  id: string;
  points: Array<{ x: number; z: number }>;
  elevation?: number;
  elevationProfile?: number[];
  banking?: number[];
  width?: number;
}

/** Stable hash of the parts of a circuit that change a lap time. */
export function geometryHash(track: RecordTrack): string {
  const r = (v: number, d = 3) => Math.round(v * 10 ** d) / 10 ** d;
  const geometry = {
    points: track.points.map((p) => [r(p.x), r(p.z)]),
    elevation: r(track.elevation ?? 0.55, 4),
    elevationProfile: track.elevationProfile?.map((v) => r(v)) ?? null,
    banking: track.banking?.map((v) => r(v)) ?? null,
    width: track.width == null ? null : r(track.width),
  };
  const text = JSON.stringify(geometry);
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(36);
}

/** Records are keyed by circuit id + geometry so reshaping detaches old times. */
export function trackRecordKey(track: RecordTrack): string {
  return `${track.id}#${geometryHash(track)}`;
}

export function loadBestForTrack(track: RecordTrack): number | null {
  const bests = loadBests();
  const key = trackRecordKey(track);
  const v = validLapMs(bests[key]) ? bests[key] : bests[track.id];
  return validLapMs(v) ? v : null;
}

export function saveBestForTrack(track: RecordTrack, ms: number): boolean {
  if (!track.id || !validLapMs(ms)) return false;
  const bests = loadBests();
  const key = trackRecordKey(track);
  const prev = validLapMs(bests[key]) ? bests[key] : bests[track.id];
  if (prev && prev <= ms) return false;
  bests[key] = ms;
  return saveBests(bests);
}

export function saveGhostForTrack(track: RecordTrack, frames: GhostFrame[]): boolean {
  return saveGhost(trackRecordKey(track), frames);
}

export function loadGhostForTrack(track: RecordTrack): GhostFrame[] | null {
  const ghosts = loadGhosts();
  const key = trackRecordKey(track);
  return ghosts[key]?.length ? ghosts[key] : ghosts[track.id]?.length ? ghosts[track.id] : null;
}

/** Move pre-hash records for the current track geometry onto their hashed keys. */
export function migrateTrackRecordKeys(tracks: RecordTrack[]): {
  bestsMigrated: number;
  ghostsMigrated: number;
} {
  let bestsMigrated = 0;
  const bests = loadBests();
  let bestsChanged = false;
  for (const track of tracks) {
    if (!(track.id in bests)) continue;
    const key = trackRecordKey(track);
    if (!(key in bests) || bests[track.id] < bests[key]) bests[key] = bests[track.id];
    delete bests[track.id];
    bestsChanged = true;
    bestsMigrated++;
  }
  if (bestsChanged) saveBests(bests);

  let ghostsMigrated = 0;
  const ghosts = loadGhosts();
  let ghostsChanged = false;
  for (const track of tracks) {
    if (!(track.id in ghosts)) continue;
    const key = trackRecordKey(track);
    if (!(key in ghosts)) ghosts[key] = ghosts[track.id];
    delete ghosts[track.id];
    ghostsChanged = true;
    ghostsMigrated++;
  }
  if (ghostsChanged) saveGhosts(ghosts);
  return { bestsMigrated, ghostsMigrated };
}

export interface GhostFrame {
  t: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
}

export type GhostMap = Record<string, GhostFrame[]>;

function validGhostFrames(raw: unknown): GhostFrame[] | null {
  if (!Array.isArray(raw)) return null;
  const out: GhostFrame[] = [];
  for (const f of raw) {
    if (!isRecord(f)) continue;
    const { t, x, y, z, yaw } = f;
    if (
      typeof t !== 'number' ||
      typeof x !== 'number' ||
      typeof y !== 'number' ||
      typeof z !== 'number' ||
      typeof yaw !== 'number' ||
      !Number.isFinite(t) ||
      !Number.isFinite(x) ||
      !Number.isFinite(y) ||
      !Number.isFinite(z) ||
      !Number.isFinite(yaw)
    ) {
      continue;
    }
    out.push({ t, x, y, z, yaw });
    if (out.length >= 10000) break;
  }
  return out.length ? out : null;
}

export function loadGhosts(): GhostMap {
  const raw = readRaw<unknown>(KEYS.ghosts, {});
  if (!isRecord(raw)) return {};
  const out: GhostMap = {};
  for (const [k, v] of Object.entries(raw)) {
    const frames = validGhostFrames(v);
    if (frames) out[k] = frames;
  }
  return out;
}

export function saveGhosts(ghosts: GhostMap): boolean {
  return write(KEYS.ghosts, ghosts);
}

export function saveGhost(trackId: string, frames: GhostFrame[]): boolean {
  if (!trackId) return false;
  const ghosts = loadGhosts();
  ghosts[trackId] = frames;
  return saveGhosts(ghosts);
}

export function loadGhost(trackId: string): GhostFrame[] | null {
  const ghosts = loadGhosts();
  const g = ghosts[trackId];
  return Array.isArray(g) && g.length ? g : null;
}

/**
 * Old builds stored best laps and ghosts under the circuit display name (and
 * sometimes its slug). Move those entries onto the stable circuit id when
 * that id is unambiguous. Records under an id are left alone.
 */
export function migrateLegacyRecords(tracks: SavedTrack[]): {
  bestsMigrated: number;
  ghostsMigrated: number;
} {
  // Built-in names and slugs always win. A custom track can never replace a
  // built-in alias, even when it uses the same display name.
  const builtinAliases = new Map<string, string>();
  for (const p of PRESETS) {
    builtinAliases.set(p.name.toLowerCase(), p.id);
    builtinAliases.set(slug(p.name), p.id);
  }
  // Collect every alias each custom track claims (name and slug). An alias
  // claimed by more than one custom track is ambiguous and is not migrated.
  const customAliases = new Map<string, Set<string>>();
  for (const t of tracks) {
    for (const key of new Set([t.name.toLowerCase(), slug(t.name)])) {
      if (builtinAliases.has(key)) continue;
      const owners = customAliases.get(key) ?? new Set<string>();
      owners.add(t.id);
      customAliases.set(key, owners);
    }
  }
  const byAlias = new Map<string, string>(builtinAliases);
  for (const [key, owners] of customAliases) {
    if (owners.size === 1) byAlias.set(key, owners.values().next().value as string);
  }
  const resolve = (key: string): string | null => {
    if (PRESETS.some((p) => p.id === key) || tracks.some((t) => t.id === key)) return null;
    return byAlias.get(key.toLowerCase()) ?? byAlias.get(slug(key)) ?? null;
  };

  let bestsMigrated = 0;
  const bests = loadBests();
  let bestsChanged = false;
  for (const [key, value] of Object.entries(bests)) {
    const target = resolve(key);
    if (!target) continue;
    if (!(target in bests) || value < bests[target]) bests[target] = value;
    delete bests[key];
    bestsChanged = true;
    bestsMigrated++;
  }
  if (bestsChanged) saveBests(bests);

  let ghostsMigrated = 0;
  const ghosts = loadGhosts();
  let ghostsChanged = false;
  for (const [key, frames] of Object.entries(ghosts)) {
    const target = resolve(key);
    if (!target) continue;
    if (!(target in ghosts)) ghosts[target] = frames;
    delete ghosts[key];
    ghostsChanged = true;
    ghostsMigrated++;
  }
  if (ghostsChanged) saveGhosts(ghosts);
  return { bestsMigrated, ghostsMigrated };
}

function slug(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, '-');
}

export const STORAGE_KEYS = KEYS;

/** Central validated write used by other persisted systems (e.g. championship). */
export function writeRaw(key: string, value: unknown): boolean {
  return write(key, value);
}

export function readRawJson<T>(key: string, fallback: T): T {
  return readRaw(key, fallback);
}
