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
  /** Player cars may reverse; AI cars never do. */
  allowReverse = true;
  /** Set when braking brought a forward car to rest; release brake to reverse. */
  private reverseReady = true;
  boostActive = false;
  draft = 0;
  dirtyAir = 0;
  readonly maxSpeed: number;
  readonly power: number;

  yawRate = 0;
  slipAngle = 0;
  damage = 0;
  /** 0..1 lateral load fraction of available grip (0 straight, 1 at limit). */
  lateralLoad = 0;
  /** 0..1 unused traction during throttle application. */
  wheelspin = 0;
  /** 0..1 brake demand above available braking grip. */
  locking = 0;

  private vLong = 0;
  private vLat = 0;
  private lastAx = 0;

  constructor(maxSpeed = 88, power = 27) {
    this.maxSpeed = maxSpeed;
    this.power = power;
  }

  reset(pos: THREE.Vector3, yaw: number): void {
    this.pos.copy(pos);
    this.yaw = yaw;
    this.vel.set(0, 0, 0);
    this.speed = 0;
    this.vLong = 0;
    this.vLat = 0;
    this.yawRate = 0;
    this.slipAngle = 0;
    this.lastAx = 0;
    this.steerSmooth = 0;
    this.gear = 1;
    this.wallImpact = 0;
    this.reverseReady = true;
    this.draft = 0;
    this.dirtyAir = 0;
    this.lateralLoad = 0;
    this.wheelspin = 0;
    this.locking = 0;
  }

  private syncBodyVelocity(): void {
    const nfx = Math.sin(this.yaw);
    const nfz = Math.cos(this.yaw);
    const nrx = Math.cos(this.yaw);
    const nrz = -Math.sin(this.yaw);
    this.vLong = this.vel.x * nfx + this.vel.z * nfz;
    this.vLat = this.vel.x * nrx + this.vel.z * nrz;
    this.speed = Math.hypot(this.vel.x, this.vel.z);
  }

  applyImpulse(dvx: number, dvz: number, rx = 0, rz = 0): void {
    this.vel.x += dvx;
    this.vel.z += dvz;
    this.yawRate += (rz * dvx * MASS - rx * dvz * MASS) / 1180;
    this.yawRate = THREE.MathUtils.clamp(this.yawRate, -3, 3);
    this.syncBodyVelocity();
  }

  addDamage(amount: number): void {
    this.damage = THREE.MathUtils.clamp(this.damage + amount, 0, 1);
  }

  limitSpeed(max: number): void {
    const v = Math.hypot(this.vel.x, this.vel.z);
    if (v <= max || v < 1e-4) return;
    const k = Math.max(0, max) / v;
    this.vel.x *= k;
    this.vel.z *= k;
    this.syncBodyVelocity();
  }

  halt(): void {
    this.vel.set(0, 0, 0);
    this.yawRate = 0;
    this.syncBodyVelocity();
  }

  step(input: DriveInput, surface: SurfaceInfo, dt: number): PhysicsEvents {
    this.syncBodyVelocity();

    const events: PhysicsEvents = {
      wall: false,
      kerb: surface.onKerb,
      offTrack: !surface.onTrack,
      boostActive: false,
      slide: 0,
    };

    this.steerSmooth += (input.steer - this.steerSmooth) * Math.min(1, dt * 14);

    const speed = this.speed;
    const offTrack = !surface.onTrack;

    // Energy recovery now matches a 6–8 second deployment window.
    const boosting = input.ers && this.boost > 0.02 && input.throttle > 0.1;
    events.boostActive = boosting;
    this.boostActive = boosting;
    this.boost = advanceERS(this.boost, { deploy: input.ers, throttle: input.throttle, brake: input.brake, speed }, dt);

    const grip = Math.max(0.3, surface.grip * (1 - 0.16 * this.damage) * (offTrack ? 0.85 : 1));

    // steering lock tightens with speed
    const steerAngle = this.steerSmooth * steeringLock(speed);

    // longitudinal demand
    const top = this.topSpeed;
    const driveFall = Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(this.vLong) / Math.max(8, top)), 2));
    const rawDriveForce = input.throttle * MASS * this.power * driveFall * (boosting ? 1.5 : 1);
    // traction limit
    const tractionCap = grip * MASS * GRAVITY * 1.0;
    this.wheelspin =
      input.throttle > 0.05 && tractionCap > 0
        ? THREE.MathUtils.clamp((rawDriveForce - tractionCap) / tractionCap, 0, 1)
        : 0;
    let driveForce = Math.min(rawDriveForce, tractionCap);

    let brakeForce = 0;
    const braking = input.brake > 0;
    if (braking) {
      const maxBrake = maxBrakingDeceleration(grip);
      const demand = input.brake * BRAKE_DECEL;
      this.locking =
        speed > 2 && demand > maxBrake
          ? THREE.MathUtils.clamp((demand - maxBrake) / Math.max(1, maxBrake), 0, 1)
          : 0;
      brakeForce = Math.min(input.brake * MASS * BRAKE_DECEL, MASS * maxBrake);
    } else {
      this.locking = 0;
    }
    // Reverse is a separate, gentle gear (~6 m/s²) that only engages from
    // standstill with a fresh brake press, or continues while already reversing.
    const wantsReverse = input.throttle < 0.05 && input.brake > 0.5;
    if (!braking || input.throttle >= 0.05) this.reverseReady = true;
    else if (this.vLong > 0.05) this.reverseReady = false;
    const reversing =
      this.allowReverse &&
      wantsReverse &&
      (this.vLong < -0.05 || (Math.abs(this.vLong) <= 0.05 && this.reverseReady));
    if (reversing) brakeForce = 0;

    const dir = Math.abs(this.vLong) < 0.15 ? 0 : Math.sign(this.vLong);
    const drag = 0.4 * this.vLong * Math.abs(this.vLong) + 2.0 * this.vLong;
    const rolling = input.throttle < 0.1 && input.brake < 0.1 ? dir * MASS * 1.2 : dir * MASS * 0.3;
    const surfaceDrag = offTrack ? dir * MASS * (surface.onGravel ? 1.6 : 1.0) : 0;

    const fx = driveForce - Math.sign(this.vLong || 1) * Math.abs(brakeForce) - drag - rolling - surfaceDrag;
    // Ordinary braking opposes motion and stops at zero; it never flips into reverse.
    let ax = fx / MASS;
    if (input.brake > 0 && !reversing) {
      const maxBrake = maxBrakingDeceleration(grip) * input.brake;
      if (this.vLong > 0) ax = Math.min(ax, -maxBrake);
      else if (this.vLong < 0) ax = Math.max(ax, maxBrake);
      else ax = 0;
    }
    if (reversing) ax = -input.brake * 6;

    // handbrake
    if (input.handbrake && speed > 3) {
      this.vLong *= 0.995;
      ax -= 0.5;
    }

    // desired yaw rate (kinematic bicycle)
    const desiredYaw = (this.vLong / WHEELBASE) * Math.tan(steerAngle);
    // grip limit on lateral accel
    const latAccel = Math.abs(this.vLong * desiredYaw);
    const maxLat = maxLateralAcceleration(grip, this.damage);
    let desiredLimited = desiredYaw;
    if (latAccel > maxLat && Math.abs(this.vLong) > 0.5) {
      desiredLimited = Math.sign(desiredYaw) * (maxLat / Math.abs(this.vLong));
    }
    // blend + damping
    this.yawRate += (desiredLimited - this.yawRate) * Math.min(1, dt * 8);
    this.yawRate -= this.yawRate * 0.5 * dt;
    this.yawRate = THREE.MathUtils.clamp(this.yawRate, -2.6, 2.6);

    // integrate longitudinal
    const prevLong = this.vLong;
    this.vLong += ax * dt;
    if (!reversing) {
      if (prevLong > 0 && this.vLong < 0) this.vLong = 0;
      else if (prevLong < 0 && this.vLong > 0) this.vLong = 0;
    }
    this.vLong = THREE.MathUtils.clamp(this.vLong, -REVERSE_MAX, top);
    // damp side velocity
    this.vLat *= Math.max(0, 1 - 1.8 * dt);
    this.vLat = THREE.MathUtils.clamp(this.vLat, -6, 6);

    this.yaw += this.yawRate * dt;
    this.slipAngle = Math.atan2(this.vLat, Math.abs(this.vLong) + 0.6);
    const latLimit = maxLateralAcceleration(grip, this.damage);
    this.lateralLoad =
      latLimit > 0.01
        ? THREE.MathUtils.clamp(Math.abs(this.vLong * this.yawRate) / latLimit, 0, 1.2)
        : 0;

    const nfx = Math.sin(this.yaw);
    const nfz = Math.cos(this.yaw);
    const nrx = Math.cos(this.yaw);
    const nrz = -Math.sin(this.yaw);
    this.vel.set(
      nfx * this.vLong + nrx * this.vLat,
      0,
      nfz * this.vLong + nrz * this.vLat,
    );
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    this.wheelDistance += this.speed * dt;
    this.wallImpact = Math.max(0, this.wallImpact - dt * 3);

    const gearSpan = this.maxSpeed / 8;
    this.gear = this.speed < 0.8 ? 1 : Math.min(8, Math.floor(this.speed / gearSpan) + 1);

    // slide metric
    const slide = Math.min(1, Math.abs(this.yawRate) / 2.6 + Math.abs(this.vLat) / 6);
    events.slide = slide;

    return events;
  }

  get topSpeed(): number {
    return (
      this.maxSpeed *
      (this.boostActive ? 1.13 : 1) *
      (1 + 0.055 * this.draft) *
      (1 - 0.02 * this.dirtyAir) *
      (1 - 0.12 * this.damage)
    );
  }

  get forward(): THREE.Vector3 {
    FORWARD.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    return FORWARD;
  }
}

const FORWARD = new THREE.Vector3();
