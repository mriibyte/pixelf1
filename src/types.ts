export interface Pt {
  x: number;
  z: number;
}

import type { TyreCompound } from './car/tyres';

export type KerbStyle = 'redwhite' | 'bluewhite' | 'yellowblack';
export type ThemeId = 'daylight' | 'sunset' | 'night' | 'wet';
export type Difficulty = 'rookie' | 'pro' | 'ace';
export type ResId = '320x180' | '426x240' | '640x360';

export interface GraphicsSettings {
  res: ResId;
  crt: boolean;
  /** steering response multiplier, 0.4 = soft / 1.6 = sharp */
  steer: number;
}

export const DEFAULT_GRAPHICS: GraphicsSettings = { res: '426x240', crt: true, steer: 1 };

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
  builtin?: boolean;
  /** banking in degrees per auto-detected corner, in corner order */
  banking?: number[];
}

export interface TrackSettings {
  width: number;
  kerb: KerbStyle;
  laps: number;
  theme: ThemeId;
  tyre: TyreCompound;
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
}

export type GameMode = 'quick' | 'time' | 'championship';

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
