import { describe, expect, it } from 'vitest';
import { isWithinPitLaneExclusionZone } from '../src/track/scenery';

describe('pit-lane scenery exclusion', () => {
  const centerline = [
    { x: -50, z: 0 },
    { x: 0, z: 0 },
    { x: 50, z: 0 },
  ];

  it('rejects trees and props placed inside the pit-lane footprint', () => {
    expect(
      isWithinPitLaneExclusionZone({ x: 12, z: 24 }, centerline, 30, 8),
    ).toBe(true);
  });

  it('allows scenery beyond the pit lane and its safety margin', () => {
    expect(
      isWithinPitLaneExclusionZone({ x: 12, z: 39 }, centerline, 30, 8),
    ).toBe(false);
  });

  it('checks the gaps between sampled points as well as the sample centres', () => {
    const sparseLine = [{ x: -40, z: 0 }, { x: 40, z: 0 }];
    expect(
      isWithinPitLaneExclusionZone({ x: 0, z: 10 }, sparseLine, 8, 3),
    ).toBe(true);
  });

  it('returns false for an empty pit-lane centreline', () => {
    expect(
      isWithinPitLaneExclusionZone({ x: 0, z: 0 }, [], 30, 8),
    ).toBe(false);
  });
});
