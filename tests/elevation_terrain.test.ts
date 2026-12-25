import { describe, expect, it, vi, afterAll, beforeAll } from 'vitest';
import { PRESETS } from '../src/track/presets';
import { TrackPath } from '../src/track/path';
import { buildCircuit } from '../src/track/geometry';
import { THEMES } from '../src/core/environment';
import { DEFAULT_SETTINGS } from '../src/types';

const REAL_IDS = [
  'builtin-monza',
  'builtin-silverstone',
  'builtin-spa',
  'builtin-suzuka',
  'builtin-monaco',
  'builtin-bahrain',
  'builtin-interlagos',
  'builtin-singapore',
];

function pathFor(id: string): TrackPath {
  const def = PRESETS.find((p) => p.id === id)!;
  return new TrackPath(
    def.points,
    (def.width ?? 18) / 2,
    def.elevation,
    2,
    def.banking,
    def.elevationProfile,
  );
}

function atFraction(path: TrackPath, f: number): number {
  return path.sample(Math.floor((((f % 1) + 1) % 1) * path.count)).pos.y;
}

function installCanvasStub(): void {
  const context = () =>
    new Proxy(
      {},
      {
        get(_target, prop) {
          if (prop === 'measureText') return () => ({ width: 0 });
          if (prop === 'createLinearGradient' || prop === 'createRadialGradient') {
            return () => ({ addColorStop() {} });
          }
          if (prop === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
          if (prop === 'canvas') return undefined;
          return () => undefined;
        },
        set() {
          return true;
        },
      },
    ) as unknown as CanvasRenderingContext2D;
  const canvas = () => ({ width: 0, height: 0, style: {}, getContext: () => context() });
  vi.stubGlobal('document', {
    createElement: (tag: string) => (tag === 'canvas' ? canvas() : { style: {} }),
  });
}

beforeAll(() => installCanvasStub());
afterAll(() => vi.unstubAllGlobals());

describe('circuit elevation and terrain support', () => {
  it('keeps a continuous, jump-free elevation profile on all eight circuits', () => {
    for (const id of REAL_IDS) {
      const path = pathFor(id);
      let maxStep = 0;
      for (let i = 0; i < path.count; i++) {
        const step = Math.abs(path.sample(i + 1).pos.y - path.sample(i).pos.y);
        if (step > maxStep) maxStep = step;
      }
      // No vertical teleport: even Spa's steepest section is a continuous
      // gradient over one ~2.6 m sample, not a step discontinuity.
      expect(maxStep, `${id} vertical step`).toBeLessThan(0.75);
      // Start and finish heights connect smoothly across the seam.
      const seam = Math.abs(path.sample(0).pos.y - path.sample(path.count - 1).pos.y);
      expect(seam, `${id} seam`).toBeLessThan(0.75);
    }
  });

  it('supports every ground-level road sample with terrain just below the tarmac', () => {
    for (const id of REAL_IDS) {
      const path = pathFor(id);
      for (let i = 0; i < path.count; i++) {
        if (path.isBridgeRaised(i)) continue;
        const s = path.sample(i);
        const terrain = path.terrainY(s.pos.x, s.pos.z);
        const clearance = s.pos.y - terrain;
        // Terrain must not poke through the road and must not leave it floating.
        expect(clearance, `${id} sample ${i} blocked`).toBeGreaterThanOrEqual(0.05);
        expect(clearance, `${id} sample ${i} floating`).toBeLessThan(2.5);
      }
    }
  });

  it('keeps the lower deck of a flyover clear while raising only the upper deck', () => {
    const path = pathFor('builtin-suzuka');
    expect(path.bridges.length).toBeGreaterThan(0);
    for (const bridge of path.bridges) {
      const upper = path.sample(bridge.index);
      const lower = path.sample(bridge.lower);
      expect(upper.pos.y - lower.pos.y).toBeGreaterThan(5.5);
      const lowerTerrain = path.terrainY(lower.pos.x, lower.pos.z);
      expect(lower.pos.y - lowerTerrain).toBeGreaterThanOrEqual(0.05);
      expect(lower.pos.y - lowerTerrain).toBeLessThan(2.5);
    }
  });

  it('gives Spa Eau Rouge a real downhill dip and Raidillon a sustained climb', () => {
    const path = pathFor('builtin-spa');
    const laSource = atFraction(path, 0.1);
    const eauRouge = atFraction(path, 0.132);
    const raidillonTop = atFraction(path, 0.21);
    expect(laSource - eauRouge).toBeGreaterThan(10);
    expect(raidillonTop - eauRouge).toBeGreaterThan(25);
    // Sustained uphill through the Raidillon/Corniche sequence.
    const climb = [0.14, 0.155, 0.17, 0.185, 0.2, 0.21].map((f) => atFraction(path, f));
    for (let i = 1; i < climb.length; i++) {
      expect(climb[i], `Raidillon climb step ${i}`).toBeGreaterThan(climb[i - 1]);
    }
    // After Raidillon the profile transitions down through the middle sector.
    expect(atFraction(path, 0.39)).toBeLessThan(raidillonTop - 3);
    // Vehicle pitch follows the real gradient and flips when facing backwards.
    const climbIdx = Math.round(0.17 * path.count);
    const yaw = path.yawAt(climbIdx);
    expect(path.roadPitch(climbIdx, yaw)).toBeGreaterThan(0.01);
    expect(path.roadPitch(climbIdx, yaw + Math.PI)).toBeLessThan(-0.01);
  });

  it('keeps Singapore gradients small, Interlagos smooth and Monaco unchanged', () => {
    const singapore = pathFor('builtin-singapore');
    expect(Math.abs(singapore.slopeAt(0))).toBeLessThan(0.1);
    let singaporeMaxSlope = 0;
    for (let i = 0; i < singapore.count; i++) {
      singaporeMaxSlope = Math.max(singaporeMaxSlope, Math.abs(singapore.slopeAt(i)));
    }
    expect(singaporeMaxSlope).toBeLessThan(0.06);

    const interlagos = pathFor('builtin-interlagos');
    let interlagosMaxStep = 0;
    for (let i = 0; i < interlagos.count; i++) {
      interlagosMaxStep = Math.max(
        interlagosMaxStep,
        Math.abs(interlagos.sample(i + 1).pos.y - interlagos.sample(i).pos.y),
      );
    }
    expect(interlagosMaxStep).toBeLessThan(0.35);

    const monaco = pathFor('builtin-monaco');
    let min = Infinity;
    let max = -Infinity;
    for (const s of monaco.samples) {
      min = Math.min(min, s.pos.y);
      max = Math.max(max, s.pos.y);
    }
    expect(max - min).toBeCloseTo(9.5, 1);
  });

  it('builds a terrain mesh that matches the height field and supports the road', () => {
    for (const id of ['builtin-spa', 'builtin-suzuka', 'builtin-interlagos']) {
      const def = PRESETS.find((p) => p.id === id)!;
      const circuit = buildCircuit(def, { ...DEFAULT_SETTINGS, width: def.width ?? 14 }, THEMES.daylight);
      try {
        const terrain = circuit.group.getObjectByName('terrain') as
          | { geometry?: { getAttribute?: (name: string) => { count: number; getX?: (i: number) => number; getY?: (i: number) => number; getZ?: (i: number) => number } } }
          | undefined;
        expect(terrain, `${id} terrain mesh`).toBeDefined();
        const pos = terrain!.geometry!.getAttribute!('position');
        expect(pos.count).toBeGreaterThan(100);
        for (let i = 0; i < pos.count; i += Math.max(1, Math.floor(pos.count / 50))) {
          const x = pos.getX!(i);
          const y = pos.getY!(i);
          const z = pos.getZ!(i);
          expect(Math.abs(y - circuit.path.terrainY(x, z))).toBeLessThan(0.02);
        }
        // The road sits above the terrain everywhere except raised bridge decks.
        for (let i = 0; i < circuit.path.count; i += 7) {
          if (circuit.path.isBridgeRaised(i)) continue;
          const s = circuit.path.sample(i);
          expect(s.pos.y - circuit.path.terrainY(s.pos.x, s.pos.z)).toBeGreaterThan(0.05);
        }
      } finally {
        circuit.dispose();
      }
    }
  });
});
