import * as THREE from 'three';
import { vi } from 'vitest';
import { CarPhysics } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import { AIDriver } from '../src/game/ai';
import { TrackPath } from '../src/track/path';
import type { TrackDef, TrackSettings } from '../src/types';

/** Deterministic PRNG (mulberry32) for reproducible simulation tests. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function useSeed(seed: number): () => void {
  const rnd = seeded(seed);
  const spy = vi.spyOn(Math, 'random').mockImplementation(rnd);
  return () => spy.mockRestore();
}

export interface MemoryStorage {
  data: Map<string, string>;
  failWrites: boolean;
}

/** Minimal localStorage implementation for storage/championship tests. */
export function installLocalStorage(): MemoryStorage {
  const state: MemoryStorage = { data: new Map(), failWrites: false };
  const storage = {
    getItem(key: string): string | null {
      return state.data.has(key) ? state.data.get(key)! : null;
    },
    setItem(key: string, value: string): void {
      if (state.failWrites) throw new Error('QuotaExceededError');
      state.data.set(key, String(value));
    },
    removeItem(key: string): void {
      state.data.delete(key);
    },
    clear(): void {
      state.data.clear();
    },
    key(i: number): string | null {
      return Array.from(state.data.keys())[i] ?? null;
    },
    get length(): number {
      return state.data.size;
    },
  };
  Object.defineProperty(globalThis, 'localStorage', {
    value: storage,
    configurable: true,
    writable: true,
  });
  return state;
}

export function makePath(def: TrackDef, settings: Partial<TrackSettings> = {}): TrackPath {
  const s: TrackSettings = {
    width: 18,
    kerb: 'redwhite',
    laps: 3,
    theme: 'daylight',
    tyre: 'medium',
    ...settings,
  };
  return new TrackPath(def.points, s.width / 2, def.elevation, 2, def.banking, def.elevationProfile);
}

/** Deterministic straight loop used by the custom track tests. */
export function ovalPoints(n = 80, rx = 180, rz = 110): Array<{ x: number; z: number }> {
  const pts: Array<{ x: number; z: number }> = [];
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2;
    pts.push({ x: Math.cos(th) * rx, z: Math.sin(th) * (rz + Math.sin(th * 2) * 20) });
  }
  return pts;
}

export interface SimCar {
  phys: CarPhysics;
  ai: AIDriver;
  index: number;
  progress: number;
  lateral: number;
  offTrack: boolean;
}

export function simulate(
  path: TrackPath,
  def: TrackDef,
  carCount: number,
  seconds: number,
  seed = 7,
): { cars: SimCar[]; nan: boolean; maxOffTrack: number; completedLaps: number } {
  const restore = useSeed(seed);
  try {
    const resolver = makeSurfaceResolver(path, 'daylight', null);
    const cars: SimCar[] = [];
    for (let i = 0; i < carCount; i++) {
      const s = path.sample(Math.floor((i / carCount) * path.count));
      const phys = new CarPhysics(88 + i, 28);
      phys.reset(s.pos.clone(), Math.atan2(s.tangent.x, s.tangent.z));
      const ai = new AIDriver(0.7 + i * 0.04, i, 0);
      cars.push({ phys, ai, index: 0, progress: 0, lateral: 0, offTrack: false });
    }
    let nan = false;
    let maxOffTrack = 0;
    let completedLaps = 0;
    const dt = 1 / 120;
    let t = 0;
    while (t < seconds) {
      for (const c of cars) {
        const surf = resolver.resolve(c.phys.pos, -1);
        if (!Number.isFinite(surf.index)) nan = true;
        const prevIndex = c.index;
        c.index = surf.index;
        if (t > dt && c.index < prevIndex - path.count / 2) completedLaps++;
        c.lateral = surf.lateral;
        c.progress = c.index / path.count;
        const world = {
          path,
          phys: c.phys,
          index: surf.index,
          lateral: surf.lateral,
          progress: c.index / path.count,
          playerProgress: 0,
          cars: cars
            .filter((o) => o !== c)
            .map((o) => ({
              progress: o.index / path.count,
              lateral: o.lateral,
              speed: o.phys.speed,
            })),
          grip: 1,
          pit: null,
          launch: t < 2,
          speedLimit: 1e9,
          noOvertake: false,
        };
        const drive = c.ai.update(world, 'pro', dt);
        const ev = c.phys.step(drive, surf, dt);
        if (
          !Number.isFinite(c.phys.pos.x) ||
          !Number.isFinite(c.phys.pos.z) ||
          !Number.isFinite(c.phys.speed) ||
          !Number.isFinite(c.phys.yaw)
        ) {
          nan = true;
        }
        c.offTrack = ev.offTrack;
        if (ev.offTrack) maxOffTrack++;
      }
      t += dt;
    }
    return { cars, nan, maxOffTrack, completedLaps };
  } finally {
    restore();
  }
}


/** A faster car chasing a slower one in the same lane. */
export function trafficInputs(
  path: TrackPath,
  opts: {
    leadLat: number;
    leadSpeed: number;
    leadGapMetres: number;
    noOvertake: boolean;
    seed?: number;
  },
): { steer: number; throttle: number; brake: number } {
  const restore = useSeed(opts.seed ?? 1);
  try {
    const start = path.sample(50);
    const phys = new CarPhysics(96, 32);
    phys.reset(new THREE.Vector3(start.pos.x, start.pos.y, start.pos.z), Math.atan2(start.tangent.x, start.tangent.z));
    phys.speed = 42;
    phys.vel.set(Math.sin(phys.yaw) * 42, 0, Math.cos(phys.yaw) * 42);
    const ai = new AIDriver(0.8, opts.seed ?? 1, 0);
    const progress = 50 / path.count;
    const leadProgress = progress + opts.leadGapMetres / path.length;
    const drive = ai.update(
      {
        path,
        phys,
        index: 50,
        lateral: 0,
        progress,
        playerProgress: progress,
        cars: [{ progress: leadProgress, lateral: opts.leadLat, speed: opts.leadSpeed }],
        grip: 1,
        pit: null,
        launch: false,
        speedLimit: 1e9,
        noOvertake: opts.noOvertake,
      },
      'pro',
      1 / 60,
    );
    return { steer: drive.steer, throttle: drive.throttle, brake: drive.brake };
  } finally {
    restore();
  }
}
