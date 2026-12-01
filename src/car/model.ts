import * as THREE from 'three';
import type { LiveryConfig } from '../types';
import { liveryTexture, numberTexture } from '../core/textures';

export interface CarVisual {
  group: THREE.Group;
  frontSteer: THREE.Group[];
  wheelSpins: THREE.Group[];
  setLivery: (l: LiveryConfig) => void;
  setGhost: (on: boolean) => void;
  wheelRadius: number;
  dispose: () => void;
}

const WHEEL_R_FRONT = 0.35;
const WHEEL_R_REAR = 0.41;

export function createCarVisual(livery: LiveryConfig): CarVisual {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  let liveryMap = liveryTexture(livery);
  const bodyMat = new THREE.MeshPhongMaterial({
    map: liveryMap,
    flatShading: true,
    shininess: 60,
    specular: 0x555566,
  });
  const secondaryMat = new THREE.MeshPhongMaterial({ color: livery.secondary, flatShading: true });
  const accentMat = new THREE.MeshPhongMaterial({
    color: livery.accent,
    flatShading: true,
    emissive: new THREE.Color(livery.accent).multiplyScalar(0.18),
  });
  const darkMat = new THREE.MeshPhongMaterial({ color: 0x14141a, flatShading: true });
  const carbonMat = new THREE.MeshPhongMaterial({ color: 0x23232c, flatShading: true, shininess: 40 });
  const tireMat = new THREE.MeshPhongMaterial({ color: 0x141418, flatShading: true, shininess: 8 });
  const rimMat = new THREE.MeshPhongMaterial({
    color: livery.accent,
    flatShading: true,
    emissive: new THREE.Color(livery.accent).multiplyScalar(0.25),
  });
  const helmetMat = new THREE.MeshPhongMaterial({ color: 0xf0f0f5, flatShading: true });
  const visorMat = new THREE.MeshPhongMaterial({ color: 0x1b2430, flatShading: true, shininess: 100 });
  const allMats: THREE.Material[] = [bodyMat, secondaryMat, accentMat, darkMat, carbonMat, tireMat, rimMat, helmetMat, visorMat];
  const ownedGeos: THREE.BufferGeometry[] = [];

  const add = (
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    pos: [number, number, number],
    rot?: [number, number, number],
  ): THREE.Mesh => {
    ownedGeos.push(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    if (rot) mesh.rotation.set(...rot);
    body.add(mesh);
    return mesh;
  };

  // floor / plank
  add(new THREE.BoxGeometry(1.55, 0.1, 4.4), carbonMat, [0, 0.3, -0.1]);
  // monocoque + nose
  add(new THREE.BoxGeometry(0.95, 0.42, 2.4), bodyMat, [0, 0.57, 0.2]);
  add(new THREE.BoxGeometry(0.5, 0.28, 1.55), bodyMat, [0, 0.55, 1.85]);
  add(new THREE.ConeGeometry(0.24, 0.62, 4), secondaryMat, [0, 0.52, 2.72], [Math.PI / 2, Math.PI / 4, 0]);
  // front wing
  add(new THREE.BoxGeometry(2.0, 0.06, 0.52), carbonMat, [0, 0.24, 2.3]);
  add(new THREE.BoxGeometry(1.78, 0.05, 0.28), accentMat, [0, 0.33, 2.52]);
  add(new THREE.BoxGeometry(0.06, 0.32, 0.66), accentMat, [0.97, 0.28, 2.4]);
  add(new THREE.BoxGeometry(0.06, 0.32, 0.66), accentMat, [-0.97, 0.28, 2.4]);
  // sidepods
  add(new THREE.BoxGeometry(0.46, 0.4, 1.6), bodyMat, [0.63, 0.55, -0.1]);
  add(new THREE.BoxGeometry(0.46, 0.4, 1.6), bodyMat, [-0.63, 0.55, -0.1]);
  add(new THREE.BoxGeometry(0.4, 0.28, 0.16), darkMat, [0.63, 0.6, 0.72]);
  add(new THREE.BoxGeometry(0.4, 0.28, 0.16), darkMat, [-0.63, 0.6, 0.72]);
  // engine cover + airbox + fin
  add(new THREE.BoxGeometry(0.56, 0.5, 1.6), bodyMat, [0, 0.74, -0.95]);
  add(new THREE.BoxGeometry(0.4, 0.3, 0.44), darkMat, [0, 1.02, -0.36]);
  add(new THREE.BoxGeometry(0.06, 0.34, 1.05), accentMat, [0, 1.06, -1.35]);
  // halo
  const halo = new THREE.TorusGeometry(0.38, 0.05, 4, 10, Math.PI * 1.4);
  add(halo, carbonMat, [0, 1.02, 0.12], [-Math.PI / 2, 0, 0.5]);
  add(new THREE.BoxGeometry(0.07, 0.34, 0.07), carbonMat, [0, 0.86, 0.58]);
  // cockpit + helmet
  add(new THREE.BoxGeometry(0.6, 0.18, 0.55), darkMat, [0, 0.82, 0.28]);
  add(new THREE.SphereGeometry(0.235, 8, 5), helmetMat, [0, 0.94, 0.3]);
  add(new THREE.BoxGeometry(0.28, 0.08, 0.14), visorMat, [0, 0.96, 0.49]);
  // rear wing
  add(new THREE.BoxGeometry(1.42, 0.06, 0.44), secondaryMat, [0, 1.18, -2.0]);
  add(new THREE.BoxGeometry(1.3, 0.05, 0.26), accentMat, [0, 1.3, -1.98]);
  add(new THREE.BoxGeometry(0.05, 0.52, 0.56), bodyMat, [0.72, 1.05, -2.0]);
  add(new THREE.BoxGeometry(0.05, 0.52, 0.56), bodyMat, [-0.72, 1.05, -2.0]);
  add(new THREE.BoxGeometry(1.05, 0.05, 0.24), carbonMat, [0, 0.66, -2.06]);
  add(new THREE.BoxGeometry(1.15, 0.18, 0.4), darkMat, [0, 0.32, -2.24]);
  // mirrors
  add(new THREE.BoxGeometry(0.12, 0.06, 0.06), accentMat, [0.34, 0.94, 0.62]);
  add(new THREE.BoxGeometry(0.12, 0.06, 0.06), accentMat, [-0.34, 0.94, 0.62]);

  // number plates on the engine cover sides
  let numberMap = numberTexture(livery.number);
  const numMat = new THREE.MeshBasicMaterial({ map: numberMap, transparent: true, depthWrite: false });
  allMats.push(numMat);
  const numGeo = new THREE.PlaneGeometry(0.34, 0.34);
  ownedGeos.push(numGeo);
  for (const sign of [1, -1]) {
    const plane = new THREE.Mesh(numGeo, numMat);
    plane.position.set(sign * 0.285, 0.82, -0.9);
    plane.rotation.y = sign * Math.PI * 0.5;
    body.add(plane);
  }

  // wheels
  const frontSteer: THREE.Group[] = [];
  const wheelSpins: THREE.Group[] = [];
  const mkWheel = (x: number, z: number, r: number, w: number, front: boolean) => {
    const steer = new THREE.Group();
    steer.position.set(x, r, z);
    root.add(steer);
    const spin = new THREE.Group();
    steer.add(spin);
    const tireGeo = new THREE.CylinderGeometry(r, r, w, 10);
    ownedGeos.push(tireGeo);
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.rotation.z = Math.PI / 2;
    spin.add(tire);
    const rimGeo = new THREE.CylinderGeometry(r * 0.56, r * 0.56, w + 0.02, 8);
    ownedGeos.push(rimGeo);
    const rim = new THREE.Mesh(rimGeo, rimMat);
    rim.rotation.z = Math.PI / 2;
    spin.add(rim);
    if (front) frontSteer.push(steer);
    wheelSpins.push(spin);
  };
  mkWheel(0.88, 1.55, WHEEL_R_FRONT, 0.32, true);
  mkWheel(-0.88, 1.55, WHEEL_R_FRONT, 0.32, true);
  mkWheel(0.9, -1.6, WHEEL_R_REAR, 0.44, false);
  mkWheel(-0.9, -1.6, WHEEL_R_REAR, 0.44, false);

  // suspension arms
  for (const sign of [1, -1]) {
    add(new THREE.BoxGeometry(0.4, 0.04, 0.04), carbonMat, [sign * 0.66, 0.42, 1.55], [0, 0, sign * 0.2]);
    add(new THREE.BoxGeometry(0.4, 0.04, 0.04), carbonMat, [sign * 0.66, 0.42, -1.6], [0, 0, sign * 0.2]);
  }

  // fake blob shadow
  const shadowTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d')!;
    const grad = g.createRadialGradient(16, 16, 2, 16, 16, 16);
    grad.addColorStop(0, 'rgba(0,0,0,0.55)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 32, 32);
    const tex = new THREE.CanvasTexture(c);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    return tex;
  })();
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
  });
  const shadowGeo = new THREE.PlaneGeometry(3.2, 6.2);
  ownedGeos.push(shadowGeo);
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.03;
  root.add(shadow);

  const setLivery = (l: LiveryConfig) => {
    liveryMap.dispose();
    liveryMap = liveryTexture(l);
    bodyMat.map = liveryMap;
    bodyMat.needsUpdate = true;
    secondaryMat.color.set(l.secondary);
    accentMat.color.set(l.accent);
    accentMat.emissive.set(l.accent).multiplyScalar(0.18);
    rimMat.color.set(l.accent);
    rimMat.emissive.set(l.accent).multiplyScalar(0.25);
    numberMap.dispose();
    numberMap = numberTexture(l.number);
    numMat.map = numberMap;
    numMat.needsUpdate = true;
  };

  const setGhost = (on: boolean) => {
    for (const m of allMats) {
      m.transparent = on;
      m.opacity = on ? 0.35 : 1;
      m.depthWrite = !on;
      m.needsUpdate = true;
    }
    shadow.visible = !on;
  };

  return {
    group: root,
    frontSteer,
    wheelSpins,
    setLivery,
    setGhost,
    wheelRadius: WHEEL_R_FRONT,
    dispose() {
      for (const g of ownedGeos) g.dispose();
      for (const m of allMats) m.dispose();
      bodyMat.map?.dispose();
      numMat.map?.dispose();
      numMat.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
    },
  };
}
