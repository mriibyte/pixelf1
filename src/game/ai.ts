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
import {
  DRIVER_TRAITS,
  cornerSpeedScale,
  getTrackPlan,
  personalityForSeed,
  type DriverPersonality,
  type DriverTraits,
} from './racingLine';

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
  /** progress of the current race leader (laps); used for gentle field compression */
  leaderProgress?: number;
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

/** Top speed actually used for race machinery, kept close to the player's car. */
export function aiRaceMaxSpeed(difficulty: Difficulty): number {
  return difficulty === 'rookie' ? 93.5 : difficulty === 'pro' ? 96 : difficulty === 'ace' ? 98 : 96;
}

export function aiPaceMultiplier(skill: number, seed: number, variation = 0.5): number {
  const driverSkill = THREE.MathUtils.clamp(skill, 0, 1);
  // Three small, bounded parts: driver ability, team machinery and current
  // form. The old spread let a fast car pull minutes clear over a race; this
  // keeps a lap within a few percent across the whole field.
  const machinerySpread = (Math.abs(Math.trunc(seed)) % 7) * 0.0012;
  const formSpread = THREE.MathUtils.clamp(variation, 0, 1) * 0.004;
  return 1.0 + driverSkill * 0.032 + machinerySpread + formSpread;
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

/**
 * Highest speed from which a car can still avoid the leader ahead. Unlike
 * safeFollowingSpeed this does not clamp to current speed, so a car that has
 * not launched yet can accelerate when there is room, instead of freezing.
 */
export function followingSpeedCap(
  leaderSpeed: number,
  gapMetres: number,
  currentSpeed: number,
  brakingDeceleration: number,
): number {
  const leader = Math.max(0, leaderSpeed);
  const speed = Math.max(0, currentSpeed);
  // Time to react plus a car-length buffer. Tighter than the old 6.5 m +
  // 0.55 s gap so racers can follow and slipstream, while still stopping
  // safely behind a stationary car.
  const headway = 4.0 + speed * 0.36;
  const roomToBrake = Math.max(0, gapMetres - headway);
  return Math.sqrt(leader * leader + 2 * Math.max(0.1, brakingDeceleration) * roomToBrake);
}

export function safeFollowingSpeed(
  currentSpeed: number,
  leaderSpeed: number,
  gapMetres: number,
  brakingDeceleration: number,
): number {
  const speed = Math.max(0, currentSpeed);
  return Math.min(
    speed,
    followingSpeedCap(leaderSpeed, gapMetres, speed, brakingDeceleration),
  );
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
  readonly personality: DriverPersonality;
  readonly traits: DriverTraits;
  /** tyre wear multiplier from this driver's style */
  readonly tyreWearFactor: number;
  /** latest target speed chosen by the planner, for diagnostics/tests */
  lastTargetSpeed = 0;
  /** accumulates hazard exposure until the driver actually makes a mistake */
  private mistakeRisk = 0;
  private mistake: { kind: 'wide' | 'lift' | 'spin'; timer: number } | null = null;

  constructor(
    skill: number,
    seed = 0,
    startOffset = 0,
    personality?: DriverPersonality,
  ) {
    this.skill = skill;
    this.seed = seed;
    this.personality = personality ?? personalityForSeed(seed);
    this.traits = DRIVER_TRAITS[this.personality];
    this.tyreWearFactor = this.traits.tyreCare;
    this.reliability = 0.993 + Math.random() * 0.006;
    // start on the car's grid slot, not on the centre line: otherwise every
    // car pulls across at lights out and the rows drive into each other
    this.offset = startOffset;
    this.pace = aiPaceMultiplier(skill, seed, Math.random());
  }

  update(w: AIWorld, difficulty: Difficulty, dt: number): DriveInput {
    const { path, phys } = w;
    const hw = path.halfWidth;
    const spacing = path.spacing;
    const n = path.count;
    const wrap = (i: number) => ((i % n) + n) % n;
    const speed = phys.speed;
    const idx = wrap(w.index);
    const plan = getTrackPlan(path);
    const traits = this.traits;
    this.phase += dt * (1.3 + this.skill);
    this.clock += dt;

    // off the line nobody lifts hard or changes lane at random: drivers hold
    // their grid slot until the pack is rolling, then blend onto the line.
    const launch = w.launch === true;
    const pit = w.pit ?? null;

    const grip = Math.max(
      0.2,
      (w.grip ?? 1) * (1 - 0.1 * Math.min(1, phys.dirtyAir)),
    );
    const cornerScale = cornerSpeedScale(grip, phys.damage, this.skill, traits);

    // ---- racing line ------------------------------------------------------
    const lineLook = Math.round((4 + speed * 0.16) / spacing);
    let offsetTarget =
      plan.offset[wrap(idx + lineLook)] * (0.96 + (Math.abs(this.seed) % 5) * 0.012) +
      traits.lineBias;
    if (launch) {
      // Hold the grid lane during the launch, but stay inside the road.
      offsetTarget = THREE.MathUtils.clamp(w.lateral, -hw + 1.8, hw - 1.8);
    }
    const absLateral = Math.abs(w.lateral);
    const roughOff = absLateral > hw - 0.25;
    if (!pit && roughOff) {
      // recovery: aim back for the inside edge of the road instead of the
      // racing line, so a car in the gravel does not steer further out.
      offsetTarget = Math.sign(w.lateral || 1) * Math.max(0, hw - 2.1);
    }

    // ---- traffic picture --------------------------------------------------
    const traffic: Array<{ gap: number; lat: number; speed: number }> = [];
    for (const other of w.cars) {
      const gap = (other.progress - w.progress) * path.length;
      if (gap > -28 && gap < 170) {
        traffic.push({ gap, lat: other.lateral, speed: other.speed });
      }
    }
    const lead = closestTrafficLead(traffic);

    // ---- overtaking: find a clear lane and commit to it -------------------
    const aggression = THREE.MathUtils.clamp(
      traits.aggression * (0.75 + 0.35 * DIFFICULTY_AGGRO[difficulty]),
      0.2,
      1.3,
    );
    let overtaking = false;
    const narrowStreet = hw < 6.3;
    let tightAhead = 0;
    if (narrowStreet) {
      const scan = Math.max(6, Math.round(75 / spacing));
      for (let k = 1; k <= scan; k++) {
        tightAhead = Math.max(tightAhead, Math.abs(path.sample(idx + k).curvature));
      }
    }
    if (!launch && !pit && !w.noOvertake && lead && !(narrowStreet && tightAhead > 0.0035)) {
      const closing = speed - lead.speed;
      const range = 24 + aggression * 30 + this.skill * 8;
      const inMyPath =
        Math.abs(lead.lat - offsetTarget) < 4.0 ||
        Math.abs(lead.lat - w.lateral) < 3.8;
      const slowEnough =
        closing > 0.4 ||
        lead.speed < 22 ||
        lead.gap < Math.max(8, speed * 0.32);
      if (lead.gap < range && inMyPath && slowEnough) {
        const prefer =
          Math.abs(lead.lat) > 0.5 ? (lead.lat > 0 ? -1 : 1) : this.seed % 2 === 0 ? -1 : 1;
        const sideGap = 3.05;
        for (const sign of [prefer, -prefer]) {
          const cand = THREE.MathUtils.clamp(
            lead.lat + sign * sideGap,
            -hw + 1.55,
            hw - 1.55,
          );
          if (Math.abs(cand - lead.lat) < 2.55) continue;
          if (Math.abs(cand) > hw - 1.25) continue;
          // A car alongside or just ahead in the target lane blocks the move.
          const blocked = traffic.some(
            (t) =>
              Math.abs(t.lat - cand) < 2.6 &&
              t.gap > -9 &&
              t.gap < lead.gap + 18,
          );
          if (blocked) continue;
          // Do not dive to the outside of a tight corner if the car is already
          // close to the edge of the road.
          offsetTarget = cand;
          overtaking = true;
          break;
        }
      }
    }

    // ---- defensive positioning -------------------------------------------
    if (!launch && !pit && !overtaking && traits.defense > 0.62) {
      let threat: { gap: number; lat: number; speed: number } | null = null;
      for (const t of traffic) {
        if (t.gap >= -0.5 || t.gap < -20) continue;
        if (t.speed < speed + 0.4) continue;
        if (Math.abs(t.lat - offsetTarget) > 3.4) continue;
        if (!threat || t.gap > threat.gap) threat = t;
      }
      if (threat) {
        const inside = Math.sign(plan.curvature[wrap(idx + lineLook)]) || 0;
        if (inside !== 0) {
          offsetTarget = THREE.MathUtils.clamp(
            offsetTarget + inside * traits.defense * 0.9,
            -hw + 1.55,
            hw - 1.55,
          );
        }
      }
    }

    // ---- side-by-side: never move across a car running alongside ---------
    // Keep whichever side of the other car we are currently on. This lets
    // both cars drift toward the racing line together without converging to
    // the same lateral position, and prevents the grid pairs from colliding
    // when they release their start lanes.
    let squeezed = false;
    let alongside = false;
    const sideClearance = 3.25;
    const minLat = -hw + 1.55;
    const maxLat = hw - 1.55;
    if (!pit) {
      for (const t of traffic) {
        if (Math.abs(t.gap) > 7.0) continue;
        if (Math.abs(t.lat - w.lateral) > 6.6) continue;
        alongside = true;
        const side = w.lateral >= t.lat ? 1 : -1;
        if (side > 0) {
          const floor = Math.min(maxLat, t.lat + sideClearance);
          if (offsetTarget < floor) {
            if (floor <= maxLat) offsetTarget = floor;
            else offsetTarget = maxLat;
          }
        } else {
          const ceil = Math.max(minLat, t.lat - sideClearance);
          if (offsetTarget > ceil) {
            if (ceil >= minLat) offsetTarget = ceil;
            else offsetTarget = minLat;
          }
        }
        // If two cars are already closer than a car width, steer apart.
        if (Math.abs(t.lat - w.lateral) < 2.2 && Math.abs(t.gap) < 5) {
          const push = side * 1.4;
          offsetTarget = THREE.MathUtils.clamp(offsetTarget + push, minLat, maxLat);
          if (offsetTarget === minLat || offsetTarget === maxLat) squeezed = true;
        }
      }
    }
    if (pit?.offset !== undefined) offsetTarget = pit.offset;

    // Smoothly move toward the target lane. Recovery and avoidance react a
    // little faster than normal line following.
    const laneRate = pit
      ? 3.4
      : roughOff
        ? 4.2
        : squeezed
          ? 4.0
          : launch
            ? 4.5
            : alongside
              ? 1.35
              : 2.6;
    this.offset += (offsetTarget - this.offset) * Math.min(1, dt * laneRate);
    this.offset = THREE.MathUtils.clamp(this.offset, -hw + 1.35, hw - 1.35);

    // Peak corner load near the car, used to price the risk of a mistake.
    let maxCurv = 0;
    const near = Math.max(8, Math.round(60 / spacing));
    for (let k = 1; k <= near; k++) {
      maxCurv = Math.max(maxCurv, Math.abs(path.sample(idx + k).curvature));
    }

    // ---- mistakes emerge from the simulation ------------------------------
    const cornerLoad = Math.min(1, maxCurv * 160);
    const pressured = lead && lead.gap > -1 && lead.gap < 12 ? 1 : 0;
    const gripLoss = Math.max(0, 1 - (w.grip ?? 1));
    const riskRate =
      (0.0045 + 0.032 * (1 - this.skill)) *
      (0.55 + (1 - traits.consistency) * 0.6 + 0.18 * traits.aggression) *
      (cornerLoad * 0.7 + gripLoss * 1.6 + pressured * 0.25);
    if (this.mistake) {
      this.mistake.timer -= dt;
      if (this.mistake.timer <= 0) this.mistake = null;
    } else if (!w.cruise && !launch) {
      this.mistakeRisk += riskRate * dt;
      if (this.mistakeRisk >= 1) {
        this.mistakeRisk = 0;
        const roll = Math.random();
        const kind: 'spin' | 'wide' | 'lift' =
          roll < 0.2 && speed > 12 ? 'spin' : roll < 0.58 ? 'wide' : 'lift';
        this.mistake = { kind, timer: kind === 'lift' ? 1.0 : 2.0 };
        if (kind === 'spin') {
          // a real slide, but not a full spin: the car can catch it
          phys.yawRate += (Math.random() < 0.5 ? -1 : 1) * (0.12 + 0.18 * (1 - this.skill));
        }
      }
    }
    if (this.mistake?.kind === 'wide') {
      const outward = this.offset >= 0 ? 1 : -1;
      offsetTarget = THREE.MathUtils.clamp(
        offsetTarget + outward * 3.0,
        -hw + 1.3,
        hw - 1.3,
      );
    }

    // ---- speed planning from the precomputed circuit profile -------------
    // The profile is built from the actual racing-line curvature and includes
    // the braking envelope. It is the hard corner/grip budget for this driver.
    const narrowFactor = Math.min(1, 0.86 + hw * 0.0225);
    const gripEnvelope = plan.speed[idx] * cornerScale * narrowFactor;

    // Straight-line pace modifiers (skill/machinery/form, field compression,
    // rubber-banding and slipstream) only raise the straight-line ceiling.
    // The final target is capped by gripEnvelope and by the local grip limit,
    // so none of these boosts can push a corner past achievable grip.
    const topCap = phys.topSpeed * (0.965 + 0.03 * this.skill);
    const formAmplitude = 0.006 + (1 - this.skill) * 0.008;
    const form = 1 + formAmplitude * Math.sin(this.formPhase + this.clock * this.formRate);
    let straightBoost = this.pace * form;
    if (w.leaderProgress !== undefined) {
      const deficit = w.leaderProgress - w.progress;
      if (deficit > 0.02) {
        straightBoost *= 1 + Math.min(0.018, (deficit - 0.02) * 0.22);
      }
    }
    // light rubber banding against the player, much softer than before
    const gapToPlayer = w.playerProgress - w.progress;
    straightBoost *= 1 + THREE.MathUtils.clamp(gapToPlayer * 0.45, -0.012, 0.012);
    straightBoost *= 1 + 0.038 * phys.draft;
    let targetSpeed = Math.min(topCap * straightBoost, gripEnvelope);

    // Explicit physical cornering clamp using actual racing-line curvature,
    // current tyre grip, damage and the driver's skill margin.
    const lineCurv = Math.abs(plan.lineCurvature[idx] ?? plan.curvature[idx]);
    if (lineCurv > 1e-5) {
      const margin = Math.max(
        0.52,
        Math.min(1, 0.66 + 0.18 * THREE.MathUtils.clamp(this.skill, 0, 1) + traits.braking),
      );
      const physical =
        Math.sqrt((maxLateralAcceleration(grip, phys.damage) * margin) / lineCurv) * narrowFactor;
      targetSpeed = Math.min(targetSpeed, physical);
    }

    // Mistakes and running wide only reduce the target, never increase it.
    if (this.mistake) targetSpeed *= 0.92;
    if (roughOff) {
      const overflow = Math.max(0, absLateral - (hw - 0.25));
      targetSpeed *= Math.max(0.62, 1 - overflow * 0.08);
    }
    if (pit) targetSpeed = Math.min(targetSpeed, pit.targetSpeed);
    if (w.speedLimit !== undefined) targetSpeed = Math.min(targetSpeed, w.speedLimit);
    if (w.cruise) targetSpeed = Math.min(targetSpeed, 16);
    // a pitting car may need to stop completely, so it has no speed floor
    targetSpeed = Math.max(pit || w.cruise ? 0 : 15, targetSpeed);

    // ---- follow traffic safely -------------------------------------------
    // Apply for every upcoming car in our lane, not just the nearest one, and
    // never skip during the launch: a car that is slow or stopped ahead is a
    // hazard from the first metre of the race.
    if (!pit) {
      const decel = maxBrakingDeceleration(grip);
      for (const t of traffic) {
        if (t.gap <= 0.05) continue;
        if (t.gap > Math.max(45, speed * 3.2)) continue;
        const inCurrentLane = Math.abs(t.lat - w.lateral) < 2.75;
        const inTargetLane = Math.abs(t.lat - this.offset) < 2.7;
        const aheadLane = Math.abs(t.lat - offsetTarget) < 2.55;
        if (!inCurrentLane && !inTargetLane && !(aheadLane && !overtaking)) continue;
        // If we committed to a clear side and are not overlapping, we can pass.
        if (overtaking && !inCurrentLane && !inTargetLane) continue;
        const extraGap = launch ? 3.5 : 0;
        const safe = followingSpeedCap(
          t.speed,
          Math.max(0, t.gap - extraGap),
          speed,
          decel,
        );
        targetSpeed = Math.min(targetSpeed, safe);
      }
      if (squeezed && lead && lead.gap > 0 && lead.gap < 12) {
        targetSpeed = Math.min(targetSpeed, Math.max(0, lead.speed - 1));
      }
    }

    this.lastTargetSpeed = targetSpeed;

    // Shorter steering lookahead on tighter sections improves turn-in without
    // making the car chase every small sample in a straight.
    const lookahead =
      pit?.offset !== undefined ? 6 + speed * 0.16 : 5.5 + speed * 0.24;
    const target = path.offsetPoint(
      wrap(idx + Math.round(lookahead / spacing)),
      this.offset,
    );
    const desiredYaw = Math.atan2(target.x - phys.pos.x, target.z - phys.pos.z);
    const err = wrapAngle(desiredYaw - phys.yaw);
    // yaw-rate damping: with real tyre forces the car needs a stabilising
    // term, or a small heading error becomes an oscillation
    const steer = THREE.MathUtils.clamp(
      err * 2.2 - phys.yawRate * 0.68,
      -1,
      1,
    );

    let throttle = speed < targetSpeed ? 1 : 0;
    if (this.mistake?.kind === 'lift') throttle *= 0.25;
    const brake =
      speed > targetSpeed * 1.02
        ? THREE.MathUtils.clamp((speed - targetSpeed) / 7, 0, 1)
        : 0;
    const ers =
      !pit &&
      speed < targetSpeed - 4 &&
      speed > 28 &&
      phys.boost > 0.45 &&
      Math.abs(plan.curvature[idx]) < 0.004;

    return { throttle, brake, steer, ers, handbrake: false };
  }
}
