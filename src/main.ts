import './style.css';
// Load APEX visual overrides after the legacy stylesheet so the new layout wins.
import './ui/apex-overhaul';
import type {
  AudioSettings,
  ControllerSettings,
  Difficulty,
  GameMode,
  GraphicsSettings,
  Keybinds,
  LiveryConfig,
  RaceRules,
  SavedTrack,
  TrackDef,
  TrackSettings,
} from './types';
import { DEFAULT_SETTINGS, DIFFICULTY_LABEL, THEME_LABEL } from './types';
import { PixelRenderer } from './core/renderer';
import { getAudio } from './core/audio';
import { Input } from './core/input';
import { UI } from './ui/ui';
import { Hud } from './ui/hud';
import { GarageScene } from './game/garage';
import { Race, type RaceResult } from './game/race';
import { PRESETS } from './track/presets';
import {
  effectiveSettings,
  savedToTrackDef,
  trackDefToSaved,
} from './track/custom';
import {
  loadAudioSettings,
  loadBest,
  loadControllerSettings,
  loadDifficulty,
  loadGhost,
  loadGraphics,
  loadKeybinds,
  loadLivery,
  loadRaceRules,
  loadSavedTracks,
  loadSettings,
  migrateLegacyRecords,
  saveControllerSettings,
  saveDifficulty,
  saveGraphics,
  saveKeybinds,
  saveLivery,
  saveRaceRules,
  saveSavedTracks,
  saveSettings,
  setStorageErrorHandler,
  validateSavedTrack,
} from './core/storage';
import {
  applyRaceResult,
  createSeason,
  defaultCalendar,
  driverKey,
  loadChampionship,
  PLAYER_KEY,
  saveChampionship,
  sortedConstructors,
  sortedDrivers,
  syncPlayerIdentity,
  type ChampionshipState,
} from './game¶»§q«^