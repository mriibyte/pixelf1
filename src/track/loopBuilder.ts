import type { Pt, TrackDef } from '../types';
import { segmentIntersection, validateTrackGeometry } from './intersections';

export interface DrawBuildOptions {
  /** 0 keeps the sketch as-drawn; 1 applies the strongest cleanup. */
  smoothness?: number;
  /** Full tarmac width in metres. */
  width?: number;
}

const DRAW_METRES_PER_PIXEL = 2;
const MIN_TRACK_LENGTH_METRES = 1000;
const MAX_TRACK_LENGTH_METRES = 8000;

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

const distance = (a: Pt, b: Pt): number => Math.hypot(b.x - a.x, b.z - a.z);

export function dedupe(points: Pt[], minDist = 1.25): Pt[] {
  const out: Pt[] = [];
  for (const point of points) {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.z)) continue;
    const last = out[out.length - 1];
    if (!last || distance(last, point) >= minDist) out.push({ x: point.x, z: point.z });
  }
  if (out.length > 1 && distance(out[0], out[out.length - 1]) < minDist) out.pop();
  return out;
}

function pointSegmentDistanceSq(point: Pt, start: Pt, end: Pt): number {
  const dx = end.x - start.x;
  const dz = end.z - start.z;
  const lengthSq = dx * dx + dz * dz;
  if (lengthSq < 1e-12) {
    const px = point.x - start.x;
    const pz = point.z - start.z;
    return px * px + pz * pz;
  }
  const t = clamp(((point.x - start.x) * dx + (point.z - start.z) * dz) / lengthSq, 0, 1);
  const px = start.x + dx * t - point.x;
  const pz = start.z + dz * t - point.z;
  return px * px + pz * pz;
}

/** Ramer-Douglas-Peucker simplification for one open section of a loop. */
function simplifyOpen(points: Pt[], tolerance: number): Pt[] {
  if (points.length <= 2) return points.slice();
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack: Array<[number, number]> = [[0, points.length - 1]];
  const toleranceSq = tolerance * tolerance;
  while (stack.length) {
    const [start, end] = stack.pop()!;
    let farthest = -1;
    let maxDistanceSq = toleranceSq;
    for (let i = start + 1; i < end; i++) {
      const d = pointSegmentDistanceSq(points[i], points[start], points[end]);
      if (d > maxDistanceSq) {
        maxDistanceSq = d;
        farthest = i;
      }
    }
    if (farthest >= 0) {
      keep[farthest] = 1;
      stack.push([start, farthest], [farthest, end]);
    }
  }
  return points.filter((_, i) => keep[i] === 1);
}

/**
 * Simplifies a closed circuit without losing its seam. The ring is split at
 * the point furthest from its start, simplified as two open arcs, then joined.
 */
export function simplifyClosed(points: Pt[], tolerance = 2): Pt[] {
  if (points.length < 8) return points.slice();
  let farthest = 1;
  let farthestDistance = -1;
  for (let i = 1; i < points.length; i++) {
    const d = distance(points[0], points[i]);
    if (d > farthestDistance) {
      farthestDistance = d;
      farthest = i;
    }
  }
  const ring = [...points, points[0]];
  const firstArc = simplifyOpen(ring.slice(0, farthest + 1), tolerance);
  const secondArc = simplifyOpen(ring.slice(farthest), tolerance);
  return dedupe([...firstArc, ...secondArc.slice(1, -1)], 0.01);
}

/**
 * Closed-loop fairing. Small pointer wobble is reduced, while pronounced
 * corners are protected so a hairpin does not turn into a large soft bend.
 */
export function smoothClosed(points: Pt[], passes = 4, strength = 0.58): Pt[] {
  const amount = clamp(strength, 0, 1);
  if (points.length < 5 || amount <= 0 || passes <= 0) return points.slice();
  let current = points.slice();
  const count = current.length;
  for (let pass = 0; pass < passes; pass++) {
    const next = new Array<Pt>(count);
    for (let i = 0; i < count; i++) {
      const a = current[(i - 1 + count) % count];
      const b = current[i];
      const c = current[(i + 1) % count];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const bcx = c.x - b.x;
      const bcz = c.z - b.z;
      const abLength = Math.hypot(abx, abz);
      const bcLength = Math.hypot(bcx, bcz);
      if (abLength < 1e-6 || bcLength < 1e-6) {
        next[i] = b;
        continue;
      }
      const cosine = clamp((abx * bcx + abz * bcz) / (abLength * bcLength), -1, 1);
      const turn = Math.acos(cosine);
      // Sharp local direction changes are where pointer jitter hides. Apply
      // at least as much fairing there; sustained corners survive through the
      // multi-pass curve and are identified later from the filtered curvature.
      const cornerWeight = clamp((turn - 0.38) / 0.95, 0, 1);
      const weight = amount * 0.28 * (0.72 + 0.28 * cornerWeight);
      const midpointX = (a.x + c.x) * 0.5;
      const midpointZ = (a.z + c.z) * 0.5;
      next[i] = {
        x: b.x + (midpointX - b.x) * weight,
        z: b.z + (midpointZ - b.z) * weight,
      };
    }
    current = next;
  }
  return current;
}

/** Join the final stroke point to its start with evenly spaced closure points. */
export function closeLoop(points: Pt[], spacing?: number): { points: Pt[]; gap: number } {
  if (points.length < 3) return { points: points.slice(), gap: 0 };
  const first = points[0];
  const last = points[points.length - 1];
  const gap = distance(first, last);
  if (gap < 1e-4) return { points: points.slice(0, -1), gap };
  const average = polylineLength(points, false) / Math.max(1, points.length - 1);
  const step = spacing ?? clamp(average, 2, 8);
  const steps = Math.max(1, Math.min(240, Math.ceil(gap / Math.max(1, step))));
  const out = points.slice();
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    out.push({
      x: last.x + (first.x - last.x) * t,
      z: last.z + (first.z - last.z) * t,
    });
  }
  return { points: out, gap };
}

export function polylineLength(points: Pt[], closed = true): number {
  if (points.length < 2) return 0;
  let total = 0;
  const end = closed ? points.length : points.length - 1;
  for (let i = 0; i < end; i++) {
    total += distance(points[i], points[(i + 1) % points.length]);
  }
  return total;
}

/**
 * Converts drawing-canvas units to metres with one uniform scale. The input
 * canvas has a fixed internal resolution, so a larger sketch becomes a longer
 * circuit while a smaller sketch stays smaller. Centering avoids world drift.
 */
export function mapSketchToWorld(points: Pt[], metresPerPixel = DRAW_METRES_PER_PIXEL): Pt[] {
  if (!points.length) return [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const point of points) {
    minX = Math.min(minX, point.x);
    maxX = Math.max(maxX, point.x);
    minZ = Math.min(minZ, point.z);
    maxZ = Math.max(maxZ, point.z);
  }
  const centerX = (minX + maxX) * 0.5;
  const centerZ = (minZ + maxZ) * 0.5;
  const scale = clamp(metresPerPixel, 0.1, 10);
  return points.map((point) => ({
    x: (point.x - centerX) * scale,
    z: (point.z - centerZ) * scale,
  }));
}

/** Arc-length resampling gives the 3D spline evenly distributed control points. */
export function resampleClosed(points: Pt[], spacing: number): Pt[] {
  const n = points.length;
  if (n < 3) return points.slice();
  const total = polylineLength(points, true);
  if (total < 1e-6) return points.slice();
  const count = clamp(Math.round(total / Math.max(0.5, spacing)), 64, 900);
  const step = total / count;
  const cumulative = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) cumulative[i + 1] = cumulative[i] + distance(points[i], points[(i + 1) % n]);
  const out: Pt[] = [];
  let segment = 0;
  for (let sample = 0; sample < count; sample++) {
    const target = sample * step;
    while (segment < n - 1 && cumulative[segment + 1] < target) segment++;
    const start = points[segment];
    const end = points[(segment + 1) % n];
    const length = Math.max(1e-9, cumulative[segment + 1] - cumulative[segment]);
    const t = clamp((target - cumulative[segment]) / length, 0, 1);
    out.push({
      x: start.x + (end.x - start.x) * t,
      z: start.z + (end.z - start.z) * t,
    });
  }
  return out;
}

export interface LoopValidation {
  ok: boolean;
  reason?: string;
}

/** Custom drawings may create at most two automatic flyover crossings. */
export const MAX_DRAWN_OVERLAPS = 2;

export function validateDrawnOverlapCount(overlapCount: number): LoopValidation {
  if (!Number.isFinite(overlapCount) || overlapCount < 0) {
    return { ok: false, reason: 'Could not validate the circuit overlaps. Draw it again.' };
  }
  if (overlapCount > MAX_DRAWN_OVERLAPS) {
    return {
      ok: false,
      reason: 'This drawing creates more than 2 overlaps. Keep a maximum of 2 bridge crossings.',
    };
  }
  return { ok: true };
}

/**
 * Total usable area of a closed loop, splitting the polyline at every
 * self-intersection and summing the bounded faces. A figure-eight's lobes
 * have opposite winding, so the naive shoelace formula cancels them out;
 * this returns the real enclosed area instead.
 */
export function loopArea(points: ReadonlyArray<Pt>): number {
  const n = points.length;
  if (n < 3) return 0;
  const splits: Array<Array<{ t: number; x: number; z: number }>> = [];
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    splits.push([
      { t: 0, x: a.x, z: a.z },
      { t: 1, x: b.x, z: b.z },
    ]);
  }
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      const c = points[j];
      const d = points[(j + 1) % n];
      const hit = segmentIntersection(a.x, a.z, b.x, b.z, c.x, c.z, d.x, d.z);
      if (!hit) continue;
      const interior = (v: number) => v > 1e-6 && v < 1 - 1e-6;
      if (interior(hit.t)) splits[i].push({ t: hit.t, x: hit.x, z: hit.z });
      if (interior(hit.u)) splits[j].push({ t: hit.u, x: hit.x, z: hit.z });
    }
  }

  const keyOf = (x: number, z: number): string =>
    `${Math.round(x * 100) / 100}:${Math.round(z * 100) / 100}`;
  const nodeIds = new Map<string, number>();
  const nodes: Pt[] = [];
  const nodeFor = (x: number, z: number): number => {
    const key = keyOf(x, z);
    let id = nodeIds.get(key);
    if (id === undefined) {
      id = nodes.length;
      nodeIds.set(key, id);
      nodes.push({ x, z });
    }
    return id;
  };
  const edgeSet = new Set<string>();
  const addEdge = (a: number, b: number): void => {
    if (a === b) return;
    const lo = Math.min(a, b);
    const hi = Math.max(a, b);
    edgeSet.add(`${lo}:${hi}`);
  };
  for (let i = 0; i < n; i++) {
    const list = splits[i].sort((a, b) => a.t - b.t);
    let prev = -1;
    for (const p of list) {
      const id = nodeFor(p.x, p.z);
      if (prev >= 0) addEdge(prev, id);
      prev = id;
    }
  }

  const adjacency: number[][] = nodes.map(() => []);
  for (const edge of edgeSet) {
    const [a, b] = edge.split(':').map(Number);
    adjacency[a].push(b);
    adjacency[b].push(a);
  }
  const angles: number[][] = nodes.map((p, id) =>
    adjacency[id]
      .slice()
      .sort(
        (a, b) =>
          Math.atan2(nodes[a].z - p.z, nodes[a].x - p.x) -
          Math.atan2(nodes[b].z - p.z, nodes[b].x - p.x),
      ),
  );

  // Walk every directed half-edge keeping its left face on the inside.
  // Bounded faces are counter-clockwise (positive area); the outer face is
  // negative and is ignored automatically.
  const visited = new Set<string>();
  let total = 0;
  for (let u = 0; u < nodes.length; u++) {
    for (const v of adjacency[u]) {
      if (visited.has(`${u}:${v}`)) continue;
      const cycle: number[] = [];
      let cu = u;
      let cv = v;
      let guard = 0;
      while (guard++ < edgeSet.size * 2 + 4) {
        const dirKey = `${cu}:${cv}`;
        if (visited.has(dirKey)) break;
        visited.add(dirKey);
        cycle.push(cu);
        const around = angles[cv];
        const back = around.indexOf(cu);
        if (back < 0) break;
        const next = around[(back - 1 + around.length) % around.length];
        cu = cv;
        cv = next;
        if (cu === u && cv === v) break;
      }
      if (cycle.length < 3) continue;
      let twice = 0;
      for (let k = 0; k < cycle.length; k++) {
        const a = nodes[cycle[k]];
        const b = nodes[cycle[(k + 1) % cycle.length]];
        twice += a.x * b.z - b.x * a.z;
      }
      const area = twice * 0.5;
      if (area > 1e-6) total += area;
    }
  }
  return total;
}

/** Self-crossings remain valid: TrackPath raises crossing sections into flyovers. */
export function validateLoop(points: Pt[]): LoopValidation {
  if (points.length < 12) return { ok: false, reason: 'Draw a longer loop before building.' };
  for (const p of points) {
    if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) {
      return { ok: false, reason: 'The sketch contains an invalid point. Draw it again.' };
    }
  }
  if (loopArea(points) < 2500) {
    return { ok: false, reason: 'The loop is too thin. Draw a wider circuit.' };
  }
  const length = polylineLength(points, true);
  if (length < MIN_TRACK_LENGTH_METRES || length > MAX_TRACK_LENGTH_METRES + 1) {
    return { ok: false, reason: 'That circuit is outside the supported 1–8 km length.' };
  }
  return { ok: true };
}

export function buildDrawnTrack(
  raw: Pt[],
  name: string,
  targetLength = 0,
  id?: string,
  options: DrawBuildOptions = {},
): { def?: TrackDef; error?: string } {
  const source = dedupe(raw, 1.25);
  if (source.length < 8) return { error: 'Draw a longer loop before building.' };

  const smoothing = clamp(options.smoothness ?? 0.58, 0, 1);
  const width = clamp(options.width ?? 14, 8, 24);
  const closed = closeLoop(source);
  let points = simplifyClosed(closed.points, 2.1);
  if (points.length < 8) return { error: 'Draw a wider loop with more shape.' };

  points = smoothClosed(points, smoothing > 0 ? 2 + Math.round(smoothing * 4) : 0, smoothing);
  points = mapSketchToWorld(points);
  points = resampleClosed(points, 4.25);
  points = smoothClosed(points, 1, smoothing * 0.22);
  points = resampleClosed(points, 3.75);

  const naturalLength = polylineLength(points, true);
  if (naturalLength < 1e-6) return { error: 'Could not measure that circuit. Draw it again.' };
  const desiredLength = targetLength > 0
    ? clamp(targetLength, MIN_TRACK_LENGTH_METRES, MAX_TRACK_LENGTH_METRES)
    : clamp(naturalLength, MIN_TRACK_LENGTH_METRES, MAX_TRACK_LENGTH_METRES);
  const scale = desiredLength / naturalLength;
  if (Math.abs(scale - 1) > 1e-4) {
    points = points.map((point) => ({ x: point.x * scale, z: point.z * scale }));
  }

  const validation = validateLoop(points);
  if (!validation.ok) return { error: validation.reason };
  const geometry = validateTrackGeometry(points, points.length > 1
    ? polylineLength(points, true) / points.length
    : 1, MAX_DRAWN_OVERLAPS, {
    halfWidth: width / 2,
    minEdgeGap: 2,
    minCornerRadius: width / 2 + 1.5,
  });
  if (!geometry.ok) return { error: geometry.reason };
  return {
    def: {
      id: id || 'custom-' + Date.now().toString(36),
      name: name.trim().slice(0, 28) || 'My Circuit',
      points,
      elevation: 0.55,
      width,
      builtin: false,
    },
  };
}
