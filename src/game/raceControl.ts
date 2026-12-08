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
  | 'chequered';

export type SafetyCarPhase = 'none' | 'deploying' | 'leading' | 'in-lap';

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
}

export interface ControlContext {
  count: number;
  /** laps still to run; no safety car inside the last two */
  lapsLeft: number;
  racing: boolean;
  /** true while the physical safety car is on the circuit */
  scOnTrack: boolean;
  /** how long the safety car has been out */
  scTime: number;
  raceTime: number;
}

export type ControlEvent =
  | { kind: 'sc-deploy'; reason: string }
  | { kind: 'sc-in' }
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
const MAX_RED = 2;
const MESSAGE_LIFE = 5;

interface Hazard {
  time: number;
  sector: number;
  onTrack: boolean;
}

interface Message {
  text: string;
  tone: 'green' | 'yellow' | 'red' | 'blue';
  life: number;
}

export class RaceControl {
  flag: FlagState = 'none';
  zones: FlagZone[] = [];
  scPhase: SafetyCarPhase = 'none';
  scTimer = 0;
  /** race time the safety car was first requested */
  scDeployTime = -1;
  suspended = false;
  /** 0..1 priority of the last incident that triggered a suspension */
  restartCountdown = 0;
  messages: Message[] = [];
  private blue = new Set<number>();
  private hazard = new Map<number, Hazard>();
  private scCount = 0;
  private redCount = 0;
  private deployCooldown = 0;
  private redCooldown = 0;
  private clearTime = 0;
  private pending: ControlEvent[] = [];
  private sinceUpdate = 0;

  reset(): void {
    this.flag = 'none';
    this.zones = [];
    this.scPhase = 'none';
    this.scTimer = 0;
    this.scDeployTime = -1;
    this.suspended = false;
    this.restartCountdown = 0;
    this.blue.clear();
    this.hazard.clear();
    this.messages = [];
    this.scCount = 0;
    this.redCount = 0;
    this.deployCooldown = 0;
    this.redCooldown = 0;
    this.clearTime = 0;
    this.pending = [];
    this.sinceUpdate = 0;
  }

  /** Race tells control when a car has been lapped so it can show blue. */
  setBlue(id: number, on: boolean): void {
    if (on) this.blue.add(id);
    else this.blue.delete(id);
  }

  isBlue(id: number): boolean {
    return this.blue.has(id);
  }

  notifyCollision(severity: number): void {
    // A heavy impact is an immediate safety-car trigger. Set the phase here,
    // rather than only queueing an event, so the physical SC can deploy on the
    // next simulation step.
    // resolveCarCollisions only reports impacts above 6 m/s. Treat a
    // genuinely hard reported impact as a deployment trigger; the previous
    // 9 m/s cutoff let many heavy shunts produce only a yellow flag.
    if (severity < 7) return;
    if (this.scPhase !== 'none' || this.scCount >= MAX_SC) return;
    if (this.deployCooldown > 0) return;
    this.scPhase = 'deploying';
    this.scTimer = 0;
    this.scCount++;
    this.deployCooldown = SC_COOLDOWN;
    this.push('SAFETY CAR DEPLOYED', 'yellow');
    this.pending.push({ kind: 'sc-deploy', reason: 'COLLISION' });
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

  takeMessage(): Message | null {
    return this.messages.length ? this.messages[this.messages.length - 1] : null;
  }

  private push(text: string, tone: Message['tone']): void {
    this.messages.push({ text, tone, life: MESSAGE_LIFE });
    if (this.messages.length > 6) this.messages.shift();
  }

  /**
   * Called every physics step. Cars that stop on the racing surface (or beach
   * themselves just off it) accumulate hazard time; sustained hazards become a
   * local yellow, then trigger the safety car, then a red flag.
   */
  update(dt: number, cars: ControlCar[], ctx: ControlContext): void {
    this.sinceUpdate += dt;
    this.deployCooldown = Math.max(0, this.deployCooldown - dt);
    this.redCooldown = Math.max(0, this.redCooldown - dt);
    for (const m of this.messages) m.life -= dt;
    this.messages = this.messages.filter((m) => m.life > 0);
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
      // A retired car is stationary at the incident site and must still
      // count as a hazard. Only normally finished cars leave hazard tracking.
      if (car.finished && !car.retired) {
        this.hazard.delete(car.id);
        continue;
      }
      if (car.inPit) {
        const h = this.hazard.get(car.id);
        if (h) h.time = Math.max(0, h.time - sample * 2);
        continue;
      }
      // A car is a hazard when it is genuinely stranded, not merely slow in
      // traffic or pulling away from the grid.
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
            onTrack: car.onTrack && !car.offTrack,
          };
          this.hazard.set(car.id, h);
        }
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

    // ---- local / double yellow zones ------------------------------------
    const zones: FlagZone[] = [];
    for (const h of this.hazard.values()) {
      if (h.time <= YELLOW_AFTER) continue;
      const level: FlagZone['level'] = h.time > DOUBLE_AFTER ? 'double-yellow' : 'yellow';
      const existing = zones.find((z) => z.sector === h.sector);
      if (!existing) zones.push({ sector: h.sector, level, index: 0 });
      else if (level === 'double-yellow') existing.level = level;
    }
    this.zones = zones;

    const scLive = this.scPhase !== 'none';
    if (!scLive && hazardCount === 0) this.clearTime += sample;
    else this.clearTime = 0;

    // ---- flag colour -----------------------------------------------------
    if (scLive) {
      this.flag = 'yellow';
    } else if (zones.some((z) => z.level === 'double-yellow')) {
      this.flag = 'double-yellow';
    } else if (zones.length) {
      this.flag = 'yellow';
    } else if (this.scPhase === 'none') {
      this.flag = 'green';
    }

    // ---- safety car deployment ------------------------------------------
    if (!scLive && this.scCount < MAX_SC && ctx.lapsLeft > 2) {
      const blocked = worst !== null && worst.onTrack && worstTimer > SC_AFTER;
      // two stranded cars, or one blocking the road for long enough
      const multiple = onTrackHazards >= 2 || hazardCount >= 3;
      if (this.deployCooldown <= 0 && (blocked || multiple)) {
        this.scPhase = 'deploying';
        this.scTimer = 0;
        this.scCount++;
        this.deployCooldown = SC_COOLDOWN;
        this.scDeployTime = ctx.raceTime;
        this.push('SAFETY CAR DEPLOYED', 'yellow');
        this.pending.push({ kind: 'sc-deploy', reason: blocked ? 'STRANDED CAR' : 'MULTIPLE INCIDENTS' });
      }
    }

    // ---- safety car in this lap -----------------------------------------
    if (this.scPhase === 'deploying' || this.scPhase === 'leading') {
      this.scTimer += sample;
      if (this.scTimer > 14 && hazardCount === 0 && this.clearTime > 5) {
        this.scPhase = 'in-lap';
        this.push('SAFETY CAR IN THIS LAP', 'yellow');
        this.pending.push({ kind: 'sc-in' });
      }
    } else if (this.scPhase === 'in-lap') {
      this.scTimer += sample;
    }

    // ---- red flag --------------------------------------------------------
    if (
      !this.suspended &&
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
        this.suspended = true;
        this.redCount++;
        this.redCooldown = RED_COOLDOWN;
        this.flag = 'red';
        this.scPhase = 'none';
        this.push('RED FLAG · RACE SUSPENDED', 'red');
        this.pending.push({ kind: 'red-flag', reason: 'CIRCUIT BLOCKED' });
      }
    }
  }

  /** The race has cleared a suspension and restarted the field. */
  onRestarted(): void {
    this.suspended = false;
    this.hazard.clear();
    this.zones = [];
    this.flag = 'green';
    this.clearTime = 0;
    this.redCooldown = RED_COOLDOWN;
    this.push('GREEN FLAG · RACE RESUMED', 'green');
  }

  /** Race finished with the chequered flag. */
  finish(): void {
    this.flag = 'chequered';
    this.zones = [];
    this.scPhase = 'none';
    this.suspended = false;
    this.push('CHEQUERED FLAG', 'green');
  }

  /** The safety car is on the circuit and the field is queued behind it. */
  markLeading(): void {
    if (this.scPhase === 'deploying') this.scPhase = 'leading';
  }

  /** Physical safety car has left the circuit; racing resumes. */
  scEnded(): void {
    if (this.scPhase === 'none') return;
    this.scPhase = 'none';
    this.scTimer = 0;
    this.deployCooldown = Math.max(this.deployCooldown, 18);
    this.flag = 'green';
    this.push('GREEN FLAG · SAFETY CAR IN', 'green');
    this.pending.push('green');
    this.pending.push('sc-ended');
  }

  /**
   * Speed multiplier race control imposes at a sample. Zero means "stop":
   * the race uses that for a suspended session, not for racing speed.
   */
  speedFactorAt(index: number, count: number): number {
    if (this.suspended) return 0;
    if (this.scPhase !== 'none') return 0.4;
    const sector = sectorOf(index, count);
    const zone = this.zones.find((z) => z.sector === sector);
    if (!zone) return 1;
    return zone.level === 'double-yellow' ? 0.45 : 0.65;
  }

  /** Overtaking is banned under a yellow, double yellow or the safety car. */
  overtakingAllowed(index: number, count: number): boolean {
    if (this.suspended) return false;
    if (this.scPhase !== 'none') return false;
    const sector = sectorOf(index, count);
    return !this.zones.some((z) => z.sector === sector);
  }

  get busy(): boolean {
    return this.scPhase !== 'none' || this.suspended || this.zones.length > 0;
  }
}

export function sectorOf(index: number, count: number): number {
  return Math.max(1, Math.min(3, Math.floor((index / Math.max(1, count)) * 3) + 1));
}
