/**
 * Pit-stop controller, shared by the player and the AI.
 *
 * A car that wants a stop asks this module every step for a lateral target, a
 * speed cap and a hold signal. The cap follows a braking profile, so the car
 * arrives at its bay at walking pace and is held on the marks. That makes a
 * stop repeatable: it does not depend on how well a driver brakes.
 */

import { boxDistance, PIT_EXIT_GAP, PIT_LIMIT, type PitLane } from '../track/pit';

export type PitPhase = 'none' | 'approach' | 'stopping' | 'service' | 'out';

/** Deceleration used by the stop profile, in metres per second squared. */
export const PIT_BRAKE_DECEL = 7;
/**
 * Deceleration used to slow from racing speed to the pit limit before the
 * lane opens. It is close to what the car can really do, so a car does not
 * crawl down the whole straight.
 */
const PIT_APPROACH_DECEL = 18;

/** A car that missed its bay by more than this (metres) gives the stop up. */
const PIT_MISS_MARGIN = 6;

export interface PitState {
  pitPhase: PitPhase;
  /** true while the car still wants to stop in its bay */
  pitRequest: boolean;
}

export interface PitGuidance {
  phase: PitPhase;
  /** lateral offset to hold, or null to leave the line alone */
  offset: number | null;
  /** hard speed cap for this step, or null for no cap */
  cap: number | null;
  /** the car is on its marks: stop it and start the service */
  hold: boolean;
}

export interface PitQuery {
  pit: PitLane;
  /** path sample count */
  count: number;
  /** metres per path sample */
  spacing: number;
  index: number;
  speed: number;
  onLane: boolean;
  /** sample index of the car's own bay */
  box: number;
  /** half-length of a bay, in metres */
  bayMetres: number;
  state: PitState;
}

const IDLE: PitGuidance = { phase: 'none', offset: null, cap: null, hold: false };

/**
 * The distance a car needs to slow from its speed to the pit limit, plus a
 * short allowance so the call to come in is not made at the last metre.
 */
function brakeDistance(speed: number): number {
  return (speed * speed) / (2 * PIT_APPROACH_DECEL);
}

export function pitGuidance(o: PitQuery): PitGuidance {
  const { pit, count, spacing, state } = o;

  // in the bay: the crew is working, the car does not move
  if (state.pitPhase === 'service') {
    return { phase: 'service', offset: pit.serviceLane, cap: 0, hold: true };
  }

  const d = ((o.index - pit.entry) % count + count) % count;
  const inWindow = d < pit.span;

  if (!inWindow) {
    // back on the circuit: any sequence is over until the next request
    state.pitPhase = 'none';
    const toEntry = ((pit.entry - o.index) % count + count) % count;
    const metres = toEntry * spacing;
    // only start the approach once the car can reach the line at the limit
    if (!state.pitRequest || metres > brakeDistance(o.speed) + 40) return IDLE;
    state.pitPhase = 'approach';
    return {
      phase: 'approach',
      // move over to the pit side of the road just before the lane opens
      offset: metres < 45 ? pit.fastLane : null,
      cap: Math.max(PIT_LIMIT, Math.sqrt(2 * PIT_APPROACH_DECEL * metres)),
      hold: false,
    };
  }

  // a stop is done: run down the lane and blend back onto the circuit
  if (state.pitPhase === 'out') {
    const nearExit = d > pit.span - PIT_EXIT_GAP;
    return {
      phase: 'out',
      offset: nearExit ? 0 : pit.fastLane,
      cap: PIT_LIMIT,
      hold: false,
    };
  }

  // a car that is not stopping keeps its own line: the lane is optional, and
  // pulling every passing car into it at 60 km/h cost the whole field a lap
  if (!state.pitRequest) {
    state.pitPhase = 'none';
    return IDLE;
  }

  const toBox = -boxDistance(o.index, count, o.box) * spacing;
  // drove past the own bay: give the stop up instead of stopping in the road
  if (toBox < -Math.max(PIT_MISS_MARGIN, o.bayMetres)) {
    state.pitRequest = false;
    state.pitPhase = 'out';
    return { phase: 'out', offset: pit.fastLane, cap: PIT_LIMIT, hold: false };
  }

  state.pitPhase = 'stopping';
  // on the marks: hold the car for the crew
  if (toBox <= 0.7) {
    return { phase: 'stopping', offset: pit.serviceLane, cap: 0, hold: true };
  }
  // brake profile: the speed the car may still carry and stop on the marks
  return {
    phase: 'stopping',
    offset: pit.serviceLane,
    cap: Math.min(PIT_LIMIT, Math.sqrt(2 * PIT_BRAKE_DECEL * toBox) + 0.5),
    hold: false,
  };
}
