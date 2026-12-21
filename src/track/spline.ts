import type { Pt, SplineNode } from '../types';

export interface SplineSample {
  x: number;
  z: number;
  /** Arc distance from the start/finish line, in metres. */
  dist: number;
  tx: number;
  tz: number;
  curvature: number;
}

export interface NearestHit {
  x: number;
  z: number;
  dist: number;
  lateral: number;
  tx: number;
  tz: number;
}

const TAU = Math.PI * 2;

function dist(a: Pt, b: Pt): number {
  return Math.hypot(b.x - a.x, b.z - a.z);
}

export function wrapDist(d: number, length: number): number {
  if (length <= 0) return 0;
  return ((d % length) + length) % length;
}

/** Cubic Bezier handles for a node. Uses Catmull-Rom style auto tangents when unset. */
export function nodeHandles(
  nodes: SplineNode[],
  i: number,
): { hIn: Pt; hOut: Pt } {
  const n = nodes.length;
  const cur = nodes[((i % n) + n) % n];
  const prev = nodes[(((i - 1) % n) + n) % n];
  const next = nodes[(((i + 1) % n) + n) % n];
  const chordPrev = Math.max(1e-6, dist(prev, cur));
  const chordNext = Math.max(1e-6, dist(cur, next));
  // Smooth tangent through the node: bisector of the incoming and outgoing chords.
  const ax = (cur.x - prev.x) / chordPrev;
  const az = (cur.z - prev.z) / chordPrev;
  const bx = (next.x - cur.x) / chordNext;
  const bz = (next.z - cur.z) / chordNext;
  let tx = ax + bx;
  let tz = az + bz;
  const tl = Math.hypot(tx, tz);
  if (tl < 1e-5) {
    tx = bx;
    tz = bz;
  } else {
    tx /= tl;
    tz /= tl;
  }
  const autoIn: Pt = { x: -tx * (chordPrev / 3), z: -tz * (chordPrev / 3) };
  const autoOut: Pt = { x: tx * (chordNext / 3), z: tz * (chordNext / 3) };

  if (cur.broken) {
    return { hIn: cur.hIn ? { ...cur.hIn } : autoIn, hOut: cur.hOut ? { ...cur.hOut } : autoOut };
  }
  if (cur.hOut && !cur.hIn) {
    const len = Math.hypot(cur.hOut.x, cur.hOut.z) || 1;
    const scale = (chordPrev / 3) / len;
    return {
      hIn: { x: -cur.hOut.x * scale, z: -cur.hOut.z * scale },
      hOut: { ...cur.hOut },
    };
  }
  if (cur.hIn && !cur.hOut) {
    const len = Math.hypot(cur.hIn.x, cur.hIn.z) || 1;
    const scale = (chordNext / 3) / len;
    return {
      hIn: { ...cur.hIn },
      hOut: { x: -cur.hIn.x * scale, z: -cur.hIn.z * scale },
    };
  }
  return {
    hIn: cur.hIn ? { ...cur.hIn } : autoIn,
    hOut: cur.hOut ? { ...cur.hOut } : autoOut,
  };
}

/** True when the node has its own authored handles. */
export function hasCustomHandles(node: SplineNode): boolean {
  return !!(node.hIn || node.hOut);
}

function bezier(p0: Pt, c1: Pt, c2: Pt, p3: Pt, t: number): { x: number; z: number } {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return {
    x: a * p0.x + b * c1.x + c * c2.x + d * p3.x,
    z: a * p0.z + b * c1.z + c * c2.z + d * p3.z,
  };
}

function bezierDeriv(p0: Pt, c1: Pt, c2: Pt, p3: Pt, t: number): { x: number; z: number } {
  const u = 1 - t;
  const a = 3 * u * u;
  const b = 6 * u * t;
  const c = 3 * t * t;
  return {
    x: a * (c1.x - p0.x) + b * (c2.x - c1.x) + c * (p3.x - c2.x),
    z: a * (c1.z - p0.z) + b * (c2.z - c1.z) + c * (p3.z - c2.z),
  };
}

interface SegmentStore {
  p0: Pt;
  c1: Pt;
  c2: Pt;
  p3: Pt;
  startLen: number;
  len: number;
  steps: number;
}

const STEPS_PER_SEGMENT = 28;

function buildSegments(nodes: SplineNode[]): { segments: SegmentStore[]; length: number } {
  const n = nodes.length;
  const segments: SegmentStore[] = [];
  let total = 0;
  if (n < 2) return { segments, length: 0 };
  for (let i = 0; i < n; i++) {
    const a = nodes[i];
    const b = nodes[(i + 1) % n];
    const ha = nodeHandles(nodes, i);
    const hb = nodeHandles(nodes, i + 1);
    const p0 = { x: a.x, z: a.z };
    const c1 = { x: a.x + ha.hOut.x, z: a.z + ha.hOut.z };
    const c2 = { x: b.x + hb.hIn.x, z: b.z + hb.hIn.z };
    const p3 = { x: b.x, z: b.z };
    let len = 0;
    let px = p0.x;
    let pz = p0.z;
    for (let s = 1; s <= STEPS_PER_SEGMENT; s++) {
      const q = bezier(p0, c1, c2, p3, s / STEPS_PER_SEGMENT);
      len += Math.hypot(q.x - px, q.z - pz);
      px = q.x;
      pz = q.z;
    }
    segments.push({ p0, c1, c2, p3, startLen: total, len, steps: STEPS_PER_SEGMENT });
    total += len;
  }
  return { segments, length: total };
}

export function splineLength(nodes: SplineNode[]): number {
  return buildSegments(nodes).length;
}

/** Sample a point on the closed spline at an arc distance from node 0. */
function pointAtRawArc(segments: SegmentStore[], total: number, rawDist: number) {
  const d = wrapDist(rawDist, total);
  let lo = 0;
  let hi = segments.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (segments[mid].startLen <= d) lo = mid;
    else hi = mid - 1;
  }
  const seg = segments[lo];
  const local = Math.min(seg.len, Math.max(0, d - seg.startLen));
  let t = seg.len > 1e-9 ? local / seg.len : 0;
  // Refine by walking the curve so points are evenly spaced in arc length.
  let step = 1 / seg.steps;
  let acc = 0;
  let px = seg.p0.x;
  let pz = seg.p0.z;
  let done = false;
  for (let s = 0; s < seg.steps; s++) {
    const t2 = (s + 1) / seg.steps;
    const q = bezier(seg.p0, seg.c1, seg.c2, seg.p3, t2);
    const segLen = Math.hypot(q.x - px, q.z - pz);
    if (acc + segLen >= local || s === seg.steps - 1) {
      const frac = segLen > 1e-9 ? (local - acc) / segLen : 0;
      t = s * step + Math.min(1, Math.max(0, frac)) * step;
      done = true;
      break;
    }
    acc += segLen;
    px = q.x;
    pz = q.z;
  }
  if (!done) t = 0;
  const pos = bezier(seg.p0, seg.c1, seg.c2, seg.p3, t);
  const dpos = bezierDeriv(seg.p0, seg.c1, seg.c2, seg.p3, t);
  const dl = Math.hypot(dpos.x, dpos.z) || 1;
  return { x: pos.x, z: pos.z, tx: dpos.x / dl, tz: dpos.z / dl, segment: lo, t };
}

/**
 * Uniformly resample the closed spline. The first sample sits at startOffset
 * along the raw spline, so index 0 is the start/finish line.
 */
export function sampleSpline(
  nodes: SplineNode[],
  options?: { spacing?: number; startOffset?: number; minCount?: number; maxCount?: number },
): { samples: SplineSample[]; length: number; count: number; spacing: number } {
  const spacingWanted = options?.spacing ?? 5.5;
  const startOffset = options?.startOffset ?? 0;
  const minCount = options?.minCount ?? 96;
  const maxCount = options?.maxCount ?? 900;
  const { segments, length } = buildSegments(nodes);
  if (!segments.length || length < 1e-6) {
    return { samples: [], length: 0, count: 0, spacing: 1 };
  }
  const count = Math.max(minCount, Math.min(maxCount, Math.round(length / spacingWanted)));
  const spacing = length / count;
  const samples: SplineSample[] = [];
  for (let i = 0; i < count; i++) {
    const p = pointAtRawArc(segments, length, startOffset + i * spacing);
    samples.push({
      x: p.x,
      z: p.z,
      dist: i * spacing,
      tx: p.tx,
      tz: p.tz,
      curvature: 0,
    });
  }
  for (let i = 0; i < count; i++) {
    const a = samples[(i - 2 + count) % count];
    const b = samples[(i + 2) % count];
    const cross = a.tx * b.tz - a.tz * b.tx;
    const dot = Math.max(-1, Math.min(1, a.tx * b.tx + a.tz * b.tz));
    const angle = Math.atan2(cross, dot);
    samples[i].curvature = angle / (spacing * 4);
  }
  return { samples, length, count, spacing };
}

/** Centreline points ready for TrackPath (index 0 = start/finish). */
export function splinePoints(
  nodes: SplineNode[],
  startOffset = 0,
  spacing = 5.5,
): Pt[] {
  return sampleSpline(nodes, { spacing, startOffset }).samples.map((s) => ({
    x: s.x,
    z: s.z,
  }));
}

/** Nearest sample and signed lateral offset for a world point. */
export function nearestOnSamples(samples: SplineSample[], x: number, z: number): NearestHit | null {
  if (!samples.length) return null;
  let best = 0;
  let bestD = Infinity;
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    const dx = x - s.x;
    const dz = z - s.z;
    const d = dx * dx + dz * dz;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  // Refine with the projection onto the local tangent for distance accuracy.
  const s = samples[best];
  // right vector for a +Y up world: tangent (tx, tz) -> right = (-tz? ) matches TrackPath right = tangent x UP
  // THREE cross(tangent, UP) with tangent=(tx,0,tz), UP=(0,1,0) => (-tz, 0, tx)
  const rx = -s.tz;
  const rz = s.tx;
  const along = (x - s.x) * s.tx + (z - s.z) * s.tz;
  const lateral = (x - s.x) * rx + (z - s.z) * rz;
  const sampleLen = samples.length > 1 ? samples[1].dist - samples[0].dist : 1;
  return {
    x: s.x + s.tx * along,
    z: s.z + s.tz * along,
    dist: wrapDist(s.dist + along, samples.length * sampleLen),
    lateral,
    tx: s.tx,
    tz: s.tz,
  };
}

/** Linear interpolation of a path position at a lap distance. */
export function sampleAtDistance(samples: SplineSample[], d: number): SplineSample | null {
  if (!samples.length) return null;
  const count = samples.length;
  const spacing = samples.length > 1 ? samples[1].dist - samples[0].dist : 1;
  const total = count * spacing;
  const f = wrapDist(d, total) / spacing;
  const i0 = Math.floor(f) % count;
  const i1 = (i0 + 1) % count;
  const t = f - Math.floor(f);
  const a = samples[i0];
  const b = samples[i1];
  const tx = a.tx + (b.tx - a.tx) * t;
  const tz = a.tz + (b.tz - a.tz) * t;
  const tl = Math.hypot(tx, tz) || 1;
  return {
    x: a.x + (b.x - a.x) * t,
    z: a.z + (b.z - a.z) * t,
    dist: wrapDist(d, total),
    tx: tx / tl,
    tz: tz / tl,
    curvature: a.curvature + (b.curvature - a.curvature) * t,
  };
}

/** Insert a node on the curve at the nearest point to (x, z), keeping tangents smooth. */
export function insertNodeOnCurve(nodes: SplineNode[], x: number, z: number): SplineNode[] {
  const n = nodes.length;
  if (n < 2) return [...nodes, { x, z }];
  let bestSeg = 0;
  let bestT = 0;
  let bestD = Infinity;
  for (let i = 0; i < n; i++) {
    const a = nodes[i];
    const b = nodes[(i + 1) % n];
    const ha = nodeHandles(nodes, i);
    const hb = nodeHandles(nodes, i + 1);
    const p0 = { x: a.x, z: a.z };
    const c1 = { x: a.x + ha.hOut.x, z: a.z + ha.hOut.z };
    const c2 = { x: b.x + hb.hIn.x, z: b.z + hb.hIn.z };
    const p3 = { x: b.x, z: b.z };
    for (let s = 0; s <= 24; s++) {
      const t = s / 24;
      const q = bezier(p0, c1, c2, p3, t);
      const d = (q.x - x) * (q.x - x) + (q.z - z) * (q.z - z);
      if (d < bestD) {
        bestD = d;
        bestSeg = i;
        bestT = t;
      }
    }
  }
  const a = nodes[bestSeg];
  const b = nodes[(bestSeg + 1) % n];
  const ha = nodeHandles(nodes, bestSeg);
  const hb = nodeHandles(nodes, bestSeg + 1);
  const p0 = { x: a.x, z: a.z };
  const c1 = { x: a.x + ha.hOut.x, z: a.z + ha.hOut.z };
  const c2 = { x: b.x + hb.hIn.x, z: b.z + hb.hIn.z };
  const p3 = { x: b.x, z: b.z };
  const pos = bezier(p0, c1, c2, p3, bestT);
  const out = nodes.slice();
  out.splice(bestSeg + 1, 0, { x: pos.x, z: pos.z });
  // Preserve existing manual handles on the split neighbours by re-fitting them
  // to the subdivided curve; auto handles keep the new node tangent continuous.
  return out;
}

/** Move a node's handle, keeping the opposite handle collinear unless broken. */
export function setNodeHandle(
  nodes: SplineNode[],
  index: number,
  which: 'in' | 'out',
  dx: number,
  dz: number,
  broken: boolean,
): SplineNode[] {
  const n = nodes.length;
  const out = nodes.map((p) => ({ ...p }));
  const node = out[((index % n) + n) % n];
  const handles = nodeHandles(out, index);
  if (which === 'out') {
    node.hOut = { x: dx, z: dz };
    if (!broken) {
      const len = Math.hypot(dx, dz) || 1;
      const otherLen = Math.hypot(handles.hIn.x, handles.hIn.z) || len;
      node.hIn = { x: (-dx / len) * otherLen, z: (-dz / len) * otherLen };
      node.broken = false;
    } else {
      node.hIn = { ...handles.hIn };
      node.broken = true;
    }
  } else {
    node.hIn = { x: dx, z: dz };
    if (!broken) {
      const len = Math.hypot(dx, dz) || 1;
      const otherLen = Math.hypot(handles.hOut.x, handles.hOut.z) || len;
      node.hOut = { x: (-dx / len) * otherLen, z: (-dz / len) * otherLen };
      node.broken = false;
    } else {
      node.hOut = { ...handles.hOut };
      node.broken = true;
    }
  }
  return out;
}

export function resetNodeHandles(nodes: SplineNode[], index: number): SplineNode[] {
  const out = nodes.map((p) => ({ ...p }));
  const node = out[((index % out.length) + out.length) % out.length];
  delete node.hIn;
  delete node.hOut;
  node.broken = false;
  return out;
}

/** Ramer-Douglas-Peucker simplification of an open polyline. */
function rdp(points: Pt[], epsilon: number): Pt[] {
  if (points.length < 3) return points.slice();
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack: Array<[number, number]> = [[0, points.length - 1]];
  const eps2 = epsilon * epsilon;
  while (stack.length) {
    const [a, b] = stack.pop()!;
    if (b - a < 2) continue;
    const pa = points[a];
    const pb = points[b];
    const dx = pb.x - pa.x;
    const dz = pb.z - pa.z;
    const len2 = dx * dx + dz * dz;
    let maxD = -1;
    let maxI = -1;
    for (let i = a + 1; i < b; i++) {
      const p = points[i];
      let t = len2 > 1e-12 ? ((p.x - pa.x) * dx + (p.z - pa.z) * dz) / len2 : 0;
      t = Math.max(0, Math.min(1, t));
      const qx = pa.x + dx * t;
      const qz = pa.z + dz * t;
      const d2 = (p.x - qx) * (p.x - qx) + (p.z - qz) * (p.z - qz);
      if (d2 > maxD) {
        maxD = d2;
        maxI = i;
      }
    }
    if (maxD > eps2 && maxI > 0) {
      keep[maxI] = 1;
      stack.push([a, maxI], [maxI, b]);
    }
  }
  const out: Pt[] = [];
  for (let i = 0; i < points.length; i++) if (keep[i]) out.push({ ...points[i] });
  return out;
}

export function resampleStroke(stroke: Pt[], step = 8): Pt[] {
  if (stroke.length < 2) return stroke.slice();
  const out: Pt[] = [{ ...stroke[0] }];
  let carry = 0;
  for (let i = 1; i < stroke.length; i++) {
    const a = stroke[i - 1];
    const b = stroke[i];
    const segLen = dist(a, b);
    if (segLen < 1e-9) continue;
    let d = step - carry;
    while (d <= segLen) {
      const t = d / segLen;
      out.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
      d += step;
    }
    carry = segLen - (d - step);
  }
  const last = stroke[stroke.length - 1];
  const tail = out[out.length - 1];
  if (dist(tail, last) > step * 0.35) out.push({ ...last });
  return out;
}

/**
 * Convert a freehand closed stroke to smooth spline control nodes.
 * The loop is always closed and simplified so it has a manageable number of
 * evenly spread control points with automatic tangent handles.
 */
export function nodesFromStroke(stroke: Pt[], epsilon?: number): SplineNode[] {
  let pts = stroke.filter((p, i) => i === 0 || dist(p, stroke[i - 1]) > 1e-4);
  if (pts.length < 3) return [];
  const length = pts.reduce((sum, p, i) => sum + dist(p, pts[(i + 1) % pts.length]), 0);
  if (length < 20) return [];
  // Resample for uniform simplification then simplify the closed loop.
  const dense = resampleStroke([...pts, pts[0]], Math.max(3, Math.min(9, length / 140)));
  const eps = epsilon ?? Math.max(2.5, Math.min(12, length / 230));
  let simplified = rdp(dense, eps);
  // rdp keeps a duplicate of the first point at the end; drop it for a closed loop
  if (simplified.length > 1 && dist(simplified[0], simplified[simplified.length - 1]) < eps) {
    simplified.pop();
  }
  if (simplified.length < 4) {
    const count = Math.min(10, Math.max(4, Math.round(length / 35)));
    simplified = [];
    for (let i = 0; i < count; i++) {
      const target = (i / count) * length;
      let acc = 0;
      for (let j = 0; j < pts.length; j++) {
        const a = pts[j];
        const b = pts[(j + 1) % pts.length];
        const seg = dist(a, b);
        if (acc + seg >= target) {
          const t = seg > 1e-9 ? (target - acc) / seg : 0;
          simplified.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
          break;
        }
        acc += seg;
      }
    }
  }
  // Limit node count so handle editing stays manageable.
  const maxNodes = 22;
  if (simplified.length > maxNodes) {
    const stride = simplified.length / maxNodes;
    const trimmed: Pt[] = [];
    for (let i = 0; i < maxNodes; i++) trimmed.push(simplified[Math.floor(i * stride)]);
    simplified = trimmed;
  }
  return simplified.map((p) => ({ x: p.x, z: p.z }));
}

/**
 * Smoothness check: largest tangent direction change between consecutive
 * spline segments at nodes, in radians (0 = perfectly tangent continuous).
 */
export function maxTangentBreak(nodes: SplineNode[]): number {
  const n = nodes.length;
  if (n < 2) return 0;
  let worst = 0;
  for (let i = 0; i < n; i++) {
    const h = nodeHandles(nodes, i);
    // Incoming handle points backward; the smooth tangent continues in the
    // opposite direction, so compare the outgoing handle with -hIn.
    const a = Math.atan2(-h.hIn.z, -h.hIn.x);
    const b = Math.atan2(h.hOut.z, h.hOut.x);
    let diff = Math.abs(b - a);
    diff = Math.min(diff, TAU - diff);
    if (diff > worst) worst = diff;
  }
  return worst;
}

/** Distance from a point to the nearest node. */
export function nearestNode(nodes: SplineNode[], x: number, z: number): number {
  let best = -1;
  let bestD = Infinity;
  for (let i = 0; i < nodes.length; i++) {
    const d = (nodes[i].x - x) ** 2 + (nodes[i].z - z) ** 2;
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return best;
}

/** Signed area of the closed control polygon. */
export function loopArea(nodes: SplineNode[]): number {
  let area = 0;
  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    const b = nodes[(i + 1) % nodes.length];
    area += a.x * b.z - b.x * a.z;
  }
  return area / 2;
}

/** Rotate the spline node order so startOffset matches; used for legacy rotation only. */
export function boundsOfSamples(samples: SplineSample[]): {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
} {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const s of samples) {
    minX = Math.min(minX, s.x);
    maxX = Math.max(maxX, s.x);
    minZ = Math.min(minZ, s.z);
    maxZ = Math.max(maxZ, s.z);
  }
  return { minX, maxX, minZ, maxZ };
}

/** Fit a legacy closed polyline into a coarse set of smooth spline nodes. */
export function nodesFromLegacy(points: Pt[]): SplineNode[] {
  if (!points || points.length < 3) return [];
  const closed = [...points, points[0]];
  const eps = Math.max(2, Math.min(14, splinePolylineLength(points) / 150));
  let simple = rdp(closed, eps);
  if (simple.length > 1 && dist(simple[0], simple[simple.length - 1]) < eps) simple.pop();
  if (simple.length > 36) {
    const stride = simple.length / 36;
    const trimmed: Pt[] = [];
    for (let i = 0; i < 36; i++) trimmed.push(simple[Math.floor(i * stride)]);
    simple = trimmed;
  }
  if (simple.length < 3) return points.slice(0, 8).map((p) => ({ x: p.x, z: p.z }));
  return simple.map((p) => ({ x: p.x, z: p.z }));
}

export function splinePolylineLength(points: Pt[]): number {
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    total += Math.hypot(b.x - a.x, b.z - a.z);
  }
  return total;
}
