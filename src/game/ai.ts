import * as THREE from 'three';
import {
  maxBrakingDeceleration,
  maxLateralAcceleration,
  type DriveInput,
  type CarPhysics,
} from '../car/physics';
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
  /** the race is over for this car: just roll home, no more racing */
  cruise?: boolean;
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
  // Bots should be able to race alongside the player's 95 m/s cap instead of
  // losing a straight-line drag race before cornering skill even matters.
  return difficulty === 'rookie' ? 96 : difficulty === 'pro' ? 103 : 110;
}

export function aiPaceMultiplier(skill: number, seed: number, variation = 0.5): number {
  const driverSkill = THREE.MathUtils.clamp(skill, 0, 1);
  const machinerySpread = (Math.abs(Math.trunc(seed)) % 7) * 0.004;
  const formSpread = THREE.MathUtils.clamp(variation, 0, 1) * 0.012;
  return 1.015 + driverSkill * 0.045 + machinerySpread + formSpread;
}

export function aiCornerSpeedLimit(
  curvature: number,
  grip: number,
  damage: number,
  skill: number,
): number {
  if (curvature <= 1e-5) return Number.POSITIVE_INFINITY;
  const margin = 0.62 + 0.26 * THREE.MathUtils.clamp(skill, 0, 1);
  const lateralBudget = maxLateralAcceleration(grip, damage) * margin;
  return Math.sqrt(lateralBudget / curvature);
}

export function aiSkill(difficulty: Difficulty): number {
  return difficulty === 'rookie' ? 0.35 : difficulty === 'pro' ? 0.68 : 0.96;
}

/**
 * Speed cap that lets a following car stop inside its headway if the leader
 * brakes hard or is stationary. The returned speed never exceeds current pace.
 */
export function closestTrafficLead(
  traffic: ReadonlyArray<{ gap: number; lat: number; speed: number }>,
): { gap: number; lat: number; speed: number } | null {
  // Progress is signed relative to this driver: positive means the other
  // car is ahead, negative means it is behind. Treating a tiny negative gap
  // as a stopped leader made the whole AI field brake for cars chasing them.
  let closest: { gap: number; lat: number; speed: number } | null = null;
  for (const car of traffic) {
    if (!Number.isFinite(car.gap) || car.gap <= 0.05) continue;
    if (!closest || car.gap < closest.gap) closest = car;
  }
  return closest;
}

export function safeFollowingSpeed(
  currentSpeed: number,
  leaderSpeed: number,
  gapMetres: number,
  brakingDeceleration: number,
): number {
  const speed = Math.max(0, currentSpeed);
  const leader = Math.max(0, leaderSpeed);
  const headway = 6.5 + speed * 0.55;
  const roomToBrake = Math.max(0, gapMetres - headway);
  const safeSpeed = Math.sqrt(leader * leader + 2 * Math.max(0.1, brakingDeceleration) * roomToBrake);
  return Math.min(speed, safeSpeed);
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
    this.pace = aiPaceMultiplier(skill, seed, Math.random());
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
    const aheadCurv = path.sample(idx + Math.round(24 / path.spacing)).curvature;
    let offsetTarget = launch
      ? THREE.MathUtils.clamp(w.lateral, -hw + 2.6, hw - 2.6)
      : THREE.MathUtils.clamp(aheadCurv * (150 + 55 * this.skill), -hw + 3.0, hw - 3.0);
    // off the road: aim back at the centreline instead of following the
    // racing line off into the gravel
    if (Math.abs(w.lateral) > hw * 0.85) offsetTarget = 0;

    // --- traffic: keep a real gap instead of piling into the car ahead ---
    const aggro = DIFFICULTY_AGGRO[difficulty];
    const traffic: Array<{ gap: number; lat: number; speed: number }> = [];
    for (const other of w.cars) {
      const gap = (other.progress - w.progress) * path.length;
      if (gap > -9 && gap < 70) {
        traffic.push({ gap, lat: other.lateral, speed: other.speed });
      }
    }
    const lead = closestTrafficLead(traffic);

    // Overtake a slower or stopped car only after finding a clear corridor.
    // This is obstacle avoidance, not just a fixed racing-line offset: a parked
    // car ahead is treated as a hazard even when it has no speed advantage.
    if (
      !launch &&
      !w.noOvertake &&
      lead &&
      lead.gap < 58 &&
      Math.abs(lead.lat - offsetTarget) < 3.8 &&
      (lead.speed < speed - 2 || lead.gap < Math.max(10, speed * 0.55))
    ) {
      const prefer =
        Math.abs(lead.lat) > 0.6 ? (lead.lat > 0 ? -1 : 1) : this.seed % 2 === 0 ? -1 : 1;
      for (const sign of [prefer, -prefer]) {
        const cand = THREE.MathUtils.clamp(
          lead.lat + sign * (4.2 + (1 - aggro) * 1.4),
          -hw + 2.7,
          hw - 2.7,
        );
        if (Math.abs(cand - lead.lat) < 3.1) continue;
        const blocked = traffic.some(
          (t) => Math.abs(t.lat - cand) < 3.0 && t.gap > -7 && t.gap < lead.gap + 18,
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

    // Peak corner load near the car, used to price the risk of a mistake.
    // Looking further ahead made the pack crawl on twisty drawn circuits.
    let maxCurv = 0;
    const near = Math.max(8, Math.round(60 / path.spacing));
    for (let k = 1; k <= near; k++) {
      maxCurv = Math.max(maxCurv, Math.abs(path.sample(idx + k).curvature));
    }

    // --- mistakes emerge from the simulation -------------------------
    // A driver's exposure to error rises with corner load, worn or cold
    // rubber, dirty air and a car right behind, and falls with their skill.
    const cornerLoad = Math.min(1, maxCurv * 160);
    const pressured = lead && lead.gap > -1 && lead.gap < 12 ? 1 : 0;
    const gripLoss = Math.max(0, 1 - (w.grip ?? 1));
    const riskRate =
      (0.006 + 0.05 * (1 - this.skill)) *
      (cornerLoad * 0.7 + gripLoss * 1.6 + pressured * 0.25);
    if (this.mistake) {
      this.mistake.timer -= dt;
      if (this.mistake.timer <= 0) this.mistake = null;
    } else if (!w.cruise) {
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

    // Corner speed from the grip budget the physics actually uses.
    // The physics caps lateral acceleration at grip * g * 5, so that is the
    // corner speed budget the tyres really give. The margin below it covers
    // the driver's line error: a skilled driver uses more of the tyres.
    const grip = (w.grip ?? 1) * (1 - 0.12 * phys.dirtyAir);
    // The previous margin left 20–35% of available lateral grip unused. Give
    // bots more racing pace while preserving a skill-based reserve for errors.
    const latMax = maxLateralAcceleration(grip, phys.damage) *
      (0.62 + 0.26 * THREE.MathUtils.clamp(this.skill, 0, 1));
    // Braking profile: for every corner ahead, the speed this car may carry
    // now and still slow to that corner's limit. This is what lets the car
    // stay flat on a straight instead of braking for a bend 300 m away.
    const BRAKE_DECEL = maxBrakingDeceleration(grip);
    const scanM = Math.min(700, 45 + speed * speed / (2 * BRAKE_DECEL));
    const stride = Math.max(1, Math.round(3 / path.spacing));
    let targetSpeed = 1e4;
    for (let k = 1; k * stride * path.spacing <= scanM; k++) {
      const curv = Math.abs(path.sample(idx + k * stride).curvature);
      const vCorner = Math.min(1e4, aiCornerSpeedLimit(curv, grip, phys.damage, this.skill));
      const d = k * stride * path.spacing;
      targetSpeed = Math.min(targetSpeed, Math.sqrt(vCorner * vCorner + 2 * BRAKE_DECEL * d));
    }
    // the straight-line limit comes from the car, not the corner budget
    targetSpeed = Math.min(targetSpeed, phys.topSpeed * (0.96 + 0.04 * this.skill));

    // each driver carries its own pace and slowly drifting form: some pull
    // away, some have a bad stint, so the pack strings out over a race
    const form = 1 + 0.024 * Math.sin(this.formPhase + this.clock * this.formRate);
    targetSpeed *= this.pace * form;

    // light rubber banding keeps a race close without gluing the pack together
    const gap = w.playerProgress - w.progress;
    targetSpeed *= 1 + THREE.MathUtils.clamp(gap * 1.6, -0.04, 0.05);
    targetSpeed *= 1 + 0.045 * phys.draft;
    if (this.mistake) targetSpeed *= 0.9;
    if (pit) targetSpeed = Math.min(targetSpeed, pit.targetSpeed);
    if (w.speedLimit !== undefined) targetSpeed = Math.min(targetSpeed, w.speedLimit);
    if (w.cruise) targetSpeed = Math.min(targetSpeed, 16);
    // a pitting car may need to stop completely, so it has no speed floor
    targetSpeed = Math.max(pit || w.cruise ? 0 : 15, targetSpeed);

    // Follow the leader using the same tyre-limited deceleration as physics.
    // The old fixed 20 m/s² estimate was more than twice the available dry
    // braking force, and its 4 m/s floor made stopped cars impossible to avoid.
    if (lead && !pit && !launch) {
      const stillInLane =
        Math.abs(lead.lat - this.offset) < 3.4 ||
        Math.abs(lead.lat - offsetTarget) < 3.0;
      if (stillInLane) {
        targetSpeed = Math.min(
          targetSpeed,
          safeFollowingSpeed(speed, lead.speed, lead.gap, BRAKE_DECEL),
        );
      }
    }

    // Shorter steering lookahead on tighter sections improves turn-in without
    // making the car chase every small sample in a straight.
    const lookahead =
      pit?.offset !== undefined ? 6 + speed * 0.16 : 7 + speed * 0.3;
    const target = path.offsetPoint(
      path.wrap(idx + Math.round(lookahead / path.spacing)),
      this.offset,
    );
    const desiredYaw = Math.atan2(target.x - phys.pos.x, target.z - phys.pos.z);
    const err = wrapAngle(desiredYaw - phys.yaw);
    const wobble = 0;
    // yaw-rate damping: with real tyre forces the car needs a stabilising
    // term, or a small heading error becomes an oscillation
    const steer = THREE.MathUtils.clamp(
      err * 2.2 - phys.yawRate * 0.68 + wobble,
      -1,
      1,
    );

    let throttle = speed < targetSpeed ? 1 : 0;
    if (this.mistake?.kind === 'lift') throttle *= 0.25;
    const brake =
      speed > targetSpeed * 1.02
        ? THREE.MathUtils.clamp((speed - targetSpeed) / 8, 0, 1)
        : 0;
    const ers = !pit && speed < targetSpeed - 4 && speed > 28 && phys.boost > 0.45;

    return { throttle, brake, steer, ers, handbrake: false };
  }
}
