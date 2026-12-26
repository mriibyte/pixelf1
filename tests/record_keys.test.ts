import { beforeEach, describe, expect, it } from 'vitest';
import {
  loadBest,
  loadBestForTrack,
  loadGhostForTrack,
  migrateTrackRecordKeys,
  saveBest,
  saveBestForTrack,
  saveGhostForTrack,
  trackRecordKey,
} from '../src/core/storage';
import { DEFAULT_SETTINGS } from '../src/types';
import { buildDrawnTrack } from '../src/track/loopBuilder';
import { trackDefToSaved } from '../src/track/custom';
import { installLocalStorage, ovalPoints } from './helpers';

beforeEach(() => {
  installLocalStorage();
});

function track(name: string, points = ovalPoints()) {
  return buildDrawnTrack(points, name, 2500, 'custom-geo').def!;
}

describe('geometry-keyed best laps and ghosts', () => {
  it('keeps records on rename but detaches them when the geometry is reshaped', () => {
    const original = track('Old Name');
    const renamed = { ...original, name: 'New Name' };
    expect(trackRecordKey(renamed)).toBe(trackRecordKey(original));
    const reshaped = track('Old Name', ovalPoints(60, 220, 140));
    expect(trackRecordKey(reshaped)).not.toBe(trackRecordKey(original));

    expect(saveBestForTrack(original, 80000)).toBe(true);
    const frames = [{ t: 0, x: 0, y: 0, z: 0, yaw: 0 }];
    expect(saveGhostForTrack(original, frames)).toBe(true);
    expect(loadBestForTrack(renamed)).toBe(80000);
    expect(loadGhostForTrack(renamed)).toHaveLength(1);
    expect(loadBestForTrack(reshaped)).toBeNull();
    expect(loadGhostForTrack(reshaped)).toBeNull();
  });

  it('does not delete existing records for unchanged tracks when migrating', () => {
    const original = track('Unchanged');
    const saved = trackDefToSaved(original, DEFAULT_SETTINGS);
    saveBest('custom-geo', 79000);
    const result = migrateTrackRecordKeys([saved]);
    expect(result.bestsMigrated).toBe(1);
    expect(loadBestForTrack(saved)).toBe(79000);
    expect(loadBest(trackRecordKey(saved))).toBe(79000);
    expect(loadBest('custom-geo')).toBeNull();
  });
});
