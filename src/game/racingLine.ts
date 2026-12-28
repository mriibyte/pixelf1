import { maxBrakingDeceleration, maxLateralAcceleration } from '../car/physics';
import type { TrackPath } from '../track/path';

export type DriverPersonality =
  | 'aggressive'
  | 'defensive'
  | 'balanced'
  | 'smooth'
  | 'opportunistic';

export interface DriverTraits {
  /** how eagerly the driver attempts a pass and how late they brake */
  aggression: number;
  /** how strongly the driver protects position and leaves room */
  defense: number;
  /** how carefully the driver manages sliding and tyres */
  consistency: number;
  /** how much rubber the driver saves (1 = neutral, <1 = less wear) */
  tyreCare: number;
  /** extra corner-speed commitment from late braking */
  braking: number;
  /** personal line offset preference, metres */
  lineBias: number;
}

export const DRIVER_TRAITS: Record<DriverPersonality, DriverTraits> = {
  aggressive: { aggression: 1.0, defense: 0.65, consistency: 0.72, tyreCare: 1.12, braking: 0.045, lineBias: 0.15 },
  defensive: { aggression: 0.5, defense: 1.0, consistency: 0.86, tyreCare: 0.97, braking: -0.02, lineBias: -0.15 },
  balanced: { aggression: 0.7, defense: 0.7, consistency: 0.85, tyreCare: 1.0, braking: 0, lineBias: 0 },
  smooth: { aggression: 0.55, defense: 0.6, consistency: 0.95, tyreCare: 0.82, braking: -0.025, lineBias: 0.1 },
  opportunistic: { aggression: 0.85, defense: 0.6, consistency: 0.78, tyreCare: 0.98, braking: 0.015, lineBias: -0.1 },
};

const PERSONALITIES: DriverPersonality[] = [
  'aggressive',
  'defensive',
  'balanced',
  'smooth',
  'opportunistic',
];

export function personalityForSeed(seed: number): DriverPersonality {
  const s = Math.abs(Math.trunc(seed));
  return PERSONALITIES[(s * 7 + 3) % PERSONALITIES.length];
}

export interface TrackPlan {
  /** ideal lateral racing-line offset per sample, in metres */
  offset: Float32Array;
  /** signed smoothed curvature per sample */
  curvature: Float32Array;
  /** signed smoothed curvature of the offset racing line itself */
  lineCurvature: Float32Array;
  /**
   * Reference speed profile per sample in metres per second. Computed from
   * the actual planned racing-line curvature with full grip, a cornering
   * margin of REF_MARGIN and the physics braking and acceleration limits.
   * Drivers scale it for grip, skill and personality.
   */
  speed: Float32Array;
}

const REF_MARGIN = 0.86;
const REF_ACCEL = 11.5;
const REF_TOP = 108;
const planCache = new WeakMap<TrackPath, TrackPlan>();

interface RacingLineOffsets {
  curvature: Float32Array;
  offset: Float32Array;
}

const lineCache = new WeakMap<TrackPath, RacingLineOffsets>();

/** Smoothed curvature and ideal lateral racing-line offset for a track. */
function racingLineShape(path: TrackPath): RacingLineOffsets {
  const cached = lineCache.get(path);
  if (cached) return cached;
  const n = path.count;
  const spacing = path.spacing;
  const hw = path.halfWidth;
  const rawCurv = new Float32Array(n);
  for (let i = 0; i < n; i++) rawCurv[i] = path.samples[i].curvature;

  // Smooth signed curvature over roughly 16 m to remove sampling ripple.
  const kr = Math.max(1, Math.min(9, Math.round(8 / spacing)));
  const curvature = new Float32Array(n);
  let weightSum = 0;
  for (let d = -kr; d <= kr; d++) weightSum += kr + 1 - Math.abs(d);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let d = -kr; d <= kr; d++) {
      sum += rawCurv[((i + d) % n + n) % n] * (kr + 1 - Math.abs(d));
    }
    curvature[i] = sum / weightSum;
  }

  // Racing line: hug the inside of each bend, then fair the transitions into
  // a continuous entry/apex/exit line. Keeping the offset inside the track
  // edges by a car-width margin keeps side-by-side racing possible.
  const limit = Math.max(0.6, hw - (hw <= 6 ? 2.35 : hw <= 8 ? 2.3 : 2.4));
  const offset = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const hug = Math.max(-1, Math.min(1, curvature[i] * 145));
    offset[i] = hug * limit;
  }
  const passes = Math.max(18, Math.min(70, Math.round(2600 / Math.max(1, spacing))));
  for (let pass = 0; pass < passes; pass++) {
    const prev = offset.slice();
    for (let i = 0; i < n; i++) {
      const a = prev[(i - 1 + n) % n];
      const b = prev[i];
      const c = prev[(i + 1) % n];
      offset[i] = b + (a + c - 2 * b) * 0.28;
    }
  }
  // Final hard clamp so smoothing cannot push the line onto the kerb edge.
  for (let i = 0; i < n; i++) {
    offset[i] = Math.max(-limit, Math.min(limit, offset[i]));
  }
  const shape = { curvature, offset };
  lineCache.set(path, shape);
  return shape;
}

/** Lateral racing-line offset per sample, in metres (same line the AI drives). */
export function racingLineOffsets(path: TrackPath): Float32Array {
  return racingLineShape(path).offset;
}

/** Build the racing line and speed profile before a session starts. */
export function prepareTrackPlan(path: TrackPath): TrackPlan {
  const cached = planCache.get(path);
  if (cached) return cached;

  const n = path.count;
  const spacing = path.spacing;
  const { curvature, offset } = racingLineShape(path);

  // Curvature of the actual offset racing line, not the centreline. The
  // inside line can be tighter or much straighter than the centreline, and
  // using centreline curvature gave corner speeds for a line the car does
  // not drive. Compute heading change between chords of the offset polyline.
  const lineX = new Float32Array(n);
  const lineZ = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const s = path.samples[i];
    const off = offset[i];
    lineX[i] = s.pos.x + s.right.x * off;
    lineZ[i] = s.pos.z + s.right.z * off;
  }
  const rawLineCurv = new Float32Array(n);
  const span = Math.max(1, Math.round(8 / Math.max(0.5, spacing)));
  for (let i = 0; i < n; i++) {
    const ia = (i - span + n) % n;
    const ib = i;
    const ic = (i + span) % n;
    const ax = lineX[ia];
    const az = lineZ[ia];
    const bx = lineX[ib];
    const bz = lineZ[ib];
    const cx = lineX[ic];
    const cz = lineZ[ic];
    const h1 = Math.atan2(bx - ax, bz - az);
    const h2 = Math.atan2(cx - bx, cz - bz);
    let angle = h2 - h1;
    while (angle > Math.PI) angle -= Math.PI * 2;
    while (angle < -Math.PI) angle += Math.PI * 2;
    const d1 = Math.hypot(bx - ax, bz - az);
    const d2 = Math.hypot(cx - bx, cz - bz);
    const ds = Math.max(0.1, (d1 + d2) * 0.5);
    rawLineCurv[i] = angle / ds;
  }
  const lineCurvature = new Float32Array(n);
  const krLine = Math.max(1, Math.min(9, Math.round(8 / spacing)));
  let lineWeight = 0;
  for (let d = -krLine; d <= krLine; d++) lineWeight += krLine + 1 - Math.abs(d);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let d = -krLine; d <= krLine; d++) {
      sum += rawLineCurv[((i + d) % n + n) % n] * (krLine + 1 - Math.abs(d));
    }
    lineCurvature[i] = sum / lineWeight;
  }

  // Speed profile. Start from the lateral grip budget in each corner of the
  // actual racing line, then run backward braking and forward acceleration
  // passes around the loop.
  const speed = new Float32Array(n);
  const lateralBudget = maxLateralAcceleration(1, 0) * REF_MARGIN;
  for (let i = 0; i < n; i++) {
    const absCurv = Math.abs(lineCurvature[i]);
    speed[i] = absCurv > 1e-5 ? Math.sqrt(lateralBudget / absCurv) : REF_TOP;
    speed[i] = Math.min(speed[i], REF_TOP);
  }
  const brake = maxBrakingDeceleration(1);
  const stepSqBrake = 2 * brake * spacing;
  const stepSqAccel = 2 * REF_ACCEL * spacing;
  for (let loop = 0; loop < 2; loop++) {
    for (let k = n - 1; k >= 0; k--) {
      const next = speed[(k + 1) % n];
      speed[k] = Math.min(speed[k], Math.sqrt(next * next + stepSqBrake));
    }
    for (let k = 0; k < n; k++) {
      const prev = speed[(k - 1 + n) % n];
      speed[k] = Math.min(speed[k], Math.min(REF_TOP, Math.sqrt(prev * prev + stepSqAccel)));
    }
  }

  const plan: TrackPlan = { offset, curvature, lineCurvature, speed };
  planCache.set(path, plan);
  return plan;
}

/** Plan for a path, built on demand if the session did not precompute it. */
export function getTrackPlan(path: TrackPath): TrackPlan {
  return planCache.get(path) ?? prepareTrackPlan(path);
}

export function cornerSpeedScale(
  grip: number,
  damage: number,
  skill: number,
  traits: DriverTraits,
): number {
  const g = Math.max(0.2, grip);
  const dmg = 1 - 0.1 * Math.max(0, Math.min(1, damage));
  const margin = Math.max(
    0.52,
    Math.min(1.01, 0.66 + 0.18 * Math.max(0, Math.min(1, skill)) + traits.braking),
  );
  return Math.sqrt((g * dmg * margin) / REF_MARGIN);
}
