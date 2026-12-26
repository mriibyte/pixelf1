import { beforeEach, describe, expect, it } from 'vitest';
import { applyCustomSetup, effectiveSettings, savedToTrackDef } from '../src/track/custom';
import { loadSavedTracks, saveSavedTracks } from '../src/core/storage';
import { trackDefToSaved } from '../src/track/custom';
import { DEFAULT_SETTINGS, type TrackDef } from '../src/types';
import { installLocalStorage, ovalPoints } from './helpers';
import { buildDrawnTrack } from '../src/track/loopBuilder';

beforeEach(() => {
  installLocalStorage();
});

describe('custom setup weather and environment options', () => {
  it('persists barrier and runoff per track and passes every setup field to the race', () => {
    const track: TrackDef = buildDrawnTrack(ovalPoints(), 'Weather Oval', 2500, 'custom-weather').def!;
    const saved = trackDefToSaved(track, DEFAULT_SETTINGS);
    saveSavedTracks([saved]);
    const next = {
      ...DEFAULT_SETTINGS,
      width: 21,
      kerb: 'yellowblack' as const,
      laps: 4,
      theme: 'sunset' as const,
      tyre: 'soft' as const,
      grid: 3,
      weatherMode: 'wet' as const,
      barrierStyle: 'street' as const,
      runoffWidth: 15,
    };
    const savedTracks = applyCustomSetup(track, loadSavedTracks(), next);
    saveSavedTracks(savedTracks);
    const reloaded = savedToTrackDef(loadSavedTracks()[0]);
    expect(reloaded.width).toBe(21);
    expect(reloaded.kerb).toBe('yellowblack');
    expect(reloaded.environment?.barrierStyle).toBe('street');
    expect(reloaded.environment?.runoffWidth).toBe(15);
    const eff = effectiveSettings(reloaded, next);
    expect(eff).toMatchObject({
      width: 21,
      kerb: 'yellowblack',
      laps: 4,
      theme: 'sunset',
      tyre: 'soft',
      grid: 3,
      weatherMode: 'wet',
      barrierStyle: 'street',
      runoffWidth: 15,
    });
  });

  it('keeps built-in circuits on the global setup values', () => {
    const builtin: TrackDef = {
      id: 'builtin-test',
      name: 'Builtin',
      points: ovalPoints(),
      elevation: 0.5,
      builtin: true,
    };
    const s = { ...DEFAULT_SETTINGS, weatherMode: 'dry' as const, barrierStyle: 'concrete' as const, runoffWidth: 11 };
    expect(effectiveSettings(builtin, s)).toMatchObject({
      weatherMode: 'dry',
      barrierStyle: 'concrete',
      runoffWidth: 11,
    });
  });
});
