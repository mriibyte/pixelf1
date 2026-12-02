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
  cars: Array<{ progress: number; lateral: number; speed: number }>;
  /** grip multiplier of the tyres fitted, so worn rubber costs lap time */
  grip?: number;
  /** scripted pit-lane line and speed cap, when the driver is pitting */
  pit?: AIPitTarget | null;
  /** standing start: hold station and stay flat instead of lifting for traffic */
  launch?: boolean;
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
  private offset: number;
  private phase = Math.random() * Math.PI * 2;
  private formPhase = Math.random() * Math.PI * 2;
  private formRate = 0.05 + Math.random() * 0.08;
  private clock = 0;
  readonly skill: number;
  /** personal pace, so the field spreads instead of running as one block */
  readonly pace: number;
  /** stable id used to break ties, so two cars never dodge the same way */
  readonly seed: number;

  constructor(skill: number, seed = 0, startOffset = 0) {
    this.skill = skill;
    this.seed = seed;
    // start on the car's grid slot, not on the centre line: otherwise every
    // car pulls across at lights out and the rows drive into each other
    this.offset = startOffset;
    this.pace = 0.945 + (seed % 7) * 0.011 + Math.random() * 0.02;
  }

  update(w: AIWorld, difficulty: Difficulty, dt: number): DriveInput {
    const { path, phys } = w;
    const hw = path.halfWidth;
    const speed = phys.speed;
    const idx = w.index;
    this.phase += dt * (1.3 + this.skill);
    this.clock += dt;

    // off the line nobody lifts or changes lane: lifting for the car ahead
    // here made the pack concertina and the player drove into the back of it
    const launch = w.launch === true;

    // racing line: hug the inside of the upcoming corner. On the launch the
    // car just holds its grid line until the field is rolling.
    const aheadCurv = path.sample(idx + Math.round(14 / path.spacing)).curvature;
    let offsetTarget = launch
      ? THREE.MathUtils.clamp(w.lateral, -hw + 2.2, hw - 2.2)
      : THREE.MathUtils.clamp(aheadCurv * 320, -hw + 2.6, hw - 2.6);

    // --- traffic: keep a real gap instead of piling into the car ahead ---
    const aggro = DIFFICULTY_AGGRO[difficulty];
    const traffic: Array<{ gap: number; lat: number; speed: number }> = [];
    for (const other of w.cars) {
      const gap = (other.progress - w.progress) * path.length;
      if (gap > -9 && gap < 34) {
        traffic.push({ gap, lat: other.lateral, speed: other.speed });
      }
    }
    let lead: { gap: number; lat: number; speed: number } | null = null;
    for (const t of traffic) {
      if (t.gap < 0.4) continue;
      if (!lead || t.gap < lead.gap) lead = t;
    }

    // overtaking: pull out around a slower car, but only onto a clear side
    if (!launch && lead && Math.abs(lead.lat - w.lateral) < 3 && speed > lead.speed + 0.5) {
      const prefer =
        Math.abs(lead.lat) > 0.6 ? (lead.lat > 0 ? -1 : 1) : this.seed % 2 === 0 ? -1 : 1;
      for (const sign of [prefer, -prefer]) {
        const cand = THREE.MathUtils.clamp(
          lead.lat + sign * (4.4 + (1 - aggro) * 2),
          -hw + 2.2,
          hw - 2.2,
        );
        if (Math.abs(cand - lead.lat) < 3.4) continue;
        const blocked = traffic.some(
          (t) => Math.abs(t.lat - cand) < 2.8 && t.gap > -6 && t.gap < 15,
        );
        if (!blocked) {
          offsetTarget = cand;
          break;
        }
      }
    }

    // hold a lane: never aim straight at a car running alongside
    for (const t of traffic) {
      if (launch) break;
      if (Math.abs(t.gap) > 5.5) continue;
      if (Math.abs(t.lat - offsetTarget) > 2.4) continue;
      const dir =
        Math.abs(t.lat - offsetTarget) > 0.4
          ? t.lat > offsetTarget
            ? -1
            : 1
          : this.seed % 2 === 0
            ? -1
            : 1;
      offsetTarget = THREE.MathUtils.clamp(
        t.lat + dir * 3.6,
        -hw + 2.2,
        hw - 2.2,
      );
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
    // dirty air costs front downforce, so the driver must slow for corners
    const cornerAccel =
      (25 + this.skill * 17) * (1 - 0.16 * phys.dirtyAir);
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

    // following: match the car ahead rather than driving through it. Only
    // while still lined up behind it, so a completed pass is not braked.
    if (lead && !pit && !launch) {
      const latDiff = Math.abs(lead.lat - this.offset);
      if (latDiff < 2.7) {
        const follow = 6 + speed * 0.16 + (1 - this.skill) * 5;
        if (lead.gap < follow) {
          const close = 1 - lead.gap / follow;
          targetSpeed = Math.min(
            targetSpeed,
            Math.max(4, lead.speed * (1 - 0.08 - close * 0.22)),
          );
        }
      }
    }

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
