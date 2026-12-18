import { describe, expect, it } from 'vitest';
import { TrackPath } from '../src/track/path';
import { buildDrawnTrack } from '../src/track/loopBuilder';
import type { Pt } from '../src/types';

function unevenOval(): Pt[] {
  return Array.from({ length: 360 }, (_, i) => {
    const angle = (i / 360) * Math.PI * 2;
    const ripple = 1 + 0.035 * Math.sin(angle * 18) + 0.012 * Math.sin(angle * 31);
    return {
      x: 450 + Math.cos(angle) * 220 * ripple,
      z: 270 + Math.sin(angle) * 160 * ripple,
    };
  });
}

describe('corner detection on hand-drawn geometry', () => {
  it('does not turn every small drawing ripple into a separate corner', () => {
    const built = buildDrawnTrack(unevenOval(), 'Uneven Oval', 0, 'uneven-oval', {
      smoothness: 0.22,
      width: 18,
    });
    expect(built.def).toBeDefined();
    const path = new TrackPath(
      built.def!.points,
      (built.def!.width ?? 18) / 2,
      built.def!.elevation,
    );
    expect(path.corners.length).toBeLessThanOrEqual(8);
  });

  it('still detects sustained bends on a real circuit shape', () => {
    const points: Pt[] = Array.from({ length: 240 }, (_, i) => {
      const angle = (i / 240) * Math.PI * 2;
      const radius = 1 + 0.16 * Math.sin(2 * angle + 0.4) + 0.07 * Math.sin(3 * angle + 1.1);
      return { x: Math.cos(angle) * 195 * radius, z: Math.sin(angle) * 195 * radius };
    });
    const path = new TrackPath(points, 7, 0.55);
    expect(path.corners.length).toBeGreaterThan(0);
    expect(path.corners.length).toBeLessThanOrEqual(8);
  });
});
