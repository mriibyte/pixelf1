export interface Pt {
  x: number;
  z: number;
}

import type { TyreCompound } from './car/tyres';

export type KerbStyle = 'redwhite' | 'bluewhite' | 'yellowblack';
export type ThemeId = 'daylight' | 'sunset' | 'night' | 'wet';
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
  /** pe¶»§q«^