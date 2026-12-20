import { describe, expect, it } from 'vitest';
import { buildDrawnTrack } from '../src/track/loopBuilder';
import { validatePitLaneGeometry } from '../src/track/geometry';
import { TrackPath } from '../src/track/path';
import { createStarterShape, type StarterShapeId } from '../src/track/starterShapes';

const STARTERS: StarterShapeId[] = ['grand-prix', 'flowing', 'technical', 'street', 'oval', 'kart'];

describe('Track Studio starter shapes', () => {
  it.each(STARTERS)('%s creates a valid, raceable circuit', (kind) => {
    const points = createStarterShape(kind);
    const result = buildDrawnTrack(points, kind, 0, 'starter-' + kind, {
      smoothness: 0.58,
      width: 14,
    });
    expect(result.error).toBeUndefined();
    expect(result.def).toBeDefined();
    const def = result.def!;
    const path = new TrackPath(def.points, def.width / 2, def.elevation, 2, [], def.elevationProfile);
    expect(path.length).toBeGreaterThanOrEqual(1000);
    expect(path.length).toBeLessThanOrEqual(8000);
    const pit = validatePitLaneGeometry(path);
    expect(pit.ok, pit.reason).toBe(true);
  });

  it('fits starter coordinates inside a resized canvas', () => {
    const points = createStarterShape('flowing', 600, 360);
    expect(points.every((point) => point.x >= 34 && point.x <= 566 && point.z >= 34 && point.z <= 326)).toBe(true);
  });
});
