import { describe, expect, it } from 'vitest';
import {
  detectCrossings,
  minSectionSeparation,
  segmentIntersection,
  validateTrackGeometry,
} from '../src/track/intersections';
import { resampleClosed } from '../src/track/loopBuilder';
import { TrackPath } from '../src/track/path';
import { makeSurfaceResolver } from '../src/car/surface';
import type { Pt } from '../src/types';

/** Closed loop whose detour crosses the bottom straight twice, 37 m apart. */
function closeCrossingsLoop(): Pt[] {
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
  return resampleClosed(raw, 2);
}

function multiCrossingLoop(): Pt[] {
  return Array.from({ length: 320 }, (_, i) => {
    const t = (i / 320) * Math.PI * 2;
    return {
      x: Math.sin(2 * t) * 220,
      z: Math.sin(3 * t) * 120,
    };
  });
}

describe('robust 2D intersection detection', () => {
  it('finds shallow-angle crossings and rejects parallel or collinear roads', () => {
    const shallow = segmentIntersection(0, 0, 100, 0, 0, -1, 100, 1);
    expect(shallow).not.toBeNull();
    expect(shallow!.x).toBeCloseTo(50, 4);
    expect(shallow!.z).toBeCloseTo(0, 4);
    expect(segmentIntersection(0, 0, 100, 0, 0, 5, 100, 5)).toBeNull();
    expect(segmentIntersection(0, 0, 100, 0, 20, 0, 80, 0)).toBeNull();
  });

  it('detects two closely spaced crossings as separate bridges', () => {
    const points = closeCrossingsLoop();
    const crossings = detectCrossings(points, 2, { minGapMetres: 24 });
    expect(crossings).toHaveLength(2);
    const separation = Math.hypot(
      crossings[0].x - crossings[1].x,
      crossings[0].z - crossings[1].z,
    );
    expect(separation).toBeGreaterThan(10);
    expect(separation).toBeLessThan(60);
  });

  it('builds two decks with clear vertical separation for close crossings', () => {
    const path = new TrackPath(closeCrossingsLoop(), 4, 0, 0);
    expect(path.bridges).toHaveLength(2);
    for (const bridge of path.bridges) {
      const deck = path.sample(bridge.index);
      const lower = path.sample(bridge.lower);
      expect(deck.pos.y - lower.pos.y).toBeGreaterThan(5.5);
    }
    const resolver = makeSurfaceResolver(path, 'daylight');
    for (const bridge of path.bridges) {
      const deck = path.sample(bridge.index);
      const lower = path.sample(bridge.lower);
      expect(resolver.resolve(deck.pos.clone(), bridge.lower).index).toBe(bridge.index);
      expect(resolver.resolve(lower.pos.clone(), bridge.index).index).toBe(bridge.lower);
    }
  });

  it('rejects geometry with more than two crossings and explains why', () => {
    const points = multiCrossingLoop();
    const result = validateTrackGeometry(points, 2, 2);
    expect(result.ok).toBe(false);
    expect(result.crossings.length).toBeGreaterThan(2);
    expect(result.reason).toMatch(/more than 2 overlaps|maximum of 2/i);
  });

  it('rejects drawn circuits whose road sections are too close for their width', () => {
    const thinLoop = resampleClosed(
      [
        { x: 0, z: 0 },
        { x: 300, z: 0 },
        { x: 300, z: 20 },
        { x: 0, z: 20 },
      ],
      2,
    );
    const separation = minSectionSeparation(thinLoop, 2);
    expect(separation).not.toBeNull();
    expect(separation!.distance).toBeLessThan(22);
    const result = validateTrackGeometry(thinLoop, 2, 2, {
      halfWidth: 11,
      minEdgeGap: 2,
      minCornerRadius: 0,
    });
    expect(result.ok).toBe(false);
    expect(result.reason).toMatch(/too close/i);
  });

  it('rejects corners that are too tight for the track width', () => {
    const sharpLoop = resampleClosed(
      [
        { x: 0, z: 0 },
        { x: 300, z: 0 },
        { x: 300, z: 20 },
        { x: 0, z: 20 },
      ],
      2,
    );
    const result = validateTrackGeometry(sharpLoop, 2, 2, {
      halfWidth: 4,
      minEdgeGap: 2,
      minCornerRadius: 8,
    });
    expect(result.ok).toBe(false);
    expect(result.reason).toMatch(/corner is too tight/i);
  });
});
