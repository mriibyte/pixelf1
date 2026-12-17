import type { RaceRules } from '../types';

/**
 * Pure gameplay rule helpers shared by the race simulation and tests.
 * Keeping the arithmetic here makes lap detection and track-limit decisions
 * deterministic and easy to verify without WebGL or the DOM.
 */

export type RulePresetId = 'arcade' | 'clean' | 'full';

export const RULE_PRESETS: Record<RulePresetId, { label: string; rules: RaceRules }> = {
  arcade: { label: 'ARCADE', rules: { penalties: false, collisions: false } },
  clean: { label: 'CLEAN', rules: { penalties: true, collisions: false } },
  full: { label: 'FULL', rules: { penalties: true, collisions: true } },
};

/** Which preset matches these rules, or null for a mixed combination. */
export function rulePresetId(rules: RaceRules): RulePresetId | null {
  for (const id of Object.keys(RULE_PRESETS) as RulePresetId[]) {
    const p = RULE_PRESETS[id].rules;
    if (p.penalties === rules.penalties && p.collisions === rules.collisions) return id;
  }
  return null;
}

/**
 * Put drivers on the grid in a preferred order. Unknown or repeated keys are
 * ignored and every driver left out fills the remaining slots in list order.
 */
export function orderGrid(allKeys: string[], preferred?: string[] | null): string[] {
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const k of allKeys) {
    if (seen.has(k)) continue;
    seen.add(k);
    unique.push(k);
  }
  const out: string[] = [];
  const used = new Set<string>();
  for (const k of preferred ?? []) {
    if (!seen.has(k) || used.has(k)) continue;
    used.add(k);
    out.push(k);
  }
  for (const k of unique) {
    if (used.has(k)) continue;
    used.add(k);
    out.push(k);
  }
  return out;
}

export interface LapAdvance {
  /** signed samples moved this step (negative when going backwards) */
  signed: number;
  /** true when the step crossed the start/finish line forwards */
  crossedLine: boolean;
  /** true when the step crossed each of the two sector boundaries (S1, S2) */
  crossedSectors: [boolean, boolean];
}

export function lapAdvance(prev: number, cur: number, count: number): LapAdvance {
  const N = count;
  const dp = (0 - prev + N) % N;
  const dc = (cur - prev + N) % N;
  const signed = dc > N / 2 ? dc - N : dc;
  const crossedLine = dc > 0 && dc < N / 2 && dp > 0 && dp <= dc;
  const crossedSectors: [boolean, boolean] = [false, false];
  for (let k = 0; k < 2; k++) {
    const target = Math.floor(((k + 1) * N) / 3);
    const bp = (target - prev + N) % N;
    const bc = (cur - prev + N) % N;
    crossedSectors[k] = bc > 0 && bc < N / 2 && bp > 0 && bp <= bc;
  }
  return { signed, crossedLine, crossedSectors };
}

/** A car finishes when it has crossed the line one more time than its laps. */
export function isFinishComplete(crossings: number, totalLaps: number): boolean {
  return crossings > totalLaps;
}

export interface GridAssignment {
  /** grid slot index (0 = pole) taken by the player */
  playerSlot: number;
  /** 1-based grid position shown on results */
  playerGrid: number;
  /** slots for the AI cars, in roster order */
  aiSlots: Array<{ slot: number; grid: number }>;
}

/** Place the player on the chosen grid slot and fill the other nine with AI. */
export function gridAssignment(grid: number, timeTrial: boolean): GridAssignment {
  if (timeTrial) return { playerSlot: 0, playerGrid: 1, aiSlots: [] };
  const slot = Math.max(0, Math.min(9, Math.round(grid) - 1));
  const aiSlots: Array<{ slot: number; grid: number }> = [];
  for (let i = 0; i < 10; i++) {
    if (i !== slot) aiSlots.push({ slot: i, grid: i + 1 });
  }
  return { playerSlot: slot, playerGrid: slot + 1, aiSlots };
}

export interface StrategyPlan {
  /** estimated green-flag laps on one set before the tyres go off */
  stintLaps: number;
  /** number of stops the plan expects */
  stops: number;
  /** lap after which the first stop is due, or null for a no-stop race */
  pitLap: number | null;
  /** short line for the pre-race card */
  text: string;
}

/** Rough tyre life in laps from the wear model and an average lap time. */
export function estimateStintLaps(lapSeconds: number, wearRate: number): number {
  // mirrors Race.wearTyres: 0.0035 * wearRate * (0.6 + slip*2.2 + speed*0.5)
  // with a typical average driver factor of 1.4, planned to 82% wear
  const wearPerSecond = 0.0035 * wearRate * 1.4;
  const laps = 0.82 / (wearPerSecond * Math.max(10, lapSeconds));
  return Math.max(1, Math.floor(laps));
}

/** Pre-race strategy hint for the chosen starting compound. */
export function strategyPlan(
  laps: number,
  trackLength: number,
  compound: 'soft' | 'medium' | 'hard' | 'inter' | 'wet',
  wet: boolean,
  wearRate: number,
): StrategyPlan {
  const lapSeconds = Math.max(10, trackLength / 48);
  const stintLaps = estimateStintLaps(lapSeconds, wearRate);
  const total = Math.max(1, laps);
  const stops = stintLaps >= total ? 0 : Math.ceil(total / stintLaps) - 1;
  if (stops === 0) {
    const wrongRubber = wet && (compound === 'soft' || compound === 'medium' || compound === 'hard');
    return {
      stintLaps,
      stops: 0,
      pitLap: null,
      text: wrongRubber
        ? 'WRONG TYRES FOR THE WET · PIT FOR WETS EARLY'
        : `NO STOP NEEDED · TYRES LAST ~${stintLaps} LAPS`,
    };
  }
  const first = Math.min(total - 1, stintLaps);
  return {
    stintLaps,
    stops,
    pitLap: first,
    text:
      stops === 1
        ? `1 STOP · PIT AFTER LAP ${first} · 1-5 PICKS NEW SET`
        : `${stops} STOPS · PIT AFTER LAP ${first} · 1-5 PICKS NEW SET`,
  };
}

export interface TrackLimitState {
  offTimer: number;
  offProgress: { progress: number; place: number } | null;
  limitsCooldown: number;
  /** true after the car has been off the circuit and before it rejoins */
  wasOffTrack?: boolean;
}

/**
 * Advance one step of the track-limits rule. Returns true exactly on the step
 * where a penalty must be applied (the caller adds the time and message).
 */
export function stepTrackLimits(
  state: TrackLimitState,
  enabled: boolean,
  racing: boolean,
  offTrack: boolean,
  speed: number,
  progress: number,
  position: number,
  dt: number,
): boolean {
  if (!enabled || !racing) {
    state.offTimer = 0;
    state.offProgress = null;
    state.wasOffTrack = false;
    state.limitsCooldown = 0;
    return false;
  }
  state.limitsCooldown = Math.max(0, state.limitsCooldown - dt);
  if (offTrack) {
    // Still off the circuit, even when slow: never evaluate a rejoin here.
    state.wasOffTrack = true;
    if (speed > 6) {
      state.offTimer += dt;
      if (!state.offProgress) {
        state.offProgress = { progress, place: position };
      }
    }
    return false;
  }
  let penalise = false;
  if (state.wasOffTrack && state.offProgress && state.offTimer > 1.2) {
    const gained = state.offProgress.place - position;
    const kept = progress - state.offProgress.progress;
    if (gained > 0 && kept > 0.0004 && state.limitsCooldown <= 0) {
      penalise = true;
    }
  }
  state.offTimer = 0;
  state.offProgress = null;
  state.wasOffTrack = false;
  return penalise;
}
