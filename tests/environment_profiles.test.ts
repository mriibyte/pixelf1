import { describe, expect, it } from 'vitest';
import { sceneryProfileFor, placementForWorld } from '../src/track/environmentProfiles';

describe('circuit identity scenery profiles', () => {
  it('gives Singapore an urban waterfront rather than a generic park scene', () => {
    const profile = sceneryProfileFor('builtin-singapore');
    expect(profile.some((x) => x.kind === 'building')).toBe(true);
    expect(profile.some((x) => x.kind === 'hotel')).toBe(true);
    expect(profile.some((x) => x.kind === 'water')).toBe(true);
    expect(profile.some((x) => x.kind === 'tree')).toBe(false);
  });
  it('gives Monaco a tunnel and harbour-side landmarks', () => {
    const profile = sceneryProfileFor('builtin-monaco');
    expect(profile.some((x) => x.kind === 'tunnel')).toBe(true);
    expect(profile.filter((x) => x.kind === 'water')).toHaveLength(2);
    expect(profile.some((x) => x.kind === 'hotel')).toBe(true);
  });
  it('returns copies so editor adjustments cannot mutate the shared defaults', () => {
    const first = sceneryProfileFor('builtin-spa');
    first.pop();
    expect(sceneryProfileFor('builtin-spa').length).toBeGreaterThan(first.length);
  });
  it('stores custom placements with editable transforms', () => {
    expect(placementForWorld('grandstand', 42, -12, 'stand-1')).toEqual({
      id: 'stand-1', kind: 'grandstand', x: 42, z: -12, rotation: 0, scale: 1,
    });
  });
});
