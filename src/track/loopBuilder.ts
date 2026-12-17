import type { Pt, TrackDef } from '../types';

export function dedupe(points: Pt[], minDist = 0.004): Pt[] {
  const out: Pt[] = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (!last || Math.hypot(p.x - last.x, p.z - last.z) >= minDist) out.push(p);
  }
  return out;
}

export function smoothClosed(points: Pt[], passes = 2): Pt[] {
  let pts = points.slice();
  for (let p = 0; p < passes; p++) {
    const next: Pt[] = [];
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[(i - 1 + n) % n];
      const b = pts[i];
      const c = pts[(i + 1) % n];
      next.push({
        x: a.x * 0.25 + b.x * 0.5 + c.x * 0.25,
        z: a.z * 0.25 + b.z * 0.5 + c.z * 0.25,
      });
    }
    pts = next;
  }
  return pts;
}

/**
 * Loosens tight kinks on a freehand line. Points on a bend tighter than the
 * minimum radius are pulled towards the middle of their neighbours, so a
 * wobbly stroke becomes a driveable corner instead of a folded hairpin.
 */
export function relaxCorners(points: Pt[], minRadius = 20, passes = 14): Pt[] {
  let pts = points.slice();
  const n = pts.length;
  for (let pass = 0; pass < passes; pass++) {
    const next = pts.slice();
    let moved = false;
    for (let i = 0; i < n; i++) {
      const a = pts[(i - 1 + n) % n];
      const b = pts[i];
      const c = pts[(i + 1) % n];
      const ab = Math.hypot(b.x - a.x, b.z - a.z);
      const bc = Math.hypot(c.x - b.x, c.z - b.z);
      const ca = Math.hypot(a.x - c.x, a.z - c.z);
      const area2 = Math.abs((b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x));
      if (ab < 1e-6 || bc < 1e-6 || ca < 1e-6) continue;
      const radius = (ab * bc * ca) / (2 * Math.max(1e-6, area2));
      if (radius >= minRadius) continue;
      const w = Math.min(0.5, 0.16 + 0.4 * (1 - radius / minRadius));
      next[i] = {
        x: b.x + (a.x + c.x) * 0.5 * w - b.x * w,
        z: b.z + (a.z + c.z) * 0.5 * w - b.z * w,
      };
      moved = true;
    }
    pts = next;
    if (!moved) break;
  }
  return pts;
}

export function closeLoop(points: Pt[], spacing?: number): { points: Pt[]; gap: number } {
  const first = points[0];
  const last = points[points.length - 1];
  const gap = Math.hypot(first.x - last.x, first.z - last.z);
  if (points.length < 3 || gap < 1e-4) return { points: points.slice(), gap };
  let avg = 0;
  for (let i = 1; i < points.length; i++) {
    avg += Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z);
  }
  avg /= Math.max(1, points.length - 1);
  const step = spacing ?? Math.max(0.008, Math.min(0.04, avg));
  const steps = Math.max(2, Math.min(160, Math.ceil(gap / step)));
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
  let total = 0;
  const n = points.length;
  const end = closed ? n : n - 1;
  for (let i = 0; i < end; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    total += Math.hypot(b.x - a.x, b.z - a.z);
  }
  return total;
}

export function normalizeLoop(points: Pt[], targetExtent = 380): Pt[] {
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minZ = Math.min(minZ, p.z);
    maxZ = Math.max(maxZ, p.z);
  }
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  const extent = Math.max(maxX - minX, maxZ - minZ, 1e-6);
  const scale = (targetExtent / 2) / (extent / 2);
  return points.map((p) => ({ x: (p.x - cx) * scale, z: (p.z - cz) * scale }));
}

export function resampleClosed(points: Pt[], spacing: number): Pt[] {
  const n = points.length;
  if (n < 3) return points.slice();
  const total = polylineLength(points, true);
  const count = Math.max(48, Math.round(total / spacing));
  const step = total / count;
  const out: Pt[] = [];
  let target = 0;
  let acc = 0;
  let i = 0;
  let segStart = points[0];
  let segEnd = points[1 % n];
  let segLen = Math.hypot(segEnd.x - segStart.x, segEnd.z - segStart.z);
  const segs = n;
  while (out.length < count) {
    while (acc + segLen < target) {
      acc += segLen;
      i = (i + 1) % segs;
      segStart = points[i];
      segEnd = points[(i + 1) % segs];
      segLen = Math.hypot(segEnd.x - segStart.x, segEnd.z - segStart.z);
      if (segLen < 1e-9) segLen = 1e-9;
    }
    const t = (target - acc) / segLen;
    out.push({
      x: segStart.x + (segEnd.x - segStart.x) * t,
      z: segStart.z + (segEnd.z - segStart.z) * t,
    });
    target += step;
  }
  return out;
}

export interface LoopValidation {
  ok: boolean;
  reason?: string;
}

/**
 * Only rejects loops that cannot be driven at all: a collapsed sliver. Self
 * crossings are allowed here because the 3D builder turns them into flyovers.
 */
export function validateLoop(points: Pt[]): LoopValidation {
  const n = points.length;
  if (n < 12) return { ok: false, reason: 'Draw a longer loop before building.' };
  // reject degenerate loops (near zero area)
  let area = 0;
  for (let i = 0; i < n; i++) {
    const a = points[i];
    const b = points[(i + 1) % n];
    area += a.x * b.z - b.x * a.z;
  }
  if (Math.abs(area / 2) < 4000) {
    return { ok: false, reason: 'The loop is too thin. Draw a wider circuit.' };
  }
  return { ok: true };
}

export function buildDrawnTrack(
  raw: Pt[],
  name: string,
  targetLength?: number,
  id?: string,
): { def?: TrackDef; error?: string } {
  let pts = dedupe(raw, 0.006);
  if (pts.length < 8) return { error: 'Draw a loop first, then build it.' };
  // always join the end of the stroke back to the start so the lap is closed
  const closed = closeLoop(pts);
  pts = closed.points;
  pts = smoothClosed(pts, 2);
  pts = normalizeLoop(pts, 400);
  pts = resampleClosed(pts, 7);
  // auto adjust: round off every kink that is too tight to drive
  pts = relaxCorners(pts, 20, 16);
  pts = resampleClosed(pts, 6);
  pts = relaxCorners(pts, 18, 10);
  pts = smoothClosed(pts, 1);
  let length = polylineLength(pts, true);
  if (targetLength && targetLength > 0) {
    const scale = Math.max(0.25, targetLength / Math.max(1, length));
    if (Math.abs(scale - 1) > 0.01) {
      pts = pts.map((p) => ({ x: p.x * scale, z: p.z * scale }));
      length *= scale;
    }
  }
  if (length < 500) {
    return { error: 'That loop is tiny. Draw a bigger circuit.' };
  }
  const check = validateLoop(pts);
  if (!check.ok) {
    return { error: check.reason };
  }
  return {
    def: {
      id: id || `custom-${Date.now().toString(36)}`,
      name: name.trim().slice(0, 28) || 'My Circuit',
      points: pts,
      elevation: 0.55,
      builtin: false,
    },
  };
}
