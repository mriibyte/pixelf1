/**
 * Race control: the single owner of flag state, safety-car deployment and
 * red-flag suspension. The race simulation feeds it the state of every car and
 * asks it how fast a car may go and whether overtaking is allowed; the race
 * owns the physical safety-car entity and the restart procedure.
 */

export type FlagState =
  | 'none'
  | 'green'
  | 'yellow'
  | 'double-yellow'
  | 'red'
  | 'vsc'
  | 'chequered';

/**
 * deploying: field catches the queue; leading: queue formed behind the SC;
 * in-lap: lights out, SC heads for the pit entry; ending: SC is in, the
 * leader sets the pace and nobody may pass until the control line.
 */
export type SafetyCarPhase = 'none' | 'deploying' | 'leading' | 'in-lap' | 'ending';
export type VscPhase = 'none' | 'active' | 'ending';
export type RedPhase = 'none' | 'slowing' | 'stopped';

export interface ControlCar {
  id: number;
  index: number;
  speed: number;
  progress: number;
  offTrack: boolean;
  onTrack: boolean;
  inPit: boolean;
  retired: boolean;
  finished: boolean;
  damage: number;
}

export interface FlagZone {
  /** 1..3 */
  sector: number;
  level: 'yellow' | 'double-yellow';
  /** sample index where the hazard sits */
  index: number;
  /** samples the flag reaches back before / forward past the hazard */
  behind: number;
  ahead: number;
}

export interface ControlContext {
  count: number;
  /** laps still to run; no safety car inside the last two */
  lapsLeft: number;
  racing: boolean;
  raceTime: number;
  /** metres per path sample */
  spacing: number;
  /** every running car is bunched up behind the safety car */
  queueFormed: boolean;
}

export type ControlEvent =
  | { kind: 'sc-deploy'; reason: string }
  | { kind: 'sc-in' }
  | { kind: 'vsc'; on: boolean }
  | { kind: 'red-flag'; reason: string }
  | 'sc-ended'
  | 'green';

/** Seconds a stranded car needs before its sector goes yellow. */
const YELLOW_AFTER = 1.1;
const DOUBLE_AFTER = 6;
const SC_AFTER = 4.5;
const RED_AFTER = 28;
const SC_COOLDOWN = 42;
const RED_COOLDOWN = 32;
const MAX_SC = 3;
/** safety car stays out at least this long, and at most this long waiting for the queue */
const SC_MIN_OUT = 20;
const SC_MAX_QUEUE_WAIT = 40;
/** off-road stranded car that is not blocking the road, before a VSC */
const VSC_AFTER = 8;
const VSC_ENDING = 3.5;
/** how long the red flag slows the field before the session is stopped */
export const RED_SLOW_TIME = 6;
/** yellow flag reaches this many metres before / after the hazard */
const YELLOW_BEHIND_M = 190;
const YELLOW_AHEAD_M = 45;
const INCIDENT_LIFE = 7;
/** speed factors, as a share of the car's max speed */
const SC_FACTOR = 0.62;
const VSC_FACTOR = 0.55;
const RED_FACTOR = 0.3;
const YELLOW_FACTOR = 0.72;
const DOUBLE_FACTOR = 0.5;
/** share of max speed lost per second as a neutralisation limit ramps in */
const RAMP_RED = 0.17;
const RAMP_SC = 0.16;
/** the zone limit is fully applied this many metres before the hazard */
const YELLOW_FULL_AT = 40;
const MAX_RED = 2;

interface Hazard {
  time: number;
  sector: number;
  index: number;
  onTrack: boolean;
}

/** A one-off crash site that waves a local yellow for a few seconds. */
interface Incident {
  index: number;
  life: number;
  double: boolean;
}

export class RaceControl {
  flag: FlagState = 'none';
  zones: FlagZone[] = [];
  scPhase: SafetyCarPhase = 'none';
  scTimer = 0;
  /** true once the field has been stopped for a red flag */
  suspended = false;
  redPhase: RedPhase = 'none';
  redTimer = 0;
  vscPhase: VscPhase = 'none';
  private vscTimer = 0;
  private incidents: Incident[] = [];
  private spacing = 5;
  private blue = new Set<number>();
  private hazard = new Map<number, Hazard>();
  private scCount = 0;
  private redCount = 0;
  private deployCooldown = 0;
  private redCooldown = 0;
  private clearTime = 0;
  private pending: ControlEvent[] = [];
  private sinceUpdate = 0;

  /** Race tells control when a car has been lapped so it can show blue. */
  setBlue(id: number, on: boolean): void {
    if (on) this.blue.add(id);
    else this.blue.delete(id);
  }

  isBlue(id: number): boolean {
    return this.blue.has(id);
  }

  /**
   * A heavy hit waves a local yellow at the crash site. It never calls the
   * safety car by itself: that needs a car that is actually stranded, which
   * update() sees on its own.
   */
  notifyCollision(severity: number, index: number): void {
    if (severity < 9 || this.suspended || this.redPhase !== 'none') return;
    const near = this.incidents.find(
      (i) => Math.abs(i.index - index) * this.spacing < 60,
    );
    const double = severity > 15;
    if (near) {
      near.life = INCIDENT_LIFE;
      near.double = near.double || double;
    } else {
      this.incidents.push({ index, life: INCIDENT_LIFE, double });
    }
  }

  /** Clear the hazard record for a car that has retired. */
  forget(id: number): void {
    this.hazard.delete(id);
    this.blue.delete(id);
  }

  takeEvents(): ControlEvent[] {
    const out = this.pending;
    this.pending = [];
    return out;
  }

  /**
   * Called every physics step. Cars that stop on the racing surface (or beach
   * themselves just off it) accumulate hazard time. A sustained hazard waves a
   * local yellow around the spot, then escalates: virtual safety car for a
   * car off the road, safety car for a blocked road, red flag when the circuit
   * cannot be cleared under neutralisation.
   */
  update(dt: number, cars: ControlCar[], ctx: ControlContext): void {
    this.sinceUpdate += dt;
    this.spacing = ctx.spacing;
    this.deployCooldown = Math.max(0, this.deployCooldown - dt);
    this.redCooldown = Math.max(0, this.redCooldown - dt);
    for (const i of this.incidents) i.life -= dt;
    this.incidents = this.incidents.filter((i) => i.life > 0);

    // red flag: the field is slowed first, then stopped by the race
    if (this.redPhase === 'slowing') this.redTimer += dt;
    if (!ctx.racing || this.suspended) return;

    // hazards are sampled a few times a second, not every physics step
    if (this.sinceUpdate < 0.12) return;
    const sample = this.sinceUpdate;
    this.sinceUpdate = 0;

    const seen = new Set<number>();
    let hazardCount = 0;
    let onTrackHazards = 0;
    let worstTimer = 0;
    let worst: ControlCar | null = null;

    for (const car of cars) {
      seen.add(car.id);
      if (car.retired || car.finished) {
        this.hazard.delete(car.id);
        continue;
      }
      if (car.inPit) {
        const h = this.hazard.get(car.id);
        if (h) h.time = Math.max(0, h.time - sample * 2);
        continue;
      }
      // A car is a hazard when it is genuinely stranded, not merely slow in
      // traffic, queued behind the safety car or pulling away from the grid.
      const settled = ctx.raceTime > 6;
      const stranded = settled && (
        car.speed < 1.2 ||
        (car.offTrack && car.speed < 3.5) ||
        (car.damage > 0.9 && car.speed < 8)
      );
      let h = this.hazard.get(car.id);
      if (stranded) {
        if (!h) {
          h = {
            time: 0,
            sector: sectorOf(car.index, ctx.count),
            index: car.index,
            onTrack: car.onTrack && !car.offTrack,
          };
          this.hazard.set(car.id, h);
        }
        h.index = car.index;
        h.time += sample;
        if (h.time > YELLOW_AFTER) {
          hazardCount++;
          if (h.onTrack) onTrackHazards++;
          if (h.time > worstTimer) {
            worstTimer = h.time;
            worst = car;
          }
        }
      } else if (h) {
        h.time = Math.max(0, h.time - sample * 1.8);
        if (h.time <= 0) this.hazard.delete(car.id);
      }
    }
    for (const id of [...this.hazard.keys()]) {
      if (!seen.has(id)) this.hazard.delete(id);
    }

    // ---- local yellow / double yellow zones ------------------------------
    const behind = Math.ceil(YELLOW_BEHIND_M / ctx.spacing);
    const ahead = Math.ceil(YELLOW_AHEAD_M / ctx.spacing);
    const zones: FlagZone[] = [];
    for (const h of this.hazard.values()) {
      if (h.time <= YELLOW_AFTER) continue;
      // a car sitting on the road is always a double yellow: be ready to stop
      const level: FlagZone['level'] =
        h.time > DOUBLE_AFTER || h.onTrack ? 'double-yellow' : 'yellow';
      zones.push({ sector: h.sector, level, index: h.index, behind, ahead });
    }
    for (const i of this.incidents) {
      zones.push({
        sector: sectorOf(i.index, ctx.count),
        level: i.double ? 'double-yellow' : 'yellow',
        index: i.index,
        behind,
        ahead,
      });
    }
    this.zones = zones;

    if (hazardCount > 0) this.clearTime = 0;
    else this.clearTime += sample;

    // ---- flag colour -----------------------------------------------------
    if (this.redPhase !== 'none') {
      this.flag = 'red';
    } else if (this.scPhase !== 'none' && this.scPhase !== 'ending') {
      this.flag = 'yellow';
    } else if (this.vscPhase !== 'none') {
      this.flag = 'vsc';
    } else if (zones.some((z) => z.level === 'double-yellow')) {
      this.flag = 'double-yellow';
    } else if (zones.length) {
      this.flag = 'yellow';
    } else if (this.scPhase === 'none') {
      this.flag = 'green';
    }

    const redLive = this.redPhase !== 'none';
    const scLive = this.scPhase !== 'none';
    const scAllowed = this.scCount < MAX_SC && ctx.lapsLeft > 2;

    // ---- safety car deployment ------------------------------------------
    if (!scLive && !redLive && scAllowed && this.deployCooldown <= 0) {
      const blocked = worst !== null && worst.onTrack && worstTimer > SC_AFTER;
      // two stranded cars, or one blocking the road for long enough
      const multiple = onTrackHazards >= 2 || hazardCount >= 3;
      if (blocked || multiple) {
        this.scPhase = 'deploying';
        this.scTimer = 0;
        this.scCount++;
        this.deployCooldown = SC_COOLDOWN;
        // a VSC that was already running hands over to the real thing
        this.vscPhase = 'none';
        this.pending.push({ kind: 'sc-deploy', reason: blocked ? 'STRANDED CAR' : 'MULTIPLE INCIDENTS' });
      }
    }

    // ---- virtual safety car ----------------------------------------------
    // For what is not worth a safety car: a car beached off the road, or any
    // blocked road when a safety car is no longer allowed (late in the race).
    if (!this.scLiveNow() && !redLive) {
      if (this.vscPhase === 'none') {
        const beached = worst !== null && worstTimer > VSC_AFTER;
        const blockedLate = worst !== null && worst.onTrack && worstTimer > SC_AFTER && !scAllowed;
        if (beached || blockedLate) {
          this.vscPhase = 'active';
          this.vscTimer = 0;
          this.pending.push({ kind: 'vsc', on: true });
        }
      } else if (this.vscPhase === 'active') {
        this.vscTimer += sample;
        if (hazardCount === 0 && this.clearTime > 4 && this.vscTimer > 6) {
          this.vscPhase = 'ending';
          this.vscTimer = 0;
        }
      } else {
        this.vscTimer += sample;
        if (hazardCount > 0) {
          this.vscPhase = 'active';
        } else if (this.vscTimer > VSC_ENDING) {
          this.vscPhase = 'none';
          this.flag = 'green';
          this.pending.push({ kind: 'vsc', on: false });
        }
      }
    }

    // ---- safety car in this lap ------------------------------------------
    if (this.scPhase === 'deploying' || this.scPhase === 'leading') {
      this.scTimer += sample;
      const bunched = ctx.queueFormed || this.scTimer > SC_MAX_QUEUE_WAIT;
      if (this.scTimer > SC_MIN_OUT && hazardCount === 0 && this.clearTime > 5 && bunched) {
        this.scPhase = 'in-lap';
        this.pending.push({ kind: 'sc-in' });
      }
    } else if (this.scPhase === 'in-lap' || this.scPhase === 'ending') {
      this.scTimer += sample;
    }

    // ---- red flag --------------------------------------------------------
    if (
      !this.suspended &&
      this.redPhase === 'none' &&
      this.redCount < MAX_RED &&
      this.redCooldown <= 0 &&
      ctx.lapsLeft > 0 &&
      ctx.raceTime > 20
    ) {
      const blockedTrack =
        worst !== null && worst.onTrack && worstTimer > RED_AFTER;
      // a red flag needs the road genuinely blocked: a lone stopped car or a
      // busy first corner is a safety car, not a suspension
      const pileUp = onTrackHazards >= 4 && worstTimer > 10;
      if (blockedTrack || pileUp) {
        this.redCount++;
        this.redCooldown = RED_COOLDOWN;
        this.redPhase = 'slowing';
        this.redTimer = 0;
        this.flag = 'red';
        this.scPhase = 'none';
        this.vscPhase = 'none';
        this.pending.push({ kind: 'red-flag', reason: 'CIRCUIT BLOCKED' });
      }
    }
  }

  private scLiveNow(): boolean {
    return this.scPhase !== 'none';
  }

  /** True once the red-flag slow-down is over and the field should stop. */
  get redSlowDone(): boolean {
    return this.redPhase === 'slowing' && this.redTimer >= RED_SLOW_TIME;
  }

  /** The race has stopped the field: the session is suspended. */
  onRedStopped(): void {
    this.redPhase = 'stopped';
    this.suspended = true;
    this.zones = [];
    this.incidents = [];
    this.hazard.clear();
    this.flag = 'red';
  }

  /** The race has cleared a suspension and restarted the field. */
  onRestarted(): void {
    this.suspended = false;
    this.redPhase = 'none';
    this.redTimer = 0;
    this.hazard.clear();
    this.zones = [];
    this.incidents = [];
    this.flag = 'green';
    this.clearTime = 0;
    this.redCooldown = RED_COOLDOWN;
  }

  /** Race finished with the chequered flag. */
  finish(): void {
    this.flag = 'chequered';
    this.zones = [];
    this.scPhase = 'none';
    this.vscPhase = 'none';
    this.redPhase = 'none';
    this.suspended = false;
  }

  /** The safety car is on the circuit and the field is queued behind it. */
  markLeading(): void {
    if (this.scPhase === 'deploying') this.scPhase = 'leading';
  }

  /** The safety car has turned into the pit lane: the leader sets the pace. */
  scPulledIn(): void {
    if (this.scPhase !== 'in-lap') return;
    this.scPhase = 'ending';
    this.scTimer = 0;
  }

  /** Leader crossed the control line: racing resumes. */
  scEnded(): void {
    if (this.scPhase === 'none') return;
    this.scPhase = 'none';
    this.scTimer = 0;
    this.deployCooldown = Math.max(this.deployCooldown, 18);
    this.flag = 'green';
    this.pending.push('green');
    this.pending.push('sc-ended');
  }

  /**
   * Speed multiplier race control imposes at a sample. Zero means "stop":
   * the race uses that for a suspended session, not for racing speed.
   */
  speedFactorAt(index: number, count: number): number {
    if (this.suspended) return 0;
    // limits ramp in over a couple of seconds so the field brakes in a
    // progression instead of everyone hitting the same wall at once
    if (this.redPhase === 'slowing') {
      return Math.max(RED_FACTOR, 1 - RAMP_RED * this.redTimer);
    }
    if (this.scPhase === 'ending') return 1;
    if (this.scPhase !== 'none') return Math.max(SC_FACTOR, 1 - RAMP_SC * this.scTimer);
    if (this.vscPhase !== 'none') {
      return Math.max(VSC_FACTOR, 1 - RAMP_SC * (this.vscPhase === 'active' ? this.vscTimer : 9));
    }
    const zone = this.zoneAt(index, count);
    if (!zone) return 1;
    const zoneF = zone.level === 'double-yellow' ? DOUBLE_FACTOR : YELLOW_FACTOR;
    // approaching the hazard the limit tightens with distance, so the brake
    // zone is ~150 m long rather than a step at the flag board
    let d = (index - zone.index + count) % count;
    if (d > count / 2) d -= count;
    const metresBefore = -d * this.spacing;
    if (metresBefore <= YELLOW_FULL_AT) return zoneF;
    const t = Math.min(1, (metresBefore - YELLOW_FULL_AT) / (YELLOW_BEHIND_M - YELLOW_FULL_AT));
    return zoneF + (1 - zoneF) * t;
  }

  /** The flag zone covering a sample, if any (the harsher one wins). */
  zoneAt(index: number, count: number): FlagZone | null {
    let found: FlagZone | null = null;
    for (const z of this.zones) {
      let d = (index - z.index + count) % count;
      if (d > count / 2) d -= count;
      if (d < -z.behind || d > z.ahead) continue;
      if (!found || z.level === 'double-yellow') found = z;
    }
    return found;
  }

  /** Overtaking is banned under a yellow, VSC, red or the safety car. */
  overtakingAllowed(index: number, count: number): boolean {
    if (this.suspended || this.redPhase !== 'none') return false;
    if (this.scPhase !== 'none') return false;
    if (this.vscPhase !== 'none') return false;
    return !this.zoneAt(index, count);
  }

  /** Cap is a hard limit (SC / VSC / red) rather than a local yellow zone. */
  get neutralised(): boolean {
    return this.scPhase !== 'none' || this.vscPhase !== 'none' || this.redPhase !== 'none';
  }

  get busy(): boolean {
    return this.neutralised || this.suspended || this.zones.length > 0;
  }
}

export function sectorOf(index: number, count: number): number {
  return Math.max(1, Math.min(3, Math.floor((index / Math.max(1, count)) * 3) + 1));
}
