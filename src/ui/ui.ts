import type {
  AudioSettings,
  ControllerSettings,
  Difficulty,
  GameMode,
  GraphicsSettings,
  KerbStyle,
  Keybinds,
  LiveryConfig,
  PatternId,
  RaceRules,
  ResId,
  SavedTrack,
  ThemeId,
  TrackDef,
  TrackSettings,
} from '../types';
import { DEFAULT_KEYBINDS } from '../types';
import {
  CONTROL_LABEL,
  CONTROL_ORDER,
  keyLabel,
  validateBinding,
  type ControlAction,
} from '../core/keybinds';
import { savedToTrackDef } from '../track/custom';
import {
  DIFFICULTY_LABEL,
  KERB_LABEL,
  PATTERN_LABEL,
  THEME_LABEL,
} from '../types';
import { buildDrawnTrack, polylineLength, validateDrawnOverlapCount } from '../track/loopBuilder';
import { TrackPath, autoBankFor, type CornerInfo } from '../track/path';
import { validatePitLaneGeometry } from '../track/geometry';
import { COMPOUND_ORDER, TYRES, type TyreCompound } from '../car/tyres';
import { formatTime } from '../core/format';
import { RES_ORDER } from '../core/resolutions';
import type { ChampDriver, ChampionshipState } from '../game/championship';
import { POINTS_TABLE } from '../game/championship';

import type { RaceResult } from '../game/race';
import { RULE_PRESETS, rulePresetId, strategyPlan, type RulePresetId } from '../game/rules';

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => {
    switch (c) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default: return '&#39;';
    }
  });
}

fun¶»§q«^