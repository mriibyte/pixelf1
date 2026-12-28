import * as THREE from 'three';
import type { ThemeId } from '../types';
import { rainTexture } from './textures';
import { PAL } from '../art/palette';

const hex = (s: string): number => parseInt(s.slice(1), 16);

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  sky: number;
  fog: number;
  fogDensity: number;
  hemiSky: number;
  hemiGround: number;
  hemiIntensity: number;
  sunColor: number;
  sunIntensity: number;
  sunPos: [number, number, number];
  ambient: number;
  ambientIntensity: number;
  ground: 'grass' | 'sand';
  wet: boolean;
  grip: number;
  lights: boolean;
  rain: boolean;
  kerbGlow: number;
  sunDisc: number;
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  daylight: {
    id: 'daylight',
    name: 'Daylight GP',
    sky: hex(PAL.SKY_MID),
    fog: hex(PAL.SKY_LOW),
    fogDensity: 0.0016,
    hemiSky: hex(PAL.SKY_LOW),
    hemiGround: hex(PAL.GRASS_MID),
    hemiIntensity: 1.05,
    sunColor: hex(PAL.SUN_CREAM),
    sunIntensity: 2.1,
    sunPos: [180, 260, 120],
    ambient: hex(PAL.FOG),
    ambientIntensity: 0.5,
    ground: 'grass',
    wet: false,
    grip: 1,
    lights: false,
    rain: false,
    kerbGlow: 0,
    sunDisc: hex(PAL.SUN_CREAM),
  },
  sunset: {
    id: 'sunset',
    name: 'Sunset Desert',
    sky: 0xf08a4b,
    fog: 0xd97a52,
    fogDensity: 0.0021,
    hemiSky: 0xffb27a,
    hemiGround: 0x6a4326,
    hemiIntensity: 0.9,
    sunColor: 0xffc27a,
    sunIntensity: 2.3,
    sunPos: [-260, 110, -160],
    ambient: 0xa86a4a,
    ambientIntensity: 0.55,
    ground: 'sand',
    wet: false,
    grip: 1,
    lights: false,
    rain: false,
    kerbGlow: 0.05,
    sunDisc: 0xffd9a0,
  },
  night: {
    id: 'night',
    name: 'Night Street',
    sky: 0x090d1e,
    fog: 0x0d1428,
    fogDensity: 0.0032,
    hemiSky: 0x334a7a,
    hemiGround: 0x0a0e18,
    hemiIntensity: 0.7,
    sunColor: 0x9fb8ff,
    sunIntensity: 0.7,
    sunPos: [-120, 220, 90],
    ambient: 0x2a3a66,
    ambientIntensity: 0.6,
    ground: 'grass',
    wet: false,
    grip: 1,
    lights: true,
    rain: false,
    kerbGlow: 0.55,
    sunDisc: 0xdfe8ff,
  },
  wet: {
    id: 'wet',
    name: 'Wet Rain',
    sky: 0x5a6a7c,
    fog: 0x64748a,
    fogDensity: 0.0042,
    hemiSky: 0xa8bccf,
    hemiGround: 0x33404a,
    hemiIntensity: 1.0,
    sunColor: 0xd6e2ee,
    sunIntensity: 0.85,
    sunPos: [60, 180, 40],
    ambient: 0x7a8ea4,
    ambientIntensity: 0.7,
    ground: 'grass',
    wet: true,
    grip: 0.78,
    lights: false,
    rain: true,
    kerbGlow: 0.08,
    sunDisc: 0xcfdbe6,
  },
};

export interface RainSystem {
  object: THREE.Points;
  update: (dt: number, camera: THREE.Camera) => void;
  setIntensity: (intensity: number) => void;
  dispose: () => void;
}

export function createRain(): RainSystem {
  const count = 1400;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 90;
    positions[i * 3 + 1] = Math.random() * 45;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
    speeds[i] = 26 + Math.random() * 22;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    map: rainTexture(),
    color: hex(PAL.RAIN_LIGHT),
    size: 0.55,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
    alphaTest: 0.02,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  const base = new THREE.Vector3();

  return {
    object: points,
    setIntensity(intensity) {
      const value = Math.max(0, Math.min(1, intensity));
      mat.opacity = 0.62 * value;
      points.visible = value > 0.02;
    },
    update(dt, camera) {
      base.copy(camera.position);
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 1] -= speeds[i] * dt;
        positions[i * 3] += dt * 5;
        if (positions[i * 3 + 1] < -2) {
          positions[i * 3 + 1] = 42 + Math.random() * 12;
          positions[i * 3] = (Math.random() - 0.5) * 90;
          positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
        }
      }
      geo.attributes.position.needsUpdate = true;
      points.position.set(base.x, base.y - 12, base.z);
    },
    dispose() {
      geo.dispose();
      mat.map?.dispose();
      mat.dispose();
    },
  };
}

export function skyGradient(theme: ThemeConfig): THREE.Mesh {
  // Low-poly sky dome with a hard, banded gradient (APEX PIXELS: no smooth haze).
  const geo = new THREE.SphereGeometry(1200, 24, 10);
  const colors: number[] = [];
  const horizon = new THREE.Color(theme.fog);
  const zenith = new THREE.Color(theme.sky);
  const bands = 6;
  const pos = geo.attributes.position;
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 1200;
    const t = THREE.MathUtils.clamp(y * 0.5 + 0.55, 0, 1);
    const q = Math.min(1, Math.floor(t * bands) / (bands - 1));
    tmp.copy(horizon).lerp(zenith, q);
    colors.push(tmp.r, tmp.g, tmp.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const mat = new THREE.MeshBasicMaterial({
    vertexColors: true,
    side: THREE.BackSide,
    fog: false,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  // Hard-edged sun disc, fixed in the dome, not a bloom or gradient glow.
  const sun = new THREE.Mesh(
    new THREE.CircleGeometry(64, 10),
    new THREE.MeshBasicMaterial({ color: theme.sunDisc, fog: false, depthWrite: false }),
  );
  sun.position.set(0.42, 0.5, -0.76).normalize().multiplyScalar(1050);
  sun.lookAt(0, 0, 0);
  sun.renderOrder = -9;
  mesh.add(sun);
  return mesh;
}
