import * as THREE from 'three';
import type { Pt } from '../types';
import { detectCrossings } from './intersections';

export interface PathSample {
  pos: THREE.Vector3;
  tangent: THREE.Vector3;
  right: THREE.Vector3;
  curvature: number;
  dist: number;
}

export interface CornerInfo {
  /** sample index of the geometric apex */
  apex: number;
  /** first sample of the bend */
  start: number;
  /** last sample of the bend */
  end: number;
  /** turn direction: +1 turns to the right of the lap, -1 to the left */
  dir: number;
  /** apex radius in metres */
  radius: number;
}

export interface DrsZone {
  start: number;
  end: number;
  /** 1-based corner number before the zone (0 when the lap opens with it) */
  from: number;
  /** 1-based corner number after the zone */
  to: number;
}

/** Sensible default banking for a corner of this radius, in degrees. */
export function autoBankFor(radius: number): number {
  if (radius < 45) return 0;
  if (radius < 90) return 3;
  if (radius < 160) return 4.5;
  if (radius < 260) return 6;
  return 7.5;
}

export interface BridgeSpan {
  /** sample index at the middle of the raised deck */
  index: number;
  /** sample index of the road that passes underneath */
  lower: number;
  /** samples of ramp on each side of the deck */
  ramp: number;
  /** deck rise above the base elevation, in metres */
  height: number;
}

const UP = new THREE.Vector3(0, 1, 0);
const BRIDGE_HEIGHT = 6.4;
/** Lowest road height allowed. Keeps the lap above the flat ground plane. */
const MIN_ROAD_Y = -0.45;

export class TrackPath {
  readonly curve: THREE.CatmullRomCurve3;
  readonly samples: PathSample[] = [];
  readonly count: number;
  readonly length: number;
  readonly halfWidth: number;
  readonly spacing: number;
  readonly bridges: BridgeSpan[] = [];
  readonly corners: CornerInfo[];
  readonly drsZones: DrsZone[];
  /** Signed cross-slope (rise per metre to the path's right) at each sample. */
  readonly bankSlopes: Float32Array;

  constructor(
    points: Pt[],
    halfWidth: number,
    elevation = 0,
    waves = 2,
    banking: number[] = [],
    elevationProfile: number[] = [],
  ) {
    const n = points.length;
    const ctrl: THREE.Vector3[] = [];
    const profile = elevationProfile.length >= 2 ? elevationProfile : null;
    for (let i = 0; i < n; i++) {
      const p = points[i];
      const f = i / n;
      const y = profile
        ? sampleElevationProfile(profile, f)
        : elevation * Math.sin(f * Math.PI * 2 * waves);
      ctrl.push(new THREE.Vector3(p.x, y, p.z));
    }
    this.curve = new THREE.CatmullRomCurve3(ctrl, true, 'catmullrom', 0.5);
    const len = this.curve.getLength();
    this.length = len;
    this.halfWidth = halfWidth;
    const res = Math.max(240, Math.min(1600, Math.round(len / 2.6)));
    this.count = res;
    this.spacing = len / res;

    const pts = this.curve.getSpacedPoints(res);
    const raw = pts.slice(0, res);

    // Heights: the gentle elevation waves, plus a raised deck wherever the lap
    // runs over itself, so an overlapping drawing becomes a real flyover.
    const heights = new Float32Array(res);
    for (let i = 0; i < res; i++) {
      const f = i / res;
      heights[i] = profile
        ? sampleElevationProfile(profile, f)
        : elevation * Math.sin(f * Math.PI * 2 * waves);
    }
    const ramp = Math.max(10, Math.min(70, Math.round(80 / this.spacing)));
    const found = detectCrossings(raw, this.spacing, { minGapMetres: 24, maxCrossings: 8 });
    for (const span of found) {
      const deck = {
        index: this.wrap(span.index),
        lower: this.wrap(span.lower),
        ramp,
        height: BRIDGE_HEIGHT,
      };
      this.bridges.push(deck);
      for (let k = -ramp; k <= ramp; k++) {
        const t = Math.min(1, Math.abs(k) / ramp);
        const bump = 0.5 + 0.5 * Math.cos(Math.PI * t);
        heights[this.wrap(deck.index + k)] += BRIDGE_HEIGHT * bump;
      }
    }

    // Lift the whole lap so its lowest point stays clear of the flat grass
    // plane the scenery stands on (y = -0.9). Without this the road, kerbs
    // and gravel sinks under that plane on the low half of an elevation wave.
    let lowest = Infinity;
    for (let i = 0; i < res; i++) lowest = Math.min(lowest, heights[i]);
    const raiseBy = Math.max(0, MIN_ROAD_Y - lowest);
    if (raiseBy > 0) for (let i = 0; i < res; i++) heights[i] += raiseBy;

    for (let i = 0; i < res; i++) {
      const pos = raw[i].clone();
      pos.y = heights[i];
      const prevIndex = (i - 1 + res) % res;
      const nextIndex = (i + 1) % res;
      const prev = raw[prevIndex];
      const next = raw[nextIndex];
      // Bridge ramps alter the height profile after the centreline is sampled.
      // Derive the tangent from the final road heights as well, or cars and
      // trackside geometry see a flat direction while the rendered road climbs.
      const tangent = new THREE.Vector3(
        next.x - prev.x,
        heights[nextIndex] - heights[prevIndex],
        next.z - prev.z,
      ).normalize();
      const right = new THREE.Vector3().crossVectors(tangent, UP).normalize();
      this.samples.push({
        pos,
        tangent,
        right,
        curvature: 0,
        dist: i * this.spacing,
      });
    }

    for (let i = 0; i < res; i++) {
      const a = this.samples[(i - 3 + res) % res].tangent;
      const b = this.samples[(i + 3) % res].tangent;
      const cross = a.x * b.z - a.z * b.x;
      const dot = Math.max(-1, Math.min(1, a.dot(b)));
      const angle = Math.atan2(cross, dot);
      this.samples[i].curvature = angle / (this.spacing * 6);
    }

    this.corners = findCorners(this.samples, this.spacing);
    this.bankSlopes = new Float32Array(res);
    // Extend the banking profile beyond each detected corner and blend it
    // smoothly. This gives the full bend a stable camber instead of a short,
    // randomly truncated patch. Resolve overlaps by strongest magnitude while
    // retaining the sign, so left-hand banking is not discarded.
    for (let ci = 0; ci < this.corners.length; ci++) {
      const corner = this.corners[ci];
      const deg = Math.max(0, Math.min(12, banking[ci] ?? autoBankFor(corner.radius)));
      if (deg < 0.25) continue;
      const outside = corner.dir > 0 ? -1 : 1;
      const slope = Math.tan((deg * Math.PI) / 180) * outside;
      const span = (corner.end - corner.start + res) % res;
      const ramp = Math.max(2, Math.min(Math.round(30 / this.spacing), Math.floor(Math.max(6, span) / 2)));
      for (let k = -ramp; k <= span + ramp; k++) {
        const fade = Math.max(0, Math.min(1, (k + ramp) / ramp, (span + ramp - k) / ramp));
        const eased = fade * fade * (3 - 2 * fade);
        const index = this.wrap(corner.start + k);
        const candidate = slope * eased;
        if (Math.abs(candidate) > Math.abs(this.bankSlopes[index])) {
          this.bankSlopes[index] = candidate;
        }
      }
    }
    this.drsZones = findDrsZones(this.samples, this.corners, this.spacing);
  }

  wrap(i: number): number {
    return ((i % this.count) + this.count) % this.count;
  }

  /** Height offset of the banked road at a signed lateral distance. */
  bankHeight(index: number, lateral: number): number {
    return this.bankSlopes[this.wrap(index)] * THREE.MathUtils.clamp(lateral, -this.halfWidth, this.halfWidth);
  }

  /** Signed roll angle of the road cross-section at a sample. */
  bankAngleAt(index: number): number {
    return Math.atan(this.bankSlopes[this.wrap(index)]);
  }

  sample(i: number): PathSample {
    return this.samples[this.wrap(i)];
  }

  offsetPoint(i: number, lateral: number, lift = 0): THREE.Vector3 {
    const s = this.sample(i);
    return new THREE.Vector3(
      s.pos.x + s.right.x * lateral,
      s.pos.y + lift,
      s.pos.z + s.right.z * lateral,
    );
  }

  yawAt(i: number): number {
    const t = this.sample(i).tangent;
    return Math.atan2(t.x, t.z);
  }

  nearest(pos: THREE.Vector3, hint = -1): { index: number; lateral: number; distSq: number } {
    let best = -1;
    let bestD = Infinity;
    let bestVerticalError = Infinity;
    const check = (i: number) => {
      const index = this.wrap(i);
      const p = this.samples[index].pos;
      const dx = pos.x - p.x;
      const dy = pos.y - p.y;
      const dz = pos.z - p.z;
      // The track is a 3D loop: at a flyover, two road samples can share the
      // same x/z but belong to different decks. Include height when resolving
      // the surface so a car cannot snap to the road passing underneath.
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bestD) {
        bestD = d;
        bestVerticalError = Math.abs(dy);
        best = index;
      }
    };
    if (hint >= 0) {
      for (let k = -30; k <= 30; k++) check(hint + k);
      // If the hint belongs to the other level of a bridge, a local search
      // alone cannot see the correct deck. Re-check the whole path whenever
      // the closest hinted sample is several metres above/below the car.
      if (bestD > 3600 || (this.bridges.length > 0 && bestVerticalError > 2.5)) {
        best = -1;
        bestD = Infinity;
        bestVerticalError = Infinity;
      }
    }
    if (best < 0) {
      for (let i = 0; i < this.count; i++) check(i);
    }
    const s = this.samples[best];
    const lateral =
      (pos.x - s.pos.x) * s.right.x + (pos.z - s.pos.z) * s.right.z;
    return { index: best, lateral, distSq: bestD };
  }

  distTo(indexA: number, indexB: number): number {
    let d = indexB - indexA;
    if (d > this.count / 2) d -= this.count;
    if (d < -this.count / 2) d += this.count;
    return d * this.spacing;
  }

  pointAtDist(dist: number): THREE.Vector3 {
    const f = ((dist % this.length) + this.length) % this.length;
    const idx = f / this.spacing;
    const i0 = Math.floor(idx) % this.count;
    const i1 = (i0 + 1) % this.count;
    const t = idx - Math.floor(idx);
    return new THREE.Vector3().lerpVectors(this.samples[i0].pos, this.samples[i1].pos, t);
  }

  // 2D bounds for minimap / thumbnails
  bounds(): { minX: number; maxX: number; minZ: number; maxZ: number } {
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const s of this.samples) {
      minX = Math.min(minX, s.pos.x);
      maxX = Math.max(maxX, s.pos.x);
      minZ = Math.min(minZ, s.pos.z);
      maxZ = Math.max(maxZ, s.pos.z);
    }
    return { minX, maxX, minZ, maxZ };
  }
}

/** Smooth periodic interpolation of an elevation profile in metres. */
export function sampleElevationProfile(profile: number[], f: number): number {
  const n = profile.length;
  if (n === 0) return 0;
  if (n === 1) return profile[0];
  const t = ((f % 1) + 1) % 1;
  const scaled = t * n;
  const i0 = Math.floor(scaled) % n;
  const i1 = (i0 + 1) % n;
  const u = scaled - Math.floor(scaled);
  // Smoothstep keeps the gradient continuous across profile keys.
  const s = u * u * (3 - 2 * u);
  return profile[i0] + (profile[i1] - profile[i0]) * s;
}

/** Distance to the nearest non-adjacent part of the lap at every sample. */
const clearanceCache = new WeakMap<TrackPath, Map<number, Float32Array>>();

/** Minimum gap between the two barrier lines on neighbouring road sections. */
export const BARRIER_WALL_GAP = 0.5;

/**
 * Clamps a track-side surface offset so that both sides of two nearby road
 * sections stay on their own side of the gap between them. `clearance` is the
 * distance from this centreline to the nearest other centreline.
 */
/**
 * Safe maximum lateral offset on one side of a road sample. It accounts for
 * the gap to the nearest other road and for the inside of a tight bend, where
 * an offset strip would otherwise fold over itself.
 */
export function sideClearanceLimit(
  path: TrackPath,
  clearance: number,
  index: number,
  side: number,
  gap = 0.3,
): number {
  const idx = path.wrap(index);
  let limit = Number.isFinite(clearance)
    ? clearance * 0.5 - gap * 0.5
    : Infinity;
  const curvature = path.samples[idx].curvature;
  if (curvature * side > 1e-6) {
    limit = Math.min(limit, 1 / Math.abs(curvature) - 0.75);
  }
  return limit;
}

export function safeLateralOffset(
  clearance: number,
  halfWidth: number,
  desired: number,
  gap = 0.3,
  sideLimit = Infinity,
): number {
  const limit = Math.min(
    Number.isFinite(clearance) ? clearance * 0.5 - gap * 0.5 : Infinity,
    sideLimit,
  );
  return Math.max(halfWidth, Math.min(desired, limit));
}

/** Rendered and collision barrier offset for a normal guardrail. */
export function normalBarrierOffset(
  clearance: number,
  halfWidth: number,
  desired = halfWidth + 9.2,
  sideLimit = Infinity,
): number {
  const limit = Math.min(
    Number.isFinite(clearance)
      ? clearance * 0.5 - BARRIER_WALL_GAP * 0.5
      : Infinity,
    sideLimit,
  );
  return Math.max(halfWidth + 0.2, Math.min(desired, limit));
}

/** Outer pit-lane barrier offset, kept clear of both the pit lane and roads. */
export function pitBarrierOffset(
  clearance: number,
  halfWidth: number,
  pitOuter: number,
  sideLimit = Infinity,
): number {
  const other = normalBarrierOffset(clearance, halfWidth);
  const limit = Math.min(
    Number.isFinite(clearance) ? clearance - halfWidth - 0.6 : Infinity,
    Number.isFinite(clearance) ? clearance - other - BARRIER_WALL_GAP : Infinity,
    sideLimit,
  );
  return Math.max(halfWidth + 0.2, Math.min(pitOuter + 2.4, limit));
}

/** Pit lane outer edge, leaving room for its outer barrier and any road nearby. */
export function pitOuterOffset(clearance: number, halfWidth: number): number {
  if (!Number.isFinite(clearance)) return halfWidth + 22;
  const other = normalBarrierOffset(clearance, halfWidth);
  const maxOuter =
    clearance - other - BARRIER_WALL_GAP - 0.8;
  return Math.max(halfWidth + 5.5, Math.min(halfWidth + 22, maxOuter));
}

export function lateralClearance(path: TrackPath, adjacentSkipMetres = 26): Float32Array {
  const cachedBySkip = clearanceCache.get(path);
  const cached = cachedBySkip?.get(adjacentSkipMetres);
  if (cached) return cached;
  const n = path.count;
  const skip = Math.max(10, Math.round(adjacentSkipMetres / path.spacing));
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = path.samples[i].pos;
    let best = Infinity;
    for (let j = 0; j < n; j++) {
      const gap = Math.abs(i - j);
      if (Math.min(gap, n - gap) < skip) continue;
      const b = path.samples[j].pos;
      const dist = Math.hypot(a.x - b.x, a.z - b.z);
      if (dist < best) best = dist;
    }
    out[i] = best;
  }
  const cache = cachedBySkip ?? new Map<number, Float32Array>();
  cache.set(adjacentSkipMetres, out);
  if (!cachedBySkip) clearanceCache.set(path, cache);
  return out;
}

/** Average of the signed curvature over a small window, to ignore pixel noise. */
function smoothCurvature(samples: PathSample[], spacing: number): Float32Array {
  const n = samples.length;
  const out = new Float32Array(n);
  // Filter in metres, not sample count, so the detector behaves consistently
  // on short and long circuits. A ~40 m window suppresses hand-drawn ripples.
  const k = Math.max(3, Math.min(22, Math.round(20 / Math.max(0.5, spacing))));
  const weightSum = (k + 1) * (k + 1);
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let d = -k; d <= k; d++) {
      const weight = k + 1 - Math.abs(d);
      sum += samples[(i + d + n) % n].curvature * weight;
    }
    out[i] = sum / weightSum;
  }
  return out;
}

function apexOf(run: [number, number], curv: Float32Array): number {
  const n = curv.length;
  let best = run[0];
  let peak = -1;
  for (let i = run[0]; i <= run[1]; i++) {
    const v = Math.abs(curv[((i % n) + n) % n]);
    if (v > peak) {
      peak = v;
      best = i;
    }
  }
  return ((best % n) + n) % n;
}

/**
 * Turns the curvature trace into a numbered corner list. Runs of sustained
 * bend shorter than about 14 m are ignored, and bends separated by a kink in
 * the opposite direction stay separate corners.
 */
function findCorners(samples: PathSample[], spacing: number): CornerInfo[] {
  const n = samples.length;
  const curv = smoothCurvature(samples, spacing);
  const enterThreshold = 0.0042; // ignore very broad, barely perceptible curvature
  const exitThreshold = 0.0020;  // hysteresis prevents noisy threshold flicker
  const mergeGap = Math.max(8, Math.round(48 / spacing));
  const minRunSamples = Math.max(8, Math.round(38 / spacing));
  const minTurnRadians = 0.22;
  const raw: Array<[number, number]> = [];
  let start = -1;
  let direction = 0;

  // Hysteresis and sign continuity turn the curvature signal into sustained
  // bends instead of treating each one-frame bump as a new corner.
  for (let i = 0; i < n; i++) {
    const value = curv[i];
    const magnitude = Math.abs(value);
    const sign = Math.sign(value);
    if (start < 0) {
      if (magnitude >= enterThreshold) {
        start = i;
        direction = sign;
      }
      continue;
    }
    if ((magnitude < exitThreshold) || (sign !== direction && magnitude >= enterThreshold)) {
      raw.push([start, i - 1]);
      if (magnitude >= enterThreshold) {
        start = i;
        direction = sign;
      } else {
        start = -1;
        direction = 0;
      }
    }
  }
  if (start >= 0) raw.push([start, n - 1]);

  // A bend straddling the start/finish line is one continuous run.
  if (raw.length > 1 && raw[0][0] === 0 && raw[raw.length - 1][1] === n - 1) {
    const first = raw.shift()!;
    const last = raw[raw.length - 1];
    raw[raw.length - 1] = [last[0], first[1] + n];
  }

  // Group bends that are connected by only a short transition. A chicane
  // or a wobbly hand-drawn sequence should be one corner complex, not a new
  // numbered turn for every tiny left/right change. A real straight separates
  // neighbouring corners and leaves them as independent groups.
  const runs: Array<[number, number]> = [];
  for (const run of raw) {
    const prev = runs[runs.length - 1];
    if (prev && run[0] - prev[1] <= mergeGap) {
      prev[1] = run[1];
      continue;
    }
    runs.push([...run] as [number, number]);
  }

  const corners: CornerInfo[] = [];
  for (const [a, b] of runs) {
    const runSamples = b - a + 1;
    if (runSamples < minRunSamples) continue;
    const apex = apexOf([a, b], curv);
    const peak = Math.abs(curv[apex]);
    if (peak < enterThreshold) continue;

    let accumulatedTurn = 0;
    for (let i = a; i <= b; i++) {
      accumulatedTurn += Math.abs(curv[((i % n) + n) % n]) * spacing;
    }
    if (accumulatedTurn < minTurnRadians) continue;

    // Widen to the stable curvature shoulders, but don't absorb a neighbouring
    // opposite bend into this corner.
    const sign = Math.sign(curv[apex]) || 1;
    let lo = a;
    let hi = b;
    for (let guard = 0; guard < n; guard++) {
      const value = curv[((lo - 1) % n + n) % n];
      if (Math.sign(value) !== sign || Math.abs(value) < peak * 0.28) break;
      lo--;
    }
    for (let guard = 0; guard < n; guard++) {
      const value = curv[(hi + 1) % n];
      if (Math.sign(value) !== sign || Math.abs(value) < peak * 0.28) break;
      hi++;
    }

    corners.push({
      apex,
      start: ((lo % n) + n) % n,
      end: ((hi % n) + n) % n,
      dir: sign,
      radius: 1 / peak,
    });
    if (corners.length >= 18) break;
  }
  return corners;
}

/** The longest straights between corners get DRS, at most three a lap. */
function findDrsZones(
  samples: PathSample[],
  corners: CornerInfo[],
  spacing: number,
): DrsZone[] {
  const n = samples.length;
  if (!corners.length) return [];
  const zones: DrsZone[] = [];
  for (let c = 0; c < corners.length; c++) {
    const a = corners[c].end;
    const next = corners[(c + 1) % corners.length];
    const span = (next.start - a + n) % n;
    const dist = span * spacing;
    if (dist < 170) continue;
    let curve = 0;
    for (let k = 0; k < span; k++) curve += Math.abs(samples[(a + k) % n].curvature);
    if (curve / span > 0.0026) continue;
    const inset = Math.round(14 / spacing);
    if (span <= inset * 2 + 4) continue;
    zones.push({
      start: (a + inset) % n,
      end: (next.start - inset + n) % n,
      from: c + 1,
      to: ((c + 1) % corners.length) + 1,
    });
  }
  const length = (z: DrsZone) => (z.end - z.start + n) % n;
  return zones
    .sort((x, y) => length(y) - length(x))
    .slice(0, 3)
    .sort((x, y) => x.start - y.start);
}

export function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}
