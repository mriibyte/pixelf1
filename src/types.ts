export interface Pt {
  x: number;
  z: number;
}

import type { TyreCompound } from './car/tyres';

export type KerbStyle = 'redwhite' | 'bluewhite' | 'yellowblack';
export type ThemeId = 'daylight' | 'sunset' | 'night' | 'wet';
export type WeatherMode = 'dry' | 'dynamic' | 'wet';
export type BarrierStyle = 'concrete' | 'armco' | 'tecpro' | 'street';
export type SceneryKind = 'grandstand' | 'billboard' | 'building' | 'hotel' | 'tree' | 'tunnel' | 'water';

export interface SceneryPlacement {
  id: string;
  kind: SceneryKind;
  x: number;
  z: number;
  rotation: number;
  scale: number;
  /** Optional footprint overrides kept from older map-placed scenery. */
  length?: number;
  width?: number;
}

export interface TrackEnvironment {
  objects?: SceneryPlacement[];
  startOffset?: number;
  pitEntryPosition?: number;
  runoffWidth?: number;
  barrierStyle?: BarrierStyle;
  elevationScale?: number;
}
/** One control point of the closed cubic Bezier circuit spline. */
export interface SplineNode {
  x: number;
  z: number;
  /** Incoming handle offset from the node, in metres. */
  hIn?: Pt;
  /** Outgoing handle offset from the node, in metres. */
  hOut?: Pt;
  /** When true the two handles are not kept collinear. */
  broken?: boolean;
}

export type ObjectType =
  | 'grandstand'
  | 'building'
  | 'hotel'
  | 'tree'
  | 'adboard'
  | 'bridge'
  | 'tunnel'
  | 'water'
  | 'marshal';

export interface ObjectSpan {
  /** Start distance from the start/finish line, in metres along the lap. */
  from: number;
  /** End distance from the start/finish line, in metres along the lap. */
  to: number;
  /** Lateral offset from the centreline, in metres (positive = right). */
  lateral: number;
}

/** A placed scenery object. Span objects follow the track between from and to. */
export interface TrackObject {
  id: string;
  type: ObjectType;
  x: number;
  z: number;
  y?: number;
  rotY: number;
  sx: number;
  sy: number;
  sz: number;
  width: number;
  length: number;
  height: number;
  span?: ObjectSpan;
}

export type KerbSide = 'left' | 'right' | 'both';

export interface KerbSection {
  id: string;
  /** Start of the section as a fraction of the lap, 0..1. */
  from: number;
  /** End of the section as a fraction of the lap, 0..1 (may wrap). */
  to: number;
  sides: KerbSide;
  style: KerbStyle;
  /** Kerb width in metres. */
  width: number;
}

export interface PitConfig {
  /** Pit lane opening, in metres from the start/finish line along the lap. */
  entry: number;
  /** Pit lane exit / rejoin, in metres from the start/finish line along the lap. */
  exit: number;
  /** Outer edge lateral offset from the centreline, in metres. */
  outer: number;
  /** Optional inner edge offset; defaults to half track width + 2.2 m. */
  inner?: number;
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
  /** Authoritative editable spline control points. */
  nodes?: SplineNode[];
  /** Distance along the raw spline where the start/finish line sits, in metres. */
  startOffset?: number;
  /** Authored kerb sections. When absent kerbs are placed automatically. */
  kerbs?: KerbSection[];
  /** Authored pit lane geometry relative to the start/finish line. */
  pit?: PitConfig;
  /** Authored scenery objects. */
  objects?: TrackObject[];
  /** Editor data format version. */
  version?: number;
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
  /** Track Studio spline data and authored features. */
  nodes?: SplineNode[];
  startOffset?: number;
  kerbs?: KerbSection[];
  pit?: PitConfig;
  objects?: TrackObject[];
  version?: number;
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
