import * as THREE from 'three';
import type { ObjectType, TrackObject } from '../types';
import type { PathSample, TrackPath } from './path';
import { wrapDist } from './spline';

export const GROUND_Y = -0.9;

export interface ObjectSpec {
  type: ObjectType;
  label: string;
  category: 'Structures' | 'Nature' | 'Track furniture';
  supportsSpan: boolean;
  defaults: { width: number; length: number; height: number };
}

export const OBJECT_LIBRARY: ObjectSpec[] = [
  { type: 'grandstand', label: 'Grandstand', category: 'Structures', supportsSpan: true, defaults: { width: 14, length: 42, height: 10 } },
  { type: 'building', label: 'Building', category: 'Structures', supportsSpan: false, defaults: { width: 16, length: 12, height: 9 } },
  { type: 'hotel', label: 'Hotel', category: 'Structures', supportsSpan: false, defaults: { width: 18, length: 16, height: 34 } },
  { type: 'bridge', label: 'Bridge', category: 'Structures', supportsSpan: true, defaults: { width: 16, length: 60, height: 6.5 } },
  { type: 'tunnel', label: 'Tunnel', category: 'Structures', supportsSpan: true, defaults: { width: 18, length: 70, height: 6.5 } },
  { type: 'adboard', label: 'Ad board', category: 'Track furniture', supportsSpan: false, defaults: { width: 9, length: 1, height: 2.4 } },
  { type: 'marshal', label: 'Marshal post', category: 'Track furniture', supportsSpan: false, defaults: { width: 4, length: 4, height: 5 } },
  { type: 'tree', label: 'Tree', category: 'Nature', supportsSpan: false, defaults: { width: 5, length: 5, height: 9 } },
  { type: 'water', label: 'Water feature', category: 'Nature', supportsSpan: false, defaults: { width: 26, length: 20, height: 0.4 } },
];

export function librarySpec(type: ObjectType): ObjectSpec {
  return OBJECT_LIBRARY.find((s) => s.type === type) ?? OBJECT_LIBRARY[0];
}

function mat(color: number, shininess = 8, doubleSide = false): THREE.MeshPhongMaterial {
  return new THREE.MeshPhongMaterial({
    color,
    flatShading: true,
    shininess,
    side: doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
}

function addBox(
  parent: THREE.Group,
  w: number,
  h: number,
  d: number,
  color: number | THREE.Material,
  x: number,
  y: number,
  z: number,
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    typeof color === 'number' ? mat(color) : color,
  );
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}

function buildGrandstandLocal(length: number, depth: number, height: number): THREE.Group {
  const g = new THREE.Group();
  const tiers = Math.max(2, Math.min(8, Math.round(height / 1.35)));
  const tierDepth = depth / tiers;
  const stepMat = mat(0x9aa3b2);
  const roofMat = mat(0x3a4354);
  const crowdMat = mat(0xcfd6e2, 2, true);
  for (let t = 0; t < tiers; t++) {
    addBox(g, length, 0.95, tierDepth, stepMat, 0, 0.48 + t * 0.95, -t * tierDepth);
    const crowd = new THREE.Mesh(new THREE.PlaneGeometry(length * 0.96, 0.8), crowdMat);
    crowd.position.set(0, 0.5 + t * 0.95, -t * tierDepth + tierDepth * 0.5 + 0.02);
    g.add(crowd);
  }
  const topY = tiers * 0.95;
  addBox(g, length + 1, 0.2, depth + 1.4, roofMat, 0, topY + 2.2, -depth / 2 + 0.5);
  for (const x of [-length / 2 + 0.6, length / 2 - 0.6]) {
    addBox(g, 0.22, 2.4, 0.22, roofMat, x, topY + 1.1, 0.4);
  }
  return g;
}

function buildBuildingLocal(width: number, height: number, depth: number): THREE.Group {
  const g = new THREE.Group();
  const body = mat(0xd8dde6);
  addBox(g, width, height, depth, body, 0, height / 2, 0);
  addBox(g, width + 0.6, 0.4, depth + 0.6, 0x2b3342, 0, height + 0.2, 0);
  const glass = mat(0x35506e, 70);
  for (let row = 0; row < Math.max(1, Math.floor(height / 3)); row++) {
    addBox(g, width * 0.86, Math.min(1.4, height * 0.18), 0.15, glass, 0, 1.6 + row * 3, depth / 2 + 0.08);
  }
  addBox(g, width * 0.36, Math.min(3, height * 0.35), 0.18, 0x1a1f2a, 0, Math.min(1.7, height * 0.2), depth / 2 + 0.1);
  return g;
}

function buildHotelLocal(width: number, height: number, depth: number): THREE.Group {
  const g = new THREE.Group();
  const body = mat(0xe4e8ef);
  const glass = mat(0x4a7fa8, 80);
  addBox(g, width, height, depth, body, 0, height / 2, 0);
  const floors = Math.max(3, Math.floor(height / 3.2));
  for (let f = 1; f < floors; f++) {
    addBox(g, width * 0.9, 1.25, depth + 0.12, glass, 0, f * (height / floors) + 0.4, 0);
  }
  addBox(g, width + 1.4, 0.6, depth + 1.4, 0x2b3342, 0, height + 0.3, 0);
  addBox(g, width * 0.36, 1.6, depth * 0.36, 0x2b3342, 0, height + 1.4, 0);
  return g;
}

function buildTreeLocal(width: number, height: number): THREE.Group {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.46, height * 0.45, 5), mat(0x50351f));
  trunk.position.y = height * 0.225;
  g.add(trunk);
  const canopy = new THREE.Mesh(
    new THREE.ConeGeometry(Math.max(1.4, width * 0.46), height * 0.68, 7),
    mat(0x2f6b34),
  );
  canopy.position.y = height * 0.64;
  g.add(canopy);
  return g;
}

function buildAdboardLocal(width: number, height: number): THREE.Group {
  const g = new THREE.Group();
  const boardY = height * 0.68;
  const boardH = height * 0.52;
  addBox(g, width, boardH, 0.24, 0xf2f4f8, 0, boardY, 0);
  addBox(g, width * 0.82, boardH * 0.56, 0.28, 0xe63b2e, 0, boardY, 0.02);
  for (const x of [-width * 0.36, width * 0.36]) {
    addBox(g, 0.18, height * 0.5, 0.18, 0x5b6577, x, height * 0.25, 0);
  }
  return g;
}

function buildMarshalLocal(width: number, height: number): THREE.Group {
  const g = new THREE.Group();
  const hutW = width * 0.62;
  addBox(g, hutW, height * 0.45, hutW, 0xd9dee8, 0, height * 0.225, 0);
  addBox(g, hutW * 1.25, height * 0.06, hutW * 1.25, 0x2b3342, 0, height * 0.48, 0);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, height * 0.9, 4), mat(0xb9c2d0));
  pole.position.set(width * 0.32, height * 0.45, 0);
  g.add(pole);
  const flag = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.4, height * 0.2),
    new THREE.MeshBasicMaterial({ color: 0xffd447, side: THREE.DoubleSide }),
  );
  flag.position.set(width * 0.52, height * 0.82, 0);
  g.add(flag);
  return g;
}

function buildWaterLocal(width: number, length: number): THREE.Group {
  const g = new THREE.Group();
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(0.5, 28),
    new THREE.MeshPhongMaterial({
      color: 0x2a8fd8,
      shininess: 120,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
    }),
  );
  water.rotation.x = -Math.PI / 2;
  water.scale.set(width, length, 1);
  water.position.y = 0.08;
  g.add(water);
  const rim = new THREE.Mesh(
    new THREE.RingGeometry(0.49, 0.54, 28),
    new THREE.MeshBasicMaterial({ color: 0x8fa5bd, side: THREE.DoubleSide }),
  );
  rim.rotation.x = -Math.PI / 2;
  rim.scale.set(width, length, 1);
  rim.position.y = 0.06;
  g.add(rim);
  return g;
}

/** Build a point object at the origin (ground at y = 0). */
export function buildPointObjectLocal(obj: TrackObject): THREE.Group {
  switch (obj.type) {
    case 'grandstand':
      return buildGrandstandLocal(obj.length, obj.width, obj.height);
    case 'building':
      return buildBuildingLocal(obj.width, obj.height, obj.length);
    case 'hotel':
      return buildHotelLocal(obj.width, obj.height, obj.length);
    case 'tree':
      return buildTreeLocal(obj.width, obj.height);
    case 'adboard':
      return buildAdboardLocal(obj.width, obj.height);
    case 'marshal':
      return buildMarshalLocal(obj.width, obj.height);
    case 'water':
      return buildWaterLocal(obj.width, obj.length);
    case 'tunnel':
    case 'bridge':
      return buildPointObjectLocal({ ...obj, type: 'building' });
    default:
      return new THREE.Group();
  }
}

function spanSampleList(path: TrackPath, obj: TrackObject): PathSample[] {
  const span = obj.span!;
  const L = path.length;
  const from = wrapDist(span.from, L);
  const to = wrapDist(span.to, L);
  let spanLen = to - from;
  if (spanLen <= 0) spanLen += L;
  const step = Math.max(1, Math.round(4 / Math.max(0.1, path.spacing)));
  const startIdx = Math.round(from / path.spacing) % path.count;
  const count = Math.max(2, Math.ceil(spanLen / path.spacing / step) + 1);
  const samples: PathSample[] = [];
  for (let k = 0; k < count; k++) samples.push(path.sample(startIdx + k * step));
  return samples;
}

function spanStrip(
  samples: PathSample[],
  lateral: number,
  width: number,
  yAt: (s: PathSample) => number,
  mat: THREE.Material,
): THREE.Mesh {
  const verts: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    const a = lateral - width / 2;
    const b = lateral + width / 2;
    const y = yAt(s);
    verts.push(s.pos.x + s.right.x * a, y, s.pos.z + s.right.z * a);
    verts.push(s.pos.x + s.right.x * b, y, s.pos.z + s.right.z * b);
  }
  for (let i = 0; i < samples.length - 1; i++) {
    const a0 = i * 2;
    const b0 = a0 + 1;
    const a1 = a0 + 2;
    const b1 = a0 + 3;
    idx.push(a0, b0, a1, b0, b1, a1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

function spanSideWall(
  samples: PathSample[],
  lateral: number,
  yBottom: (s: PathSample) => number,
  yTop: (s: PathSample) => number,
  mat: THREE.Material,
): THREE.Mesh {
  const verts: number[] = [];
  const idx: number[] = [];
  for (let i = 0; i < samples.length; i++) {
    const s = samples[i];
    const x = s.pos.x + s.right.x * lateral;
    const z = s.pos.z + s.right.z * lateral;
    verts.push(x, yBottom(s), z);
    verts.push(x, yTop(s), z);
  }
  for (let i = 0; i < samples.length - 1; i++) {
    const a0 = i * 2;
    const b0 = a0 + 1;
    const a1 = a0 + 2;
    const b1 = a0 + 3;
    idx.push(a0, b0, a1, b0, b1, a1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return new THREE.Mesh(geo, mat);
}

function buildTunnelSpan(obj: TrackObject, path: TrackPath): THREE.Group {
  const g = new THREE.Group();
  const span = obj.span!;
  const samples = spanSampleList(path, obj);
  const wallMat = mat(0x8a929f, 5, true);
  const roofMat = mat(0x2b3342, 10, true);
  const concrete = mat(0xb7c0cc);
  const lateral = span.lateral;
  const half = obj.width / 2;
  const height = Math.max(2.5, obj.height);
  const baseY = (s: PathSample) => Math.min(GROUND_Y, s.pos.y - 0.2);
  const topY = (s: PathSample) => s.pos.y + height;
  g.add(spanSideWall(samples, lateral - half, baseY, topY, wallMat));
  g.add(spanSideWall(samples, lateral + half, baseY, topY, wallMat));
  g.add(spanStrip(samples, lateral, obj.width + 0.6, topY, roofMat));
  // structural portal ribs at both ends and every ~18 m
  for (let i = 0; i < samples.length; i += Math.max(1, Math.floor(18 / Math.max(1, path.spacing * 2)))) {
    const s = samples[i];
    const yaw = Math.atan2(s.tangent.x, s.tangent.z);
    const top = s.pos.y + height;
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.7, top - GROUND_Y, 0.9), concrete);
      post.position.set(
        s.pos.x + s.right.x * (lateral + side * (half + 0.2)),
        (top + GROUND_Y) / 2,
        s.pos.z + s.right.z * (lateral + side * (half + 0.2)),
      );
      post.rotation.y = yaw;
      g.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(obj.width + 1.1, 0.7, 0.9), concrete);
    beam.position.set(
      s.pos.x + s.right.x * lateral,
      top + 0.15,
      s.pos.z + s.right.z * lateral,
    );
    beam.rotation.y = yaw;
    g.add(beam);
  }
  return g;
}

function buildBridgeSpan(obj: TrackObject, path: TrackPath): THREE.Group {
  const g = new THREE.Group();
  const span = obj.span!;
  const samples = spanSampleList(path, obj);
  const lateral = span.lateral;
  const half = obj.width / 2;
  const deckMat = mat(0x8a929f, 12);
  const railMat = mat(0xd8342b);
  const pillarMat = mat(0xa8b0bd);
  const deckY = (s: PathSample) => s.pos.y + Math.max(3, obj.height);
  g.add(spanStrip(samples, lateral, obj.width, (s) => deckY(s) + 0.45, deckMat));
  g.add(spanStrip(samples, lateral, obj.width, (s) => deckY(s) - 0.45, deckMat));
  for (const side of [-1, 1]) {
    g.add(
      spanSideWall(
        samples,
        lateral + side * (half - 0.15),
        (s) => deckY(s) + 0.45,
        (s) => deckY(s) + 1.55,
        railMat,
      ),
    );
  }
  // support pillars down to the ground on both sides of the deck
  const step = Math.max(1, Math.round(22 / Math.max(1, path.spacing * 2)));
  for (let i = 0; i < samples.length; i += step) {
    const s = samples[i];
    const top = deckY(s) - 0.45;
    const h = Math.max(1, top - GROUND_Y);
    for (const side of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.4, h, 1.4), pillarMat);
      col.position.set(
        s.pos.x + s.right.x * (lateral + side * (half + 0.5)),
        GROUND_Y + h / 2,
        s.pos.z + s.right.z * (lateral + side * (half + 0.5)),
      );
      col.rotation.y = Math.atan2(s.tangent.x, s.tangent.z);
      g.add(col);
    }
  }
  return g;
}

function buildGrandstandSpan(obj: TrackObject, path: TrackPath): THREE.Group {
  const g = new THREE.Group();
  const span = obj.span!;
  const samples = spanSampleList(path, obj);
  const step = Math.max(1, Math.round(18 / Math.max(1, path.spacing * 2)));
  for (let i = 0; i < samples.length; i += step) {
    const s = samples[i];
    const sign = span.lateral >= 0 ? 1 : -1;
    const stand = buildGrandstandLocal(obj.length ? Math.min(obj.length, 24) : 20, obj.width, obj.height);
    const off = span.lateral + sign * (obj.width * 0.35);
    stand.position.set(
      s.pos.x + s.right.x * off,
      GROUND_Y,
      s.pos.z + s.right.z * off,
    );
    stand.rotation.y = Math.atan2(-s.right.x * sign, -s.right.z * sign);
    g.add(stand);
  }
  return g;
}

/**
 * Build a full scenery object group positioned in the world. Span objects use
 * the current circuit path so they follow the track direction and elevation.
 */
export function buildObjectGroup(obj: TrackObject, path?: TrackPath): THREE.Group {
  if (obj.span && (obj.type === 'tunnel' || obj.type === 'bridge' || obj.type === 'grandstand') && path) {
    if (obj.type === 'tunnel') return buildTunnelSpan(obj, path);
    if (obj.type === 'bridge') return buildBridgeSpan(obj, path);
    return buildGrandstandSpan(obj, path);
  }
  const g = buildPointObjectLocal(obj);
  g.position.set(obj.x, GROUND_Y + (obj.y ?? 0), obj.z);
  g.rotation.y = obj.rotY;
  g.scale.set(obj.sx || 1, obj.sy || 1, obj.sz || 1);
  return g;
}

export function disposeObject(root: THREE.Object3D): void {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const m = mesh.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(m)) m.forEach((x) => x.dispose());
    else m?.dispose();
  });
}

/** World placement of a point object's anchor. */
export function objectWorldPosition(obj: TrackObject, path?: TrackPath): THREE.Vector3 {
  if (obj.span && path) {
    const L = path.length;
    const from = wrapDist(obj.span.from, L);
    const idx = path.wrap(Math.round(from / path.spacing));
    const s = path.sample(idx);
    return new THREE.Vector3(
      s.pos.x + s.right.x * obj.span.lateral,
      s.pos.y,
      s.pos.z + s.right.z * obj.span.lateral,
    );
  }
  return new THREE.Vector3(obj.x, GROUND_Y + (obj.y ?? 0), obj.z);
}
