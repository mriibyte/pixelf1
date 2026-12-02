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
}

const FORWARD = new THREE.Vector3();
const REVERSE_MAX = 15;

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

  constructor(maxSpeed = 88, power = 27) {
    this.maxSpeed = maxSpeed;
    this.power = power;
  }

  reset(pos: THREE.Vector3, yaw: number): void {
    this.pos.copy(pos);
    this.yaw = yaw;
    this.vel.set(0, 0, 0);
    this.speed = 0;
    this.steerSmooth = 0;
    this.gear = 1;
    this.wallImpact = 0;
    this.draft = 0;
    this.dirtyAir = 0;
  }

  step(input: DriveInput, surface: SurfaceInfo, dt: number): PhysicsEvents {
    const events: PhysicsEvents = {
      wall: false,
      kerb: surface.onKerb,
      offTrack: !surface.onTrack,
      boostActive: false,
    };

    this.steerSmooth += (input.steer - this.steerSmooth) * Math.min(1, dt * 14);

    const fx = Math.sin(this.yaw);
    const fz = Math.cos(this.yaw);
    const rx = Math.cos(this.yaw);
    const rz = -Math.sin(this.yaw);

    let sf = this.vel.x * fx + this.vel.z * fz;
    let sr = this.vel.x * rx + this.vel.z * rz;
    const speedAbs = Math.abs(sf);
    const handbrake = input.handbrake && speedAbs > 3;

    // steering works from a crawl so the car can always turn out of a wall,
    // tapers a little at top speed, looser with handbrake
    const authority =
      Math.min(1, speedAbs / 0.8) *
      Math.min(1, 0.32 + speedAbs / 5) *
      (1 - 0.5 * Math.min(1, speedAbs / this.maxSpeed));
    // dirty air strips front downforce, so the car understeers in the wake
    const downforce =
      (1 + Math.min(1.5, (speedAbs * speedAbs) / 4200)) * (1 - 0.22 * this.dirtyAir);
    const turnRate =
      1.45 * authority * (0.85 + 0.15 * downforce) * (handbrake ? 1.45 : 1);
    this.yaw += this.steerSmooth * turnRate * dt * (sf < -0.4 ? -1 : 1);

    // recompute axes after yaw change
    const nfx = Math.sin(this.yaw);
    const nfz = Math.cos(this.yaw);
    const nrx = Math.cos(this.yaw);
    const nrz = -Math.sin(this.yaw);
    sf = this.vel.x * nfx + this.vel.z * nfz;
    sr = this.vel.x * nrx + this.vel.z * nrz;

    const boosting = input.ers && this.boost > 0.02 && input.throttle > 0.1;
    events.boostActive = boosting;
    this.boostActive = boosting;
    if (boosting) {
      // ~2.8s of full deployment
      this.boost = Math.max(0, this.boost - 0.36 * dt);
    } else {
      // MGU-K harvest: most of it under braking, a trickle while coasting,
      // almost nothing at full power. It used to refill almost instantly.
      const harvest =
        input.brake > 0 && speedAbs > 6
          ? 0.125
          : input.throttle < 0.2
            ? 0.058
            : 0.014;
      this.boost = Math.min(1, this.boost + harvest * dt);
    }

    const offTrack = !surface.onTrack;
    const maxV =
      this.topSpeed * (offTrack ? 0.52 : 1) * (surface.onKerb ? 0.97 : 1);

    let accel = 0;
    if (input.throttle > 0) {
      const ratio = Math.min(1, Math.max(0, Math.abs(sf) / maxV));
      accel += this.power * (1 - Math.pow(ratio, 1.5)) * input.throttle * (boosting ? 1.55 : 1);
    }
    if (input.brake > 0) {
      if (sf > 0.5) accel -= 40 * input.brake;
      else accel -= 11 * input.brake;
    }
    if (handbrake) accel -= Math.sign(sf) * 7;
    // a car tucked into another's wake punches a smaller hole in the air
    accel -= sf * (0.045 - 0.014 * this.draft) + Math.sign(sf) * sf * sf * 0.00035 * (1 - 0.25 * this.draft);
    // engine braking/rolling resistance eases the car to a stop when idle
    if (input.throttle === 0 && input.brake === 0 && Math.abs(sf) > 0.05) {
      accel -= Math.sign(sf) * 2.2;
    }
    if (offTrack) accel -= Math.sign(sf) * (surface.onGravel ? 9 : 4.5);

    sf += accel * dt;
    if (sf < -REVERSE_MAX) sf = -REVERSE_MAX;

    // lateral grip (downforce + surface) pulls sideways velocity away.
    // Lower than it used to be, and flooring it at low speed unloads the rear:
    // the car now slides and needs a lift, instead of sticking like a rail.
    const powerSlip = input.throttle > 0.6 && speedAbs < 34 ? 0.86 : 1;
    const latGrip = 3.9 * surface.grip * downforce * powerSlip * (handbrake ? 0.22 : 1);
    // The bank rises toward the path's right edge, opposite the car-local
    // right axis when it is aligned with the racing line. Gravity therefore
    // contributes a signed inward/outward lateral acceleration here.
    if (surface.onTrack || surface.onKerb) {
      sr += 9.81 * Math.sin(surface.bankAngle) * dt;
    }
    sr *= Math.max(0, 1 - latGrip * dt);
    sr = THREE.MathUtils.clamp(sr, -30, 30);

    this.vel.set(nfx * sf + nrx * sr, 0, nfz * sf + nrz * sr);
    this.speed = Math.hypot(this.vel.x, this.vel.z);
    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    this.wheelDistance += this.speed * dt;
    this.wallImpact = Math.max(0, this.wallImpact - dt * 3);

    const gearSpan = this.maxSpeed / 8;
    this.gear = this.speed < 0.8 ? 1 : Math.min(8, Math.floor(this.speed / gearSpan) + 1);

    return events;
  }

  /** Straight-line top speed currently available, boost and draft included,
   *  before surface penalties. Caps added by the race should scale from this. */
  get topSpeed(): number {
    return (
      this.maxSpeed *
      (this.boostActive ? 1.13 : 1) *
      (1 + 0.055 * this.draft) *
      (1 - 0.02 * this.dirtyAir)
    );
  }

  get forward(): THREE.Vector3 {
    FORWARD.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    return FORWARD;
  }
}
