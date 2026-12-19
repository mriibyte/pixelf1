import * as THREE from 'three';
import { DEFAULT_LIVERY, type Difficulty, type GameMode, type LiveryConfig, type TrackDef, type TrackSettings } from '../types';
import type { GhostFrame } from '../core/storage';
import { saveBest, saveGhost } from '../core/storage';
import { createReferenceGhostFrames } from './ghost';
import { THEMES, createRain, skyGradient, type RainSystem, type ThemeConfig } from '../core/environment';
import { buildCircuit, type BuiltCircuit } from '../track/geometry';
import { gridSlots, type GridSlot } from '../track/grid';
import {
  boxDistance,
  inPitWall,
  inPitWindow,
  PIT_BOX_RADIUS,
  PIT_LIMIT,
  PIT_SERVICE_TIME,
  pitBay,
} from '../track/pit';
import { pitGuidance, type PitGuidance, type PitPhase } from './pitStop';
import { wrapAngle, type TrackPath } from '../track/path';
import { CarPhysics, type DriveInput, type PhysicsEvents } from '../car/physics';
import { advanceERS } from '../car/ers';
import { applySteerAssist, type SteerAssistLevel } from './steerAssist';
import { createCarVisual, type CarVisual } from '../car/model';
import { makeSurfaceResolver, type SurfaceInfo, type SurfaceResolver } from '../car/surface';
import {
  TYRES,
  advanceTyreTemperature,
  advanceTyreWear,
  tyreGrip,
  tyreTemperatureTarget,
  tyreTopSpeed,
  tyreWeatherGrip,
  type TyreCompound,
  type TyreWearInputs,
} from '../car/tyres';
import { getAudio } from '../core/audio';
import { CameraRig } from './camera';
import { AIDriver, aiRaceMaxSpeed, aiSkil¶»§q«^