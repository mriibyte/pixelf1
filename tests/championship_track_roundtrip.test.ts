import { beforeEach, describe, expect, it } from 'vitest';
import {
  createSeason,
  loadChampionship,
  saveChampionship,
  validateChampionship,
} from '../src/game/championship';
import { savedToTrackDef, trackDefToSaved } from '../src/track/custom';
import { STORAGE_KEYS } from '../src/core/storage';
import { DEFAULT_LIVERY, DEFAULT_SETTINGS, type TrackDef } from '../src/types';
import { installLocalStorage, ovalPoints } from './helpers';

beforeEach(() => {
  installLocalStorage();
});

function fullCustomTrack(): TrackDef {
  const points = ovalPoints(24).map((p) => ({
    x: Math.round(p.x * 100) / 100 || 0,
    z: Math.round(p.z * 100) / 100 || 0,
  }));
  return {
    id: 'custom-full',
    name: 'Full Circuit',
    points,
    elevation: 1.2,
    builtin: false,
    banking: [3, 4.5, 6],
    width: 16,
    kerb: 'bluewhite',
    elevationProfile: [0, 1, 2, 3, 4, 3, 2, 1, 0, -1, -2, -1],
    nodes: [
      { x: 0, z: 0, hIn: { x: -2, z: -1 }, hOut: { x: 2, z: 1 } },
      { x: 50, z: 0, hIn: { x: -5, z: 0 }, hOut: { x: 5, z: 0 }, broken: true },
      { x: 25, z: 60, hIn: { x: 2, z: 2 }, hOut: { x: -2, z: 2 } },
    ],
    startOffset: 42.5,
    kerbs: [
      { id: 'k1', from: 0.1, to: 0.25, sides: 'left', style: 'redwhite', width: 1.5 },
      { id: 'k2', from: 0.6, to: 0.72, sides: 'both', style: 'yellowblack', width: 2 },
    ],
    pit: { entry: 100, exit: 220, outer: 9, inner: 7 },
    objects: [
      {
        id: 'obj-1',
        type: 'grandstand',
        x: 10,
        z: 20,
        y: 1,
        rotY: 0.5,
        sx: 1,
        sy: 1,
        sz: 1,
        width: 20,
        length: 40,
        height: 12,
        span: { from: 10, to: 50, lateral: -8 },
      },
    ],
    environment: {
      startOffset: 0.2,
      pitEntryPosition: 0.8,
      runoffWidth: 8,
      barrierStyle: 'tecpro',
      elevationScale: 1.4,
      objects: [
        {
          id: 'placed-1',
          kind: 'tree',
          x: 12,
          z: 34,
          rotation: 0.4,
          scale: 1.2,
          width: 6,
          length: 8,
        },
      ],
    },
    version: 3,
  };
}

describe('championship custom track persistence', () => {
  it('round-trips every custom track field with deep equality', () => {
    const track = fullCustomTrack();
    const state = createSeason([], DEFAULT_LIVERY, [track]);
    expect(saveChampionship(state)).toBe(true);
    const loaded = loadChampionship();
    expect(loaded).not.toBeNull();
    expect(loaded!.season[0]).toEqual(track);
  });

  it('recovers stripped custom track data from the saved library by id and geometry', () => {
    const track = fullCustomTrack();
    const saved = trackDefToSaved(track, DEFAULT_SETTINGS);
    localStorage.setItem(
      STORAGE_KEYS.champ,
      JSON.stringify({
        season: [
          {
            id: track.id,
            name: track.name,
            points: track.points,
            elevation: track.elevation,
            builtin: false,
          },
        ],
        round: 0,
        drivers: [{ key: 'player', name: 'YOU', team: 'Pixel Racing', number: '07', points: 0, isPlayer: true }],
      }),
    );
    localStorage.setItem(STORAGE_KEYS.tracks, JSON.stringify([saved]));
    const loaded = validateChampionship(JSON.parse(localStorage.getItem(STORAGE_KEYS.champ)!))!;
    expect(loaded.season[0]).toEqual(savedToTrackDef(saved));
  });

  it('does not restore a library track when the season geometry differs', () => {
    const track = fullCustomTrack();
    const saved = trackDefToSaved(track, DEFAULT_SETTINGS);
    localStorage.setItem(STORAGE_KEYS.tracks, JSON.stringify([saved]));
    const changedPoints = track.points.map((p) => ({ x: p.x + 10, z: p.z }));
    localStorage.setItem(
      STORAGE_KEYS.champ,
      JSON.stringify({
        season: [
          { id: track.id, name: track.name, points: changedPoints, elevation: track.elevation, builtin: false },
        ],
        round: 0,
        drivers: [{ key: 'player', name: 'YOU', team: 'Pixel Racing', number: '07', points: 0, isPlayer: true }],
      }),
    );
    const loaded = validateChampionship(JSON.parse(localStorage.getItem(STORAGE_KEYS.champ)!))!;
    expect(loaded.season[0].points).toEqual(changedPoints);
    expect(loaded.season[0].nodes).toBeUndefined();
  });
});
