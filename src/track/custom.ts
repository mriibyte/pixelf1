import type { SavedTrack, TrackDef, TrackSettings } from '../types';

/** Convert a stored custom circuit into a TrackDef without losing data. */
export function savedToTrackDef(t: SavedTrack): TrackDef {
  const def: TrackDef = {
    id: t.id,
    name: t.name,
    points: t.points.map((p) => ({ x: p.x, z: p.z })),
    elevation: typeof t.elevation === 'number' ? t.elevation : 0.55,
    builtin: false,
  };
  if (Array.isArray(t.banking)) def.banking = t.banking.slice();
  if (Array.isArray(t.elevationProfile)) def.elevationProfile = t.elevationProfile.slice();
  if (typeof t.width === 'number') def.width = t.width;
  if (t.kerb) def.kerb = t.kerb;
  return def;
}

/** Build a SavedTrack from an editor result, keeping geometry and banking. */
export function trackDefToSaved(
  def: TrackDef,
  settings: TrackSettings,
  previous?: SavedTrack | null,
): SavedTrack {
  const saved: SavedTrack = {
    id: def.id,
    name: def.name.trim().slice(0, 28) || 'My Circuit',
    points: def.points.map((p) => ({ x: p.x, z: p.z })),
    width: def.width ?? previous?.width ?? settings.width,
    kerb: def.kerb ?? previous?.kerb ?? settings.kerb,
    updated: Date.now(),
    elevation: typeof def.elevation === 'number' ? def.elevation : previous?.elevation ?? 0.55,
  };
  if (Array.isArray(def.banking)) saved.banking = def.banking.slice();
  if (Array.isArray(def.elevationProfile)) saved.elevationProfile = def.elevationProfile.slice();
  if (previous?.theme) saved.theme = previous.theme;
  return saved;
}

/** Per-track width and kerb override the global defaults for a race/setup. */
export function effectiveSettings(track: TrackDef, global: TrackSettings): TrackSettings {
  return {
    ...global,
    width: track.width ?? global.width,
    kerb: track.kerb ?? global.kerb,
  };
}
