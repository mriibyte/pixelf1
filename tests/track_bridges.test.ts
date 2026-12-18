import { describe, expect, it } from 'vitest';
import { TrackPath } from '../src/track/path';
import { makeSurfaceResolver } from '../src/car/surface';
import type { Pt } from '../src/types';

function figureEight(): Pt[] {
  return Array.from({ length: 240 }, (_, i) => {
    const angle = (i / 240) * Math.PI * 2;
    return {
      x: Math.sin(angle) * 180,
      z: Math.sin(angle * 2) * 110,
    };
  });
}

describe('automatic flyover geometry', () => {
  it('raises only one crossing branch and leaves clear vertical separation', () => {
    const path = new TrackPath(figureEight(), 9, 0, 0);
    expect(path.bridges).toHaveLength(1);
    const bridge = path.bridges[0];
    const deck = path.sample(bridge.index);
    const underpass = path.sample(bridge.lower);
    expect(Math.hypot(deck.pos.x - underpass.pos.x, deck.pos.z - underpass.pos.z)).toBeLessThan(7);
    expect(deck.pos.y - underpass.pos.y).toBeGreaterThan(5.5);
  });

  it('aligns the path tangent with the raised bridge ramp grade', () => {
    const path = new TrackPath(figureEight(), 9, 0, 0);
    const bridge = path.bridges[0];
    const halfRamp = Math.max(2, Math.round(bridge.ramp * 0.5));
    const rising = path.sample(bridge.index - halfRamp);
    const falling = path.sample(bridge.index + halfRamp);
    expect(rising.tangent.y).toBeGreaterThan(0.04);
    expect(falling.tangent.y).toBeLessThan(-0.04);
  });

  it('resolves the correct deck when the same x/z point has two road heights', () => {
    const path = new TrackPath(figureEight(), 9, 0, 0);
    const bridge = path.bridges[0];
    const deck = path.sample(bridge.index);
    const underpass = path.sample(bridge.lower);

    const fromUnderpassHint = path.nearest(deck.pos.clone(), bridge.lower);
    const fromDeckHint = path.nearest(underpass.pos.clone(), bridge.index);

    expect(fromUnderpassHint.index).toBe(bridge.index);
    expect(fromDeckHint.index).toBe(bridge.lower);

    const resolver = makeSurfaceResolver(path, 'daylight');
    const deckSurface = resolver.resolve(deck.pos.clone(), bridge.lower);
    const underpassSurface = resolver.resolve(underpass.pos.clone(), bridge.index);
    expect(deckSurface.index).toBe(bridge.index);
    expect(deckSurface.onTrack).toBe(true);
    expect(underpassSurface.index).toBe(bridge.lower);
    expect(underpassSurface.onTrack).toBe(true);
  });
});
