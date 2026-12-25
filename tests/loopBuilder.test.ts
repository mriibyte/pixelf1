import { describe, expect, it } from 'vitest';
import {
  buildDrawnTrack,
  loopArea,
  polylineLength,
  validateDrawnOverlapCount,
  validateLoop,
} from '../src/track/loopBuilder';
import type { Pt } from '../src/types';

function ellipse(rx: number, rz: number, count = 160, wobble = 0): Pt[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const radius = (1 + wobble * Math.sin(angle * 12)) / (1 + wobble);
    return {
      x: 420 + Math.cos(angle) * rx * radius,
      z: 260 + Math.sin(angle) * rz * radius,
    };
  });
}

describe('hand-drawn track geometry', () => {
  it('keeps the drawn aspect ratio instead of stretching the shorter axis', () => {
    const result = buildDrawnTrack(ellipse(220, 110), 'Wide Loop', 0, 'wide-loop');
    expect(result.def).toBeDefined();
    const points = result.def!.points;
    const xs = points.map((p) => p.x);
    const zs = points.map((p) => p.z);
    const width = Math.max(...xs) - Math.min(...xs);
    const depth = Math.max(...zs) - Math.min(...zs);
    expect(width / depth).toBeCloseTo(2, 1);
  });

  it('derives lap length from the actual complexity of the drawn loop', () => {
    const smooth = buildDrawnTrack(ellipse(200, 200), 'Smooth', 0, 'smooth');
    const detailed = buildDrawnTrack(ellipse(200, 200, 320, 0.14), 'Detailed', 0, 'detailed');
    expect(smooth.def).toBeDefined();
    expect(detailed.def).toBeDefined();
    const smoothLength = polylineLength(smooth.def!.points);
    const detailedLength = polylineLength(detailed.def!.points);
    expect(smoothLength).toBeGreaterThan(2400);
    expect(smoothLength).toBeLessThan(3000);
    expect(detailedLength).toBeGreaterThan(smoothLength * 1.02);
  });

  it('scales the generated lap to the actual size of the canvas drawing', () => {
    const small = buildDrawnTrack(ellipse(140, 110), 'Small', 0, 'small');
    const large = buildDrawnTrack(ellipse(280, 220), 'Large', 0, 'large');
    expect(small.def).toBeDefined();
    expect(large.def).toBeDefined();
    const smallLength = polylineLength(small.def!.points);
    const largeLength = polylineLength(large.def!.points);
    expect(largeLength).toBeGreaterThan(smallLength * 1.9);
  });

  it('smooths pointer jitter while retaining the overall circuit shape', () => {
    const noisy = ellipse(210, 170, 320, 0.045);
    const raw = buildDrawnTrack(noisy, 'Raw', 0, 'raw', { smoothness: 0 });
    const smoothed = buildDrawnTrack(noisy, 'Smoothed', 0, 'smoothed', { smoothness: 0.9 });
    expect(raw.def).toBeDefined();
    expect(smoothed.def).toBeDefined();
    const rawLength = polylineLength(raw.def!.points);
    const smoothedLength = polylineLength(smoothed.def!.points);
    expect(smoothedLength).toBeLessThan(rawLength);
    expect(smoothedLength).toBeGreaterThan(rawLength * 0.8);
  });

  it('supports explicit length and width overrides', () => {
    const result = buildDrawnTrack(ellipse(200, 160), 'Manual', 4200, 'manual', {
      smoothness: 0.6,
      width: 18,
    });
    expect(result.def).toBeDefined();
    expect(polylineLength(result.def!.points)).toBeCloseTo(4200, -1);
    expect(result.def!.width).toBe(18);
  });

  it('rejects a short stroke before trying to generate geometry', () => {
    const result = buildDrawnTrack([{ x: 0, z: 0 }, { x: 1, z: 1 }], 'Tiny');
    expect(result.def).toBeUndefined();
    expect(result.error).toMatch(/longer loop|draw a loop/i);
  });
});


function figureEight(count = 240, rx = 210, rz = 150): Pt[] {
  return Array.from({ length: count }, (_, i) => {
    const t = (i / count) * Math.PI * 2;
    return { x: Math.sin(t) * rx, z: Math.sin(2 * t) * rz };
  });
}

function signedArea(points: Pt[]): number {
  let twice = 0;
  for (let i = 0; i < points.length; i++) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    twice += a.x * b.z - b.x * a.z;
  }
  return twice * 0.5;
}

describe('custom circuit shape and crossing validation', () => {
  it('accepts an ordinary closed circuit', () => {
    const built = buildDrawnTrack(ellipse(200, 160), 'Closed Loop', 2800, 'closed-loop');
    expect(built.def).toBeDefined();
    expect(built.error).toBeUndefined();
  });

  it('accepts a figure-eight even when its lobes have opposite signed area', () => {
    const shape = figureEight();
    // Signed shoelace area cancels on a symmetric figure-eight; crossing-aware
    // area must still see both lobes.
    expect(Math.abs(signedArea(shape))).toBeLessThan(loopArea(shape) * 0.1);
    expect(loopArea(shape)).toBeGreaterThan(2500);
    expect(validateLoop(shape).ok).toBe(true);
    const built = buildDrawnTrack(shape, 'Figure Eight', 3000, 'figure-eight', {
      smoothness: 0.25,
      width: 12,
    });
    expect(built.error).toBeUndefined();
    expect(built.def).toBeDefined();
    expect(polylineLength(built.def!.points)).toBeCloseTo(3000, -1);
  });

  it('accepts a closed loop with two bridge crossings and rejects more than two', () => {
    const raw: Pt[] = [
      { x: 0, z: 0 },
      { x: 150, z: 0 },
      { x: 300, z: 0 },
      { x: 300, z: 200 },
      { x: 200, z: 200 },
      { x: 170, z: 40 },
      { x: 160, z: -50 },
      { x: 135, z: -50 },
      { x: 125, z: 40 },
      { x: 100, z: 200 },
      { x: 0, z: 200 },
      { x: 0, z: 100 },
    ];
    const two = resampledLoop(raw);
    const built = buildDrawnTrack(two, 'Two Bridges', 3000, 'two-bridges', {
      smoothness: 0.2,
      width: 12,
    });
    expect(built.def).toBeDefined();

    const four = Array.from({ length: 360 }, (_, i) => {
      const t = (i / 360) * Math.PI * 2;
      return { x: Math.sin(2 * t) * 260, z: Math.sin(3 * t) * 170 };
    });
    const rejected = buildDrawnTrack(four, 'Too Many Bridges', 3000, 'four-bridges', {
      smoothness: 0.2,
      width: 12,
    });
    expect(rejected.def).toBeUndefined();
    expect(rejected.error).toMatch(/more than 2 overlaps|maximum of 2|too close|corner is too tight/i);
  });

  it('rejects invalid points, degenerate loops and undersized or oversized circuits', () => {
    const invalid = figureEight();
    invalid[10] = { x: Number.NaN, z: 10 };
    expect(validateLoop(invalid).ok).toBe(false);
    expect(validateLoop([{ x: 0, z: 0 }, { x: 1, z: 0 }]).ok).toBe(false);
    expect(validateLoop(Array.from({ length: 20 }, () => ({ x: 0, z: 0 }))).ok).toBe(false);
    expect(buildDrawnTrack([{ x: 0, z: 0 }, { x: 1, z: 1 }], 'Degenerate').def).toBeUndefined();

    // A very small closed loop is below the 1 km rule if presented directly
    // to validateLoop, and validateLoop rejects >8 km loops as well.
    const tiny = ellipse(20, 20, 80);
    expect(validateLoop(tiny).ok).toBe(false);
    const huge = ellipse(2000, 1500, 160);
    expect(validateLoop(huge).ok).toBe(false);
  });
});

function resampledLoop(raw: Pt[]): Pt[] {
  // same sampling density buildDrawnTrack expects from the drawing editor
  return Array.from({ length: 300 }, (_, i) => {
    const total = polylineLength(raw, true);
    let target = (i / 300) * total;
    for (let k = 0; k < raw.length; k++) {
      const a = raw[k];
      const b = raw[(k + 1) % raw.length];
      const d = Math.hypot(b.x - a.x, b.z - a.z);
      if (target <= d) {
        const t = target / Math.max(1e-9, d);
        return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
      }
      target -= d;
    }
    return raw[0];
  });
}

describe('custom circuit overlap limit', () => {
  it('allows circuits with zero, one or two bridge overlaps', () => {
    expect(validateDrawnOverlapCount(0).ok).toBe(true);
    expect(validateDrawnOverlapCount(1).ok).toBe(true);
    expect(validateDrawnOverlapCount(2).ok).toBe(true);
  });

  it('rejects a drawing that creates a third bridge overlap', () => {
    const result = validateDrawnOverlapCount(3);
    expect(result.ok).toBe(false);
    expect(result.reason).toMatch(/more than 2 overlaps|maximum of 2 overlaps/i);
  });

  it('also rejects when crossing detection hits its four-bridge safety cap', () => {
    expect(validateDrawnOverlapCount(4).ok).toBe(false);
  });
});
