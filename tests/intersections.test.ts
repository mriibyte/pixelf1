import { describe, expect, it } from 'vitest';
import {
  BRIDGE_HEIGHT,
  detectCrossings,
  minSectionSeparation,
  segmentIntersection,
  segmentSegmentDistance,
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

  it('measures narrow gaps between segments even when samples are staggered', () => {
    // Sample points are 8 m apart along each road and staggered by 4 m; the
    // point-to-point distance is sqrt(4^2 + 1^2) > 4 m, while the real road
    // segments are only 1 m apart.
    expect(segmentSegmentDistance(0, 0, 8, 0, 4, 1, 12, 1)).toBeCloseTo(1, 6);
    expect(segmentSegmentDistance(0, 0, 8, 0, 4, 1, 12, 1)).toBeLessThan(4.12);
  });

  it('ignores the bridge pair only with real vertical separation and keeps the lower deck checked', () => {
    const points = closeCrossingsLoop();
    const crossings = detectCrossings(points, 2, { minGapMetres: 24 });
    expect(crossings).toHaveLength(2);
    const flat = new Array(points.length).fill(0);
    const raised = new Array(points.length).fill(0);
    const ramp = Math.max(10, Math.min(70, Math.round(80 / 2)));
    for (const c of crossings) {
      for (let k = -ramp; k <= ramp; k++) {
        const i = ((c.index + k) % points.length + points.length) % points.length;
        const t = Math.min(1, Math.abs(k) / ramp);
        raised[i] = Math.max(raised[i], BRIDGE_HEIGHT * (0.5 + 0.5 * Math.cos(Math.PI * t)));
      }
    }
    // With no vertical separation the crossing is not a valid bridge and the
    // gap must be reported.
    const flatSep = minSectionSeparation(points, 2, crossings, 26, 80, {
      elevations: flat,
      minBridgeClearance: 4.2,
    });
    expect(flatSep).not.toBeNull();
    expect(flatSep!.distance).toBeLessThan(4.2);
    // With the deck raised, the known upper/lower pair is ignored.
    const raisedSep = minSectionSeparation(points, 2, crossings, 26, 80, {
      elevations: raised,
      minBridgeClearance: 4.2,
    });
    expect(raisedSep).not.toBeNull();
    expect(raisedSep!.distance).toBeGreaterThan(flatSep!.distance);
    expect(raisedSep!.distance).toBeGreaterThan(4.2);
  });

  it('keeps a third road near the lower deck in the clearance check', () => {
    // Wide loop with an inward spur running parallel to the bottom straight
    // 4 m away. A dummy crossing's upper deck is on the far right side; the
    // bottom road near the lower index must still be checked against the spur.
    const raw: Pt[] = [
      { x: 0, z: 0 },
      { x: 100, z: 0 },
      { x: 100, z: 100 },
      { x: 64, z: 100 },
      { x: 64, z: 4 },
      { x: 36, z: 4 },
      { x: 36, z: 100 },
      { x: 0, z: 100 },
    ];
    const points = resampleClosed(raw, 1);
    const nearestIndex = (x: number, z: number): number => {
      let best = 0;
      let bestD = Infinity;
      points.forEach((p, i) => {
        const d = (p.x - x) ** 2 + (p.z - z) ** 2;
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      return best;
    };
    const crossing = {
      index: nearestIndex(100, 50), // upper deck reference, far from the spur
      lower: nearestIndex(50, 0), // lower deck on the bottom straight
      x: 0,
      z: 0,
    };
    const elevations = new Array(points.length).fill(0);
    const separation = minSectionSeparation(points, 1, [crossing], 26, 80, {
      elevations,
      minBridgeClearance: 4.2,
    });
    expect(separation).not.toBeNull();
    expect(separation!.distance).toBeGreaterThan(3.5);
    expect(separation!.distance).toBeLessThan(4.2);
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
