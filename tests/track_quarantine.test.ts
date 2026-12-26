import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadSavedTracks, saveSavedTracks, validateSavedTrack } from '../src/core/storage';

function memoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
    map,
  };
}

describe('invalid saved track quarantine', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', memoryStorage());
  });
  afterEach(() => vi.unstubAllGlobals());

  it('archives invalid entries and keeps the valid library on the next save', () => {
    const valid = validateSavedTrack({
      id: 'good',
      name: 'Good Circuit',
      points: [{ x: 0, z: 0 }, { x: 100, z: 0 }, { x: 100, z: 100 }],
      width: 16,
    })!;
    const broken = { id: 'bad', name: 'Broken', points: [{ x: 0, z: 0 }] };
    localStorage.setItem('apexf1.tracks.v1', JSON.stringify([broken, valid]));

    expect(loadSavedTracks().map((t) => t.id)).toEqual(['good']);
    expect(JSON.parse(localStorage.getItem('apexf1.tracks.invalid.v1')!)).toEqual([broken]);
    expect(JSON.parse(localStorage.getItem('apexf1.tracks.v1')!).map((t: { id: string }) => t.id)).toEqual(['good']);

    saveSavedTracks([valid]);
    expect(JSON.parse(localStorage.getItem('apexf1.tracks.invalid.v1')!)).toEqual([broken]);
  });

  it('does not touch quarantine when all saved tracks are valid', () => {
    const valid = validateSavedTrack({
      id: 'good',
      name: 'Good Circuit',
      points: [{ x: 0, z: 0 }, { x: 100, z: 0 }, { x: 100, z: 100 }],
      width: 16,
    })!;
    localStorage.setItem('apexf1.tracks.v1', JSON.stringify([valid]));
    expect(loadSavedTracks()).toHaveLength(1);
    expect(localStorage.getItem('apexf1.tracks.invalid.v1')).toBeNull();
  });
});
