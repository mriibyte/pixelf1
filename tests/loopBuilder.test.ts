import { describe, expect, it } from 'vitest';
import {
  buildDrawnTrack,
  polylineLength,
  validateDrawnOverlapCount,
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
