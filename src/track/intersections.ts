import type { Pt } from '../types';

export interface SegmentHit {
  /** segment start indices on the first and second branch */
  i: number;
  j: number;
  /** parametric positions along each segment, 0..1 */
  t: number;
  u: number;
  x: number;
  z: number;
}

export interface Crossing {
  /** sample index of the raised (upper) deck */
  index: number;
  /** sample index of the road that passes underneath */
  lower: number;
  x: number;
  z: number;
}

/**
 * Robust 2D segment intersection. Returns the crossing point and both segment
 * parameters, or null for parallel, collinear or non-overlapping segments.
 * Collinear overlaps are deliberately not treated as bridges: two roads lying
 * on top of each other need different geometry, not a flyover.
 */
export function segmentIntersection(
  ax: number,
  az: number,
  bx: number,
  bz: number,
  cx: number,
  cz: number,
  dx: number,
  dz: number,
  epsilon = 1e-9,
): { t: number; u: number; x: number; z: number } | null {
  const rx = bx - ax;
  const rz = bz - az;
  const sx = dx - cx;
  const sz = dz - cz;
  const denom = rx * sz - rz * sx;
  const scale = Math.max(1e-12, Math.hypot(rx, rz) * Math.hypot(sx, sz));
  if (Math.abs(denom) <= epsilon * scale) return null;
  const qpx = cx - ax;
  const qpz = cz - az;
  const t = (qpx * sz - qpz * sx) / denom;
  const u = (qpx * rz - qpz * rx) / denom;
  const pad = 1e-7;
  if (t < -pad || t > 1 + pad || u < -pad || u > 1 + pad) return null;
  return {
    t: Math.max(0, Math.min(1, t)),
    u: Math.max(0, Math.min(1, u)),
    x: ax + rx * t,
    z: az + rz * t,
  };
}

/**
 * Finds every self-crossing of a closed polyline. Segments that are close in
 * arc length (the two sides of a hairpin, the edges of a chicane) are ignored
 * so only real crossings become flyovers. Nearby hits on the same crossing
 * are merged; separate crossings stay separate even when they are close
 * together on the circuit.
 */
export function detectCrossings(
  points: ReadonlyArray<Pt>,
  spacing: number,
  options: { minGapMetres?: number; mergeRadius?: number; maxCrossings?: number } = {},
): Crossing[] {
  const n = points.length;
  if (n < 4) return [];
  const minGap = Math.max(2, Math.ceil((options.minGapMetres ?? 24) / Math.max(0.5, spacing)));
  const mergeRadius = options.mergeRadius ?? 4;
  const mergeRadiusSq = mergeRadius * mergeRadius;
  const maxCrossings = options.maxCrossings ?? 64;
  const hits: SegmentHit[] = [];

  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    const minX = Math.min(a.x, b.x);
    const maxX = Math.max(a.x, b.x);
    const minZ = Math.min(a.z, b.z);
    const maxZ = Math.max(a.z, b.z);
    for (let j = i + minGap; j < n; j++) {
      if (n - (j - i) < minGap) continue;
      const c = points[j];
      const d = points[(j + 1) % n];
      if (Math.max(c.x, d.x) < minX || Math.min(c.x, d.x) > maxX) continue;
      if (Math.max(c.z, d.z) < minZ || Math.min(c.z, d.z) > maxZ) continue;
      const hit = segmentIntersection(a.x, a.z, b.x, b.z, c.x, c.z, d.x, d.z);
      if (!hit) continue;
      hits.push({ i, j, t: hit.t, u: hit.u, x: hit.x, z: hit.z });
    }
  }

  hits.sort((a, b) => a.i - b.i || a.j - b.j);
  // Keep one clean branch pair per physical crossing. Combining the minimum
  // and maximum index across several nearby hits could pair the upper deck of
  // one branch with the lower deck of the same branch when a crossing sits at
  // the start/finish seam.
  const groups: Array<{ i: number; j: number; x: number; z: number; separation: number }> = [];
  const separate = (i: number, j: number): number => {
    const d = Math.abs(j - i);
    return Math.min(d, n - d);
  };
  for (const hit of hits) {
    let merged = false;
    for (const group of groups) {
      const nearArc = Math.min(
        Math.abs(group.j - hit.j),
        n - Math.abs(group.j - hit.j),
      ) <= 3 && Math.min(
        Math.abs(group.i - hit.i),
        n - Math.abs(group.i - hit.i),
      ) <= 3;
      const dx = group.x - hit.x;
      const dz = group.z - hit.z;
      if (nearArc || dx * dx + dz * dz <= mergeRadiusSq) {
        const separation = separate(hit.i, hit.j);
        if (separation > group.separation) {
          group.i = hit.i;
          group.j = hit.j;
          group.x = hit.x;
          group.z = hit.z;
          group.separation = separation;
        }
        merged = true;
        break;
      }
    }
    if (merged) continue;
    groups.push({ i: hit.i, j: hit.j, x: hit.x, z: hit.z, separation: separate(hit.i, hit.j) });
    if (groups.length >= maxCrossings) break;
  }
  return groups.map((g) => ({ index: g.j, lower: g.i, x: g.x, z: g.z }));
}

/**
 * Rejects drawings whose generated geometry is not a valid closed circuit:
 * bad points, zero-length segments or too many self-crossings.
 */
export function validateTrackGeometry(
  points: ReadonlyArray<Pt>,
  spacing: number,
  maxCrossings = 2,
): { ok: boolean; reason?: string; crossings: Crossing[] } {
  if (points.length < 8) {
    return { ok: false, reason: 'Draw a longer loop before building.', crossings: [] };
  }
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) {
      return { ok: false, reason: 'The sketch contains an invalid point. Draw it again.', crossings: [] };
    }
    const next = points[(i + 1) % points.length];
    if (Math.hypot(next.x - p.x, next.z - p.z) < 0.05) {
      return { ok: false, reason: 'The sketch has overlapping points. Smooth or redraw it.', crossings: [] };
    }
  }
  const crossings = detectCrossings(points, spacing);
  if (crossings.length > maxCrossings) {
    return {
      ok: false,
      reason: `This drawing creates ${crossings.length} overlaps. Keep a maximum of ${maxCrossings} bridge crossings.`,
      crossings,
    };
  }
  return { ok: true, crossings };
}
