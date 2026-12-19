import * as THREE from 'three';
import { advanceERS } from './ers';
import type { SurfaceInfo } from './surface';

export interface DriveInput {
  throttle: number;
  brake: number;
  steer: number;
  ers: boolean;
  handbrake: boolean;
}

export interface PhysicsEvents {
  wall: boolean;
  kerb: boolean;
  offTrack: boolean;
  boostActive: boolean;
  slide: number;
}

const MASS = 780;
const WHEELBASE = 3.55;
const GRAVITY = 9.81;
const BASE_MU = 1.8;
const REVERSE_MAX = 12;
const BRAKE_DECEL = 28;

/** Actual tyre-limited straight-line deceleration available to the physics step. */
export function maxBrakingDeceleration(grip: number): number {
  return Math.min(BRAKE_DECEL, Math.max(0.1, grip * GRAVITY * 0.9));
}

/** Lateral acceleration limit shared by the physics and AI corner planner. */
export function maxLateralAcceleration(grip: number, damage = 0): number {
  const damageFactor = 1 - 0.1 * THREE.MathUtils.clamp(damage, 0, 1);
  return Math.max(0, grip * GRAVITY * 5.2 * damageFactor);
}

/** Steering lock fades more gently with speed to keep slow hairpins playable. */
export function steeringLock(speed: number): number {
  return 0.72 / (1 + Math.max(0, speed) * 0.015);
}

export class CarPhysics {
  readonly pos = new THREE.Vector3();
  readonly vel = new THREE.Vector3();
  yaw = 0;
  speed = 0;
  steerSmooth = 0;
  boost = 1;
  gear = 1;
  wheelDistance = 0;
  wallImpact = 0;
  boostActive = false;
  draft = 0;
  dirtyAir = 0;
  readonly maxSpeed: number;
  readonl¶»§q«^