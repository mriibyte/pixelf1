import type {
  KerbSection,
  PitConfig,
  SavedTrack,
  SplineNode,
  TrackDef,
  TrackObject,
  TrackSettings,
} from '../types';

function cloneNodes(nodes: SplineNode[]): SplineNode[] {
  return nodes.map((n) => ({
    ...n,
    hIn: n.hIn ? { ...n.hIn } : undefined,
    hOut: n.hOut ? { ...n.hOut } : undefined,
  }));
}

function cloneKerbs(kerbs: KerbSection[]): KerbSection[] {
  return kerbs.map((k) => ({ ...k }));
}

function cloneObjects(objects: TrackObject[]): TrackObject[] {
  return objects.map((o) => ({
    ...o,
    span: o.span ? { ...o.span } : undefined,
  }));
}

function clonePit(pit: PitConfig | undefined): PitConfig | undefined {
  return pit ? { ...pit } : undefined;
}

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
  if (t.environment) def.environment = { ...t.environment, objects: t.environment.objects?.map((o) => ({ ...o })) };
  if (Array.isArray(t.nodes)) def.nodes = cloneNodes(t.nodes);
  if (typeof t.startOffset === 'number') def.startOffset = t.startOffset;
  if (Array.isArray(t.kerbs)) def.kerbs = cloneKerbs(t.kerbs);
  if (t.pit) def.pit = clonePit(t.pit);
  if (Array.isArray(t.objects)) def.objects = cloneObjects(t.objects);
  if (typeof t.version === 'number') def.version = t.version;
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
  if (def.environment) saved.environment = { ...def.environment, objects: def.environment.objects?.map((o) => ({ ...o })) };
  else if (previous?.environment) saved.environment = { ...previous.environment, objects: previous.environment.objects?.map((o) => ({ ...o })) };
  if (Array.isArray(def.nodes)) saved.nodes = cloneNodes(def.nodes);
  if (typeof def.startOffset === 'number') saved.startOffset = def.startOffset;
  if (Array.isArray(def.kerbs)) saved.kerbs = cloneKerbs(def.kerbs);
  if (def.pit) saved.pit = clonePit(def.pit);
  if (Array.isArray(def.objects)) saved.objects = cloneObjects(def.objects);
  if (typeof def.version === 'number') saved.version = def.version;
  return saved;
}

/** Per-track width and kerb override the global defaults for a race/setup. */
export function effectiveSettings(track: TrackDef, global: TrackSettings): TrackSettings {
  return {
    ...global,
    width: track.width ?? global.width,
    kerb: track.kerb ?? global.kerb,
    barrierStyle: track.environment?.barrierStyle ?? global.barrierStyle,
    runoffWidth: track.environment?.runoffWidth ?? global.runoffWidth,
  };
}

/** Apply the setup screen's custom-track values to the live track and saved library. */
export function applyCustomSetup(
  track: TrackDef,
  savedTracks: SavedTrack[],
  s: TrackSettings,
  now = Date.now(),
): SavedTrack[] {
  track.width = s.width;
  track.kerb = s.kerb;
  if (s.barrierStyle !== undefined || s.runoffWidth !== undefined) {
    track.environment = {
      ...track.environment,
      ...(s.barrierStyle !== undefined ? { barrierStyle: s.barrierStyle } : {}),
      ...(s.runoffWidth !== undefined ? { runoffWidth: s.runoffWidth } : {}),
    };
  }
  return savedTracks.map((t) =>
    t.id !== track.id
      ? t
      : {
          ...t,
          width: s.width,
          kerb: s.kerb,
          ...(s.barrierStyle !== undefined || s.runoffWidth !== undefined
            ? {
                environment: {
                  ...t.environment,
                  ...(s.barrierStyle !== undefined ? { barrierStyle: s.barrierStyle } : {}),
                  ...(s.runoffWidth !== undefined ? { runoffWidth: s.runoffWidth } : {}),
                },
              }
            : {}),
          updated: now,
        },
  );
}
