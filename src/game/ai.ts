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
  /** race-control speed cap for the sector the car is in */
  speedLimit?: number;
  /** no overtaking: yellow flag or safety car */
  noOvertake?: boolean;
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
  return difficulty === 'rookie' ? 84 : difficulty === 'pro' ? 91 : 97;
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
  /** 0..1 chance this car's machinery survives a second of running */
  readonly reliability: number;
  /** accumulates hazard exposure until the driver actually makes a mistake */
  private mistakeRisk = 0;
  private mistake: { kind: 'wide' | 'lift' | 'spin'; timer: number } | null = null;

  constructor(skill: number, seed = 0, startOffset = 0) {
    this.skill = skill;
    this.seed = seed;
    this.reliability = 0.985 + Math.random() * 0.013;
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
    // off the road: aim back at the centreline instead of following the
    // racing line off into the gravel
    if (Math.abs(w.lateral) > hw * 0.85) offsetTarget = 0;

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
    if (
      !launch &&
      !w.noOvertake &&
      lead &&
      Math.abs(lead.lat - w.lateral) < 3 &&
      speed > lead.speed + 0.5
    ) {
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
    // Look far enough ahead to cover the braking zone at speed, not just the
    // next hundred metres.
    let maxCurv = 0;
    const scan = Math.max(12, Math.round(14 + (speed * speed) / 90));
    for (let k = 1; k <= scan; k++) {
      const s = path.sample(idx + Math.round((k * 8) / path.spacing));
      maxCurv = Math.max(maxCurv, Math.abs(s.curvature));
    }

    // --- mistakes emerge from the simulation -------------------------
    // A driver's exposure to error rises with corner load, worn or cold
    // rubber, dirty air and a car right behind, and falls with their skill.
    const cornerLoad = Math.min(1, maxCurv * 160);
    const pressured = lead && lead.gap > -1 && lead.gap < 12 ? 1 : 0;
    const gripLoss = Math.max(0, 1 - (w.grip ?? 1));
    const riskRate =
      (1 - this.skill) *
      (0.5 + cornerLoad * 1.6 + pressured * 0.8 + gripLoss * 2.4) *
      (1 + 0.55 * phys.dirtyAir) *
      DIFFICULTY_AGGRO[difficulty] *
      0.03;
    if (!this.mistake) {
      this.mistakeRisk += riskRate * dt;
      if (this.mistakeRisk >= 1) {
        this.mistakeRisk = 0;
        const roll = Math.random();
        const kind: 'spin' | 'wide' | 'lift' =
          roll < 0.26 && speed > 12 ? 'spin' : roll < 0.62 ? 'wide' : 'lift';
        this.mistake = { kind, timer: kind === 'lift' ? 1.1 : 2.2 };
        if (kind === 'spin') {
          // a real slide, but not a full spin: the car can catch it
          phys.yawRate += (Math.random() < 0.5 ? -1 : 1) * (0.15 + 0.2 * (1 - this.skill));
        }
      }
    } else {
      this.mistake.timer -= dt;
      if (this.mistake.timer <= 0) this.mistake = null;
    }
    // running wide: the car's line drifts toward the outside of the road
    if (this.mistake?.kind === 'wide') {
      const outward = this.offset >= 0 ? 1 : -1;
      offsetTarget = THREE.MathUtils.clamp(
        offsetTarget + outward * 3.4,
        -hw + 1.2,
        hw - 1.2,
      );
    }

    // dirty air costs front downforce, so the driver must slow for corners
    // Corner speed from the same grip budget the physics uses: downforce grows
    // with the square of speed, so a fast corner carries more lateral load.
    // A safety margin keeps the car off the very edge of the tyres.
    const mu = 1.62 * 0.75 * (w.grip ?? 1) * (1 - 0.12 * phys.dirtyAir);
    const DOWN_FORCE = 2.1 / 780;
    const denom = maxCurv - mu * DOWN_FORCE;
    let targetSpeed =
      maxCurv > 1e-5 && denom > 1e-5
        ? Math.sqrt((mu * 9.81) / denom)
        : 1e4;

    targetSpeed = Math.min(targetSpeed, phys.maxSpeed * (0.9 + 0.12 * this.skill));
    targetSpeed *= 0.82;

    // each driver carries its own pace and slowly drifting form: some pull
    // away, some have a bad stint, so the pack strings out over a race
    const form = 1 + 0.024 * Math.sin(this.formPhase + this.clock * this.formRate);
    targetSpeed *= this.pace * form;

    // light rubber banding keeps a race close without gluing the pack together
    const gap = w.playerProgress - w.progress;
    targetSpeed *= 1 + THREE.MathUtils.clamp(gap * 1.6, -0.04, 0.05);
    targetSpeed *= 1 + 0.045 * phys.draft;
    if (this.mistake) targetSpeed *= this.mistake.kind === 'spin' ? 0.82 : 0.92;
    if (pit) targetSpeed = Math.min(targetSpeed, pit.targetSpeed);
    if (w.speedLimit !== undefined) targetSpeed = Math.min(targetSpeed, w.speedLimit);
    targetSpeed = Math.max(8, targetSpeed);

    // following: match the car ahead rather than driving through it. Only
    // while still lined up behind it, so a completed pass is not braked.
    if (lead && !pit && !launch) {
      const latDiff = Math.abs(lead.lat - this.offset);
      if (latDiff < 2.7) {
        const follow = 12 + speed * 0.28 + (1 - this.skill) * 6;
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
    // yaw-rate damping: with real tyre forces the car needs a stabilising
    // term, or a small heading error becomes an oscillation
    const steer = THREE.MathUtils.clamp(
      err * 2.0 - phys.yawRate * 0.45 + wobble,
      -1,
      1,
    );

    let throttle = speed < targetSpeed ? 1 : 0;
    if (this.mistake?.kind === 'lift') throttle *= 0.25;
    const brake =
      speed > targetSpeed * 1.02
        ? THREE.MathUtils.clamp((speed - targetSpeed) / 9, 0, 1)
        : 0;
    const ers = !pit && speed < targetSpeed - 4 && speed > 28 && phys.boost > 0.45;

    return { throttle, brake, steer, ers, handbrake: false };
  }
}
