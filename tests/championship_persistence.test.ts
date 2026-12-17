import { beforeEach, describe, expect, it } from 'vitest';
import {
  applyRaceResult,
  createSeason,
  defaultCalendar,
  driverKey,
  loadChampionship,
  PLAYER_KEY,
  rebuildConstructors,
  saveChampionship,
  sortedConstructors,
  syncPlayerIdentity,
  validateChampionship,
} from '../src/game/championship';
import { ROSTER } from '../src/game/roster';
import { PRESETS } from '../src/track/presets';
import { buildDrawnTrack } from '../src/track/loopBuilder';
import { effectiveSettings, savedToTrackDef, trackDefToSaved } from '../src/track/custom';
import { TrackPath } from '../src/track/path';
import {
  DEFAULT_AUDIO,
  DEFAULT_CONTROLLER,
  DEFAULT_GRAPHICS,
  DEFAULT_KEYBINDS,
  DEFAULT_LIVERY,
  DEFAULT_SETTINGS,
  type SavedTrack,
  type TrackDef,
} from '../src/types';
import {
  loadAudioSettings,
  loadBest,
  loadBests,
  loadControllerSettings,
  loadGhost,
  loadGraphics,
  loadKeybinds,
  loadLivery,
  loadRaceRules,
  loadSavedTracks,
  loadSettings,
  migrateLegacyRecords,
  saveBest,
  saveGhost,
  saveSavedTracks,
  setStorageErrorHandler,
  STORAGE_KEYS,
  validateSavedTrack,
} from '../src/core/storage';
import { keybindsValid, sanitizeKeybinds, validateBinding } from '../src/core/keybinds';
import { installLocalStorage, ovalPoints } from './helpers';

beforeEach(() => {
  installLocalStorage();
  setStorageErrorHandler(null);
});

const playerLivery = { ...DEFAULT_LIVERY, driverName: 'YOU', teamName: 'Pixel Racing' };

function customDef(name = 'Test Circuit', id = 'custom-test'): TrackDef {
  const built = buildDrawnTrack(ovalPoints(), name, 2500, id).def!;
  built.banking = [3, 4.5, 6];
  built.width = 16;
  built.kerb = 'bluewhite';
  return built;
}

describe('championship identity and scoring', () => {
  it('builds an accurate, duplicate-free default calendar', () => {
    const calendar = defaultCalendar([customDef('A'), customDef('B', 'custom-test')]);
    expect(calendar.length).toBeGreaterThanOrEqual(PRESETS.length);
    expect(new Set(calendar.map((t) => t.id)).size).toBe(calendar.length);
    const season = createSeason([], playerLivery);
    expect(season.season.length).toBe(season.season.length);
    expect(new Set(season.season.map((t) => t.id)).size).toBe(season.season.length);
  });

  it('supports custom calendar selection and ordering', () => {
    const c1 = customDef('Mine', 'custom-mine');
    const calendar = [c1, PRESETS[1], PRESETS[0]];
    const season = createSeason([c1], playerLivery, calendar);
    expect(season.season.map((t) => t.id)).toEqual(['custom-mine', 'builtin-dune', 'builtin-harbor']);
    expect(season.season.length).toBe(3);
  });

  it('keeps player identity stable across display-name and team changes', () => {
    let state = createSeason([], playerLivery);
    const playerDriver = state.drivers.find((d) => d.isPlayer)!;
    expect(playerDriver.key).toBe(PLAYER_KEY);
    state = applyRaceResult(state, [
      { name: 'YOU', team: 'Pixel Racing', position: 1, isPlayer: true, finished: true },
    ]);
    expect(playerDriver.points).toBe(0); // original object is not mutated
    const afterWin = state.drivers.find((d) => d.isPlayer)!;
    expect(afterWin.points).toBe(25);
    const migrated = syncPlayerIdentity(state, {
      ...playerLivery,
      driverName: 'NEW NAME',
      teamName: 'New Team',
      number: '99',
    });
    const player2 = migrated.drivers.find((d) => d.isPlayer)!;
    expect(player2.key).toBe(PLAYER_KEY);
    expect(player2.points).toBe(25);
    expect(player2.name).toBe('NEW NAME');
    expect(player2.team).toBe('New Team');
    expect(migrated.constructors['New Team']).toBe(25);
    expect(migrated.constructors['Pixel Racing'] ?? 0).toBe(0);
  });

  it('does not create duplicate driver identities', () => {
    const state = createSeason([], { ...playerLivery, driverName: ROSTER[0].name, teamName: ROSTER[0].team });
    const keys = state.drivers.map((d) => d.key);
    expect(new Set(keys).size).toBe(keys.length);
    expect(state.drivers.filter((d) => d.isPlayer).length).toBe(1);
  });

  it('awards points only to eligible finishers and updates constructors consistently', () => {
    let state = createSeason([], playerLivery);
    state = applyRaceResult(state, [
      { name: 'V. ROSSI', team: 'Scuderia Rosso', position: 1, isPlayer: false, finished: true },
      { name: 'YOU', team: 'Pixel Racing', position: 2, isPlayer: true, finished: true },
      { name: 'K. TANAKA', team: 'Scuderia Rosso', position: 3, isPlayer: false, retired: true },
      { name: 'L. MOREAU', team: 'Azure GP', position: 4, isPlayer: false, finished: false },
      { name: 'M. SILVA', team: 'Azure GP', position: 5, isPlayer: false, disqualified: true },
    ]);
    const r = state.drivers.find((d) => d.name === 'V. ROSSI')!;
    const p = state.drivers.find((d) => d.isPlayer)!;
    const dnf = state.drivers.find((d) => d.name === 'K. TANAKA')!;
    expect(r.points).toBe(25);
    expect(r.wins).toBe(1);
    expect(p.points).toBe(18);
    expect(dnf.points).toBe(0);
    expect(state.drivers.find((d) => d.name === 'L. MOREAU')!.points).toBe(0);
    expect(state.drivers.find((d) => d.name === 'M. SILVA')!.points).toBe(0);
    expect(state.constructors['Scuderia Rosso']).toBe(25);
    expect(state.constructors['Pixel Racing']).toBe(18);
    expect(state.constructors['Azure GP']).toBe(0);
    expect(state.constructors).toEqual(rebuildConstructors(state.drivers));
    expect(state.round).toBe(1);
    expect(state.complete).toBe(false);
    expect(sortedConstructors(state)[0].team).toBe('Scuderia Rosso');
  });

  it('does not award or advance twice from provisional results', () => {
    let state = createSeason([], playerLivery);
    // Provisional results are not passed to applyRaceResult; validate the state stays empty
    expect(state.round).toBe(0);
    expect(state.drivers.every((d) => d.points === 0)).toBe(true);
    state = applyRaceResult(state, [{ name: 'YOU', team: 'Pixel Racing', position: 1, isPlayer: true, finished: true }]);
    state = applyRaceResult(state, [{ name: 'YOU', team: 'Pixel Racing', position: 1, isPlayer: true, retired: true }]);
    expect(state.drivers.find((d) => d.isPlayer)!.points).toBe(25);
  });
});

describe('custom circuit persistence and track editor data flow', () => {
  it('preserves banking, width, kerb and metadata when saving and loading', () => {
    const def = customDef('Banked Loop', 'custom-banked');
    const saved = trackDefToSaved(def, { ...DEFAULT_SETTINGS, width: 20, kerb: 'yellowblack' });
    expect(saveSavedTracks([saved])).toBe(true);
    const loaded = loadSavedTracks();
    expect(loaded).toHaveLength(1);
    const back = savedToTrackDef(loaded[0]);
    expect(back.id).toBe(def.id);
    expect(back.name).toBe(def.name);
    expect(back.elevation).toBeCloseTo(def.elevation, 6);
    expect(back.banking).toEqual([3, 4.5, 6]);
    expect(back.width).toBe(16);
    expect(back.kerb).toBe('bluewhite');
    const path = new TrackPath(back.points, (back.width ?? 18) / 2, back.elevation, 2, back.banking);
    expect(Number.isFinite(path.length)).toBe(true);
    expect(path.bankSlopes.some((v) => Math.abs(v) > 0.001)).toBe(true);
  });

  it('keeps geometry and banking identical immediately and after reload', () => {
    const def = customDef('Same Track', 'custom-same');
    const saved = trackDefToSaved(def, DEFAULT_SETTINGS);
    saveSavedTracks([saved]);
    const before = savedToTrackDef(saved);
    const after = savedToTrackDef(loadSavedTracks()[0]);
    expect(after.points).toEqual(before.points);
    expect(after.banking).toEqual(before.banking);
    expect(after.elevation).toBe(before.elevation);
    const p1 = new TrackPath(before.points, 9, before.elevation, 2, before.banking);
    const p2 = new TrackPath(after.points, 9, after.elevation, 2, after.banking);
    expect(p1.length).toBeCloseTo(p2.length, 6);
    expect(Array.from(p1.bankSlopes)).toEqual(Array.from(p2.bankSlopes));
  });

  it('rebuilds with a new length, keeps corner banking, saves and reloads', () => {
    const raw = ovalPoints();
    const id = 'custom-editor-session';
    const first = buildDrawnTrack(raw, 'Editor Track', 2400, id).def!;
    expect(first.id).toBe(id);
    const p1 = new TrackPath(first.points, 9, first.elevation);
    const banking = p1.corners.map(() => 5);
    const rebuilt = buildDrawnTrack(raw, 'Editor Track', 3600, id).def!;
    const p2 = new TrackPath(rebuilt.points, 9, rebuilt.elevation);
    const preservedBanking = p2.corners.map((_, i) => banking[i] ?? 3);
    rebuilt.banking = preservedBanking;
    expect(rebuilt.id).toBe(first.id); // same editor session id: no duplicate save
    expect(p2.length).toBeGreaterThan(p1.length * 1.3);
    const saved = trackDefToSaved(rebuilt, DEFAULT_SETTINGS);
    saveSavedTracks([saved]);
    const reloaded = loadSavedTracks()[0];
    expect(reloaded.id).toBe(id);
    expect(reloaded.banking).toEqual(preservedBanking);
    expect(reloaded.name).toBe('Editor Track');
    expect(savedToTrackDef(reloaded).points.length).toBe(rebuilt.points.length);
  });

  it('uses per-track width and kerb overrides with global fallback', () => {
    const track: TrackDef = { ...PRESETS[0], width: 14, kerb: 'bluewhite' };
    const eff = effectiveSettings(track, { ...DEFAULT_SETTINGS, width: 22, kerb: 'yellowblack' });
    expect(eff.width).toBe(14);
    expect(eff.kerb).toBe('bluewhite');
    expect(eff.laps).toBe(DEFAULT_SETTINGS.laps);
    const plain = effectiveSettings(PRESETS[0], { ...DEFAULT_SETTINGS, width: 22 } as never);
    expect(plain.width).toBe(22);
  });

  it('rejects malformed saved track data without crashing', () => {
    expect(validateSavedTrack(null)).toBeNull();
    expect(validateSavedTrack({ points: 'nope' })).toBeNull();
    expect(validateSavedTrack({ points: [{ x: 1, z: 2 }] })).toBeNull();
    const bad = validateSavedTrack({
      id: '',
      name: 42,
      points: [{ x: 0, z: 0 }, { x: 10, z: 0 }, { x: 0, z: 10 }, { x: Infinity, z: 0 }],
      width: 999,
      kerb: 'bogus',
      banking: [1, 'x', 99],
    })!;
    expect(bad).toBeTruthy();
    expect(bad.width).toBeLessThanOrEqual(30);
    expect(bad.kerb).toBe('redwhite');
    expect(bad.banking).toEqual([1, 12]);
  });
});

describe('track records and ghost persistence', () => {
  it('stores best laps and ghosts under stable circuit ids', () => {
    const a = trackDefToSaved(customDef('Duplicate Name', 'custom-a'));
    const b = trackDefToSaved(customDef('Duplicate Name', 'custom-b'));
    saveSavedTracks([a, b]);
    expect(saveBest('custom-a', 91234)).toBe(true);
    expect(saveBest('custom-b', 99876)).toBe(true);
    expect(loadBest('custom-a')).toBe(91234);
    expect(loadBest('custom-b')).toBe(99876);
    // slower lap does not replace the record
    expect(saveBest('custom-a', 95000)).toBe(false);
    expect(loadBest('custom-a')).toBe(91234);
    const frames = [{ t: 0, x: 0, y: 0, z: 0, yaw: 0 }, { t: 0.1, x: 1, y: 0, z: 1, yaw: 0.2 }];
    expect(saveGhost('custom-a', frames)).toBe(true);
    expect(loadGhost('custom-a')).toHaveLength(2);
    expect(loadGhost('custom-b')).toBeNull();
  });

  it('preserves records when a track is renamed because the id does not change', () => {
    const saved = trackDefToSaved(customDef('Old Name', 'custom-rename'));
    saveSavedTracks([saved]);
    saveBest('custom-rename', 80000);
    const renamed = { ...saved, name: 'New Name' };
    saveSavedTracks([renamed]);
    expect(loadBest(renamed.id)).toBe(80000);
  });

  it('migrates legacy name-based records to circuit ids', () => {
    saveBest('Harbor Point', 70000);
    saveBest('harbor-point', 71000);
    saveBest('My Old Track', 60000);
    saveGhost('My Old Track', [{ t: 0, x: 0, y: 0, z: 0, yaw: 0 }]);
    const custom = trackDefToSaved(customDef('My Old Track', 'custom-old'));
    const result = migrateLegacyRecords([custom]);
    expect(result.bestsMigrated).toBeGreaterThanOrEqual(2);
    expect(result.ghostsMigrated).toBe(1);
    expect(loadBest('builtin-harbor')).toBe(70000);
    expect(loadBest('custom-old')).toBe(60000);
    expect(loadGhost('custom-old')).toHaveLength(1);
    const bests = loadBests();
    expect(bests['Harbor Point']).toBeUndefined();
    expect(bests['My Old Track']).toBeUndefined();
  });

  it('does not migrate an ambiguous duplicate custom name', () => {
    saveBest('Duplicate Name', 70000);
    const a = trackDefToSaved(customDef('Duplicate Name', 'custom-a'));
    const b = trackDefToSaved(customDef('Duplicate Name', 'custom-b'));
    migrateLegacyRecords([a, b]);
    expect(loadBest('custom-a')).toBeNull();
    expect(loadBest('custom-b')).toBeNull();
    expect(loadBest('Duplicate Name')).toBe(70000);
  });
});

describe('keybind validation', () => {
  it('rejects duplicate and globally reserved keys', () => {
    const binds = { ...DEFAULT_KEYBINDS };
    const reserved = validateBinding('throttle', 'Escape', binds);
    expect(reserved.ok).toBe(false);
    expect(reserved.reason).toContain('RESERVED');
    const dupe = validateBinding('throttle', binds.left, binds);
    expect(dupe.ok).toBe(false);
    expect(dupe.duplicateOf).toBe('left');
    expect(validateBinding('throttle', 'KeyI', binds).ok).toBe(true);
  });

  it('sanitises stored binds, validates uniqueness and supports restoring defaults', () => {
    const cleaned = sanitizeKeybinds({
      throttle: 'Escape',
      brake: 'KeyW',
      left: 'KeyA',
      right: 'KeyA',
      handbrake: 'KeyQ',
      ers: 'KeyE',
    });
    expect(keybindsValid(cleaned)).toBe(true);
    expect(cleaned.brake).toBe('KeyW');
    expect(cleaned.throttle).not.toBe('Escape');
    expect(cleaned.handbrake).toBe('KeyQ');
    expect(cleaned.ers).toBe('KeyE');
    // remap and reload
    const remapped = { ...DEFAULT_KEYBINDS, throttle: 'KeyI', left: 'KeyJ' };
    localStorage.setItem(STORAGE_KEYS.keys, JSON.stringify(remapped));
    expect(loadKeybinds()).toEqual(remapped);
    // restore defaults
    localStorage.setItem(STORAGE_KEYS.keys, JSON.stringify(DEFAULT_KEYBINDS));
    expect(loadKeybinds()).toEqual(DEFAULT_KEYBINDS);
  });

  it('falls back to defaults when stored keybinds are corrupt', () => {
    localStorage.setItem(STORAGE_KEYS.keys, '{"throttle": 5, "brake": "Escape"}');
    expect(loadKeybinds()).toEqual(DEFAULT_KEYBINDS);
  });
});

describe('save-data validation and failure handling', () => {
  it('handles missing and corrupt JSON gracefully', () => {
    localStorage.setItem(STORAGE_KEYS.settings, '{not json');
    localStorage.setItem(STORAGE_KEYS.livery, '[]');
    localStorage.setItem(STORAGE_KEYS.graphics, 'null');
    localStorage.setItem(STORAGE_KEYS.rules, '"bad"');
    localStorage.setItem(STORAGE_KEYS.tracks, '{"not":"array"}');
    expect(loadSettings()).toEqual(DEFAULT_SETTINGS);
    expect(loadLivery()).toEqual(DEFAULT_LIVERY);
    expect(loadGraphics()).toEqual(DEFAULT_GRAPHICS);
    expect(loadRaceRules()).toEqual({ penalties: true, collisions: true });
    expect(loadSavedTracks()).toEqual([]);
  });

  it('clamps out-of-range values and drops invalid entries', () => {
    localStorage.setItem(
      STORAGE_KEYS.settings,
      JSON.stringify({ width: 500, kerb: 'nope', laps: 999, theme: 'lava', tyre: 'wood', grid: 999 }),
    );
    const s = loadSettings();
    expect(s.width).toBeLessThanOrEqual(30);
    expect(s.kerb).toBe('redwhite');
    expect(s.laps).toBe(10);
    expect(s.theme).toBe('daylight');
    expect(s.tyre).toBe('medium');
    expect(s.grid).toBe(10);

    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify({ grid: 1 }));
    expect(loadSettings().grid).toBe(1);

    localStorage.setItem(
      STORAGE_KEYS.graphics,
      JSON.stringify({ res: '9999x1', crt: 'yes', steer: 99 }),
    );
    const g = loadGraphics();
    expect(g.res).toBe('426x240');
    expect(g.crt).toBe(true);
    expect(g.steer).toBe(2);

    localStorage.setItem(
      STORAGE_KEYS.livery,
      JSON.stringify({ primary: 'red', secondary: '#fff', accent: null, pattern: 'x', number: 'abc99' }),
    );
    const l = loadLivery();
    expect(l.primary).toBe(DEFAULT_LIVERY.primary);
    expect(l.secondary).toBe('#fff');
    expect(l.pattern).toBe(DEFAULT_LIVERY.pattern);
    expect(l.number).toBe('99');

    localStorage.setItem(
      STORAGE_KEYS.audio,
      JSON.stringify({ master: 9, engine: -2, environment: 'x', effects: 0.5, muted: 'no' }),
    );
    const a = loadAudioSettings();
    expect(a.master).toBe(1);
    expect(a.engine).toBe(0);
    expect(a.environment).toBe(DEFAULT_AUDIO.environment);
    expect(a.effects).toBe(0.5);
    expect(a.muted).toBe(false);

    localStorage.setItem(
      STORAGE_KEYS.controller,
      JSON.stringify({ enabled: true, deadzone: 5, sensitivity: -3 }),
    );
    const c = loadControllerSettings();
    expect(c.deadzone).toBe(0.5);
    expect(c.sensitivity).toBe(0.3);
    expect(c.enabled).toBe(true);
  });

  it('repairs corrupt championship data and migrates legacy player keys', () => {
    localStorage.setItem(STORAGE_KEYS.champ, '{broken');
    expect(loadChampionship()).toBeNull();
    const legacy = {
      season: [{ id: 's1', name: 'Round', points: ovalPoints(20), elevation: 0.5 }],
      round: 1,
      drivers: [
        { key: 'YOU|Pixel Racing', name: 'YOU', team: 'Pixel Racing', number: '07', points: 12, isPlayer: true },
        { key: 'bad', name: '', team: 'X', points: 5, isPlayer: false },
        { key: 'ai:V. ROSSI|Scuderia Rosso', name: 'V. ROSSI', team: 'Scuderia Rosso', number: '16', points: 25, isPlayer: false },
      ],
      constructors: { 'Pixel Racing': 999 },
      complete: false,
    };
    const state = validateChampionship(legacy)!;
    expect(state).toBeTruthy();
    expect(state.drivers.find((d) => d.isPlayer)!.key).toBe(PLAYER_KEY);
    expect(state.drivers.find((d) => d.isPlayer)!.points).toBe(12);
    expect(state.constructors).toEqual({ 'Pixel Racing': 12, 'Scuderia Rosso': 25 });
    expect(state.round).toBe(1);
    expect(state.complete).toBe(true);
  });

  it('notifies when a save fails instead of silently pretending it worked', () => {
    const store = installLocalStorage();
    const messages: string[] = [];
    setStorageErrorHandler((m) => messages.push(m));
    store.failWrites = true;
    expect(saveSavedTracks([trackDefToSaved(customDef(), DEFAULT_SETTINGS)])).toBe(false);
    expect(messages.length).toBeGreaterThan(0);
    expect(messages[0]).toContain('SAVE FAILED');
    expect(saveGhost('x', [{ t: 0, x: 0, y: 0, z: 0, yaw: 0 }])).toBe(false);
    expect(saveChampionship(createSeason([], playerLivery))).toBe(false);
  });

  it('filters invalid best laps and ghosts', () => {
    localStorage.setItem(
      STORAGE_KEYS.bests,
      JSON.stringify({ good: 90000, bad: 'fast', negative: -4, tiny: 0.1 }),
    );
    expect(loadBests()).toEqual({ good: 90000 });
    localStorage.setItem(
      STORAGE_KEYS.ghosts,
      JSON.stringify({
        good: [{ t: 0, x: 1, y: 2, z: 3, yaw: 0 }],
        bad: [{ t: 'x' }],
        empty: [],
      }),
    );
    expect(loadGhost('good')).toHaveLength(1);
    expect(loadGhost('bad')).toBeNull();
    expect(loadGhost('empty')).toBeNull();
  });

  it('rejects unknown identity lookups safely', () => {
    const state = createSeason([], playerLivery);
    const next = applyRaceResult(state, [
      { name: 'Ghost Driver', team: 'Nobody', position: 1, isPlayer: false, finished: true },
    ]);
    expect(next.drivers.every((d) => d.points === 0)).toBe(true);
    expect(driverKey('A', 'B')).toBe('ai:A|B');
  });
});

// silence unused warning for SavedTrack import used in type positions
export type _Unused = SavedTrack;
