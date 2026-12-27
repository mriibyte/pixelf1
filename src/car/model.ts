import * as THREE from 'three';
import type { LiveryConfig } from '../types';
import { liveryTexture, numberTexture, makeCanvas, toTexture } from '../core/textures';
import { PAL, shade } from '../art/palette';
import { TYRES, type TyreCompound } from './tyres';

export interface CarVisual {
  group: THREE.Group;
  frontSteer: THREE.Group[];
  wheelSpins: THREE.Group[];
  setLivery: (l: LiveryConfig) => void;
  setGhost: (on: boolean) => void;
  setTyre: (compound: TyreCompound) => void;
  setBrake: (on: boolean) => void;
  wheelRadius: number;
  dispose: () => void;
}

const WHEEL_R_FRONT = 0.35;
const WHEEL_R_REAR = 0.41;

/** Material buckets let each car draw its body in a few merged meshes. */
interface Part {
  geo: THREE.BufferGeometry;
  pos: [number, number, number];
  rot?: [number, number, number];
}

function mergeParts(parts: Part[]): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const matrix = new THREE.Matrix4();
  const quat = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3(1, 1, 1);
  for (const part of parts) {
    const source = part.geo.index ? part.geo.toNonIndexed() : part.geo;
    euler.set(part.rot?.[0] ?? 0, part.rot?.[1] ?? 0, part.rot?.[2] ?? 0);
    quat.setFromEuler(euler);
    p.set(...part.pos);
    matrix.compose(p, quat, s);
    const g = source.clone();
    g.applyMatrix4(matrix);
    const pos = g.getAttribute('position');
    const norm = g.getAttribute('normal');
    const uv = g.getAttribute('uv');
    for (let i = 0; i < pos.count; i++) {
      positions.push(pos.getX(i), pos.getY(i), pos.getZ(i));
      if (norm) normals.push(norm.getX(i), norm.getY(i), norm.getZ(i));
      if (uv) uvs.push(uv.getX(i), uv.getY(i));
    }
    g.dispose();
    if (source !== part.geo) source.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  if (normals.length) out.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  if (uvs.length) out.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return out;
}

/** Flat-shaded body loft along +z (front) with a chamfered top edge. */
function bodyLoft(
  sections: Array<{ z: number; w: number; y0: number; y1: number }>,
): THREE.BufferGeometry {
  const zMin = sections[0].z;
  const zMax = sections[sections.length - 1].z;
  const ring = (s: { z: number; w: number; y0: number; y1: number }) => {
    const h = s.y1 - s.y0;
    return [
      [-s.w, s.y0],
      [s.w, s.y0],
      [s.w, s.y1 - h * 0.22],
      [s.w * 0.72, s.y1],
      [-s.w * 0.72, s.y1],
      [-s.w, s.y1 - h * 0.22],
    ] as Array<[number, number]>;
  };
  const pos: number[] = [];
  const uv: number[] = [];
  const push = (x: number, y: number, z: number, u: number, v: number) => {
    pos.push(x, y, z);
    uv.push(u, v);
  };
  for (let i = 0; i < sections.length - 1; i++) {
    const a = sections[i];
    const b = sections[i + 1];
    const ra = ring(a);
    const rb = ring(b);
    for (let k = 0; k < 6; k++) {
      const k2 = (k + 1) % 6;
      const u0 = k / 6;
      const u1 = (k + 1) / 6;
      const v0 = (a.z - zMin) / (zMax - zMin);
      const v1 = (b.z - zMin) / (zMax - zMin);
      push(ra[k][0], ra[k][1], a.z, u0, v0);
      push(rb[k][0], rb[k][1], b.z, u0, v1);
      push(rb[k2][0], rb[k2][1], b.z, u1, v1);
      push(ra[k][0], ra[k][1], a.z, u0, v0);
      push(rb[k2][0], rb[k2][1], b.z, u1, v1);
      push(ra[k2][0], ra[k2][1], a.z, u1, v0);
    }
  }
  // close the nose and tail with flat caps
  for (const [s, flip] of [[sections[0], true], [sections[sections.length - 1], false]] as const) {
    const r = ring(s);
    for (let k = 1; k < 5; k++) {
      if (flip) {
        push(r[0][0], r[0][1], s.z, 0.5, 0.5);
        push(r[k + 1][0], r[k + 1][1], s.z, 0.5, 0.5);
        push(r[k][0], r[k][1], s.z, 0.5, 0.5);
      } else {
        push(r[0][0], r[0][1], s.z, 0.5, 0.5);
        push(r[k][0], r[k][1], s.z, 0.5, 0.5);
        push(r[k + 1][0], r[k + 1][1], s.z, 0.5, 0.5);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
}

function shadowTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 32);
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, 64, 32);
  // two hard ellipse layers: soft without a glow gradient
  g.fillStyle = 'rgba(11,13,19,0.30)';
  g.beginPath();
  g.ellipse(32, 16, 30, 14, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(11,13,19,0.42)';
  g.beginPath();
  g.ellipse(32, 17, 22, 9, 0, 0, Math.PI * 2);
  g.fill();
  return toTexture(c, false, false);
}

function luminance(hex: string): number {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function createCarVisual(livery: LiveryConfig): CarVisual {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  let liveryMap = liveryTexture(livery);
  const bodyMat = new THREE.MeshPhongMaterial({
    map: liveryMap,
    flatShading: true,
    shininess: 32,
    specular: new THREE.Color(PAL.INK),
  });
  const secondaryMat = new THREE.MeshPhongMaterial({
    color: livery.secondary,
    flatShading: true,
    shininess: 26,
    specular: new THREE.Color(PAL.INK),
  });
  const accentMat = new THREE.MeshPhongMaterial({
    color: livery.accent,
    flatShading: true,
    shininess: 30,
    specular: new THREE.Color(PAL.INK),
  });
  const darkMat = new THREE.MeshPhongMaterial({ color: PAL.CHARCOAL, flatShading: true });
  const carbonMat = new THREE.MeshPhongMaterial({
    color: PAL.SLATE,
    flatShading: true,
    shininess: 18,
    specular: new THREE.Color(PAL.INK),
  });
  const tireMat = new THREE.MeshPhongMaterial({
    color: PAL.CHARCOAL,
    flatShading: true,
    shininess: 6,
    specular: new THREE.Color(PAL.INK),
  });
  const rimMat = new THREE.MeshPhongMaterial({
    color: livery.accent,
    flatShading: true,
    shininess: 22,
    specular: new THREE.Color(PAL.INK),
  });
  const compoundMat = new THREE.MeshPhongMaterial({
    color: TYRES.medium.color,
    flatShading: true,
    shininess: 8,
  });
  const helmetMat = new THREE.MeshPhongMaterial({ color: PAL.PAPER, flatShading: true });
  const helmetStripeMat = new THREE.MeshPhongMaterial({ color: livery.accent, flatShading: true });
  const visorMat = new THREE.MeshPhongMaterial({
    color: PAL.INK,
    flatShading: true,
    shininess: 60,
    specular: new THREE.Color(PAL.FOG),
  });
  const brakeMat = new THREE.MeshBasicMaterial({ color: PAL.CHARCOAL });
  let numberColor = luminance(livery.primary) > 0.55 ? PAL.INK : PAL.PAPER;
  let numberMap = numberTexture(livery.number, numberColor);
  const numMat = new THREE.MeshBasicMaterial({ map: numberMap, transparent: true, depthWrite: false });

  const allMats: THREE.Material[] = [
    bodyMat, secondaryMat, accentMat, darkMat, carbonMat, tireMat, rimMat,
    compoundMat, helmetMat, helmetStripeMat, visorMat, brakeMat, numMat,
  ];
  const ownedGeos: THREE.BufferGeometry[] = [];
  const ownedMaps: THREE.CanvasTexture[] = [liveryMap, numberMap];
  const buckets = new Map<THREE.Material, Part[]>();
  const add = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos: [number, number, number],
    rot?: [number, number, number],
  ): void => {
    const list = buckets.get(mat) ?? [];
    list.push({ geo, pos, rot });
    buckets.set(mat, list);
  };
  const box = (
    w: number, h: number, d: number,
    mat: THREE.Material,
    pos: [number, number, number],
    rot?: [number, number, number],
  ): void => add(new THREE.BoxGeometry(w, h, d), mat, pos, rot);

  // ---- floor, monocoque, nose and engine cover -------------------------
  box(1.62, 0.07, 4.5, carbonMat, [0, 0.27, -0.05]);
  // side floor edges catch the light and widen the silhouette
  box(0.12, 0.045, 2.6, secondaryMat, [0.78, 0.31, -0.35]);
  box(0.12, 0.045, 2.6, secondaryMat, [-0.78, 0.31, -0.35]);
  add(
    bodyLoft([
      { z: -2.36, w: 0.38, y0: 0.42, y1: 0.72 },
      { z: -1.7, w: 0.52, y0: 0.34, y1: 0.96 },
      { z: -0.55, w: 0.57, y0: 0.32, y1: 0.99 },
      { z: 0.45, w: 0.48, y0: 0.32, y1: 0.84 },
      { z: 1.5, w: 0.30, y0: 0.32, y1: 0.64 },
      { z: 2.62, w: 0.14, y0: 0.30, y1: 0.46 },
    ]),
    bodyMat,
    [0, 0, 0],
  );
  // nose tip accent and front bulkhead
  box(0.22, 0.16, 0.32, secondaryMat, [0, 0.41, 2.56]);
  // diffuser / rear crash structure
  box(1.34, 0.16, 0.55, carbonMat, [0, 0.33, -2.24]);
  box(0.24, 0.3, 0.22, carbonMat, [0, 0.55, -2.42]);
  for (const x of [-0.46, -0.23, 0, 0.23, 0.46]) {
    box(0.04, 0.18, 0.46, darkMat, [x, 0.35, -2.38]);
  }

  // ---- sidepods with clear inlets and accent shoulder stripe ----------
  for (const sign of [1, -1]) {
    box(0.44, 0.36, 1.55, bodyMat, [sign * 0.66, 0.56, -0.05]);
    box(0.36, 0.25, 0.32, secondaryMat, [sign * 0.66, 0.53, 0.86]);
    box(0.30, 0.17, 0.1, darkMat, [sign * 0.66, 0.56, 1.03]);
    box(0.36, 0.07, 1.28, secondaryMat, [sign * 0.68, 0.76, -0.06]);
    box(0.04, 0.08, 1.2, accentMat, [sign * 0.885, 0.66, -0.1]);
    box(0.05, 0.28, 0.42, accentMat, [sign * 0.94, 0.36, 0.96]);
    // sidepod undercut
    box(0.3, 0.1, 1.0, darkMat, [sign * 0.54, 0.37, -0.2]);
  }

  // ---- airbox, engine fin, cockpit and driver --------------------------
  box(0.34, 0.32, 0.6, bodyMat, [0, 1.03, -0.43]);
  box(0.23, 0.19, 0.1, darkMat, [0, 1.06, -0.76]);
  box(0.22, 0.08, 0.4, secondaryMat, [0, 1.19, -0.43]);
  box(0.06, 0.4, 1.2, accentMat, [0, 1.05, -1.42]);
  box(0.26, 0.1, 0.8, secondaryMat, [0, 0.88, -1.02]);
  // cockpit opening and driver
  box(0.58, 0.12, 0.7, darkMat, [0, 0.83, 0.32]);
  box(0.46, 0.1, 0.26, carbonMat, [0, 0.9, 0.07]);
  const helmet = new THREE.SphereGeometry(0.245, 8, 6);
  add(helmet, helmetMat, [0, 0.99, 0.35]);
  box(0.2, 0.13, 0.2, helmetStripeMat, [0, 1.07, 0.29]);
  box(0.3, 0.1, 0.12, visorMat, [0, 1.01, 0.54]);
  box(0.36, 0.1, 0.16, darkMat, [0, 0.84, 0.58]);

  // ---- halo: a clear carbon hoop with a centre pillar ------------------
  const halo = new THREE.TorusGeometry(0.41, 0.052, 5, 12, Math.PI * 1.34);
  add(halo, carbonMat, [0, 1.03, 0.22], [-Math.PI / 2, 0, -0.52]);
  box(0.075, 0.34, 0.08, carbonMat, [0, 0.88, 0.63], [-0.16, 0, 0]);
  box(0.08, 0.08, 0.24, carbonMat, [-0.43, 1.0, 0.34]);
  box(0.08, 0.08, 0.24, carbonMat, [0.43, 1.0, 0.34]);

  // ---- mirrors ---------------------------------------------------------
  for (const sign of [1, -1]) {
    box(0.16, 0.075, 0.09, accentMat, [sign * 0.45, 0.97, 0.68]);
    box(0.12, 0.025, 0.025, carbonMat, [sign * 0.38, 0.95, 0.66]);
  }

  // ---- front wing ------------------------------------------------------
  box(2.08, 0.065, 0.62, secondaryMat, [0, 0.17, 2.44]);
  box(1.92, 0.055, 0.36, accentMat, [0, 0.26, 2.67], [-0.16, 0, 0]);
  box(0.08, 0.44, 0.9, accentMat, [1.03, 0.24, 2.5]);
  box(0.08, 0.44, 0.9, accentMat, [-1.03, 0.24, 2.5]);
  box(0.47, 0.045, 0.3, secondaryMat, [1.0, 0.42, 2.52]);
  box(0.47, 0.045, 0.3, secondaryMat, [-1.0, 0.42, 2.52]);
  box(0.06, 0.2, 0.44, carbonMat, [0.25, 0.28, 2.28]);
  box(0.06, 0.2, 0.44, carbonMat, [-0.25, 0.28, 2.28]);

  // ---- rear wing -------------------------------------------------------
  box(1.46, 0.07, 0.52, secondaryMat, [0, 1.16, -2.12]);
  box(1.34, 0.06, 0.32, accentMat, [0, 1.34, -2.2], [0.16, 0, 0]);
  box(0.07, 0.64, 0.74, accentMat, [0.77, 1.03, -2.12]);
  box(0.07, 0.64, 0.74, accentMat, [-0.77, 1.03, -2.12]);
  box(0.47, 0.04, 0.24, accentMat, [0.75, 1.2, -2.1]);
  box(0.47, 0.04, 0.24, accentMat, [-0.75, 1.2, -2.1]);
  box(0.055, 0.46, 0.34, carbonMat, [0.38, 0.94, -2.06]);
  box(0.055, 0.46, 0.34, carbonMat, [-0.38, 0.94, -2.06]);
  box(1.02, 0.05, 0.24, carbonMat, [0, 0.67, -2.27]);
  box(0.1, 0.12, 0.16, darkMat, [0, 1.25, -2.36]);

  // ---- brake light: wide rain light plus two endplate lamps ------------
  box(0.46, 0.11, 0.06, brakeMat, [0, 0.94, -2.5]);
  box(0.12, 0.08, 0.08, brakeMat, [0.8, 0.9, -2.47]);
  box(0.12, 0.08, 0.08, brakeMat, [-0.8, 0.9, -2.47]);

  // ---- suspension arms -------------------------------------------------
  for (const sign of [1, -1]) {
    box(0.42, 0.045, 0.045, carbonMat, [sign * 0.68, 0.39, 1.55]);
    box(0.42, 0.045, 0.045, carbonMat, [sign * 0.68, 0.46, 1.45]);
    box(0.44, 0.05, 0.05, carbonMat, [sign * 0.7, 0.43, -1.58]);
    box(0.44, 0.05, 0.05, carbonMat, [sign * 0.7, 0.52, -1.5]);
  }

  // ---- merge body parts by material -----------------------------------
  const bodyMats = new Set<THREE.Material>();
  for (const [mat, parts] of buckets) {
    const merged = mergeParts(parts);
    ownedGeos.push(merged);
    for (const part of parts) part.geo.dispose();
    const mesh = new THREE.Mesh(merged, mat);
    mesh.frustumCulled = true;
    body.add(mesh);
    bodyMats.add(mat);
  }

  // ---- number plates (both engine-cover sides and the nose) ------------
  const numGeo = new THREE.PlaneGeometry(0.4, 0.4);
  ownedGeos.push(numGeo);
  for (const sign of [1, -1]) {
    const plane = new THREE.Mesh(numGeo, numMat);
    plane.position.set(sign * 0.565, 0.86, -1.02);
    plane.rotation.y = sign * Math.PI * 0.5;
    body.add(plane);
  }
  const noseNum = new THREE.Mesh(numGeo, numMat);
  noseNum.position.set(0, 0.645, 1.72);
  noseNum.rotation.x = -Math.PI * 0.5;
  noseNum.scale.setScalar(0.72);
  body.add(noseNum);

  // ---- wheels: separate steer + spin groups, compound ring, rim --------
  const frontSteer: THREE.Group[] = [];
  const wheelSpins: THREE.Group[] = [];
  const mkWheel = (x: number, z: number, r: number, w: number, front: boolean) => {
    const steer = new THREE.Group();
    steer.position.set(x, r, z);
    root.add(steer);
    const spin = new THREE.Group();
    steer.add(spin);
    const tireGeo = new THREE.CylinderGeometry(r, r, w, 12);
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.rotation.z = Math.PI / 2;
    spin.add(tire);
    const rimGeo = new THREE.CylinderGeometry(r * 0.56, r * 0.56, w + 0.03, 8);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.z = Math.PI / 2;
    spin.add(rim);
    const hubGeo = new THREE.CylinderGeometry(r * 0.18, r * 0.18, w + 0.08, 6);
    const hub = new THREE.Mesh(hubGeo, darkMat);
    hub.rotation.z = Math.PI / 2;
    spin.add(hub);
    // compound ring on the outside face so the tyre choice reads at a glance
    const ringGeo = new THREE.TorusGeometry(r * 0.72, 0.04, 4, 12);
    const ring = new THREE.Mesh(ringGeo, compoundMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = Math.sign(x) * (w / 2 + 0.015);
    spin.add(ring);
    ownedGeos.push(tireGeo, rimGeo, hubGeo, ringGeo);
    if (front) frontSteer.push(steer);
    wheelSpins.push(spin);
  };
  mkWheel(0.88, 1.55, WHEEL_R_FRONT, 0.34, true);
  mkWheel(-0.88, 1.55, WHEEL_R_FRONT, 0.34, true);
  mkWheel(0.91, -1.6, WHEEL_R_REAR, 0.46, false);
  mkWheel(-0.91, -1.6, WHEEL_R_REAR, 0.46, false);

  // ---- blob shadow, always attached under the car ----------------------
  const shadowTex = shadowTexture();
  ownedMaps.push(shadowTex);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
  });
  const shadowGeo = new THREE.PlaneGeometry(3.2, 6.2);
  ownedGeos.push(shadowGeo);
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.035;
  shadow.renderOrder = 1;
  root.add(shadow);

  for (const mat of [shadowMat, ...allMats]) {
    if (!allMats.includes(mat)) allMats.push(mat);
  }

  let tyre: TyreCompound = 'medium';
  let braking = false;

  const setLivery = (l: LiveryConfig) => {
    liveryMap.dispose();
    liveryMap = liveryTexture(l);
    ownedMaps.push(liveryMap);
    bodyMat.map = liveryMap;
    bodyMat.needsUpdate = true;
    secondaryMat.color.set(l.secondary);
    accentMat.color.set(l.accent);
    rimMat.color.set(l.accent);
    helmetStripeMat.color.set(l.accent);
    numberColor = luminance(l.primary) > 0.55 ? PAL.INK : PAL.PAPER;
    numberMap.dispose();
    numberMap = numberTexture(l.number, numberColor);
    ownedMaps.push(numberMap);
    numMat.map = numberMap;
    numMat.needsUpdate = true;
  };

  const setGhost = (on: boolean) => {
    for (const m of allMats) {
      m.transparent = on;
      m.opacity = on ? 0.3 : 1;
      m.depthWrite = !on;
      m.needsUpdate = true;
    }
    shadow.visible = !on;
  };

  const setTyre = (compound: TyreCompound) => {
    if (compound === tyre) return;
    tyre = compound;
    compoundMat.color.set(TYRES[compound]?.color ?? PAL.KERB_YELLOW);
  };

  const setBrake = (on: boolean) => {
    if (on === braking) return;
    braking = on;
    brakeMat.color.set(on ? PAL.KERB_RED : PAL.CHARCOAL);
  };

  return {
    group: root,
    frontSteer,
    wheelSpins,
    setLivery,
    setGhost,
    setTyre,
    setBrake,
    wheelRadius: WHEEL_R_FRONT,
    dispose() {
      for (const g of ownedGeos) g.dispose();
      for (const m of ownedMaps) m.dispose();
      for (const m of allMats) m.dispose();
      for (const mat of bodyMats) mat.dispose();
      helmetStripeMat.dispose();
    },
  };
}
