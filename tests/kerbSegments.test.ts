import { describe, expect, it } from 'vitest';
import { resolveKerbSegments } from '../src/track/kerbSegments';

describe('authored kerb spans', () => {
  it('returns null for legacy tracks that should keep automatic kerb detection', () => {
    expect(resolveKerbSegments(500, undefined)).toBeNull();
  });

  it('preserves an explicit empty list so Clear Kerbs really removes authored kerbs', () => {
    expect(resolveKerbSegments(500, [])).toEqual([]);
  });

  it('converts a wrapped lap section into a continuous sample range', () => {
    expect(resolveKerbSegments(500, [{ start: 0.9, end: 0.1, side: -1 }])).toEqual([
      { a: 450, b: 550, side: -1 },
    ]);
  });

  it('rejects invalid and effectively zero-length spans', () => {
    expect(resolveKerbSegments(500, [
      { start: Number.NaN, end: 0.4, side: 0 },
      { start: 0.2, end: 0.201, side: 1 },
    ])).toEqual([]);
  });
});
