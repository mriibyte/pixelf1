import type { PitConfig } from '../types';
import { pitOuterOffset } from './path';

/** Pit lane layout exposed by the circuit and shared by surfaces and racing. */
export interface PitLane {
  /** sample index where the pit lane opens */
  entry: number;
  /** number of samples the pit lane runs for, wrapping around the lap */
  span: number;
  /** sample index of the player's bay; the team bays follow it */
  boxIndex: number;
  /** lateral offset of the lane's inner edge, where its wall stands */
  inner: number;
  /** lateral offset of the lane's outer edge, along the garages */
  outer: number;
  /** lateral offset of the through (fast) lane, on the wall side */
  fastLane: number;
  /** lateral offset of the service lane, where the bays sit */
  serviceLane: number;
}

/** Pit lane speed limit in metres per second (80 km/h). */
export const PIT_LIMIT = 80 / 3.6;

/** Stationary time for a tyre change, in seconds. */
export const PIT_SERVICE_TIME = 2.1;

/** Samples at each end of the lane where the separating wall is open. */
export const PIT_ENTRY_GAP = 34;
export const PIT_EXIT_GAP = 14;

/** The first bay sits this far past the opening, clear of the wall. */
export const PIT_BOX_AFTER_ENTRY = PIT_ENTRY_GAP + 4;

/** Height and thickness of the solid pit wall, in metres. */
export const PIT_WALL_HEIGHT = 1.15;
export const PIT_WALL_THICKNESS = 0.55;

/** Samples between neighbouring bays. Ten bays fill the space between the two
 *  wall openings with enough room to drive in and out of each box. */
export const PIT_BAY_GAP = 5;
export const PIT_BAYS = 10;

/** How far from a bay's centre a car still counts as stopped in it (metres). */
export const PIT_BOX_RADIUS = 4;

export function inPitWindow(pit: PitLane, index: number, count: number): boolean {
  return ((index - pit.entry + count) % count) < pit.span;
}

/**
 * True along the stretch where the pit lane is separated from the circuit by
 * its wall. The two ends stay open so cars can cross in and out.
 */
export function inPitWall(pit: PitLane, index: number, count: number): boolean {
  const d = (index - pit.entry + count) % count;
  return d >= PIT_ENTRY_GAP && d <= pit.span - PIT_EXIT_GAP;
}

/** Sample index of one of the lane's bays, slot 0 being the player's. */
export function pitBay(pit: PitLane, slot: number, count: number): number {
  return (pit.boxIndex + PIT_BAY_GAP * slot) % count;
}

/** Signed distance (in samples) from a pit box, shortest way round. */
export function boxDistance(index: number, count: number, box: number): number {
  const d = (index - box + count) % count;
  return d > count / 2 ? d - count : d;
}

/** Minimum pit lane length in samples so every bay fits between the openings. */
export const MIN_PIT_SPAN =
  PIT_BOX_AFTER_ENTRY + (PIT_BAYS - 1) * PIT_BAY_GAP + PIT_EXIT_GAP + 2;

/** Wrap a distance along the lap into [0, length). */
export function lapDist(d: number, length: number): number {
  if (length <= 0) return 0;
  return ((d % length) + length) % length;
}

export interface BuildPitLaneOptions {
  count: number;
  spacing: number;
  halfWidth: number;
  /** Distance to the nearest other stretch of the lap (90 m adjacency skip). */
  clearance: Float32Array;
  lapLength: number;
  /** Authored pit geometry. When absent the classic layout is rebuilt. */
  pit?: PitConfig;
  /** Entry sample index for the classic layout (already wrapped). */
  defaultEntry?: number;
  /** Exit sample index for the classic layout (already wrapped). */
  defaultExit?: number;
}

/**
 * Build a race PitLane. Authored pit distances are metres from the
 * start/finish line; without them the classic layout (entry near the end of
 * the lap, exit just after the line) is recreated exactly as before.
 */
export function buildPitLane(opts: BuildPitLaneOptions): PitLane {
  const { count: N, spacing, halfWidth: hw, clearance, lapLength } = opts;
  let entry: number;
  let exit: number;
  if (opts.pit) {
    entry = Math.floor(lapDist(opts.pit.entry, lapLength) / spacing) % N;
    exit = Math.floor(lapDist(opts.pit.exit, lapLength) / spacing) % N;
  } else {
    entry = ((opts.defaultEntry ?? N - 78) % N + N) % N;
    exit = ((opts.defaultExit ?? 24) % N + N) % N;
  }
  let span = (exit - entry + N) % N;
  if (span === 0) span = N;
  // Keep the lane long enough for the boxes even if an old save is too short.
  if (span < MIN_PIT_SPAN) span = MIN_PIT_SPAN;
  let pitClear = Infinity;
  for (let i = entry; i <= entry + span; i++) {
    pitClear = Math.min(pitClear, clearance[((i % N) + N) % N]);
  }
  let inner: number;
  let outer: number;
  if (opts.pit) {
    inner = Math.max(hw + 1.5, opts.pit.inner ?? hw + 2.2);
    const maxOuter = Math.max(hw + 6, pitClear - hw - 2.5);
    outer = Math.max(hw + 4, Math.min(opts.pit.outer, maxOuter));
  } else {
    outer = pitOuterOffset(pitClear, hw);
    inner = hw + 2.2;
  }
  // Two real lanes: a fast through lane on the wall side and a service lane
  // on the garage side, where the bays sit, so a stopped car never blocks
  // the lane and several cars can pit at once.
  const laneWidth = outer - inner;
  const fastLane = inner + Math.min(3.6, laneWidth * 0.24);
  const serviceLane = Math.min(
    outer - 0.8,
    Math.max(fastLane + 3.6, outer - 3.0),
  );
  return {
    entry,
    span,
    boxIndex: (entry + PIT_BOX_AFTER_ENTRY) % N,
    inner,
    outer,
    fastLane,
    serviceLane,
  };
}

export interface PitValidation {
  ok: boolean;
  errors: string[];
  warnings: string[];
}

/** Validate an authored pit configuration before saving. */
export function validatePit(opts: {
  pit: PitConfig;
  count: number;
  spacing: number;
  halfWidth: number;
  clearance: Float32Array;
  lapLength: number;
  curvature?: (index: number) => number;
}): PitValidation {
  const { pit, count: N, spacing, halfWidth: hw, clearance, lapLength } = opts;
  const errors: string[] = [];
  const warnings: string[] = [];
  const entryDist = lapDist(pit.entry, lapLength);
  const exitDist = lapDist(pit.exit, lapLength);
  const entry = Math.floor(entryDist / spacing) % N;
  const exit = Math.floor(exitDist / spacing) % N;
  const span = (exit - entry + N) % N;
  if (span < MIN_PIT_SPAN) {
    errors.push(
      `Pit lane is too short (${span} samples, needs at least ${MIN_PIT_SPAN}). Move the exit further from the entry.`,
    );
  }
  const inner = Math.max(hw + 1.5, pit.inner ?? hw + 2.2);
  if (pit.outer - inner < 3) {
    errors.push('Pit lane is too narrow. Move the pit lane further outside the circuit.');
  }
  if (pit.outer <= hw + 3) {
    errors.push('Pit lane needs to sit outside the track edge.');
  }
  let pitClear = Infinity;
  for (let i = entry; i <= entry + Math.max(span, 1); i++) {
    pitClear = Math.min(pitClear, clearance[((i % N) + N) % N]);
  }
  if (pit.outer > pitClear - hw - 1.5) {
    errors.push('Pit lane extends into the barrier or another part of the circuit.');
  }
  if (pit.outer <= 0) errors.push('Pit lane cannot be on the inside of the circuit.');
  // A pit lane on a tight corner is a warning, not a hard error: the cars can
  // still use it, but it will be awkward.
  if (opts.curvature && span > 0) {
    let peak = 0;
    for (let i = 0; i < Math.min(span, N); i++) {
      peak = Math.max(peak, Math.abs(opts.curvature((entry + i) % N)));
    }
    if (peak > 0.012) warnings.push('Pit lane passes through a tight corner.');
  }
  return { ok: errors.length === 0, errors, warnings };
}
