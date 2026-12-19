import type { TrackPath } from '../track/path';
import { formatTime } from '../core/format';
import { keyLabel } from '../core/keybinds';
import type { GameMode, Keybinds } from '../types';
import { Minimap, type MiniCar } from './minimap';
import { COMPOUND_ORDER, TYRES, type TyreCompound, type TyreSpec } from '../car/tyres';

export interface TimingRow {
  position: number;
  name: string;
  number: string;
  isPlayer: boolean;
  /** true time interval behind the car ahead, null for the leader or a lapped car */
  gap: number | null;
  lapped: number;
  lastLap: number | null;
  bestLap: number | null;
  sectorBest?: Array<number | null>;
  tyre: TyreCompound;
  stops: number;
  /** track-limit time penalty, in seconds */
  penalty: number;
  /** total time once the car has taken the flag; null while it is running */
  finishTime?: number | null;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) =>
    c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;',
  );
}

export interface HudState {
  mode: GameMode;
  sessionTimeRemaining: number;
  position: number;
  total: number;
  lap: number;
  totalLaps: number;
  lapTime: number;
  bestLap: number | null;
  lastLap: number | null;
  speed: number;
  gear: number;
  ers: number;
  boostActive: boolean;
  /** 0..1 slipstream strength */
  tow: number;
  /** 0..1 dirty-air wake strength */
  dirtyAir: number;
  tyre: TyreSpec;
  nextTyre: TyreSpec;
  tyreWe¶»§q«^