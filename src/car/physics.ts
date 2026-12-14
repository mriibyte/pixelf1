import * as THREE from 'three';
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
  /** 0..1, how far the tyres are beyond their grip limit this step */
  slide: number;
}

/** Car mass, wheelbase and inertia, in SI units. */
const MASS = 780;
const WHEELBASE = 3.55;
const CG_FRONT = 1.62;
const CG_REAR = WHEELBASE - CG_FRONT;
const INERTIA = 1180;
const GRAVITY = 9.81;
/** Peak friction coefficient of the tyre on dry asphalt. */
const BASE_MU = 1.8;
const FRONT_STIFF = 64000;
const REAR_STIFF = 80000;
const REVERSE_MAX = 12;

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
  /** 0..1 slipstream strength, set by the race each step */
  draft = 0;
  /** 0..1 dirty-air strength, set by the race each step */
  dirtyAir = 0;
  readonly maxSpeed: number;
  readonly power: number;

  /** Angular velocity about the vertical axis, rad/s (positive turns right). */
  yawRate = 0;
  /** Chassis sideslip angle, rad. */
  slipAngle = 0;
  /** 0..1 accumulated damage; heavy damage costs grip and top speed. */
  damage = 0;

  private vLong = 0;
  private vLat = 0;
  private lastAx = 0;
  /** 0..1 share of the rear tyres' grip used for cornering last step */
  private rearLatUse = 0;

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
    this.rearLatUse = 0;
    this.steerSmooth = 0;
    this.gear = 1;
    this.wallImpact = 0;
    this.draft = 0;
    this.dirtyAir = 0;
  }

  /** Rebuild the body-frame velocities after an external impulse. */
  private syncBodyVelocity(): void {
    const nfx = Math.sin(this.yaw);
    const nfz = Math.cos(this.yaw);
    const nrx = Math.cos(this.yaw);
    const nrz = -Math.sin(this.yaw);
    this.vLong = this.vel.x * nfx + this.vel.z * nfz;
    this.vLat = this.vel.x * nrx + this.vel.z * nrz;
    this.speed = Math.hypot(this.vel.x, this.vel.z);
  }

  /**
   * Impulse in world space applied at a point offset from the centre of mass.
   * The offset is what makes a hit on the rear quarter spin a car, while a
   * square hit on the side pushes it sideways instead.
   */
  applyImpulse(dvx: number, dvz: number, rx = 0, rz = 0): void {
    this.vel.x += dvx;
    this.vel.z += dvz;
    this.yawRate += (rz * dvx * MASS - rx * dvz * MASS) / INERTIA;
    this.yawRate = THREE.MathUtils.clamp(this.yawRate, -2.6, 2.6);
    this.syncBodyVelocity();
  }

  addDamage(amount: number): void {
    this.damage = THREE.MathUtils.clamp(this.damage + amount, 0, 1);
  }

  /**
   * Hard speed limit that keeps the body-frame velocity in sync. Anything
   * outside the physics (pit limiter, race control, barriers) must slow the
   * car through this or by writing `vel`; step() re-reads `vel` every frame.
   */
  limitSpeed(max: number): void {
    const v = Math.hypot(this.vel.x, this.vel.z);
    if (v <= max || v < 1e-4) return;
    const k = Math.max(0, max) / v;
    this.vel.x *= k;
    this.vel.z *= k;
    this.syncBodyVelocity();
  }

  /** Bring the car to a dead stop (pit box, suspension). */
  halt(): void {
    this.vel.set(0, 0, 0);
    this.yawRate = 0;
    this.syncBodyVelocity();
  }

  step(input: DriveInput, surface: SurfaceInfo, dt: number): PhysicsEvents {
    // The race edits `vel` directly (barriers, pit limiter, safety-car queue,
    // red flag). Re-derive the body-frame velocity from it first, otherwise
    // those edits are silently overwritten by the stale internal state.
    this.syncBodyVelocity();

    const events: PhysicsEvents = {
      wall: false,
      kerb: surface.onKerb,
      offTrack: !surface.onTrack,
      boostActive: false,
      slide: 0,
    };

    this.steerSmooth += (input.steer - this.steerSmooth) * Math.min(1, dt * 16);

    const speed = this.speed;
    const offTrack = !surface.onTrack;

    // ---- energy recovery ------------------------------------------------
    const boosting = input.ers && this.boost > 0.02 && input.throttle > 0.1;
    events.boostActive = boosting;
    this.boostActive = boosting;
    if (boosting) {
      this.boost = Math.max(0, this.boost - 0.34 * dt);
    } else {
      const harvest =
        input.brake > 0 && speed > 6
          ? 0.13
          : input.throttle < 0.2
            ? 0.06
            : 0.012;
      this.boost = Math.min(1, this.boost + harvest * dt);
    }

    // ---- banking --------------------------------------------------------
    // `d` is +1 when the car's right points downhill on the banked road.
    const bank = surface.bankAngle || 0;
    const sinB = Math.sin(bank);
    const cosB = Math.cos(bank);
    const carRx = Math.cos(this.yaw);
    const carRz = -Math.sin(this.yaw);
    const d = -(carRx * (surface.rightX ?? 0) + carRz * (surface.rightZ ?? 0));

    // ---- grip and axle loads -------------------------------------------
    const gripBase = BASE_MU * surface.grip * (1 - 0.16 * this.damage);
    // aero load grows with the square of speed; dirty air robs mostly the
    // front wing, so following closely through a corner pushes the nose wide
    const aero = 2.1 * speed * speed;
    const frontAeroLoss = aero * (CG_REAR / WHEELBASE) * 0.32 * this.dirtyAir;
    // a banked corner presses the car into the road when turning toward the
    // low side, and gravity has a little less to push straight down with
    const bankLoad = MASS * (GRAVITY * (cosB - 1) + this.vLong * this.yawRate * sinB * d);
    const load = Math.max(MASS * GRAVITY * 0.4, MASS * GRAVITY + aero + bankLoad - frontAeroLoss);
    // longitudinal weight transfer, taken from the previous step's accel
    let fzFront = (load + frontAeroLoss) * (CG_REAR / WHEELBASE) - frontAeroLoss - MASS * this.lastAx * 0.3;
    fzFront = THREE.MathUtils.clamp(fzFront, load * 0.18, load * 0.72);
    const fzRear = load - fzFront;

    // ---- steering: lock tightens as speed rises -------------------------
    const lock = 0.45 / (1 + speed * 0.045);
    const steerAngle = this.steerSmooth * lock * (offTrack ? 1.1 : 1);

    // ---- tyre slip angles ----------------------------------------------
    const denom = Math.max(3, Math.abs(this.vLong));
    const alphaF =
      Math.atan2(this.vLat + this.yawRate * CG_FRONT, denom) - steerAngle;
    const alphaR = Math.atan2(this.vLat - this.yawRate * CG_REAR, denom);
    this.slipAngle = Math.atan2(this.vLat, Math.abs(this.vLong) + 0.6);

    const handbrake = input.handbrake && speed > 3;
    // flooring a rear-drive car at low speed unloads the rear tyres
    const wheelspin = THREE.MathUtils.clamp(
      input.throttle * (1 - Math.min(1, speed / 30)) * 0.3,
      0,
      0.3,
    );
    const rearGrip =
      gripBase *
      (1 - wheelspin) *
      (handbrake ? 0.3 : 1) *
      (offTrack ? 0.92 : 1);
    const frontMax = gripBase * fzFront;
    const rearMax = rearGrip * fzRear;

    // ---- longitudinal demand (decided before cornering so both share the
    // ---- same friction circle) -----------------------------------------
    const top = this.topSpeed;
    const driveFall = Math.max(
      0,
      1 - Math.pow(Math.min(1, Math.abs(this.vLong) / Math.max(8, top)), 2),
    );
    let driveForce =
      input.throttle * MASS * this.power * driveFall * (this.boostActive ? 1.5 : 1);
    // power out of a corner is limited by what the rear had left last step
    const tractionCap =
      rearMax * Math.sqrt(Math.max(0.08, 1 - 0.72 * this.rearLatUse * this.rearLatUse));
    driveForce = Math.min(driveForce, tractionCap);
    if (this.vLong < -0.5) driveForce = 0;

    // brakes split with the axle load (more on the nose under braking), each
    // axle limited to its own grip so a hard stop cannot exceed the tyres
    let brakeF = 0;
    let brakeR = 0;
    if (input.brake > 0) {
      const wanted = input.brake * MASS * 28;
      const share = fzFront / Math.max(1, load);
      brakeF = Math.min(wanted * share, frontMax * 0.96);
      brakeR = Math.min(wanted * (1 - share), rearMax * 0.96);
    }
    const bsign = this.vLong >= -0.2 ? -1 : 1;

    // ---- combined slip: braking or driving leaves less for cornering ----
    const circle = (max: number, fx: number): number =>
      Math.sqrt(Math.max(0.0625 * max * max, max * max - 0.85 * fx * fx));
    const latMaxF = circle(frontMax, brakeF);
    const latMaxR = circle(rearMax, brakeR + driveForce);

    const fyFront = tyreLateral(alphaF, FRONT_STIFF, latMaxF);
    const fyRear = tyreLateral(alphaR, REAR_STIFF, latMaxR);
    this.rearLatUse = Math.min(1, Math.abs(fyRear) / Math.max(1, rearMax));

    const dir = Math.abs(this.vLong) < 0.15 ? 0 : Math.sign(this.vLong);
    // a tow cuts drag; the top-speed gain itself lives in `topSpeed`
    const drag =
      (0.42 * this.vLong * Math.abs(this.vLong) + 2.4 * this.vLong) * (1 - 0.3 * this.draft);
    const rolling =
      input.throttle < 0.1 && input.brake < 0.1
        ? dir * MASS * 1.5
        : dir * MASS * 0.35;
    // gravel scrubs speed but must never exceed what the tyres can put down,
    // or a car that runs wide can never drive out again
    const surfaceDrag = offTrack ? dir * MASS * (surface.onGravel ? 1.35 : 0.9) : 0;
    const fx = driveForce + bsign * (brakeF + brakeR) - drag - rolling - surfaceDrag;

    // ---- integrate the bicycle model ------------------------------------
    const ax = (fx - fyFront * Math.sin(steerAngle)) / MASS;
    // banking: the slope's in-plane gravity pulls the car toward the low side
    const ay = (fyFront * Math.cos(steerAngle) + fyRear) / MASS + GRAVITY * sinB * d;
    let yawAcc =
      (CG_FRONT * fyFront * Math.cos(steerAngle) - CG_REAR * fyRear) / INERTIA;
    // tyre relaxation: a light stabilising term only. The lateral forces
    // already damp yaw, and a large artificial damper would steal the front
    // axle's yaw moment and make every car understeer off the circuit.
    yawAcc -= this.yawRate * 0.9;
    this.lastAx += (ax - this.lastAx) * Math.min(1, dt * 10);

    // body-frame equations of motion (rotating reference frame)
    this.vLong += (ax + this.yawRate * this.vLat) * dt;
    this.vLat += (ay - this.yawRate * this.vLong) * dt;
    this.yawRate = THREE.MathUtils.clamp(this.yawRate + yawAcc * dt, -2.4, 2.4);
    this.yaw += this.yawRate * dt;

    // below walking pace the slip model is ill-conditioned, so blend in a
    // kinematic steer so the car can still turn out of a gravel trap
    if (speed < 3.5 && Math.abs(this.vLong) > 0.05) {
      const kin = (this.vLong / WHEELBASE) * Math.tan(steerAngle) * (offTrack ? 0.8 : 1);
      const k = 1 - speed / 3.5;
      this.yawRate += (kin - this.yawRate) * Math.min(1, k * dt * 12);
    }

    if (Math.abs(this.vLong) < 0.25 && input.throttle < 0.05) {
      this.vLong = 0;
      this.vLat *= 0.5;
    }
    this.vLong = THREE.MathUtils.clamp(this.vLong, -REVERSE_MAX, this.maxSpeed * 1.2);
    this.vLat = THREE.MathUtils.clamp(this.vLat, -26, 26);

    events.slide = Math.min(1, Math.abs(this.vLat) / 6 + Math.abs(this.slipAngle) * 1.4);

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
    this.gear =
      this.speed < 0.8 ? 1 : Math.min(8, Math.floor(this.speed / gearSpan) + 1);

    return events;
  }

  /** Straight-line top speed currently available, boost and draft included,
   *  before surface penalties. Caps added by the race should scale from this. */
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

/** Pacejka-style shape factor: above 1 the force falls away past the peak. */
const TYRE_SHAPE = 1.45;
/** atan argument at which sin(C * atan(x)) peaks for TYRE_SHAPE. */
const TYRE_PEAK_X = Math.tan(Math.PI / (2 * TYRE_SHAPE));

/**
 * Lateral tyre force for a slip angle. Peak grip is unchanged from the old
 * clamp, but the force builds progressively and then drops ~10-20% once the
 * tyre is pushed well past its limit, so a slide has to be caught rather than
 * riding a flat ceiling. The peak sits at ~1.8x the old saturation angle.
 */
function tyreLateral(alpha: number, stiffness: number, peak: number): number {
  if (peak <= 1) return 0;
  const slipAtPeak = (2.6 * peak) / stiffness;
  const b = TYRE_PEAK_X / slipAtPeak;
  return -peak * Math.sin(TYRE_SHAPE * Math.atan(b * alpha));
}
