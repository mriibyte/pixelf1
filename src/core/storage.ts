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
const THEMES: ThemeId[] = ['daylight', 'sunset', 'night', 'wet'];
const DIFFICULTIES: Difficulty[] = ['rookie', 'pro', 'ace'];
const RESOLUTIONS: ResId[] = RES_ORDER;
const PATTERNS: PatternId[] = ['stripes', 'swoop', 'twotone', 'block'];
const TYRE_IDS: TyreCompound[] = ['soft', 'medium', 'hard', 'inter', 'wet'];

let storageErrorHandler: ((message: string) => void) | null = null;
let lastErrorAt = 0;

/** Let the app tell the player when a save fail¶»§q«^