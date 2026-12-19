import { describe, expect, it } from 'vitest';
import { createReferenceGhostFrames } from '../src/game/ghost';
import { TrackPath } from '../src/track/path';
import type { Pt } from '../src/types';

function oval(): Pt[] {
  return Array.from({ length: 120 }, (_, i) => {
    const angle = (i / 120) * Math.PI * 2;
    return { x: Math.cos(angle) * 180, z: Math.sin(angle) * 110 };
  });
}

describe('time-trial reference ghost', () => {
  it('generates a complete lap with strictly increasing timestamps', () => {
    const path = new TrackPath(oval(), 9, 0, 0);
    const frames = createReferenceGhostFrames(path);
    expect(frames.length).toBeGreaterThan(100);
    expect(frames[0].t).toBe(0);
    expect(frames[frames.length - 1].t).toBeGreaterThan(10);
    for (let i = 1; i < frames.length; i++) {
      expect(frames[i].t).toBeGreaterThan(frames[i - 1].t);
    }
  });

  it('closes at the start/finish line without a large position jump', () => {
    const path = new TrackPath(oval(), 9, 0, 0);
    const frames = createReferenceGhostFrames(path);
    const first = frames[0];
    const last = frames[frames.length - 1];
    expect(Math.hypot(last.x - first.x, last.z - first.z)).toBeLessThan(1);
  });

  it('can match a saved best-lap time when the trace is missing', () => {
    const path = new TrackPath(oval(), 9, 0, 0);
    const frames = createReferenceGhostFrames(path, 92.5);
    expect(frames[frames.length - 1].t).toBeCloseTo(92.5, 2);
  });
});
