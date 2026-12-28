import * as THREE from 'three';
import type { TrackDef, TrackSettings, SceneryKind } from '../types';
import {
  BARRIER_WALL_GAP,
  TERRAIN_BASE_Y,
  TrackPath,
  lateralClearance,
  normalBarrierOffset,
  pitBarrierOffset,
  pitOuterOffset,
  safeLateralOffset,
  sideClearanceLimit,
  type PathSample,
} from './path';
import { gridSlots } from './grid';
import { racingLineOffsets } from '../game/racingLine';
import {
  PIT_BAYS,
  PIT_BOX_AFTER_ENTRY,
  PIT_ENTRY_GAP,
  PIT_EXIT_GAP,
  PIT_WALL_HEIGHT,
  PIT_WALL_THICKNESS,
  buildPitLane,
  inPitWindow,
  pitBay,
  type PitLane,
} from './pit';
import { buildObjectGroup } from './objects';
import type { KerbStyle } from '../types';
import type { ThemeConfig } from '../core/environment';
import { isWithinPitLaneExclusionZone, type PointXZ } from './scenery';
import { sceneryProfileFor } from './environmentProfiles';
import { PAL } from '../art/palette';
import {
  asphaltTexture,
  barrierTexture,
  brakingBoardTexture,
  checkerTexture,
  concreteTexture,
  crowdTexture,
  drsTexture,
  grassTexture,
  gravelTexture,
  gridSlotTexture,
  kerbTexture,
  pitBoxTexture,
  sponsorTexture,
} from '../core/textures';

/** Legacy flat scenery level; new terrain-aware code uses path.terrainY(). */
const GROUND_Y = TERRAIN_BASE_Y;

type Offset = number | ((i: number) => number);

interface StripPlan {
  aOff: Offset;
  bOff: Offset;
  aY: (c: THREE.Vector3, i: number) => number;
  bY: (c: THREE.Vector3, i: number) => number;
  along: 'u' | 'v';
  alongScale: number;
  acrossMin: number;
  acrossMax: number;
  closed: boolean;
  /** maps a vertex row to its sample index, for strips over a sub-range */
  sampleIndexAt?: (i: number) => number;
  /** banking lift above the centreline at a lateral offset */
  lift?: (sampleIndex: number, lateral: number) => number;
}

function buildStrip(seq: PathSample[], plan: StripPlan): THREE.BufferGeometry {
  const verts: number[] = [];
  const uvs: number[] = [];
  const idx: number[] = [];
  let dist = 0;
  for (let i = 0; i < seq.length; i++) {
    const s = seq[i];
    if (i > 0) dist += s.pos.distanceTo(seq[i - 1].pos);
    const si = plan.sampleIndexAt ? plan.sampleIndexAt(i) : i;
    const aOff = typeof plan.aOff === 'function' ? plan.aOff(si) : plan.aOff;
    const bOff = typeof plan.bOff === 'function' ? plan.bOff(si) : plan.bOff;
    const ax = s.pos.x + s.right.x * aOff;
    const az = s.pos.z + s.right.z * aOff;
    const bx = s.pos.x + s.right.x * bOff;
    const bz = s.pos.z + s.right.z * bOff;
    const aLift = plan.lift ? plan.lift(si, aOff) : 0;
    const bLift = plan.lift ? plan.lift(si, bOff) : 0;
    verts.push(ax, plan.aY(s.pos, i) + aLift, az);
    verts.push(bx, plan.bY(s.pos, i) + bLift, bz);
    if (plan.along === 'v') {
      uvs.push(plan.acrossMin, dist * plan.alongScale);
      uvs.push(plan.acrossMax, dist * plan.alongScale);
    } else {
      uvs.push(dist * plan.alongScale, plan.acrossMin);
      uvs.push(dist * plan.alongScale, plan.acrossMax);
    }
  }
  const segs = plan.closed ? seq.length : seq.length - 1;
  for (let i = 0; i < segs; i++) {
    const n = (i + 1) % seq.length;
    const a0 = i * 2;
    const b0 = i * 2 + 1;
    const a1 = n * 2;
    const b1 = n * 2 + 1;
    idx.push(a0, b0, a1, b0, b1, a1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function rangeSamples(path: TrackPath, from: number, to: number): PathSample[] {
  const out: PathSample[] = [];
  for (let i = from; i < to; i++) out.push(path.sample(i));
  return out;
}

function kerbRuns(path: TrackPath): Array<[number, number]> {
  const n = path.count;
  const flags = path.samples.map((s) => Math.abs(s.curvature) > 0.0072);
  const runs: Array<[number, number]> = [];
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (flags[i] && start < 0) start = i;
    if (!flags[i] && start >= 0) {
      runs.push([start, i - 1]);
      start = -1;
    }
  }
  if (start >= 0) runs.push([start, n - 1]);
  if (flags[0] && flags[n - 1] && runs.length > 1) {
    const first = runs.shift()!;
    const last = runs[runs.length - 1];
    last[1] = first[1] + n; // wrapped continuation
  }
  // expand and clamp
  return runs
    .map(([a, b]) => [a - 5, b + 5] as [number, number])
    .filter(([a, b]) => b - a > 6);
}

interface StandMats {
  step: THREE.Material;
  roof: THREE.Material;
  crowd: THREE.Material;
}

const hexColor = (s: string): number => parseInt(s.slice(1), 16);

function buildGrandstand(length: number, tiers: number, mats: StandMats): THREE.Group {
  const g = new THREE.Group();
  const stepMat = mats.step;
  const roofMat = mats.roof;
  const crowdMat = mats.crowd;
  for (let t = 0; t < tiers; t++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(length, 0.95, 1.7), stepMat);
    step.position.set(0, 0.48 + t * 0.95, -t * 1.7);
    g.add(step);
    const crowdGeo = new THREE.PlaneGeometry(length * 0.96, 0.82);
    // Tile the 8 m crowd texture along the full length of the terrace.
    const uv = crowdGeo.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * (length / 8));
    const crowd = new THREE.Mesh(crowdGeo, crowdMat);
    crowd.position.set(0, 0.5 + t * 0.95, -t * 1.7 + 0.86);
    g.add(crowd);
  }
  const topY = tiers * 0.95;
  const depth = tiers * 1.7 + 1.5;
  // Concrete back wall closes the terrace instead of leaving an open float.
  const back = new THREE.Mesh(new THREE.BoxGeometry(length + 0.4, topY + 0.9, 0.3), stepMat);
  back.position.set(0, (topY + 0.9) / 2, -(tiers - 1) * 1.7 - 0.95);
  g.add(back);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(length + 1.4, 0.22, depth + 1.2), roofMat);
  roof.position.set(0, topY + 2.55, -(tiers * 1.7) / 2 + 0.5);
  g.add(roof);
  // Light front fascia and steel roof supports read against the dark roof.
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(length + 1.4, 0.34, 0.2), stepMat);
  fascia.position.set(0, topY + 2.3, 1.25);
  g.add(fascia);
  const pillarGeo = new THREE.BoxGeometry(0.24, 2.55, 0.24);
  for (const x of [-length / 2 + 0.7, 0, length / 2 - 0.7]) {
    const p = new THREE.Mesh(pillarGeo, roofMat);
    p.position.set(x, topY + 1.25, 1.12);
    g.add(p);
  }
  return g;
}

const GARAGE_STRIPES = [
  PAL.KERB_RED, PAL.SKY_HIGH, PAL.GRASS_MID, PAL.KERB_YELLOW,
  PAL.SUNSET_ORANGE, PAL.SKY_MID, PAL.SUNSET_CORAL,
];

function buildGarage(width: number, depth: number, index = 0): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.MeshPhongMaterial({ color: hexColor(PAL.BONE), flatShading: true });
  const roof = new THREE.MeshPhongMaterial({ color: hexColor(PAL.CHARCOAL), flatShading: true });
  const front = new THREE.MeshPhongMaterial({ color: hexColor(PAL.INK), flatShading: true });
  const trim = new THREE.MeshPhongMaterial({ color: hexColor(PAL.STEEL), flatShading: true });
  const box = new THREE.Mesh(new THREE.BoxGeometry(width, 4, depth), body);
  box.position.y = 2;
  g.add(box);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(width * 0.36, 3.2), front);
  face.position.set(0, 1.7, depth / 2 + 0.02);
  g.add(face);
  // Door frame strips give the bay opening a readable pixel outline.
  for (const x of [-width * 0.19, width * 0.19]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.4, 0.18), trim);
    post.position.set(x, 1.7, depth / 2 + 0.05);
    g.add(post);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(width * 0.38 + 0.22, 0.22, 0.18), trim);
  lintel.position.set(0, 3.4, depth / 2 + 0.05);
  g.add(lintel);
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.5, 0.2),
    new THREE.MeshPhongMaterial({ color: hexColor(GARAGE_STRIPES[index % GARAGE_STRIPES.length]), flatShading: true }),
  );
  stripe.position.set(0, 4.12, depth / 2);
  g.add(stripe);
  const top = new THREE.Mesh(new THREE.BoxGeometry(width + 0.8, 0.3, depth + 0.8), roof);
  top.position.y = 4.3;
  g.add(top);
  return g;
}

/** True when a footprint centre sits clear of every other part of the lap. */
function spotClear(
  path: TrackPath,
  x: number,
  z: number,
  minDist: number,
  skipIndex: number,
  skipWindow: number,
): boolean {
  const n = path.count;
  const step = Math.max(1, Math.floor(n / 180));
  const min2 = minDist * minDist;
  for (let i = 0; i < n; i += step) {
    const away = Math.min(Math.abs(i - skipIndex), n - Math.abs(i - skipIndex));
    if (away < skipWindow) continue;
    const p = path.samples[i].pos;
    const dx = p.x - x;
    const dz = p.z - z;
    if (dx * dx + dz * dz < min2) return false;
  }
  return true;
}

/**
 * Checks a rotated rectangular footprint against every other stretch of the
 * lap. Sampling the full footprint stops long buildings or stands from
 * crossing a nearby road even when their centre is clear.
 */
function footprintClear(
  path: TrackPath,
  cx: number,
  cz: number,
  tx: number,
  tz: number,
  rx: number,
  rz: number,
  halfAlong: number,
  halfAcross: number,
  minDist: number,
  skipIndex: number,
  skipWindow: number,
): boolean {
  const n = path.count;
  const min2 = minDist * minDist;
  const alongSteps = Math.max(2, Math.ceil(halfAlong / 2));
  const acrossSteps = Math.max(2, Math.ceil(halfAcross / 2));
  for (let a = 0; a <= alongSteps; a++) {
    const along = (a / alongSteps - 0.5) * 2 * halfAlong;
    for (let b = 0; b <= acrossSteps; b++) {
      const across = (b / acrossSteps - 0.5) * 2 * halfAcross;
      const x = cx + tx * along + rx * across;
      const z = cz + tz * along + rz * across;
      for (let i = 0; i < n; i++) {
        const away = Math.min(Math.abs(i - skipIndex), n - Math.abs(i - skipIndex));
        if (away < skipWindow) continue;
        const p = path.samples[i].pos;
        const dx = p.x - x;
        const dz = p.z - z;
        if (dx * dx + dz * dz < min2) return false;
      }
    }
  }
  return true;
}

function minDistanceToTrack(path: TrackPath, x: number, z: number): number {
  let best = Infinity;
  for (let i = 0; i < path.count; i += 4) {
    const p = path.samples[i].pos;
    const dx = p.x - x;
    const dz = p.z - z;
    const d = dx * dx + dz * dz;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

function buildMarshalPost(flagColor: number): THREE.Group {
  const g = new THREE.Group();
  const hut = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 2.1, 2.4),
    new THREE.MeshPhongMaterial({ color: 0xd9dee8, flatShading: true }),
  );
  hut.position.y = 1.05;
  g.add(hut);
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(3.1, 0.3, 3.1),
    new THREE.MeshPhongMaterial({ color: 0x2b3342, flatShading: true }),
  );
  roof.position.y = 2.24;
  g.add(roof);
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.09, 5.2, 4),
    new THREE.MeshPhongMaterial({ color: 0xb9c2d0, flatShading: true }),
  );
  pole.position.set(1.6, 2.6, 0.5);
  g.add(pole);
  const flag = new THREE.Mesh(
    new THREE.PlaneGeometry(2.1, 1.1),
    new THREE.MeshBasicMaterial({ color: flagColor, side: THREE.DoubleSide }),
  );
  flag.position.set(2.7, 4.6, 0.5);
  flag.rotation.y = Math.PI / 2;
  g.add(flag);
  return g;
}

export interface StartLight {
  mat: THREE.MeshBasicMaterial;
}

export interface BuiltCircuit {
  group: THREE.Group;
  path: TrackPath;
  startLights: StartLight[];
  pitLane: PitLane;
  /** Number of authored scenery objects placed from the track definition. */
  authoredObjects: number;
  /** Floating mission marker above the player's actual pit box. */
  pitMarker: THREE.Group;
  dispose: () => void;
}

export function buildCircuit(
  def: TrackDef,
  settings: TrackSettings,
  theme: ThemeConfig,
): BuiltCircuit {
  const group = new THREE.Group();
  const env = def.environment ?? {};
  const urban = def.id === 'builtin-singapore' || def.id === 'builtin-monaco';
  const harbor = def.id === 'builtin-harbor';
  const startOffset = Math.max(0, Math.min(0.98, env.startOffset ?? 0));
  const rotate = <T>(values: T[], amount: number): T[] => {
    if (!values.length || amount <= 0) return values.slice();
    const n = amount % values.length;
    return values.slice(n).concat(values.slice(0, n));
  };
  const pointShift = Math.floor(startOffset * def.points.length);
  const elevationScale = Math.max(0.35, Math.min(2.5, env.elevationScale ?? 1));
  const points = rotate(def.points, pointShift);
  const elevationProfile = def.elevationProfile
    ? rotate(def.elevationProfile, pointShift).map((v) => v * elevationScale)
    : undefined;
  const banking = def.banking ? rotate(def.banking, pointShift) : undefined;
  const path = new TrackPath(
    points,
    settings.width / 2,
    def.elevation * elevationScale,
    2,
    banking,
    elevationProfile,
  );
  const hw = path.halfWidth;
  const N = path.count;
  /** distance to the nearest other stretch of the lap, per sample */
  const clearance = lateralClearance(path);
  // Pit walls need a longer adjacency skip than ordinary run-off barriers:
  // otherwise nearby samples from the same straight falsely push the wall
  // into the service lane.
  const pitClearance = lateralClearance(path, 90);
  const bounds = path.bounds();
  const worldRadius = Math.max(
    300,
    Math.abs(bounds.minX),
    Math.abs(bounds.maxX),
    Math.abs(bounds.minZ),
    Math.abs(bounds.maxZ),
  );
  const scatter = Math.max(1250, worldRadius * 2.6);

  // Banking is authored once by TrackPath and shared by the road mesh,
  // scenery placement and car visuals. Do not maintain a second local profile.
  const lift = (sampleIndex: number, lateral: number): number =>
    path.bankHeight(sampleIndex, lateral);
  const disposables: Array<{ dispose(): void }> = [];
  const track = <T extends { dispose(): void }>(x: T): T => {
    disposables.push(x);
    return x;
  };

  const sceneryMats = {
    concrete: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.FOG), flatShading: true })),
    building: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.SAND_HAZE), flatShading: true })),
    hotel: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.BONE), flatShading: true })),
    window: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.SKY_HIGH), emissive: theme.id === 'night' ? hexColor(PAL.SKY_MID) : hexColor(PAL.INK), flatShading: true })),
    steel: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.STEEL), flatShading: true })),
    foliage: track(new THREE.MeshPhongMaterial({ color: theme.ground === 'sand' ? hexColor(PAL.SAND_HAZE) : hexColor(PAL.GRASS_MID), flatShading: true })),
    trunk: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.CHARCOAL), flatShading: true })),
    board: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.PAPER), flatShading: true })),
    water: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.SKY_MID), emissive: hexColor(PAL.NIGHT_BLUE), shininess: 60, specular: hexColor(PAL.SKY_LOW), side: THREE.DoubleSide })),
    roof: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.CHARCOAL), flatShading: true })),
  };
  const addBox = (parent: THREE.Group, w: number, h: number, d: number, material: THREE.Material, x: number, y: number, z: number): void => {
    const mesh = new THREE.Mesh(track(new THREE.BoxGeometry(w, h, d)), material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
  };
  const buildEnvironmentProp = (kind: SceneryKind, scale: number, tunnelWidth: number): THREE.Group => {
    const prop = new THREE.Group();
    const q = Math.max(0.45, Math.min(4.5, scale));
    if (kind === 'grandstand') {
      const mats: StandMats = { step: sceneryMats.concrete, roof: sceneryMats.roof, crowd: sceneryMats.board };
      prop.add(buildGrandstand(35 * q, 4, mats));
    } else if (kind === 'building' || kind === 'hotel') {
      const width = (kind === 'hotel' ? 18 : 15) * q;
      const height = (kind === 'hotel' ? 17 : 24) * q;
      const depth = (kind === 'hotel' ? 15 : 12) * q;
      addBox(prop, width, height, depth, kind === 'hotel' ? sceneryMats.hotel : sceneryMats.building, 0, height / 2, 0);
      const floors = Math.max(3, Math.floor(height / (2.8 * q)));
      const cols = Math.max(3, Math.floor(width / (2.4 * q)));
      for (let floor = 0; floor < floors; floor++) {
        for (let col = 0; col < cols; col++) {
          const wx = -width / 2 + (col + 0.5) * width / cols;
          const wy = 1.3 * q + floor * (height - 2.6 * q) / Math.max(1, floors - 1);
          addBox(prop, width / cols * 0.58, 0.75 * q, 0.12 * q, sceneryMats.window, wx, wy, depth / 2 + 0.07 * q);
        }
      }
      if (kind === 'hotel') {
        addBox(prop, width * 0.4, 0.55 * q, depth * 0.65, sceneryMats.water, 0, height + 0.28 * q, 0);
        addBox(prop, width + 0.6 * q, 0.35 * q, depth + 0.6 * q, sceneryMats.roof, 0, height + 0.08 * q, 0);
      }
    } else if (kind === 'tree') {
      const h = 7.2 * q;
      const trunk = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32 * q, 0.48 * q, h * 0.46, 6)), sceneryMats.trunk);
      trunk.position.y = h * 0.23;
      prop.add(trunk);
      const crown1 = new THREE.Mesh(track(new THREE.IcosahedronGeometry(2.9 * q, 0)), sceneryMats.foliage);
      crown1.scale.set(1, 0.85, 1);
      crown1.position.y = h * 0.62;
      prop.add(crown1);
      const crown2 = new THREE.Mesh(track(new THREE.IcosahedronGeometry(2.0 * q, 0)), sceneryMats.foliage);
      crown2.position.y = h * 0.86;
      crown2.rotation.y = 0.6;
      prop.add(crown2);
    } else if (kind === 'billboard') {
      addBox(prop, 0.45 * q, 4.8 * q, 0.45 * q, sceneryMats.steel, -4.6 * q, 2.4 * q, 0);
      addBox(prop, 0.45 * q, 4.8 * q, 0.45 * q, sceneryMats.steel, 4.6 * q, 2.4 * q, 0);
      addBox(prop, 10 * q, 3.1 * q, 0.38 * q, sceneryMats.board, 0, 5.4 * q, 0);
      addBox(prop, 10 * q, 0.24 * q, 0.42 * q, sceneryMats.roof, 0, 7.05 * q, 0);
    } else if (kind === 'tunnel') {
      const width = tunnelWidth + 7 * q;
      const height = 8.8 * q;
      const depth = 34 * q;
      addBox(prop, width, 1.7 * q, depth, sceneryMats.concrete, 0, height, 0);
      addBox(prop, 2.2 * q, height, depth, sceneryMats.concrete, -width / 2 + 1.1 * q, height / 2, 0);
      addBox(prop, 2.2 * q, height, depth, sceneryMats.concrete, width / 2 - 1.1 * q, height / 2, 0);
      addBox(prop, width - 2.2 * q, 0.35 * q, 1.4 * q, sceneryMats.roof, 0, height - 0.95 * q, depth / 2);
    } else if (kind === 'water') {
      const water = new THREE.Mesh(track(new THREE.PlaneGeometry(130 * q, 185 * q)), sceneryMats.water);
      water.rotation.x = -Math.PI / 2;
      water.position.y = 0.18;
      prop.add(water);
    }
    return prop;
  };
  const addScenery = (kind: SceneryKind, x: number, z: number, y: number, scale: number, rotation: number, tunnelWidth = hw * 2): void => {
    const prop = buildEnvironmentProp(kind, scale, tunnelWidth);
    prop.position.set(x, y, z);
    prop.rotation.y = rotation;
    group.add(prop);
  };

  // ---- ground / terrain -------------------------------------------------
  const groundTex = track(grassTexture(theme.ground === 'sand'));
  groundTex.repeat.set(90, 90);
  const groundMat = track(
    new THREE.MeshPhongMaterial({
      map: groundTex,
      color: theme.id === 'night' ? hexColor(PAL.MIST) : 0xffffff,
      flatShading: false,
      shininess: theme.wet ? 12 : 2,
      specular: theme.wet ? hexColor(PAL.RAIN_SLATE) : 0x000000,
    }),
  );
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(Math.max(2400, scatter * 1.8), Math.max(2400, scatter * 1.8)),
    groundMat,
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = TERRAIN_BASE_Y - 0.06;
  group.add(ground);

  // Continuous heightfield following the non-bridge centreline. It supports
  // road embankments/hillsides instead of leaving elevated roads floating
  // over a flat plane, while staying below the bridge decks themselves.
  const terrainMargin = path.terrainRadius + 24;
  const tMinX = bounds.minX - terrainMargin;
  const tMaxX = bounds.maxX + terrainMargin;
  const tMinZ = bounds.minZ - terrainMargin;
  const tMaxZ = bounds.maxZ + terrainMargin;
  const tSpanX = Math.max(1, tMaxX - tMinX);
  const tSpanZ = Math.max(1, tMaxZ - tMinZ);
  const tCell = Math.max(7, Math.min(16, Math.max(tSpanX, tSpanZ) / 150));
  const tNx = Math.max(2, Math.ceil(tSpanX / tCell));
  const tNz = Math.max(2, Math.ceil(tSpanZ / tCell));
  const terrainVerts: number[] = [];
  const terrainUvs: number[] = [];
  const terrainIdx: number[] = [];
  for (let iz = 0; iz <= tNz; iz++) {
    const z = tMinZ + (iz / tNz) * tSpanZ;
    for (let ix = 0; ix <= tNx; ix++) {
      const x = tMinX + (ix / tNx) * tSpanX;
      terrainVerts.push(x, path.terrainY(x, z), z);
      terrainUvs.push((x - tMinX) / tSpanX, (z - tMinZ) / tSpanZ);
    }
  }
  for (let iz = 0; iz < tNz; iz++) {
    for (let ix = 0; ix < tNx; ix++) {
      const a = iz * (tNx + 1) + ix;
      const b = a + 1;
      const c = a + (tNx + 1);
      const d = c + 1;
      terrainIdx.push(a, c, b, b, c, d);
    }
  }
  const terrainGeo = track(new THREE.BufferGeometry());
  terrainGeo.setAttribute('position', new THREE.Float32BufferAttribute(terrainVerts, 3));
  terrainGeo.setAttribute('uv', new THREE.Float32BufferAttribute(terrainUvs, 2));
  terrainGeo.setIndex(terrainIdx);
  terrainGeo.computeVertexNormals();
  const terrain = new THREE.Mesh(terrainGeo, groundMat);
  terrain.name = 'terrain';
  terrain.receiveShadow = false;
  group.add(terrain);
  const groundYAt = (x: number, z: number): number => path.terrainY(x, z);

  // ---- asphalt ----------------------------------------------------------
  const asphaltTex = track(asphaltTexture(theme.wet));
  const asphaltMat = track(
    new THREE.MeshPhongMaterial({
      map: asphaltTex,
      flatShading: true,
      side: THREE.DoubleSide,
      shininess: theme.wet ? 16 : 12,
      specular: theme.wet ? hexColor(PAL.TARMAC) : hexColor(PAL.SLATE),
    }),
  );
  asphaltMat.name = 'road-asphalt';
  const asphalt = new THREE.Mesh(
    buildStrip(path.samples, {
      aOff: -hw,
      bOff: hw,
      aY: (c) => c.y,
      bY: (c) => c.y,
      along: 'v',
      alongScale: 1 / 16,
      acrossMin: 0,
      acrossMax: settings.width / 16,
      closed: true,
      lift,
    }),
    asphaltMat,
  );
  group.add(asphalt);

  // Darker rubber racing line following the same offset the AI drives.
  const lineOff = racingLineOffsets(path);
  const raceLineMat = track(
    new THREE.MeshBasicMaterial({
      color: hexColor(PAL.CHARCOAL),
      transparent: true,
      opacity: theme.wet ? 0.36 : 0.48,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  raceLineMat.name = 'road-racing-line';
  const raceLineHalf = 1.0;
  const racingLine = new THREE.Mesh(
    buildStrip(path.samples, {
      aOff: (i) => lineOff[i] - raceLineHalf,
      bOff: (i) => lineOff[i] + raceLineHalf,
      aY: (c) => c.y + 0.022,
      bY: (c) => c.y + 0.022,
      along: 'v',
      alongScale: 1 / 16,
      acrossMin: 0,
      acrossMax: 1,
      closed: true,
      lift,
    }),
    raceLineMat,
  );
  racingLine.name = 'road-racing-line';
  racingLine.renderOrder = 1;
  group.add(racingLine);

  // white edge lines
  const lineMat = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.PAPER), flatShading: true }));
  const edgeGeos: THREE.BufferGeometry[] = [];
  for (const sign of [-1, 1]) {
    const geo = buildStrip(path.samples, {
      aOff: sign * (hw - 0.55),
      bOff: sign * (hw - 0.2),
      aY: (c) => c.y + 0.02,
      bY: (c) => c.y + 0.02,
      along: 'v',
      alongScale: 1 / 4,
      acrossMin: 0,
      acrossMax: 1,
      closed: true,
      lift,
    });
    edgeGeos.push(geo);
    group.add(new THREE.Mesh(geo, lineMat));
  }
  disposables.push(...edgeGeos);

  // shoulder / run-off apron
  const shoulderTex = track(grassTexture(theme.ground === 'sand'));
  const shoulderMat = track(
    new THREE.MeshPhongMaterial({
      map: shoulderTex,
      color: 0xffffff,
      flatShading: true,
      side: THREE.DoubleSide,
    }),
  );
  for (const sign of [-1, 1]) {
    const outerOff = (i: number) =>
      sign * safeLateralOffset(
        clearance[i], hw, hw + 13, 0.25,
        sideClearanceLimit(path, clearance[i], i, sign, 0.25),
      );
    const geo = buildStrip(path.samples, {
      aOff: sign * hw,
      // Keep the grass apron on its own side of the gap between nearby roads.
      bOff: outerOff,
                aY: (c) => c.y - 0.03,
          // The outer edge meets the terrain mesh (or the raised bridge deck edge)
          // instead of dropping to a fixed flat plane.
          bY: (c, i) => {
        const sample = path.sample(i);
        const off = outerOff(i);
        if (path.isBridgeRaised(i)) return c.y - 0.45;
        return groundYAt(c.x + sample.right.x * off, c.z + sample.right.z * off) - 0.03 - lift(i, off);
      },
      along: 'v',
      alongScale: 1 / 8,
      acrossMin: 0,
      acrossMax: 2,
      closed: true,
      lift,
    });
    disposables.push(geo);
    group.add(new THREE.Mesh(geo, shoulderMat));
  }

  // ---- kerbs ------------------------------------------------------------
  const kerbMats = new Map<string, THREE.MeshPhongMaterial>();
  const kerbMatFor = (style: string): THREE.MeshPhongMaterial => {
    let m = kerbMats.get(style);
    if (!m) {
      const tex = track(kerbTexture(style as KerbStyle));
      m = track(
        new THREE.MeshPhongMaterial({
          map: tex,
          color: 0xffffff,
          flatShading: true,
          side: THREE.DoubleSide,
          emissive: new THREE.Color(theme.kerbGlow > 0 ? hexColor(PAL.KERB_YELLOW) : 0x000000).multiplyScalar(theme.kerbGlow),
          shininess: theme.wet ? 16 : 22,
          specular: theme.wet ? hexColor(PAL.TARMAC) : hexColor(PAL.SLATE),
        }),
      );
      m.name = 'road-kerb';
      kerbMats.set(style, m);
    }
    return m;
  };
  const gravelTex = track(gravelTexture());
  const gravelMat = track(new THREE.MeshPhongMaterial({ map: gravelTex, color: 0xffffff, flatShading: true, side: THREE.DoubleSide, shininess: 2 }));

  interface KerbPlan {
    a: number;
    b: number;
    sides: Array<-1 | 1>;
    style: string;
    width: number;
  }
  const kerbPlans: KerbPlan[] = [];
  if (def.kerbs && def.kerbs.length) {
    // Authored kerb sections replace the automatic corner kerbs.
    for (const sec of def.kerbs) {
      const fa = ((sec.from % 1) + 1) % 1;
      const fb = ((sec.to % 1) + 1) % 1;
      const a = Math.floor(fa * N) % N;
      const b = Math.floor(fb * N) % N;
      const span = (b - a + N) % N;
      if (span < 2) continue;
      kerbPlans.push({
        a,
        b: a + span,
        sides: sec.sides === 'left' ? [-1] : sec.sides === 'right' ? [1] : [-1, 1],
        style: sec.style,
        width: Math.max(0.5, Math.min(4, sec.width)),
      });
    }
  } else {
    for (const [a, b] of kerbRuns(path)) {
      kerbPlans.push({ a, b, sides: [-1, 1], style: settings.kerb, width: 1.65 });
    }
  }

  for (const plan of kerbPlans) {
    const { a, b } = plan;
    const seq: PathSample[] = [];
    for (let i = a; i <= b; i++) seq.push(path.sample(i));
    if (seq.length < 3) continue;
    const kerbMat = kerbMatFor(plan.style);
    const kerbWidth = plan.width;
    for (const sign of plan.sides) {
      const kerb = new THREE.Mesh(
        buildStrip(seq, {
          aOff: sign * (hw - 0.05),
          bOff: (i: number) =>
            sign * safeLateralOffset(
              clearance[path.wrap(i)], hw, hw + kerbWidth, 0.3,
              sideClearanceLimit(path, clearance[path.wrap(i)], i, sign, 0.3),
            ),
          aY: (c) => c.y + 0.05,
          bY: (c) => c.y + 0.03,
          along: 'v',
          alongScale: 1 / 2,
          acrossMin: 0,
          acrossMax: 1,
          closed: false,
          sampleIndexAt: (k) => path.wrap(a + k),
          lift,
        }),
        kerbMat,
      );
      group.add(kerb);
      const gravel = new THREE.Mesh(
        buildStrip(seq, {
          aOff: (i: number) =>
            sign * safeLateralOffset(
              clearance[path.wrap(i)], hw, hw + kerbWidth, 0.25,
              sideClearanceLimit(path, clearance[path.wrap(i)], i, sign, 0.25),
            ),
          bOff: (i: number) =>
            sign * safeLateralOffset(
              clearance[path.wrap(i)], hw, hw + 7, 0.25,
              sideClearanceLimit(path, clearance[path.wrap(i)], i, sign, 0.25),
            ),
          // Flat and just clear of the grass apron across its whole width.
          // The apron skins the whole run-off, so any part of the gravel
          // below it lets the grass cut into the trap at the corners where
          // the apron falls away fastest.
          aY: (c) => c.y + 0.01,
          bY: (c) => c.y + 0.005,
          along: 'v',
          alongScale: 1 / 7,
          acrossMin: 0,
          acrossMax: 1,
          closed: false,
          sampleIndexAt: (k) => path.wrap(a + k),
          // the gravel must follow the camber like the kerb and the apron,
          // otherwise the banked grass rises through it in fast corners
          lift,
        }),
        gravelMat,
      );
      group.add(gravel);
    }
  }

  // ---- barriers & sponsor boards ---------------------------------------
  // A compact pit lane: at the limit a lap-long lane made every stop cost
  // more than a lap of race time. It opens on the last stretch of the lap and
  // rejoins just after the start/finish line.
  // A full-length pit lane: a genuine service road alongside the circuit,
  // wide enough to drive through and long enough for ten spaced boxes.
  const defaultPitEntry = env.pitEntryPosition == null
    ? N - 78
    : path.wrap(Math.round(Math.max(0.72, Math.min(0.96, env.pitEntryPosition)) * N));
  // Authored pit geometry (metres from start/finish) wins; otherwise the
  // classic layout is rebuilt. Both produce the two-lane finish pit.
  const pitLane: PitLane = buildPitLane({
    count: N,
    spacing: path.spacing,
    halfWidth: hw,
    clearance: pitClearance,
    lapLength: path.length,
    pit: def.pit,
    defaultEntry: defaultPitEntry,
    defaultExit: 24,
  });
  const pitFrom = pitLane.entry;
  // the lane concrete, its walls and its bays all run entry..entry+span
  const pitSamples = rangeSamples(path, pitFrom, pitFrom + pitLane.span + 1);
  const pitLaneCenterline: PointXZ[] = pitSamples.map((sample) => ({
    x: sample.pos.x,
    z: sample.pos.z,
  }));
  const inPitLaneKeepout = (x: number, z: number, margin: number): boolean =>
    isWithinPitLaneExclusionZone(
      { x, z },
      pitLaneCenterline,
      pitLane.outer,
      margin,
    );
  const barrierTex = track(barrierTexture());
  const barrierStyle = env.barrierStyle ?? settings.barrierStyle ?? 'armco';
  const barrierTint = barrierStyle === 'concrete' ? hexColor(PAL.FOG)
    : barrierStyle === 'tecpro' ? hexColor(PAL.KERB_YELLOW)
    : barrierStyle === 'street' ? hexColor(PAL.STEEL)
    : 0xffffff;
  const barrierMat = track(new THREE.MeshPhongMaterial({
    map: barrierStyle === 'concrete' ? undefined : barrierTex,
    color: barrierTint,
    flatShading: true,
    side: THREE.DoubleSide,
    shininess: barrierStyle === 'tecpro' ? 18 : 8,
    specular: hexColor(PAL.SLATE),
  }));
  const runoffWidth = Math.max(2, Math.min(22, env.runoffWidth ?? settings.runoffWidth ?? 6));
  // along the pit lane the right barrier is pushed out to make room for it
  const outerBarrier = (sign: 1 | -1, i: number): number => {
    const idx = path.wrap(i);
    if (sign > 0 && inPitWindow(pitLane, idx, N)) {
      const sideLimit = sideClearanceLimit(
        path, pitClearance[idx], idx, sign, BARRIER_WALL_GAP,
      );
      return pitBarrierOffset(pitClearance[idx], hw, pitLane.outer, sideLimit);
    }
    const sideLimit = sideClearanceLimit(
      path, clearance[idx], idx, sign, BARRIER_WALL_GAP,
    );
    return normalBarrierOffset(clearance[idx], hw, hw + runoffWidth, sideLimit);
  };
  const barrierPlan = (
    sign: 1 | -1,
    sampleIndexAt?: (i: number) => number,
  ): StripPlan => ({
    aOff: (i: number) => sign * outerBarrier(sign, i),
    bOff: (i: number) => sign * outerBarrier(sign, i),
    // Barrier families have distinct profiles as well as materials.
    aY: (c) => barrierStyle === 'street'
      ? Math.max(GROUND_Y + 0.05, c.y - 1.25)
      : barrierStyle === 'concrete'
        ? Math.max(GROUND_Y + 0.05, c.y - 1.05)
        : barrierStyle === 'tecpro'
          ? Math.max(GROUND_Y + 0.05, c.y - 0.35)
          : c.y + 0.02,
    bY: (c) => c.y + (
      barrierStyle === 'street' ? 3.15
        : barrierStyle === 'concrete' ? 1.35
          : barrierStyle === 'tecpro' ? 0.95
            : 1.02
    ),
    along: 'u',
    alongScale: 1 / 9,
    acrossMin: 0,
    acrossMax: 1,
    closed: true,
    sampleIndexAt,
    lift,
  });
  group.add(new THREE.Mesh(buildStrip(path.samples, barrierPlan(-1)), barrierMat));
  group.add(new THREE.Mesh(buildStrip(path.samples, barrierPlan(1)), barrierMat));

  const boardGeo = new THREE.BoxGeometry(8, 2.2, 0.25);
  for (let k = 0; k < 20; k++) {
    const idx = Math.floor((k / 20) * N) + 20;
    const s = path.sample(idx);
    const sign = k % 2 === 0 ? 1 : -1;
    const boardOff = safeLateralOffset(
      clearance[path.wrap(idx)], hw, hw + 10.6, 0.5,
      sideClearanceLimit(path, clearance[path.wrap(idx)], idx, sign, 0.5),
    );
    if (boardOff < hw + 10.6 - 0.01) continue;
    const mat = track(new THREE.MeshPhongMaterial({ map: sponsorTexture(k + 3), flatShading: true }));
    const board = new THREE.Mesh(boardGeo, mat);
    board.position.set(
      s.pos.x + s.right.x * sign * boardOff,
      s.pos.y + 1.6,
      s.pos.z + s.right.z * sign * boardOff,
    );
    board.rotation.y = Math.atan2(-s.right.x * sign, -s.right.z * sign);
    group.add(board);
  }

  // ---- Harbor Point braking boards at corner entries -------------------
  if (harbor) {
    const boardGeo = track(new THREE.PlaneGeometry(1.8, 1.35));
    for (const [label, distance] of [['100', 100], ['50', 50]] as const) {
      const matrices: THREE.Matrix4[] = [];
      const tmp = new THREE.Object3D();
      for (const [a] of kerbRuns(path)) {
        const idx = path.wrap(a - Math.round(distance / path.spacing));
        const s = path.sample(idx);
        const outside: 1 | -1 = s.curvature > 0 ? -1 : 1;
        const want = hw + Math.min(runoffWidth, 8) + 1.8;
        const off = safeLateralOffset(
          clearance[idx], hw, want, 0.5,
          sideClearanceLimit(path, clearance[idx], idx, outside, 0.5),
        );
        if (off < want - 0.01) continue;
        const px = s.pos.x + s.right.x * outside * off;
        const pz = s.pos.z + s.right.z * outside * off;
        tmp.position.set(px, path.terrainY(px, pz) + 1.55, pz);
        tmp.rotation.set(0, Math.atan2(-s.tangent.x, -s.tangent.z), 0);
        tmp.updateMatrix();
        matrices.push(tmp.matrix.clone());
      }
      if (!matrices.length) continue;
      const mat = track(new THREE.MeshBasicMaterial({ map: track(brakingBoardTexture(label)), side: THREE.DoubleSide }));
      const boards = new THREE.InstancedMesh(boardGeo, mat, matrices.length);
      matrices.forEach((m, i) => boards.setMatrixAt(i, m));
      group.add(boards);
    }
  }

  // ---- DRS zones ---------------------------------------------------------
  // Auto-detected on the straights between corners, painted green at the
  // edges with a board at the detection point.
  const drsPaint = track(new THREE.MeshBasicMaterial({ color: hexColor(PAL.GRASS_LIGHT) }));
  const drsBoardMat = track(
    new THREE.MeshPhongMaterial({ map: track(drsTexture()), flatShading: true }),
  );
  for (const zone of path.drsZones) {
    const span = (zone.end - zone.start + N) % N;
    if (span < 6) continue;
    const seq: PathSample[] = [];
    for (let k = 0; k <= span; k++) seq.push(path.sample(zone.start + k));
    for (const sign of [-1, 1]) {
      group.add(
        new THREE.Mesh(
          buildStrip(seq, {
            aOff: sign * (hw - 0.72),
            bOff: sign * (hw - 0.28),
            aY: (c) => c.y + 0.035,
            bY: (c) => c.y + 0.035,
            along: 'u',
            alongScale: 1 / 6,
            acrossMin: 0,
            acrossMax: 1,
            closed: false,
            sampleIndexAt: (k) => path.wrap(zone.start + k),
            lift,
          }),
          drsPaint,
        ),
      );
    }
    const boardIdx = path.wrap(zone.start + Math.min(span, Math.round(8 / path.spacing)));
    const s = path.sample(boardIdx);
    const side = path.sample(zone.start).curvature > 0 ? -1 : 1;
    const drsOff = safeLateralOffset(
      clearance[boardIdx], hw, hw + 11.5, 0.5,
      sideClearanceLimit(path, clearance[boardIdx], boardIdx, side, 0.5),
    );
    if (drsOff < hw + 11.5 - 0.01) continue;
    const board = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.5, 0.22), drsBoardMat);
    board.position.set(
      s.pos.x + s.right.x * side * drsOff,
      s.pos.y + 2.4,
      s.pos.z + s.right.z * side * drsOff,
    );
    board.rotation.y = Math.atan2(-s.right.x * side, -s.right.z * side);
    group.add(board);
  }

  // ---- start/finish line, grid slots ------------------------------------
  const s0 = path.sample(0);
  const startGroup = new THREE.Group();
  startGroup.position.set(s0.pos.x, s0.pos.y + 0.035, s0.pos.z);
  const startYaw = Math.atan2(s0.tangent.x, s0.tangent.z);
  startGroup.rotation.order = 'YXZ';
  startGroup.rotation.set(-path.roadPitch(0, startYaw), startYaw, 0);
  const checkerTex = track(checkerTexture());
  checkerTex.repeat.set(settings.width / 4, 1);
  const startLine = new THREE.Mesh(
    new THREE.PlaneGeometry(settings.width, 3.2),
    track(new THREE.MeshPhongMaterial({ map: checkerTex, flatShading: true })),
  );
  startLine.rotation.x = -Math.PI / 2;
  startGroup.add(startLine);
  group.add(startGroup);

  const slotTex = track(gridSlotTexture());
  const slotMat = track(
    new THREE.MeshBasicMaterial({
      map: slotTex,
      color: theme.id === 'night' ? hexColor(PAL.BONE) : 0xffffff,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
  );
  for (const slot of gridSlots(path, 10)) {
    const holder = new THREE.Group();
    holder.position.set(slot.pos.x, slot.pos.y + 0.05, slot.pos.z);
    holder.rotation.order = 'YXZ';
    holder.rotation.set(-path.roadPitch(slot.index, slot.yaw), slot.yaw, 0);
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 6), slotMat);
    plane.rotation.x = -Math.PI / 2;
    holder.add(plane);
    group.add(holder);
  }

  // ---- start gantry + 5 lights -----------------------------------------
  const gantry = new THREE.Group();
  gantry.position.set(s0.pos.x, s0.pos.y, s0.pos.z);
  gantry.rotation.y = Math.atan2(s0.tangent.x, s0.tangent.z);
  const gantryMat = track(new THREE.MeshPhongMaterial({ color: 0x2c3444, flatShading: true }));
  const span = settings.width + 6;
  for (const x of [-span / 2, span / 2]) {
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.55, 7.6, 0.55), gantryMat);
    pole.position.set(x, 3.8, 0);
    gantry.add(pole);
  }
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 0.6, 0.75, 0.75), gantryMat);
  beam.position.set(0, 7.6, 0);
  gantry.add(beam);
  const lightGeo = new THREE.SphereGeometry(0.3, 6, 4);
  const startLights: StartLight[] = [];
  for (let i = 0; i < 5; i++) {
    const mat = track(new THREE.MeshBasicMaterial({ color: 0x3a0d12 })) as THREE.MeshBasicMaterial;
    const light = new THREE.Mesh(lightGeo, mat);
    light.position.set((i - 2) * 0.95, 6.95, 0.45);
    gantry.add(light);
    startLights.push({ mat });
  }
  group.add(gantry);

  // ---- pit lane, wall and garages --------------------------------------
  const pitTex = track(concreteTexture());
  const pitMat = track(new THREE.MeshPhongMaterial({ map: pitTex, flatShading: true, side: THREE.DoubleSide }));
  const pit = new THREE.Mesh(
    buildStrip(pitSamples, {
      aOff: pitLane.inner + 0.2,
      bOff: pitLane.outer + 0.4,
      aY: (c) => c.y + 0.015,
      bY: (c) => c.y + 0.015,
      along: 'v',
      alongScale: 1 / 6,
      acrossMin: 0,
      acrossMax: 1.3,
      closed: false,
    }),
    pitMat,
  );
  pitTex.repeat.set(2, 1);
  group.add(pit);

  // Entry and exit aprons: at each open end of the wall the concrete runs back
  // to the racing surface, so a car crosses a smooth painted join instead of a
  // strip of grass on the way into its box.
  for (const [from, to] of [
    [pitFrom, pitFrom + PIT_ENTRY_GAP] as [number, number],
    [
      pitFrom + pitLane.span - PIT_EXIT_GAP,
      pitFrom + pitLane.span,
    ] as [number, number],
  ]) {
    group.add(
      new THREE.Mesh(
        buildStrip(rangeSamples(path, from, to + 1), {
          aOff: hw - 0.4,
          bOff: pitLane.inner + 0.3,
          aY: (c) => c.y + 0.012,
          bY: (c) => c.y + 0.012,
          along: 'v',
          alongScale: 1 / 6,
          acrossMin: 0,
          acrossMax: 1,
          closed: false,
          sampleIndexAt: (k) => path.wrap(from + k),
        }),
        pitMat,
      ),
    );
  }

  // painted lane edges and a dashed centre line, so the lane reads as a road.
  // Two lanes: a fast through lane on the wall side and a service lane on the
  // garage side, so a car can pass one that is stopped in its bay.
  const laneLineMat = track(new THREE.MeshBasicMaterial({ color: hexColor(PAL.PAPER) }));
  for (const off of [pitLane.inner + 0.55, pitLane.fastLane + (pitLane.serviceLane - pitLane.fastLane) * 0.5, pitLane.outer - 1.15]) {
    group.add(
      new THREE.Mesh(
        buildStrip(pitSamples, {
          aOff: off,
          bOff: off + 0.3,
          aY: (c) => c.y + 0.03,
          bY: (c) => c.y + 0.03,
          along: 'v',
          alongScale: 1 / 6,
          acrossMin: 0,
          acrossMax: 1,
          closed: false,
        }),
        laneLineMat,
      ),
    );
  }
  for (let i = 4; i < pitSamples.length - 4; i += 6) {
    const s = pitSamples[i];
    const dash = new THREE.Mesh(
      new THREE.PlaneGeometry(0.28, 3.2),
      laneLineMat,
    );
    dash.position.set(
      s.pos.x + s.right.x * (pitLane.inner + pitLane.outer) * 0.5,
      s.pos.y + 0.03,
      s.pos.z + s.right.z * (pitLane.inner + pitLane.outer) * 0.5,
    );
    dash.rotation.x = -Math.PI / 2;
    dash.rotation.z = -Math.atan2(s.tangent.x, s.tangent.z);
    group.add(dash);
  }

  // pit walls are solid blocks rather than flat strips, so they read as walls
  // from the cockpit, with a red cap along the top edge
  const wallCapMat = track(
    new THREE.MeshPhongMaterial({ color: hexColor(PAL.KERB_RED), flatShading: true }),
  );
  const buildPitWall = (
    seq: PathSample[],
    offset: number,
    bodyMat: THREE.Material,
  ): THREE.Group => {
    const wallGroup = new THREE.Group();
    const segments = Math.max(1, seq.length - 1);
    const body = new THREE.InstancedMesh(
      track(new THREE.BoxGeometry(PIT_WALL_THICKNESS, PIT_WALL_HEIGHT, 1)),
      bodyMat,
      segments,
    );
    const cap = new THREE.InstancedMesh(
      track(new THREE.BoxGeometry(PIT_WALL_THICKNESS + 0.16, 0.14, 1)),
      wallCapMat,
      segments,
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < segments; i++) {
      const a = seq[i];
      const b = seq[i + 1];
      const ax = a.pos.x + a.right.x * offset;
      const az = a.pos.z + a.right.z * offset;
      const bx = b.pos.x + b.right.x * offset;
      const bz = b.pos.z + b.right.z * offset;
      const y = (a.pos.y + b.pos.y) * 0.5;
      dummy.position.set((ax + bx) / 2, y + PIT_WALL_HEIGHT / 2, (az + bz) / 2);
      dummy.rotation.set(0, Math.atan2(bx - ax, bz - az), 0);
      dummy.scale.set(1, 1, Math.hypot(bx - ax, bz - az) + 0.08);
      dummy.updateMatrix();
      body.setMatrixAt(i, dummy.matrix);
      dummy.position.y = y + PIT_WALL_HEIGHT + 0.07;
      dummy.updateMatrix();
      cap.setMatrixAt(i, dummy.matrix);
    }
    wallGroup.add(body, cap);
    return wallGroup;
  };
  // the circuit barrier forms the outer wall of the lane, so only the wall
  // separating lane from circuit is built here: it stops short at each end,
  // where cars cross in and out
  const pitInnerMat = track(
    new THREE.MeshPhongMaterial({ color: hexColor(PAL.BONE), flatShading: true }),
  );
  group.add(
    buildPitWall(
      rangeSamples(
        path,
        pitFrom + PIT_ENTRY_GAP,
        pitFrom + pitLane.span - PIT_EXIT_GAP + 1,
      ),
      pitLane.inner,
      pitInnerMat,
    ),
  );

  // a garage building behind every bay, in team order along the lane
  const garageOff = pitLane.outer + 8.5;
  for (let j = 0; j < PIT_BAYS; j++) {
    const idx = pitBay(pitLane, j, N);
    const s = path.sample(idx);
    const gx = s.pos.x + s.right.x * garageOff;
    const gz = s.pos.z + s.right.z * garageOff;
    if (
      !footprintClear(
        path, gx, gz, s.tangent.x, s.tangent.z, s.right.x, s.right.z,
        6, 4.2, hw + 2.5, idx, 12,
      )
    ) continue;
    const garage = buildGarage(11.5, 8, j);
    garage.position.set(gx, groundYAt(gx, gz), gz);
    garage.rotation.y = Math.atan2(-s.right.x, -s.right.z);
    group.add(garage);
  }

  // A floating, high-contrast mission marker sits over the actual service
  // marks (not behind the outer barrier on the garage roof), so it remains
  // visible from the driver's approach and points at the exact stopping spot.
  const pitMarker = new THREE.Group();
  {
    const s = path.sample(pitLane.boxIndex);
    const gold = track(
      new THREE.MeshPhongMaterial({
        color: 0xffc928,
        emissive: 0x8a4d00,
        emissiveIntensity: 0.8,
        shininess: 90,
      }),
    );
    const red = track(
      new THREE.MeshBasicMaterial({ color: 0xff3b30, side: THREE.DoubleSide }),
    );
    const spinner = new THREE.Group();
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.55, 2.1, 8, 1, true),
      track(new THREE.MeshBasicMaterial({ color: 0xffc928, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })),
    );
    beam.position.y = 1.25;
    spinner.add(beam);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.24, 8, 24), gold);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.28;
    spinner.add(ring);

    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.1, 6, 24), red);
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = 0.32;
    spinner.add(innerRing);

    const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.9, 6), gold);
    arrow.rotation.x = Math.PI;
    arrow.position.y = 3.25;
    spinner.add(arrow);
    pitMarker.add(spinner);

    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 256;
    labelCanvas.height = 64;
    const ctx = labelCanvas.getContext('2d')!;
    ctx.fillStyle = '#17100a';
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = '#ffc928';
    ctx.lineWidth = 5;
    ctx.strokeRect(3, 3, 250, 58);
    ctx.fillStyle = '#fff4c2';
    ctx.font = 'bold 30px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('YOUR BOX', 128, 33);
    const labelTexture = track(new THREE.CanvasTexture(labelCanvas));
    labelTexture.magFilter = THREE.NearestFilter;
    labelTexture.minFilter = THREE.NearestFilter;
    labelTexture.generateMipmaps = false;
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 1.6),
      track(new THREE.MeshBasicMaterial({ map: labelTexture, side: THREE.DoubleSide, transparent: true, depthWrite: false })),
    );
    label.position.y = 4.65;
    pitMarker.add(label);

    pitMarker.position.set(
      s.pos.x + s.right.x * pitLane.serviceLane,
      s.pos.y + 0.15,
      s.pos.z + s.right.z * pitLane.serviceLane,
    );
    pitMarker.userData.baseY = s.pos.y + 0.15;
    pitMarker.userData.spinner = spinner;
    pitMarker.rotation.y = Math.atan2(-s.right.x, -s.right.z);
    pitMarker.visible = false;
    group.add(pitMarker);
  }

  // ---- grandstands ------------------------------------------------------
  const standMats: StandMats = {
    step: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.FOG), flatShading: true })),
    roof: track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.CHARCOAL), flatShading: true })),
    crowd: track(
      new THREE.MeshPhongMaterial({ map: track(crowdTexture()), color: 0xffffff, flatShading: true, side: THREE.DoubleSide }),
    ),
  };
  const standSpots = urban ? [0.04, 0.28, 0.67, 0.91] : harbor ? [
    0.02, 0.105, 0.23, 0.36, 0.52, 0.675, 0.83, 0.94,
  ] : [
    0.02, 0.07, 0.12, 0.17, 0.225, 0.28, 0.335, 0.39, 0.445, 0.5, 0.555,
    0.61, 0.665, 0.72, 0.775, 0.83, 0.885, 0.94, 0.975,
  ];
  // Hand-placed Track Studio scenery replaces the generic grandstands.
  const customScenery = (def.objects?.length ?? 0) > 0;
  if (!customScenery) standSpots.forEach((f, i) => {
    const idx = Math.floor(f * N);
    const s = path.sample(idx);
    const main = i === 0;
    const length = main ? 76 : harbor ? 46 + (i % 3) * 6 : 40 + (i % 3) * 7;
    const tiers = main ? (harbor ? 5 : 6) : harbor ? 3 : 4;
    const off = hw + (main ? 23 : 27);
    const sides = i % 2 === 0 ? [-1, 1] : [1, -1];
    for (const sign of sides) {
      const px = s.pos.x + s.right.x * sign * off;
      const pz = s.pos.z + s.right.z * sign * off;
      // Check the entire stand frontage, not just its centre. The old single
      // point test could miss a crossing beneath either end of a long stand.
      let frontageClear = true;
      const alongSamples = Math.max(7, Math.ceil(length / 5));
      const standDepth = tiers * 1.7 + 1.5;
      const depthSamples = Math.max(3, Math.ceil(standDepth / 3));
      // Check the complete rotated footprint, including the rear of the
      // stepped seating and roof. A crossing can otherwise pass through the
      // stand's depth even when its front edge is clear.
      for (let j = 0; j <= alongSamples && frontageClear; j++) {
        const along = (j / alongSamples - 0.5) * length;
        for (let k = 0; k <= depthSamples; k++) {
          const depth = -1.2 + (k / depthSamples) * (standDepth + 1.2);
          const fx = px + s.tangent.x * along - s.right.x * sign * depth;
          const fz = pz + s.tangent.z * along - s.right.z * sign * depth;
          if (minDistanceToTrack(path, fx, fz) < hw + 9) {
            frontageClear = false;
            break;
          }
        }
      }
      if (!frontageClear || !spotClear(path, px, pz, 21, idx, 30)) continue;
      const stand = buildGrandstand(length, tiers, standMats);
      stand.position.set(px, groundYAt(px, pz), pz);
      stand.rotation.y = Math.atan2(-s.right.x * sign, -s.right.z * sign);
      group.add(stand);
      break;
    }
  });

  // ---- flyover decks: pillars, cross beams and abutments ----------------
  const unitBox = track(new THREE.BoxGeometry(1, 1, 1));
  const pillarMat = track(new THREE.MeshPhongMaterial({ color: 0xa8b0bd, flatShading: true }));
  const beamMat = track(new THREE.MeshPhongMaterial({ color: 0x8a929f, flatShading: true }));
  for (const bridge of path.bridges) {
    const step = Math.max(5, Math.round(17 / path.spacing));
    const half = Math.round(bridge.ramp * 0.62);
    for (let k = -half; k <= half; k += step) {
      const idx = path.wrap(bridge.index + k);
      const s = path.sample(idx);
      const deck = s.pos;
      // supports must not stand on the road passing underneath the deck
      if (clearance[idx] - hw < 5) continue;
      for (const sign of [-1, 1]) {
        const pillarOff = safeLateralOffset(
          clearance[idx], hw, hw + 9.5, 1.4,
          sideClearanceLimit(path, clearance[idx], idx, sign, 1.4),
        );
        const px = deck.x + s.right.x * sign * pillarOff;
        const pz = deck.z + s.right.z * sign * pillarOff;
        const baseY = groundYAt(px, pz);
        const h = deck.y - baseY;
        if (h < 2.6) continue;
        const col = new THREE.Mesh(unitBox, pillarMat);
        col.scale.set(1.6, h, 1.6);
        col.position.set(px, baseY + h / 2, pz);
        col.rotation.y = Math.atan2(s.tangent.x, s.tangent.z);
        group.add(col);
      }
      const beam = new THREE.Mesh(unitBox, beamMat);
      beam.scale.set(hw * 2 + 21, 0.75, 1.5);
      beam.position.set(deck.x, deck.y - 0.62, deck.z);
      beam.rotation.y = Math.atan2(s.tangent.x, s.tangent.z);
      group.add(beam);
    }
  }

  // ---- marshal posts ----------------------------------------------------
  const flagColours = [0xffd447, 0xff3d81, 0x35e7ff, 0xb6ff3d];
  for (let k = 0; k < 12; k++) {
    const idx = Math.floor(((k + 0.5) / 12) * N);
    const s = path.sample(idx);
    const off = hw + 12.4;
    for (const sign of k % 2 === 0 ? [1, -1] : [-1, 1]) {
      const px = s.pos.x + s.right.x * sign * off;
      const pz = s.pos.z + s.right.z * sign * off;
      if (
        !footprintClear(
          path, px, pz, s.tangent.x, s.tangent.z, s.right.x, s.right.z,
          3.4, 2.8, hw + 2.5, idx, 16,
        )
      ) continue;
      const post = buildMarshalPost(flagColours[k % flagColours.length]);
      post.position.set(px, groundYAt(px, pz), pz);
      post.rotation.y = Math.atan2(-s.right.x * sign, -s.right.z * sign);
      group.add(post);
      break;
    }
  }

  // ---- trackside fencing ------------------------------------------------
  const fencePostGeo = track(new THREE.BoxGeometry(0.14, 1.1, 0.14));
  const fenceRailGeo = track(new THREE.BoxGeometry(0.09, 0.13, 1));
  const fenceMat = track(new THREE.MeshPhongMaterial({ color: 0x98a4b4, flatShading: true }));
  const fenceStep = Math.max(3, Math.round(7 / path.spacing));
  const fencePosts: THREE.Matrix4[] = [];
  const fenceRails: THREE.Matrix4[] = [];
  const fenceDummy = new THREE.Object3D();
  for (let i = 0; i < N; i += fenceStep) {
    if (inPitWindow(pitLane, i, N)) continue;
    if (clearance[i] - hw < 22) continue;
    const a = path.sample(i);
    const b = path.sample(i + fenceStep);
    const wantOff = hw + 13.5;
    for (const sign of [-1, 1]) {
      const offA0 = safeLateralOffset(
        clearance[i], hw, wantOff, 0.5,
        sideClearanceLimit(path, clearance[i], i, sign, 0.5),
      );
      const offB0 = safeLateralOffset(
        clearance[path.wrap(i + fenceStep)], hw, wantOff, 0.5,
        sideClearanceLimit(path, clearance[path.wrap(i + fenceStep)], i + fenceStep, sign, 0.5),
      );
      if (offA0 < wantOff - 0.01 || offB0 < wantOff - 0.01) continue;
      const offA = offA0 * sign;
      const offB = offB0 * sign;
      const ax = a.pos.x + a.right.x * offA;
      const az = a.pos.z + a.right.z * offA;
      const bx = b.pos.x + b.right.x * offB;
      const bz = b.pos.z + b.right.z * offB;
      const run = Math.hypot(bx - ax, bz - az);
      if (run < 2) continue;
      const ay = groundYAt(ax, az);
      const by = groundYAt(bx, bz);
      fenceDummy.position.set(ax, ay + 0.55, az);
      fenceDummy.rotation.set(0, Math.atan2(a.tangent.x, a.tangent.z), 0);
      fenceDummy.scale.setScalar(1);
      fenceDummy.updateMatrix();
      fencePosts.push(fenceDummy.matrix.clone());
      for (const hy of [0.42, 0.84]) {
        fenceDummy.position.set((ax + bx) / 2, (ay + by) / 2 + hy, (az + bz) / 2);
        fenceDummy.rotation.set(0, Math.atan2(bx - ax, bz - az), 0);
        fenceDummy.scale.set(1, 1, run + 0.12);
        fenceDummy.updateMatrix();
        fenceRails.push(fenceDummy.matrix.clone());
      }
    }
  }
  if (fencePosts.length) {
    const posts = new THREE.InstancedMesh(fencePostGeo, fenceMat, fencePosts.length);
    fencePosts.forEach((m, i) => posts.setMatrixAt(i, m));
    group.add(posts);
    const rails = new THREE.InstancedMesh(fenceRailGeo, fenceMat, fenceRails.length);
    fenceRails.forEach((m, i) => rails.setMatrixAt(i, m));
    group.add(rails);
  }

  // ---- tyre walls on the outside of the big corners ---------------------
  const tyreGeo = track(new THREE.CylinderGeometry(0.62, 0.62, 0.42, 8));
  const tyreMat = track(new THREE.MeshPhongMaterial({ color: 0x1b1b22, flatShading: true }));
  const tyreMatrices: THREE.Matrix4[] = [];
  const tyreDummy = new THREE.Object3D();
  const cornerRuns = [...kerbRuns(path)]
    .sort((a, b) => b[1] - b[0] - (a[1] - a[0]))
    .slice(0, 12);
  for (const [a, b] of cornerRuns) {
    const mid = Math.round((a + b) / 2);
    const outside = path.sample(mid).curvature > 0 ? -1 : 1;
    for (let t = 0; t < 6; t++) {
      const idx = path.wrap(a + Math.round(((t + 0.5) / 5) * (b - a)));
      const s = path.sample(idx);
      // tyre stacks stay outside the barrier and off any other part of the lap
      const wantTyre = hw + 10.4;
      const tyreOff = safeLateralOffset(
        clearance[idx], hw, wantTyre, 0.5,
        sideClearanceLimit(path, clearance[idx], idx, outside, 0.5),
      );
      if (tyreOff < wantTyre - 0.01) continue;
      for (let h = 0; h < 3; h++) {
        const tx = s.pos.x + s.right.x * outside * tyreOff;
        const tz = s.pos.z + s.right.z * outside * tyreOff;
        tyreDummy.position.set(tx, groundYAt(tx, tz) + 0.21 + h * 0.42, tz);
        tyreDummy.rotation.set(0, 0, 0);
        tyreDummy.scale.setScalar(1);
        tyreDummy.updateMatrix();
        tyreMatrices.push(tyreDummy.matrix.clone());
      }
    }
  }

  // ---- pit boxes, crews and equipment ----------------------------------
  const teamColours = ['#e63b2e', '#1e6bff', '#22d3a5', '#ffd23f', '#c084fc', '#f97316', '#35e7ff'];
  // bays sit only three samples (~8 m) apart, so the paint is kept short
  const pitBoxGeo = track(new THREE.PlaneGeometry(4.6, 7));
  const crewGeo = track(new THREE.BoxGeometry(0.46, 0.95, 0.34));
  const headGeo = track(new THREE.SphereGeometry(0.22, 6, 4));
  const toolboxGeo = track(new THREE.BoxGeometry(0.9, 0.55, 0.55));
  const skinMat = track(new THREE.MeshPhongMaterial({ color: 0xd9a06b, flatShading: true }));
  for (let j = 0; j < PIT_BAYS; j++) {
    const idx = pitBay(pitLane, j, N);
    const s = path.sample(idx);
    const colour = teamColours[j % teamColours.length];
    const yaw = Math.atan2(s.tangent.x, s.tangent.z);
    const boxTex = track(pitBoxTexture(colour, `P${j + 1}`));
    const holder = new THREE.Group();
    holder.position.set(
      s.pos.x + s.right.x * pitLane.serviceLane,
      s.pos.y + 0.04,
      s.pos.z + s.right.z * pitLane.serviceLane,
    );
    holder.rotation.y = yaw;
    const box = new THREE.Mesh(
      pitBoxGeo,
      track(new THREE.MeshBasicMaterial({ map: boxTex, transparent: true, depthWrite: false })),
    );
    box.rotation.x = -Math.PI / 2;
    holder.add(box);
    group.add(holder);

    const crewMat = track(new THREE.MeshPhongMaterial({ color: colour, flatShading: true }));
    const trolleyMat = track(new THREE.MeshPhongMaterial({ color: 0x2a3242, flatShading: true }));
    for (let c = 0; c < 3; c++) {
      const along = (c - 1) * 1.9;
      const off = pitLane.outer - 2.6;
      const body = new THREE.Mesh(crewGeo, crewMat);
      body.position.set(
        s.pos.x + s.right.x * off + s.tangent.x * along,
        s.pos.y + 0.48,
        s.pos.z + s.right.z * off + s.tangent.z * along,
      );
      body.rotation.y = yaw;
      const head = new THREE.Mesh(headGeo, skinMat);
      head.position.set(body.position.x, s.pos.y + 1.16, body.position.z);
      group.add(body, head);
    }
    const trolley = new THREE.Mesh(toolboxGeo, trolleyMat);
    trolley.position.set(
      s.pos.x + s.right.x * (pitLane.outer - 3.2) - s.tangent.x * 3.2,
      s.pos.y + 0.28,
      s.pos.z + s.right.z * (pitLane.outer - 3.2) - s.tangent.z * 3.2,
    );
    trolley.rotation.y = yaw;
    group.add(trolley);
    for (let h = 0; h < 3; h++) {
      tyreDummy.position.set(
        s.pos.x + s.right.x * (pitLane.outer - 3.2) + s.tangent.x * 3.2,
        s.pos.y + 0.2 + h * 0.42,
        s.pos.z + s.right.z * (pitLane.outer - 3.2) + s.tangent.z * 3.2,
      );
      tyreDummy.rotation.set(0, 0, 0);
      tyreDummy.updateMatrix();
      tyreMatrices.push(tyreDummy.matrix.clone());
    }
  }
  if (tyreMatrices.length) {
    const tyreWall = new THREE.InstancedMesh(tyreGeo, tyreMat, tyreMatrices.length);
    tyreMatrices.forEach((m, i) => tyreWall.setMatrixAt(i, m));
    group.add(tyreWall);
  }

  // ---- TV camera towers ------------------------------------------------
  const towerMat = track(new THREE.MeshPhongMaterial({ color: 0x5b6577, flatShading: true }));
  const cabinMat = track(new THREE.MeshPhongMaterial({ color: 0x2b3342, flatShading: true }));
  const lensMat = track(new THREE.MeshBasicMaterial({ color: 0x1b2430 }));
  for (let k = 0; k < 7; k++) {
    const idx = Math.floor(((k + 0.5) / 7) * N);
    const s = path.sample(idx);
    const sign = k % 2 === 0 ? 1 : -1;
    const off = hw + 15.5;
    const px = s.pos.x + s.right.x * sign * off;
    const pz = s.pos.z + s.right.z * sign * off;
    if (
      !footprintClear(
        path, px, pz, s.tangent.x, s.tangent.z, s.right.x, s.right.z,
        2.1, 2.1, hw + 2.5, idx, 10,
      )
    ) continue;
    const tower = new THREE.Group();
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(unitBox, towerMat);
        leg.scale.set(0.34, 9, 0.34);
        leg.position.set(sx * 1.05, 4.5, sz * 1.05);
        tower.add(leg);
      }
    }
    const cabin = new THREE.Mesh(unitBox, cabinMat);
    cabin.scale.set(3.4, 2.1, 3.4);
    cabin.position.y = 10;
    tower.add(cabin);
    const lens = new THREE.Mesh(unitBox, lensMat);
    lens.scale.set(0.8, 0.8, 0.8);
    lens.position.set(0, 10, 2.05);
    tower.add(lens);
    tower.position.set(px, groundYAt(px, pz), pz);
    tower.rotation.y = Math.atan2(-s.right.x * sign, -s.right.z * sign);
    group.add(tower);
  }

  // ---- overhead sponsor gantries ---------------------------------------
  for (let k = 0; k < 5; k++) {
    const idx = path.wrap(Math.floor((0.18 + k * 0.15) * N));
    if (clearance[idx] - hw < 3.5) continue;
    const s = path.sample(idx);
    let gantryClear = true;
    for (const sign of [-1, 1]) {
      const gx = s.pos.x + s.right.x * sign * (hw + 1.4);
      const gz = s.pos.z + s.right.z * sign * (hw + 1.4);
      if (!spotClear(path, gx, gz, hw + 1.4, idx, 8)) gantryClear = false;
    }
    if (!gantryClear) continue;
    const host = new THREE.Group();
    host.position.set(s.pos.x, s.pos.y, s.pos.z);
    host.rotation.y = Math.atan2(s.tangent.x, s.tangent.z);
    for (const x of [-(hw + 1.4), hw + 1.4]) {
      const pole = new THREE.Mesh(unitBox, cabinMat);
      pole.scale.set(0.5, 7.2, 0.5);
      pole.position.set(x, 3.6, 0);
      host.add(pole);
    }
    const cross = new THREE.Mesh(unitBox, cabinMat);
    cross.scale.set(hw * 2 + 3.2, 0.62, 0.62);
    cross.position.y = 7.2;
    host.add(cross);
    const bannerMat = track(
      new THREE.MeshPhongMaterial({ map: sponsorTexture(k + 1), flatShading: true }),
    );
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2 + 1.6, 1.9), bannerMat);
    banner.position.set(0, 6.15, 0.42);
    host.add(banner);
    group.add(host);
  }

  // ---- hospitality units behind the garages ----------------------------
  const hospitalMat = track(new THREE.MeshPhongMaterial({ color: 0xe4e8ef, flatShading: true }));
  const glassMat = track(
    new THREE.MeshPhongMaterial({ color: 0x4a7fa8, flatShading: true, shininess: 80 }),
  );
  for (let j = 0; j < 4; j++) {
    const idx = pitFrom + 8 + j * 10;
    const s = path.sample(idx);
    const px = s.pos.x + s.right.x * (pitLane.outer + 22);
    const pz = s.pos.z + s.right.z * (pitLane.outer + 22);
    if (
      !footprintClear(
        path, px, pz, s.tangent.x, s.tangent.z, s.right.x, s.right.z,
        8.5, 4.2, hw + 2.5, idx, 20,
      )
    ) continue;
    const unit = new THREE.Group();
    const body = new THREE.Mesh(unitBox, hospitalMat);
    body.scale.set(16, 4.6, 7);
    body.position.y = 2.3;
    const band = new THREE.Mesh(unitBox, glassMat);
    band.scale.set(16.2, 1.5, 7.2);
    band.position.y = 3.3;
    const roof = new THREE.Mesh(unitBox, cabinMat);
    roof.scale.set(17, 0.5, 8);
    roof.position.y = 5.05;
    const rail = new THREE.Mesh(unitBox, towerMat);
    rail.scale.set(17, 0.35, 0.3);
    rail.position.set(0, 5.6, 4);
    unit.add(body, band, roof, rail);
    unit.position.set(px, groundYAt(px, pz), pz);
    unit.rotation.y = Math.atan2(-s.right.x, -s.right.z);
    group.add(unit);
  }

  // ---- paddock trucks and service vans ----------------------------------
  for (let j = 0; j < 6; j++) {
    const idx = pitFrom + 6 + j * 11;
    const s = path.sample(idx);
    const px = s.pos.x + s.right.x * (pitLane.outer + 16);
    const pz = s.pos.z + s.right.z * (pitLane.outer + 16);
    if (
      !footprintClear(
        path, px, pz, s.tangent.x, s.tangent.z, s.right.x, s.right.z,
        5.6, 1.6, hw + 2.5, idx, 15,
      )
    ) continue;
    const truck = new THREE.Group();
    const trailer = new THREE.Mesh(unitBox, hospitalMat);
    trailer.scale.set(7.5, 2.6, 2.6);
    trailer.position.y = 1.7;
    const cab = new THREE.Mesh(unitBox, glassMat);
    cab.scale.set(2.2, 2.1, 2.5);
    cab.position.set(4.4, 1.3, 0);
    truck.add(trailer, cab);
    truck.position.set(px, groundYAt(px, pz), pz);
    truck.rotation.y = Math.atan2(-s.right.x, -s.right.z);
    group.add(truck);
  }

  // ---- fan zone tents ---------------------------------------------------
  const tentMats = [0xe63b2e, 0x1e6bff, 0x22d3a5, 0xffd23f].map((c) =>
    track(new THREE.MeshPhongMaterial({ color: c, flatShading: true, side: THREE.DoubleSide })),
  );
  let tents = 0;
  let tentGuard = 0;
  while (!customScenery && tents < 10 && tentGuard < 500) {
    tentGuard++;
    const idx = Math.floor(Math.random() * N);
    const s = path.sample(idx);
    const sign = Math.random() < 0.5 ? 1 : -1;
    const off = hw + 24 + Math.random() * 24;
    const px = s.pos.x + s.right.x * sign * off;
    const pz = s.pos.z + s.right.z * sign * off;
    if (
      !footprintClear(
        path, px, pz, s.tangent.x, s.tangent.z, s.right.x, s.right.z,
        4.5, 4.5, hw + 2.5, idx, 16,
      )
    ) continue;
    if (minDistanceToTrack(path, px, pz) < hw + 15) continue;
    const tent = new THREE.Group();
    const canopy = new THREE.Mesh(
      new THREE.ConeGeometry(4.4, 2.6, 4),
      tentMats[tents % tentMats.length],
    );
    canopy.position.y = 2.9;
    canopy.rotation.y = Math.PI / 4;
    tent.add(canopy);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pole = new THREE.Mesh(unitBox, towerMat);
        pole.scale.set(0.16, 2.4, 0.16);
        pole.position.set(sx * 2.6, 1.2, sz * 2.6);
        tent.add(pole);
      }
    }
    const table = new THREE.Mesh(unitBox, cabinMat);
    table.scale.set(3.4, 0.9, 1.6);
    table.position.set(0, 0.45, 0);
    tent.add(table);
    tent.position.set(px, groundYAt(px, pz), pz);
    tent.rotation.y = Math.random() * Math.PI;
    group.add(tent);
    tents++;
  }

  // ---- trees ------------------------------------------------------------
  const trunkGeo = track(new THREE.CylinderGeometry(0.34, 0.48, 3, 5));
  const canopyGeo = track(new THREE.IcosahedronGeometry(2.8, 0));
  const trunkMat = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.CHARCOAL), flatShading: true }));
  const canopyMat = track(
    new THREE.MeshPhongMaterial({
      color: theme.id === 'night' ? hexColor(PAL.GRASS_DARK) : theme.ground === 'sand' ? hexColor(PAL.GRASS_LIGHT) : hexColor(PAL.GRASS_MID),
      flatShading: true,
    }),
  );
  // keep the scenery as dense on a long circuit as on a short one
  const density = Math.max(1, Math.min(2.4, (scatter / 1250) ** 2));
  const treeCount = Math.round(340 * density);
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCount);
  const dummy = new THREE.Object3D();
  let placed = 0;
  let guard = 0;
  while (placed < treeCount && guard < 7000) {
    guard++;
    const x = (Math.random() - 0.5) * scatter;
    const z = (Math.random() - 0.5) * scatter;
    if (minDistanceToTrack(path, x, z) < 26 || inPitLaneKeepout(x, z, 8)) continue;
    const scale = 0.7 + Math.random() * 1.3;
    const gy = groundYAt(x, z);
    dummy.position.set(x, gy + 1.5 * scale, z);
    dummy.scale.setScalar(scale);
    dummy.rotation.y = Math.random() * Math.PI;
    dummy.updateMatrix();
    trunks.setMatrixAt(placed, dummy.matrix);
    dummy.position.y = gy + 4.9 * scale;
    dummy.updateMatrix();
    canopies.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  trunks.count = placed;
  canopies.count = placed;
  group.add(trunks, canopies);

  // broadleaf trees break up the conifer line
  const broadGeo = track(new THREE.IcosahedronGeometry(2.6, 0));
  const broadMat = track(
    new THREE.MeshPhongMaterial({
      color: theme.id === 'night' ? hexColor(PAL.GRASS_DARK) : theme.ground === 'sand' ? hexColor(PAL.SAND_HAZE) : hexColor(PAL.GRASS_LIGHT),
      flatShading: true,
    }),
  );
  const broadCount = Math.round(170 * density);
  const broad = new THREE.InstancedMesh(broadGeo, broadMat, broadCount);
  let broadPlaced = 0;
  let broadGuard = 0;
  while (broadPlaced < broadCount && broadGuard < 8000) {
    broadGuard++;
    const x = (Math.random() - 0.5) * scatter;
    const z = (Math.random() - 0.5) * scatter;
    if (minDistanceToTrack(path, x, z) < 22 || inPitLaneKeepout(x, z, 8)) continue;
    const scale = 0.7 + Math.random() * 1.2;
    dummy.position.set(x, groundYAt(x, z) + 3.1 * scale, z);
    dummy.scale.set(scale * 1.12, scale * 0.92, scale * 1.12);
    dummy.rotation.y = Math.random() * Math.PI;
    dummy.updateMatrix();
    broad.setMatrixAt(broadPlaced++, dummy.matrix);
  }
  broad.count = broadPlaced;
  group.add(broad);

  // ---- bushes, rocks and rolling hills ----------------------------------
  const bushGeo = track(new THREE.IcosahedronGeometry(1, 0));
  const bushMat = track(
    new THREE.MeshPhongMaterial({
      color: theme.id === 'night' ? hexColor(PAL.GRASS_DARK) : theme.ground === 'sand' ? hexColor(PAL.GRASS_LIGHT) : hexColor(PAL.GRASS_DARK),
      flatShading: true,
    }),
  );
  const bushCount = Math.round(250 * density);
  const bushes = new THREE.InstancedMesh(bushGeo, bushMat, bushCount);
  const rockGeo = track(new THREE.DodecahedronGeometry(1, 0));
  const rockMat = track(
    new THREE.MeshPhongMaterial({
      color: theme.id === 'night' ? hexColor(PAL.SLATE) : theme.ground === 'sand' ? hexColor(PAL.SAND_HAZE) : hexColor(PAL.MIST),
      flatShading: true,
    }),
  );
  const rockCount = Math.round(110 * density);
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
  let bushPlaced = 0;
  let rockPlaced = 0;
  guard = 0;
  while ((bushPlaced < bushCount || rockPlaced < rockCount) && guard < 16000) {
    guard++;
    const x = (Math.random() - 0.5) * scatter * 0.75;
    const z = (Math.random() - 0.5) * scatter * 0.75;
    if (minDistanceToTrack(path, x, z) < 20 || inPitLaneKeepout(x, z, 6)) continue;
    const scale = 0.6 + Math.random() * 1.5;
    const isRock = rockPlaced < rockCount && Math.random() < 0.25;
    dummy.position.set(x, groundYAt(x, z) + (isRock ? 0.4 : 0.5) * scale, z);
    dummy.scale.setScalar(isRock ? scale * 1.5 : scale);
    dummy.rotation.set(0, Math.random() * Math.PI, 0);
    dummy.updateMatrix();
    if (isRock) rocks.setMatrixAt(rockPlaced++, dummy.matrix);
    else if (bushPlaced < bushCount) bushes.setMatrixAt(bushPlaced++, dummy.matrix);
  }
  bushes.count = bushPlaced;
  rocks.count = rockPlaced;
  group.add(bushes, rocks);

  // Low-poly rolling coastal hills: faceted mounds, not sharp pyramid cones.
  const hillMat = track(
    new THREE.MeshPhongMaterial({
      color: theme.ground === 'sand' ? hexColor(PAL.SAND_HAZE) : theme.id === 'night' ? hexColor(PAL.GRASS_DARK) : hexColor(PAL.GRASS_DARK),
      flatShading: true,
    }),
  );
  const hillGeo = track(new THREE.IcosahedronGeometry(1, 1));
  for (let i = 0; i < 9; i++) {
    const ang = (i / 9) * Math.PI * 2 + 0.4;
    const dist = Math.max(520, worldRadius + 220) + (i % 3) * 80;
    const h = 32 + ((i * 17) % 42);
    const radius = 110 + ((i * 23) % 60);
    const hill = new THREE.Mesh(hillGeo, hillMat);
    hill.scale.set(radius, h * 0.62, radius * (0.8 + ((i * 7) % 5) * 0.08));
    hill.position.set(Math.cos(ang) * dist, GROUND_Y + h * 0.2 - 6, Math.sin(ang) * dist);
    hill.rotation.y = ang * 0.7;
    group.add(hill);
  }

  // ---- distant hazy ridge ------------------------------------------------
  const mountainMat = track(
    new THREE.MeshPhongMaterial({
      color: theme.ground === 'sand' ? hexColor(PAL.MIST) : theme.id === 'night' ? hexColor(PAL.NIGHT_NAVY) : theme.id === 'daylight' ? hexColor(PAL.MIST) : hexColor(PAL.GRASS_DARK),
      flatShading: true,
      fog: true,
    }),
  );
  const ridgeGeo = track(new THREE.IcosahedronGeometry(1, 1));
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + ((i * 37) % 10) * 0.05;
    const dist = Math.max(720, worldRadius + 420) + ((i * 53) % 10) * 26;
    const h = 110 + ((i * 67) % 10) * 18;
    const ridge = new THREE.Mesh(ridgeGeo, mountainMat);
    ridge.scale.set(100 + ((i * 41) % 80), h * 0.48, 150 + ((i * 29) % 90));
    ridge.position.set(Math.cos(ang) * dist, GROUND_Y + h * 0.16 - 20, Math.sin(ang) * dist);
    ridge.rotation.y = ang + i * 0.3;
    group.add(ridge);
  }

  // ---- street lamps for night ------------------------------------------
  if (theme.lights) {
    const poleMat = track(new THREE.MeshPhongMaterial({ color: 0x2a3242, flatShading: true }));
    const bulbMat = track(new THREE.MeshBasicMaterial({ color: 0xffe6a8 }));
    const poleGeo = track(new THREE.CylinderGeometry(0.16, 0.22, 8.5, 5));
    const bulbGeo = track(new THREE.SphereGeometry(0.42, 6, 4));
    for (let k = 0; k < (urban ? 6 : 32); k++) {
      const idx = Math.floor((k / 32) * N);
      if (inPitWindow(pitLane, idx, N)) continue;
      if (clearance[path.wrap(idx)] - hw < 12.5) continue;
      const s = path.sample(idx);
      const sign = k % 2 === 0 ? 1 : -1;
      const off = safeLateralOffset(
        clearance[path.wrap(idx)], hw, hw + 11.5, 0.5,
        sideClearanceLimit(path, clearance[path.wrap(idx)], idx, sign, 0.5),
      );
      if (off < hw + 11.5 - 0.01) continue;
      const px = s.pos.x + s.right.x * sign * off;
      const pz = s.pos.z + s.right.z * sign * off;
      const lampY = groundYAt(px, pz);
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(px, lampY + 4.25, pz);
      group.add(pole);
      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(px, lampY + 8.5, pz);
      group.add(bulb);
    }
    for (let k = 0; k < 5; k++) {
      const s = path.sample(Math.floor((k / 5) * N));
      const pl = new THREE.PointLight(0xffdca8, 55, 90, 2);
      pl.position.set(s.pos.x, s.pos.y + 7, s.pos.z);
      group.add(pl);
    }
  }

  // ---- Harbor Point surroundings: palms, lighthouse, boat sheds, cranes, quay ----
  if (harbor) {
    const placeHarbor = (
      candidates: Array<[number, -1 | 1]>,
      halfAlong: number,
      halfAcross: number,
      extra = 4,
    ): { x: number; z: number; y: number; yaw: number } | null => {
      for (const [f, side] of candidates) {
        const idx = Math.floor(f * N) % N;
        const s = path.sample(idx);
        const gap = hw + Math.max(runoffWidth, 6) + halfAcross + extra;
        const x = s.pos.x + s.right.x * side * gap;
        const z = s.pos.z + s.right.z * side * gap;
        if (inPitLaneKeepout(x, z, 8)) continue;
        if (minDistanceToTrack(path, x, z) < gap - 1) continue;
        if (!footprintClear(path, x, z, s.tangent.x, s.tangent.z, s.right.x, s.right.z, halfAlong, halfAcross, hw + 2.5, idx, 16)) continue;
        return { x, z, y: groundYAt(x, z), yaw: Math.atan2(-s.right.x * side, -s.right.z * side) };
      }
      return null;
    };

    // Palms: instanced trunks and umbrella crowns along both sides of the lap.
    const palmTrunkGeo = track(new THREE.CylinderGeometry(0.16, 0.32, 6.4, 5));
    const palmCrownGeo = track(new THREE.ConeGeometry(3.1, 1.4, 6, 1, true));
    const palmTrunkMat = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.SAND_HAZE), flatShading: true }));
    const palmCrownMat = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.GRASS_MID), flatShading: true, side: THREE.DoubleSide }));
    const palmCount = 44;
    const palmTrunks = new THREE.InstancedMesh(palmTrunkGeo, palmTrunkMat, palmCount);
    const palmCrowns = new THREE.InstancedMesh(palmCrownGeo, palmCrownMat, palmCount);
    const palmDummy = new THREE.Object3D();
    let palms = 0;
    for (let k = 0; k < palmCount; k++) {
      const idx = Math.floor(((k + 0.4) / palmCount) * N) % N;
      const s = path.sample(idx);
      const side = k % 2 === 0 ? 1 : -1;
      for (const gap of [hw + 15 + (k % 4) * 6, hw + 26 + (k % 3) * 7]) {
        const px = s.pos.x + s.right.x * side * gap;
        const pz = s.pos.z + s.right.z * side * gap;
        if (inPitLaneKeepout(px, pz, 6)) continue;
        if (!footprintClear(path, px, pz, s.tangent.x, s.tangent.z, s.right.x, s.right.z, 2.2, 2.2, hw + 2.5, idx, 14)) continue;
        const gy = groundYAt(px, pz);
        const sc = 0.8 + ((k * 7) % 5) * 0.1;
        palmDummy.position.set(px, gy + 3.2 * sc, pz);
        palmDummy.rotation.set(0, k * 0.7, 0);
        palmDummy.scale.setScalar(sc);
        palmDummy.updateMatrix();
        palmTrunks.setMatrixAt(palms, palmDummy.matrix);
        palmDummy.position.y = gy + 6.5 * sc;
        palmDummy.rotation.set(0.08 * (k % 3) - 0.08, k * 1.1, 0);
        palmDummy.updateMatrix();
        palmCrowns.setMatrixAt(palms, palmDummy.matrix);
        palms++;
        break;
      }
    }
    palmTrunks.count = palms;
    palmCrowns.count = palms;
    group.add(palmTrunks, palmCrowns);

    const hPaper = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.PAPER), flatShading: true }));
    const hBone = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.BONE), flatShading: true }));
    const hRed = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.KERB_RED), flatShading: true }));
    const hBlue = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.SKY_HIGH), flatShading: true }));
    const hYellow = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.KERB_YELLOW), flatShading: true }));
    const hDark = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.CHARCOAL), flatShading: true }));
    const hSteel = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.STEEL), flatShading: true }));
    const hConcrete = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.FOG), flatShading: true }));
    const hLamp = track(new THREE.MeshPhongMaterial({ color: hexColor(PAL.LAMP_YELLOW), emissive: hexColor(PAL.SUNSET_GOLD), emissiveIntensity: 0.45, flatShading: true }));
    const hbox = (par: THREE.Group, w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      par.add(m);
      return m;
    };
    // Lighthouse on the headland.
    const lh = placeHarbor([[0.34, 1], [0.7, -1], [0.52, 1]], 6, 6);
    if (lh) {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.4, 3, 8), hConcrete);
      base.position.y = 1.5;
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 4.2, 19, 8), hPaper);
      tower.position.y = 12.5;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(3.05, 3.55, 4.2, 8), hRed);
      band.position.y = 16.5;
      const band2 = new THREE.Mesh(new THREE.CylinderGeometry(3.9, 4.1, 2.2, 8), hRed);
      band2.position.y = 5.6;
      const gallery = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.0, 0.8, 8), hDark);
      gallery.position.y = 22.4;
      const lamp = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 2.6, 8), hLamp);
      lamp.position.y = 24.1;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(3.2, 3.0, 8), hRed);
      cap.position.y = 26.9;
      g.add(base, tower, band, band2, gallery, lamp, cap);
      g.position.set(lh.x, lh.y, lh.z);
      g.rotation.y = lh.yaw;
      group.add(g);
    }

    // Row of boat sheds with tall doors and a timber quay in front.
    const sheds = placeHarbor([[0.09, -1], [0.44, 1], [0.76, -1], [0.25, 1]], 21, 10);
    if (sheds) {
      const g = new THREE.Group();
      const roofCols = [hRed, hBlue, hRed];
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 13;
        hbox(g, 11.4, 5.0, 13, hBone, x, 2.5, 0);
        hbox(g, 12.4, 0.45, 14.2, roofCols[i], x, 5.2, 0);
        hbox(g, 7.0, 3.9, 0.18, hDark, x, 2.0, 6.56);
        hbox(g, 11.5, 0.4, 0.2, hPaper, x, 4.7, 6.58);
        for (const bx of [-2.2, 0, 2.2]) hbox(g, 0.18, 3.8, 0.2, hSteel, x + bx, 2.0, 6.66);
      }
      hbox(g, 42, 0.35, 5.0, hConcrete, 0, 0.18, 9.2);
      for (const bx of [-19, -9.5, 0, 9.5, 19]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 1.0, 6), hDark);
        post.position.set(bx, 0.85, 11.4);
        g.add(post);
      }
      g.position.set(sheds.x, sheds.y, sheds.z);
      g.rotation.y = sheds.yaw;
      group.add(g);
    }

    // Container cranes and stacked boxes.
    const cranes = placeHarbor([[0.2, 1], [0.6, -1], [0.82, 1]], 24, 13);
    if (cranes) {
      const g = new THREE.Group();
      for (let i = 0; i < 2; i++) {
        const x = (i - 0.5) * 26;
        hbox(g, 5.4, 1.3, 5.4, hConcrete, x, 0.65, 0);
        hbox(g, 0.7, 18, 0.7, hSteel, x - 1.9, 9.6, 0);
        hbox(g, 0.7, 18, 0.7, hSteel, x + 1.9, 9.6, 0);
        hbox(g, 5.4, 0.7, 0.7, hSteel, x, 18.4, 0);
        hbox(g, 2.4, 2.0, 2.2, hPaper, x, 16.3, 2.2);
        const boom = hbox(g, 2.0, 0.55, 28, hYellow, x, 18.6, 11.5);
        boom.rotation.x = 0.12;
        hbox(g, 0.12, 10, 0.12, hDark, x, 12.6, 22);
        hbox(g, 2.7, 2.7, 6.2, i === 0 ? hRed : hBlue, x, 1.45, 22);
        hbox(g, 2.7, 2.7, 6.2, i === 0 ? hBlue : hYellow, x, 4.2, 22);
      }
      g.position.set(cranes.x, cranes.y, cranes.z);
      g.rotation.y = cranes.yaw;
      group.add(g);
    }

    // Harbour wall with bollards, facing the water side.
    const wall = placeHarbor([[0.06, -1], [0.42, 1], [0.78, -1]], 42, 3, 3);
    if (wall) {
      const g = new THREE.Group();
      hbox(g, 82, 1.9, 2.6, hConcrete, 0, 0.95, 0);
      hbox(g, 83, 0.3, 3.0, hPaper, 0, 2.05, 0);
      for (let x = -36; x <= 36; x += 12) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.44, 1.0, 6), hDark);
        post.position.set(x, 2.7, 0);
        g.add(post);
      }
      g.position.set(wall.x, wall.y, wall.z);
      g.rotation.y = wall.yaw;
      group.add(g);
    }
  }

  // Circuit-specific landmarks and any hand-placed Track Studio objects.
  let waterLayer = 0;
  for (const anchor of sceneryProfileFor(def.id)) {
    const idx = path.wrap(Math.round(anchor.at * N));
    const sample = path.sample(idx);
    const yaw = Math.atan2(sample.tangent.x, sample.tangent.z) + (anchor.rotation ?? 0);
    const offset = anchor.kind === 'tunnel' ? 0
      : anchor.kind === 'water' ? hw + 105 * anchor.scale
      : (urban ? hw + 27 : hw + 42) * anchor.scale;
    const x = sample.pos.x + sample.right.x * anchor.side * offset;
    const z = sample.pos.z + sample.right.z * anchor.side * offset;
    const y = anchor.kind === 'water' ? GROUND_Y + 0.12 + (waterLayer++ % 3) * 0.04 : path.terrainY(x, z);
    addScenery(anchor.kind, x, z, y, anchor.scale, yaw, hw * 2);
  }
  for (const placement of env.objects ?? []) {
    if (!Number.isFinite(placement.x) || !Number.isFinite(placement.z)) continue;
    const y = placement.kind === 'water' ? GROUND_Y + 0.22 : path.terrainY(placement.x, placement.z);
    addScenery(
      placement.kind,
      placement.x,
      placement.z,
      y,
      Math.max(0.4, Math.min(5, placement.scale || 1)),
      placement.rotation || 0,
      hw * 2,
    );
  }

  // ---- authored Track Studio scenery objects -----------------------------
  if (def.objects && def.objects.length) {
    for (const obj of def.objects) {
      const prop = buildObjectGroup(obj, path);
      if (!obj.span) prop.position.y = path.terrainY(obj.x, obj.z) + (obj.y ?? 0);
      group.add(prop);
    }
  }

  return {
    group,
    path,
    startLights,
    pitLane,
    authoredObjects: def.objects?.length ?? 0,
    pitMarker,
    dispose() {
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      for (const d of disposables) d.dispose();
    },
  };
}

/**
 * Checks that the pit lane has enough room beside the start/finish stretch.
 * A custom layout whose other sections run back alongside the main straight
 * would put the pit road through the circuit, so it is rejected before save.
 */
export function validatePitLaneGeometry(path: TrackPath): { ok: boolean; reason?: string } {
  const clearance = lateralClearance(path, 90);
  const N = path.count;
  const pitFrom = N - 78;
  const span = N - pitFrom + 24;
  let minimum = Infinity;
  for (let i = 0; i <= span; i++) {
    minimum = Math.min(minimum, clearance[path.wrap(pitFrom + i)]);
  }
  // Room for the lane, its outer barrier and the barrier of the nearby road.
  if (minimum < path.halfWidth * 2 + 24) {
    return {
      ok: false,
      reason: 'Another section of the circuit is too close to the start/finish straight for a pit lane. Redraw the loop with more room there.',
    };
  }
  // The pit lane sits on the right of the track. It folds over itself if the
  // start/finish stretch bends right more tightly than the lane's outer edge.
  const outer = pitOuterOffset(minimum, path.halfWidth);
  for (let i = 0; i <= span; i++) {
    const s = path.sample(pitFrom + i);
    if (s.curvature > 1e-4 && 1 / s.curvature < outer + 1.5) {
      return {
        ok: false,
        reason: 'The start/finish section bends too tightly for a pit lane. Draw a straighter main straight.',
      };
    }
  }
  return { ok: true };
}
