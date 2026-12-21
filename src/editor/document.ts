import type {
  KerbSection,
  KerbStyle,
  ObjectType,
  PitConfig,
  SavedTrack,
  SplineNode,
  TrackDef,
  TrackEnvironment,
  TrackObject,
} from '../types';
import {
  maxTangentBreak,
  nodesFromLegacy,
  sampleSpline,
  splineLength,
  splinePoints,
  wrapDist,
  type SplineSample,
} from '../track/spline';
import { MIN_PIT_SPAN, type PitValidation } from '../track/pit';

export const EDITOR_VERSION = 2;

export interface EditorDoc {
  id: string;
  name: string;
  nodes: SplineNode[];
  elevation: number;
  width: number;
  banking: number[];
  /** Optional lap elevation profile (metres), preserved from older tracks. */
  elevationProfile?: number[];
  /** Optional kerb style for automatic kerbs (saved tracks keep their own). */
  kerb?: KerbStyle;
  /** Optional environment tuning shared with the circuit builder. */
  environment?: TrackEnvironment;
  /** Start/finish position in metres along the raw spline. */
  startOffset: number;
  /** Pit lane geometry relative to the start/finish line. */
  pit: PitConfig;
  kerbs: KerbSection[];
  objects: TrackObject[];
}

export interface DocStats {
  length: number;
  nodes: number;
  corners: number;
  width: number;
  minRadius: number;
  smoothBreak: number;
  closed: boolean;
  samples: SplineSample[];
  spacing: number;
}

export interface DocValidation {
  ok: boolean;
  errors: string[];
  warnings: string[];
}

export interface EditorSnapshot {
  doc: EditorDoc;
  selection?: string | null;
}

let uid = 0;
export function makeId(prefix = 'obj'): string {
  uid++;
  return `${prefix}-${Date.now().toString(36)}-${uid.toString(36)}`;
}

export function cloneDoc(doc: EditorDoc): EditorDoc {
  return JSON.parse(JSON.stringify(doc)) as EditorDoc;
}

/** Default pit lane config for a lap, matching the historic layout. */
export function defaultPitConfig(length: number, width = 18): PitConfig {
  const spacing = Math.max(2.3, Math.min(3.2, length / Math.max(240, Math.round(length / 2.6))));
  return {
    entry: wrapDist(length - 78 * spacing, length),
    exit: wrapDist(24 * spacing, length),
    outer: width / 2 + 5.5,
  };
}

/**
 * Build an editor document from either a legacy saved track or a full TrackDef.
 * Legacy tracks only have a sampled polyline; those points are simplified into
 * editable spline nodes without changing what the simulation drives.
 */
const LEGACY_KIND: Record<string, ObjectType | undefined> = {
  grandstand: 'grandstand',
  billboard: 'adboard',
  building: 'building',
  hotel: 'hotel',
  tree: 'tree',
  tunnel: 'tunnel',
  water: 'water',
};

export function docFromTrack(def: TrackDef | SavedTrack, fallbackWidth = 18): EditorDoc {
  const points = Array.isArray(def.points) ? def.points : [];
  let nodes: SplineNode[];
  if (def.nodes && def.nodes.length >= 3) {
    nodes = def.nodes.map((n) => ({ ...n, hIn: n.hIn ? { ...n.hIn } : undefined, hOut: n.hOut ? { ...n.hOut } : undefined }));
  } else {
    nodes = nodesFromLegacy(points);
  }
  if (nodes.length < 3) {
    // Extremely old or empty data: a safe simple oval so the editor opens.
    nodes = makeOvalNodes(160);
  }
  const rawLength = splineLength(nodes);
  const environment: TrackEnvironment | undefined = def.environment ? { ...def.environment } : undefined;
  const legacyStart = environment?.startOffset;
  const startOffset = wrapDist(
    def.startOffset ?? (typeof legacyStart === 'number' ? legacyStart * rawLength : 0),
    rawLength,
  );
  // The editor stores start/finish in `startOffset` metres, so the builder
  // must not rotate the sampled lap a second time.
  if (environment) {
    delete environment.startOffset;
  }
  const width = def.width ?? fallbackWidth;
  const spacingGuess = Math.max(2.3, Math.min(3.2, rawLength / Math.max(240, Math.round(rawLength / 2.6))));
  let pit: PitConfig;
  if (def.pit) {
    pit = { ...def.pit };
  } else if (environment && typeof environment.pitEntryPosition === 'number') {
    // Older drawn tracks stored the pit opening as a fraction of the lap.
    pit = {
      entry: wrapDist(environment.pitEntryPosition * rawLength, rawLength),
      exit: wrapDist(24 * spacingGuess, rawLength),
      outer: width / 2 + 5.5,
    };
    delete environment.pitEntryPosition;
  } else {
    pit = defaultPitConfig(rawLength, width);
    if (environment) delete environment.pitEntryPosition;
  }
  const objects: TrackObject[] = def.objects
    ? def.objects.map((o) => ({
        ...o,
        span: o.span ? { ...o.span } : undefined,
      }))
    : [];
  // Convert legacy map-placed scenery into editable editor objects once.
  if (environment?.objects?.length) {
    for (const p of environment.objects) {
      const type = LEGACY_KIND[p.kind];
      if (!type) continue;
      const scale = Math.max(0.4, Math.min(5, p.scale || 1));
      objects.push(makeObject(type, p.x, p.z, {
        rotY: p.rotation || 0,
        sx: scale,
        sy: scale,
        sz: scale,
        ...(p.length ? { length: p.length } : {}),
        ...(p.width ? { width: p.width } : {}),
      }));
    }
    delete environment.objects;
  }
  const envOut = environment && Object.keys(environment).length ? environment : undefined;
  return {
    id: def.id,
    name: def.name,
    nodes,
    elevation: def.elevation ?? 0.55,
    width,
    banking: def.banking ? def.banking.slice() : [],
    elevationProfile: Array.isArray(def.elevationProfile) ? def.elevationProfile.slice() : undefined,
    kerb: def.kerb,
    environment: envOut,
    startOffset,
    pit,
    kerbs: def.kerbs ? def.kerbs.map((k) => ({ ...k })) : [],
    objects,
  };
}

export function makeOvalNodes(radius = 150): SplineNode[] {
  const nodes: SplineNode[] = [];
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rx = radius * 1.35;
    nodes.push({
      x: Math.cos(a) * rx,
      z: Math.sin(a) * radius,
    });
  }
  return nodes;
}

export function blankDoc(name = 'MY CIRCUIT'): EditorDoc {
  const nodes = makeOvalNodes(150);
  const length = splineLength(nodes);
  return {
    id: `custom-${Date.now().toString(36)}`,
    name,
    nodes,
    elevation: 0.55,
    width: 18,
    banking: [],
    startOffset: 0,
    pit: defaultPitConfig(length, 18),
    kerbs: [],
    objects: [],
  };
}

/** Recompute the sampled centreline and turn a document into a race TrackDef. */
/** Environment extras kept from the saved track; editor-owned keys are removed. */
function docEnvironment(doc: EditorDoc): TrackEnvironment | undefined {
  if (!doc.environment) return undefined;
  const env: TrackEnvironment = {
    ...doc.environment,
    objects: doc.environment.objects?.map((o) => ({ ...o })),
  };
  // Start offset, pit opening and placed scenery are authored by the editor
  // directly (startOffset, pit, objects). Do not apply them a second time.
  delete env.startOffset;
  delete env.pitEntryPosition;
  delete env.objects;
  return Object.keys(env).length ? env : undefined;
}

export function docToTrackDef(doc: EditorDoc): TrackDef {
  const points = splinePoints(doc.nodes, doc.startOffset);
  return {
    id: doc.id,
    name: doc.name.trim().slice(0, 28) || 'My Circuit',
    points,
    elevation: doc.elevation,
    builtin: false,
    banking: doc.banking.length ? doc.banking.slice() : undefined,
    elevationProfile: doc.elevationProfile?.length ? doc.elevationProfile.slice() : undefined,
    kerb: doc.kerb,
    environment: docEnvironment(doc),
    nodes: doc.nodes.map((n) => ({
      ...n,
      hIn: n.hIn ? { ...n.hIn } : undefined,
      hOut: n.hOut ? { ...n.hOut } : undefined,
    })),
    width: doc.width,
    startOffset: doc.startOffset,
    kerbs: doc.kerbs.map((k) => ({ ...k })),
    pit: { ...doc.pit },
    objects: doc.objects.map((o) => ({ ...o, span: o.span ? { ...o.span } : undefined })),
    version: EDITOR_VERSION,
  };
}

export function docToSavedTrack(doc: EditorDoc, kerb: KerbStyle = 'redwhite'): SavedTrack {
  const def = docToTrackDef(doc);
  return {
    id: def.id,
    name: def.name,
    points: def.points,
    width: def.width ?? doc.width,
    kerb: doc.kerb ?? kerb,
    updated: Date.now(),
    banking: def.banking,
    elevation: def.elevation,
    elevationProfile: def.elevationProfile,
    environment: def.environment,
    nodes: def.nodes,
    startOffset: def.startOffset,
    kerbs: def.kerbs,
    pit: def.pit,
    objects: def.objects,
    version: EDITOR_VERSION,
  };
}

/** Hydrate a saved track (new or legacy) into a race TrackDef. */
export function savedToDef(t: SavedTrack, settingsWidth = 18): TrackDef {
  return {
    id: t.id,
    name: t.name,
    points: Array.isArray(t.points) ? t.points : [],
    elevation: t.elevation ?? 0.55,
    builtin: false,
    banking: t.banking,
    elevationProfile: t.elevationProfile,
    kerb: t.kerb,
    environment: t.environment
      ? { ...t.environment, objects: t.environment.objects?.map((o) => ({ ...o })) }
      : undefined,
    nodes: t.nodes,
    width: t.width ?? settingsWidth,
    startOffset: t.startOffset,
    kerbs: t.kerbs,
    pit: t.pit,
    objects: t.objects,
    version: t.version,
  };
}

export function docStats(doc: EditorDoc): DocStats {
  const res = sampleSpline(doc.nodes, { spacing: 5.5, startOffset: doc.startOffset });
  let minRadius = Infinity;
  let corners = 0;
  let inCorner = false;
  for (const s of res.samples) {
    const k = Math.abs(s.curvature);
    if (k > 0.004) {
      if (!inCorner) corners++;
      inCorner = true;
      if (k > 1e-6) minRadius = Math.min(minRadius, 1 / k);
    } else if (k < 0.002) {
      inCorner = false;
    }
  }
  return {
    length: res.length,
    nodes: doc.nodes.length,
    corners,
    width: doc.width,
    minRadius: Number.isFinite(minRadius) ? minRadius : 0,
    smoothBreak: maxTangentBreak(doc.nodes),
    closed: doc.nodes.length >= 3,
    samples: res.samples,
    spacing: res.spacing,
  };
}

/** Fraction along the lap for a raw-spline arc distance. */
export function lapFractionFromRaw(doc: EditorDoc, rawDist: number, length?: number): number {
  const total = length ?? splineLength(doc.nodes);
  return wrapDist(rawDist - doc.startOffset, total) / Math.max(1e-6, total);
}

/** Raw-spline arc distance for a fraction along the lap. */
export function rawFromLapFraction(doc: EditorDoc, fraction: number, length?: number): number {
  const total = length ?? splineLength(doc.nodes);
  return wrapDist(doc.startOffset + fraction * total, total);
}

/** Shift start/finish while keeping pit, kerbs and span objects on the same physical track spot. */
export function setStartOffset(doc: EditorDoc, newStartRaw: number): void {
  const total = splineLength(doc.nodes);
  const old = doc.startOffset;
  const next = wrapDist(newStartRaw, total);
  let delta = next - old;
  if (delta > total / 2) delta -= total;
  if (delta < -total / 2) delta += total;
  // Physical lap distance = raw - start. Keeping the feature at the same raw
  // position means lap distance changes by -delta.
  const shiftLap = (d: number) => wrapDist(d - delta, total);
  for (const k of doc.kerbs) {
    const fromLap = wrapDist(k.from * total - delta, total) / total;
    const toLap = wrapDist(k.to * total - delta, total) / total;
    k.from = fromLap;
    k.to = toLap;
  }
  for (const o of doc.objects) {
    if (o.span) {
      o.span.from = shiftLap(o.span.from);
      o.span.to = shiftLap(o.span.to);
    }
  }
  // Keep the pit lane on the same physical piece of road.
  doc.pit = {
    ...doc.pit,
    entry: shiftLap(doc.pit.entry),
    exit: shiftLap(doc.pit.exit),
  };
  doc.startOffset = next;
  void old;
}

/** Validate the whole document before saving or racing. */
export function validateDoc(doc: EditorDoc, stats?: DocStats): DocValidation {
  const st = stats ?? docStats(doc);
  const errors: string[] = [];
  const warnings: string[] = [];
  if (doc.nodes.length < 3) errors.push('Add at least 3 control points to close the circuit.');
  if (st.length < 450) errors.push('Circuit is too short (minimum 450 m).');
  if (st.minRadius > 0 && st.minRadius < 10) {
    errors.push(`A corner is too tight (radius ${Math.round(st.minRadius)} m, minimum 10 m).`);
  } else if (st.minRadius > 0 && st.minRadius < 18) {
    warnings.push(`Tight corner (radius ${Math.round(st.minRadius)} m).`);
  }
  if (st.smoothBreak > 0.05) {
    warnings.push('Some control points have broken tangent handles.');
  }
  if (doc.width < 8 || doc.width > 40) {
    errors.push('Track width must be between 8 m and 40 m.');
  }
  for (const s of doc.kerbs) {
    if (Math.abs(s.from - s.to) < 1e-4) errors.push('A kerb section has zero length.');
    if (s.width < 0.4 || s.width > 4) errors.push('Kerb width must be between 0.4 m and 4 m.');
  }
  for (const o of doc.objects) {
    if (o.span) {
      const span = Math.abs(o.span.to - o.span.from);
      if (span < 2) errors.push('A track span (tunnel/bridge) is shorter than 2 m.');
      if (o.width < 4 || o.height < 1) errors.push('A track span is too small.');
    }
  }
  // Pit validation uses the same sample resolution the simulation builds.
  const raceRes = Math.max(240, Math.min(1600, Math.round(st.length / 2.6)));
  const raceSpacing = st.length / raceRes;
  const raceSamples = sampleSpline(doc.nodes, {
    spacing: raceSpacing,
    startOffset: doc.startOffset,
    minCount: raceRes,
    maxCount: raceRes,
  }).samples;
  // Pit lanes are measured against the 90 m adjacency skip used by the builder.
  const clearance = lateralClearanceFromSamples(raceSamples, raceSpacing, 90);
  const pitCheck = validateDocPit(doc, st, raceSamples, raceSpacing, clearance);
  errors.push(...pitCheck.errors);
  warnings.push(...pitCheck.warnings);
  return { ok: errors.length === 0, errors, warnings };
}

/** Nearest non-adjacent track distance for every sample (same idea as TrackPath). */
export function lateralClearanceFromSamples(
  samples: SplineSample[],
  spacing: number,
  adjacentSkipMetres = 26,
): Float32Array {
  const n = samples.length;
  // Matches lateralClearance in track/path.ts.
  const skip = Math.max(10, Math.round(adjacentSkipMetres / Math.max(0.1, spacing)));
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = samples[i];
    let best = Infinity;
    for (let j = 0; j < n; j++) {
      const gap = Math.abs(i - j);
      if (Math.min(gap, n - gap) < skip) continue;
      const b = samples[j];
      const d = Math.hypot(a.x - b.x, a.z - b.z);
      if (d < best) best = d;
    }
    out[i] = best;
  }
  return out;
}

function validateDocPit(
  doc: EditorDoc,
  st: DocStats,
  raceSamples: SplineSample[],
  raceSpacing: number,
  clearance: Float32Array,
): PitValidation {
  const N = Math.max(1, raceSamples.length);
  const errors: string[] = [];
  const warnings: string[] = [];
  const res = pitValidator({
    pit: doc.pit,
    count: N,
    spacing: raceSpacing,
    halfWidth: doc.width / 2,
    clearance,
    lapLength: st.length,
    curvature: (i) => raceSamples[((i % N) + N) % N]?.curvature ?? 0,
  });
  for (const e of res.errors) if (!errors.includes(e)) errors.push(e);
  for (const w of res.warnings) warnings.push(w);
  return { ok: errors.length === 0, errors, warnings };
}

// Late-bound import indirection keeps TypeScript's circular dependency check happy.
import { validatePit as pitValidator } from '../track/pit';

function computePitSpan(pit: PitConfig, length: number, spacing: number, N: number): number {
  const entry = Math.floor(wrapDist(pit.entry, length) / spacing) % N;
  const exit = Math.floor(wrapDist(pit.exit, length) / spacing) % N;
  let span = (exit - entry + N) % N;
  if (span === 0) span = N;
  return span;
}

/** Helper for editor pit preview: sample index geometry used at race time. */
export interface PitPreview {
  entryDist: number;
  exitDist: number;
  span: number;
  minSpan: number;
}

export function pitPreview(doc: EditorDoc, stats: DocStats): PitPreview {
  const total = stats.length;
  const entryDist = wrapDist(doc.pit.entry, total);
  const exitDist = wrapDist(doc.pit.exit, total);
  const N = Math.max(1, stats.samples.length);
  return {
    entryDist,
    exitDist,
    span: computePitSpan(doc.pit, total, stats.spacing, N),
    minSpan: MIN_PIT_SPAN,
  };
}

export function makeKerbSection(doc: EditorDoc, from: number, to: number): KerbSection {
  return {
    id: makeId('kerb'),
    from: wrapDist(from, 1),
    to: wrapDist(to, 1),
    sides: 'both',
    style: 'redwhite',
    width: 1.5,
  };
}

export function makeObject(type: TrackObject['type'], x: number, z: number, extra?: Partial<TrackObject>): TrackObject {
  const base: TrackObject = {
    id: makeId(type),
    type,
    x,
    z,
    y: 0,
    rotY: 0,
    sx: 1,
    sy: 1,
    sz: 1,
    width: 12,
    length: 20,
    height: 8,
  };
  const dims: Record<TrackObject['type'], Partial<TrackObject>> = {
    grandstand: { width: 14, length: 42, height: 10 },
    building: { width: 16, length: 12, height: 9 },
    hotel: { width: 18, length: 16, height: 34 },
    tree: { width: 5, length: 5, height: 9 },
    adboard: { width: 9, length: 1, height: 2.4 },
    bridge: { width: 16, length: 60, height: 6.5 },
    tunnel: { width: 18, length: 70, height: 6.5 },
    water: { width: 26, length: 20, height: 0.4 },
    marshal: { width: 4, length: 4, height: 5 },
  };
  return { ...base, ...dims[type], ...extra };
}

export function makeSpanObject(
  type: TrackObject['type'],
  from: number,
  to: number,
  lateral = 0,
): TrackObject {
  const spanType = type === 'bridge' || type === 'tunnel' ? type : 'grandstand';
  const base = makeObject(spanType, 0, 0, {
    span: { from, to, lateral },
  });
  if (spanType === 'grandstand') {
    base.width = 12;
    base.height = 9;
  }
  return base;
}

export function spanLength(o: TrackObject): number {
  return o.span ? Math.abs(o.span.to - o.span.from) : 0;
}

/** Text summary for bottom stats bar. */
export function formatLength(m: number): string {
  return `${(m / 1000).toFixed(2)} KM`;
}
