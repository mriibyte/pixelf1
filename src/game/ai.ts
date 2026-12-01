import * as THREE from 'three';
import type { DriveInput, CarPhysics } from '../car/physics';
import type { TrackPath } from '../track/path';
import { wrapAngle } from '../track/path';
import type { Difficulty } from '../types';

export interface AIWorld {
  path: TrackPath;
  phys: CarPhysics;
  index: number;
  lateral: number;
  progress: number;
  playerProgress: number;
  cars: Array<{ progress: number; lateral: number }>;
  /** grip multiplier of the tyres fitted, so worn rubber costs lap time */
  grip?: number;
  /** scripted pit-lane line and speed cap, when the driver is pitting */
  pit?: AIPitTarget | null;
}

export interface AIPitTarget {
  /** lateral offset to follow instead of the racing line */
  offset?: number;
  /** upper bound on the target speed (pit limit / box approach) */
  targetSpeed: number;
}

const DIFFICULTY_AGGRO: Record<Difficulty, number> = {
  rookie: 0.55,
  pro: 1,
  ace: 1.3,
};

export function aiMaxSpeed(difficulty: Difficulty): number {
  return difficulty === 'rookie' ? 78 : difficulty === 'pro' ? 85 : 91;
}

export function aiSkill(difficulty: Difficulty): number {
  return difficulty === 'rookie' ? 0.35 : difficulty === 'pro' ? 0.68 : 0.96;
}

export class AIDriver {
  private offset = 0;
  private phase = Math.random() * Math.PI * 2;
  private formPhase = Math.random() * Math.PI * 2;
  private formRate = 0.05 + Math.random() * 0.08;
  private clock = 0;
  readonly skill: number;
  /** personal pace, so the field spreads instead of running as one block */
  readonly pace: number;

  constructor(skill: number, seed = 0) {
    this.skill = skill;
    this.pace = 0.945 + (seed % 7) * 0.011 + Math.random() * 0.02;
  }

  update(w: AIWorld, difficulty: Difficulty, dt: number): DriveInput {
    const { path, phys } = w;
    const hw = path.halfWidth;
    const speed = phys.speed;
    const idx = w.index;
    this.phase += dt * (1.3 + this.skill);
    this.clock += dt;

    // racing line: hug the inside of the upcoming corner
    const aheadCurv = path.sample(idx + Math.round(14 / path.spacing)).curvature;
    let offsetTarget = THREE.MathUtils.clamp(aheadCurv * 320, -hw + 2.6, hw - 2.6);

    // overtaking: move around a slower car just ahead
    const aggro = DIFFICULTY_AGGRO[difficulty];
    if (aggro > 0.6) {
      for (const other of w.cars) {
        const gapMeters =
          (other.progress - w.progress) * path.length;
        if (gapMeters > 1 && gapMeters < 24 && Math.abs(other.lateral - w.lateral) < 3.2) {
          const side = other.lateral >= 0 ? -1 : 1;
          offsetTarget = THREE.MathUtils.clamp(
            other.lateral + side * (4.2 / aggro),
            -hw + 2.4,
            hw - 2.4,
          );
          break;
        }
      }
    }
    const pit = w.pit ?? null;
    if (pit?.offset !== undefined) offsetTarget = pit.offset;
    this.offset +=
      (offsetTarget - this.offset) * Math.min(1, dt * (pit ? 3.4 : 2.4));

    // corner speed from the tightest bend in the next ~100m. Looking too far
    // ahead made the pack crawl at 50-80 km/h on twisty drawn circuits.
    let maxCurv = 0;
    for (let k = 1; k <= 12; k++) {
      const s = path.sample(idx + Math.round((k * 8) / path.spacing));
      maxCurv = Math.max(maxCurv, Math.abs(s.curvature));
    }
    const cornerAccel = 25 + this.skill * 17;
    // corner speed falls with tyre grip, so compounds and wear change lap time
    let targetSpeed =
      maxCurv > 1e-5 ? Math.sqrt((cornerAccel * (w.grip ?? 1)) / maxCurv) : 1e4;
    targetSpeed = Math.min(targetSpeed, phys.maxSpeed * (0.86 + 0.14 * this.skill));

    // each driver carries its own pace and slowly drifting form: some pull
    // away, some have a bad stint, so the pack strings out over a race
    const form = 1 + 0.024 * Math.sin(this.formPhase + this.clock * this.formRate);
    targetSpeed *= this.pace * form;

    // light rubber banding keeps a race close without gluing the pack together
    const gap = w.playerProgress - w.progress;
    targetSpeed *= 1 + THREE.MathUtils.clamp(gap * 1.6, -0.04, 0.05);
    targetSpeed *= 1 + 0.045 * phys.draft;
    if (pit) targetSpeed = Math.min(targetSpeed, pit.targetSpeed);

    // following the pit line: aim close in, so the car actually crosses over
    // instead of drifting out over a hundred metres
    const lookahead =
      pit?.offset !== undefined ? 6 + speed * 0.16 : 9 + speed * 0.42;
    const target = path.offsetPoint(
      path.wrap(idx + Math.round(lookahead / path.spacing)),
      this.offset,
    );
    const desiredYaw = Math.atan2(target.x - phys.pos.x, target.z - phys.pos.z);
    const err = wrapAngle(desiredYaw - phys.yaw);
    const wobble = Math.sin(this.phase) * 0.035 * (1.2 - this.skill);
    const steer = THREE.MathUtils.clamp(err * 2.6 + wobble, -1, 1);

    const throttle = speed < targetSpeed ? 1 : 0;
    const brake =
      speed > targetSpeed * 1.02
        ? THREE.MathUtils.clamp((speed - targetSpeed) / 9, 0, 1)
        : 0;
    const ers = !pit && speed < targetSpeed - 4 && speed > 28 && phys.boost > 0.45;

    return { throttle, brake, steer, ers, handbrake: false };
  }
}
