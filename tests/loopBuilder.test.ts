import { describe, expect, it } from 'vitest';
import {
  buildDrawnTrack,
  polylineLength,
} from '../src/track/loopBuilder';
import type { Pt } from '../src/types';

function ellipse(rx: number, rz: number, count = 160, wobble = 0): Pt[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const radius = 1 + wobble * Math.sin(angle * 12);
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

  it('derives the default lap length from the drawn loop perimeter', () => {
    const compact = buildDrawnTrack(ellipse(200, 200), 'Compact', 0, 'compact');
    const elongated = buildDrawnTrack(ellipse(250, 125), 'Elongated', 0, 'elongated');
    expect(compact.def).toBeDefined();
    expect(elongated.def).toBeDefined();
    const compactLength = polylineLength(compact.def!.points);
    const elongatedLength = polylineLength(elongated.def!.points);
    expect(compactLength).toBeGreaterThan(2400);
    expect(compactLength).toBeLessThan(3000);
    expect(elongatedLength).toBeGreaterThan(compactLength);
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

  it('still supports an explicit length override and track width', () => {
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
