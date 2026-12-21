export interface Pt {
  x: number;
  z: number;
}

import type { TyreCompound } from './car/tyres';

export type KerbStyle = 'redwhite' | 'bluewhite' | 'yellowblack';
export type ThemeId = 'daylight' | 'sunset' | 'night' | 'wet';
export type WeatherMode = 'dry' | 'dynamic' | 'wet';
export type BarrierStyle = 'concrete' | 'armco' | 'tecpro' | 'street';
export type SceneryKind = 'grandstand' | 'billboard' | 'building' | 'hotel' | 'tree' | 'tunnel' | 'bridge' | 'water';

export interface SceneryPlacement {
  id: string;
  kind: SceneryKind;
  x: number;
  z: number;
  rotation: number;
  scale: number;
  /** Length of a continuous scenery span such as a tunnel or bridge, in metres. */
  length?: number;
  /** Width of a scenery span, in metres. */
  width?: number;
}

export interface TrackEnvironment {
  objects?: SceneryPlacement[];
  startOffset?: number;
  pitEntryPosition?: number;
  runoffWidth?: number;
  barrierStyle?: BarrierStyle;
  elevationScale?: number;
  /** Authored kerb spans along the lap (normalised progress, 0..1). Side 0 means both sides. */
  kerbSegments?: Array<{ start: number; end: number; side: -1 | 0 | 1 }>;
}
export type Difficulty = 'rookie' | 'pro' | 'ace';
export type ResId = '640x360' | '800x450' | '960x540' | '1280x720';

export interface GraphicsSettings {
  res: ResId;
  crt: boolean;
  /** steering response multiplier, 0.4 = soft / 1.6 = sharp */
  steer: number;
  /** optional path-following steering correction; never applies automatic braking */
  steerAssist: 'off' | 'light' | 'high';
}

export const DEFAULT_GRAPHICS: GraphicsSettings = { res: '640x360', crt: true, steer: 1, steerAssist: 'light' };


export interface RaceRules {
  /** award time penalties for running wide / cutting the circuit */
  penalties: boolean;
  /** car-to-car collision response */
  collisions: boolean;
}

export const DEFAULT_RACE_RULES: RaceRules = { penalties: true, collisions: true };
export type PatternId = 'stripes' | 'swoop' | 'twotone' | 'block';

export interface TrackDef {
  id: string;
  name: string;
  points: Pt[];
  elevation: number;
  /** Optional lap elevation profile in metres, sampled evenly around the lap. */
  elevationProfile?: number[];
  builtin?: boolean;
  /** banking in degrees per auto-detected corner, in corner order */
  banking?: number[];
  /** per-track width override (metres); falls back to global settings */
  width?: number;
  /** per-track kerb override; falls back to global settings */
  kerb?: KerbStyle;
  environment?: TrackEnvironment;
}

export interface TrackSettings {
  width: number;
  kerb: KerbStyle;
  laps: number;
  theme: ThemeId;
  tyre: TyreCompound;
  /** player starting grid slot, 1 (pole) to 10 (last); ignored in time trial */
  grid?: number;
  weatherMode?: WeatherMode;
  barrierStyle?: BarrierStyle;
  runoffWidth?: number;
}

export interface LiveryConfig {
  teamName: string;
  driverName: string;
  number: string;
  primary: string;
  secondary: string;
  accent: string;
  pattern: PatternId;
}

export interface SavedTrack {
  id: string;
  name: string;
  points: Pt[];
  width: number;
  kerb: KerbStyle;
  updated: number;
  banking?: number[];
  elevation?: number;
  elevationProfile?: number[];
  theme?: ThemeId;
  environment?: TrackEnvironment;
}

export interface AudioSettings {
  master: number;
  engine: number;
  environment: number;
  effects: number;
  muted: boolean;
}

export const DEFAULT_AUDIO: AudioSettings = {
  master: 0.8,
  engine: 0.8,
  environment: 0.7,
  effects: 0.8,
  muted: false,
};

export interface ControllerSettings {
  enabled: boolean;
  /** analog stick deadzone, 0..0.5 */
  deadzone: number;
  /** analog steering sensitivity, 0.3..2 */
  sensitivity: number;
}

export const DEFAULT_CONTROLLER: ControllerSettings = {
  enabled: true,
  deadzone: 0.14,
  sensitivity: 1,
};

export type GameMode = 'quick' | 'time' | 'championship' | 'practice' | 'qualifying';

export interface Keybinds {
  throttle: string;
  brake: string;
  left: string;
  right: string;
  handbrake: string;
  ers: string;
}

export const DEFAULT_KEYBINDS: Keybinds = {
  throttle: 'KeyW',
  brake: 'KeyS',
  left: 'KeyA',
  right: 'KeyD',
  handbrake: 'ShiftLeft',
  ers: 'Space',
};

export const DEFAULT_LIVERY: LiveryConfig = {
  teamName: 'Pixel Racing',
  driverName: 'YOU',
  number: '07',
  primary: '#e63b2e',
  secondary: '#101018',
  accent: '#ffd447',
  pattern: 'stripes',
};

export const DEFAULT_SETTINGS: TrackSettings = {
  width: 18,
  kerb: 'redwhite',
  laps: 3,
  theme: 'daylight',
  tyre: 'medium',
  grid: 10,
  weatherMode: 'dynamic',
  barrierStyle: 'armco',
  runoffWidth: 6,
};

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  rookie: 'ROOKIE',
  pro: 'PRO',
  ace: 'ACE',
};

export const THEME_LABEL: Record<ThemeId, string> = {
  daylight: 'DAYLIGHT GP',
  sunset: 'SUNSET DESERT',
  night: 'NIGHT STREET',
  wet: 'WET RAIN',
};

export const KERB_LABEL: Record<KerbStyle, string> = {
  redwhite: 'RED / WHITE',
  bluewhite: 'BLUE / WHITE',
  yellowblack: 'YELLOW / BLACK',
};

export const PATTERN_LABEL: Record<PatternId, string> = {
  stripes: 'CLASSIC STRIPES',
  swoop: 'SIDEPOD SWOOP',
  twotone: 'TWO-TONE SPLIT',
  block: 'RETRO BLOCK',
};
