import type { Pt, TrackDef } from '../types';
import circuits from './circuits.json';

type Harmonic = [amplitude: number, frequency: number, phase: number];

function polarLoop(scale: number, harmonics: Harmonic[], n = 96): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const th = (i / n) * Math.PI * 2;
    let r = 1;
    for (const [amp, freq, phase] of harmonics) r += amp * Math.sin(freq * th + phase);
    pts.push({ x: Math.cos(th) * r * scale, z: Math.sin(th) * r * scale });
  }
  return pts;
}

type CircuitKey = keyof typeof circuits;

interface ElevationKey {
  /** lap-distance fraction, 0 at start/finish, 1 at the same point */
  f: number;
  /** relative elevation in metres */
  y: number;
}

/**
 * Build a dense, periodic elevation profile from feature-aligned keyframes.
 * Keys describe approximate known circuit topography (not invented noise).
 * The resulting array is sampled by true lap distance in TrackPath.
 */
function profileFromKeys(keys: ElevationKey[], samples = 128): number[] {
  const sorted = [...keys].sort((a, b) => a.f - b.f);
  const sample = (f: number): number => {
    const t = ((f % 1) + 1) % 1;
    for (let i = 0; i < sorted.length - 1; i++) {
      const a = sorted[i];
      const b = sorted[i + 1];
      if (t >= a.f && t <= b.f) {
        const u = (t - a.f) / Math.max(1e-9, b.f - a.f);
        const s = u * u * (3 - 2 * u);
        return a.y + (b.y - a.y) * s;
      }
    }
    // Wrap from the final key back to the first key across the start line.
    const last = sorted[sorted.length - 1];
    const first = sorted[0];
    const span = first.f + 1 - last.f;
    const rawU = t >= last.f ? t - last.f : t + 1 - last.f;
    const s = Math.min(1, Math.max(0, rawU / Math.max(1e-9, span)));
    const eased = s * s * (3 - 2 * s);
    return last.y + (first.y - last.y) * eased;
  };
  return Array.from({ length: samples }, (_, i) => sample(i / samples));
}

/** Turn a legacy uniform profile into the same smooth profile sampled densely. */
function denseProfile(values: number[], samples = 128): number[] {
  return profileFromKeys(
    values.map((y, i) => ({ f: i / values.length, y })),
    samples,
  );
}

function realTrack(
  key: CircuitKey,
  meta: {
    id: string;
    name: string;
    width: number;
    elevation: number;
    elevationProfile: number[];
  },
): TrackDef {
  const raw = circuits[key] as { points: number[][] };
  return {
    id: meta.id,
    name: meta.name,
    builtin: true,
    width: meta.width,
    elevation: meta.elevation,
    elevationProfile: meta.elevationProfile,
    points: raw.points.map(([x, z]) => ({ x, z })),
  };
}

export const PRESETS: TrackDef[] = [
  {
    id: 'builtin-harbor',
    name: 'Harbor Point',
    builtin: true,
    elevation: 0.7,
    points: polarLoop(182, [
      [0.16, 2, 0.4],
      [0.07, 3, 1.1],
      [0.03, 5, 0.2],
    ]),
  },
  {
    id: 'builtin-dune',
    name: 'Dune Ridge',
    builtin: true,
    elevation: 1.4,
    points: polarLoop(196, [
      [0.24, 3, 0.5],
      [0.08, 5, 2.0],
      [0.025, 8, 0.7],
    ]),
  },
  {
    id: 'builtin-neon',
    name: 'Neon Street',
    builtin: true,
    elevation: 0.35,
    points: polarLoop(176, [
      [0.13, 2, 1.0],
      [0.12, 4, 0.3],
      [0.045, 7, 1.7],
    ]),
  },
  // Real-world circuits. Point traces come from geographic centre-line data,
  // uniformly scaled to the official lap length and turned so start/finish
  // sits on the main straight. Elevation profiles are sampled once per lap.
  realTrack('monza', {
    id: 'builtin-monza',
    name: 'Monza',
    width: 13,
    elevation: 1.5,
    // Monza: gentle parkland undulations; the Variante del Rettifilo is low,
    // the Lesmo/Serraglio sweep rises slightly, and the Parabolica falls back.
    elevationProfile: denseProfile([2.0, 1.2, 0.4, 0.1, 0.4, 1.0, 2.2, 3.0, 2.4, 1.4, 0.6, 1.0, 2.0, 2.6, 2.2, 1.4]),
  }),
  realTrack('silverstone', {
    id: 'builtin-silverstone',
    name: 'Silverstone',
    width: 15,
    elevation: 2.5,
    // Silverstone: low start/finish and Hangar Straight, gentle rise through
    // Maggotts/Becketts and a dip toward Club.
    elevationProfile: denseProfile([1.0, 2.5, 4.0, 5.5, 4.5, 3.0, 2.0, 1.5, 2.5, 4.0, 5.0, 4.0, 2.5, 1.5, 1.0, 1.0]),
  }),
  realTrack('spafrancorchamps', {
    id: 'builtin-spa',
    name: 'Spa-Francorchamps',
    width: 14,
    elevation: 18,
    // Spa-Francorchamps: approximate topography aligned to the lap-distance
    // features of the trace. La Source sits high (~f 0.10); Eau Rouge drops
    // sharply to its valley (~f 0.13); Raidillon then climbs continuously to
    // the high plateau (~f 0.21). The rest of the lap rolls down through
    // Pouhon/Stavelot and rises again over Blanchimont before the Bus Stop.
    elevationProfile: profileFromKeys([
      { f: 0.0, y: 17 },
      { f: 0.10, y: 22 },
      { f: 0.132, y: 6 },
      { f: 0.168, y: 19 },
      { f: 0.21, y: 38 },
      { f: 0.29, y: 37 },
      { f: 0.39, y: 30 },
      { f: 0.47, y: 23 },
      { f: 0.57, y: 29 },
      { f: 0.67, y: 17 },
      { f: 0.81, y: 27 },
      { f: 0.92, y: 15 },
      { f: 1.0, y: 17 },
    ]),
  }),
  realTrack('suzuka', {
    id: 'builtin-suzuka',
    name: 'Suzuka',
    width: 13,
    elevation: 16,
    // Suzuka: figure-eight topography. The start/finish straight is low, the
    // S Curves/Dunlop rise gently toward Degner, Spoon sits on the climb,
    // 130R is the high point and the final sector drops back to the line.
    elevationProfile: denseProfile([2, 6, 12, 20, 30, 38, 40, 36, 28, 20, 14, 10, 6, 4, 2, 1]),
  }),
  realTrack('monaco', {
    id: 'builtin-monaco',
    name: 'Monaco',
    width: 10,
    elevation: 4,
    // Monaco: preserve the previously validated profile, now sampled by true
    // lap distance so the hillside changes stay at the intended sections.
    elevationProfile: denseProfile([1, 2, 4, 7, 9, 10, 8, 6, 4, 3, 2, 1.5, 1, 0.5, 0.5, 1]),
  }),
  realTrack('bahrain', {
    id: 'builtin-bahrain',
    name: 'Bahrain',
    width: 14,
    elevation: 7,
    elevationProfile: denseProfile([2, 4, 7, 10, 12, 13, 11, 8, 5, 3, 1, 0.5, 1, 2, 2.5, 2]),
  }),
  realTrack('interlagos', {
    id: 'builtin-interlagos',
    name: 'Interlagos',
    width: 13,
    elevation: 14,
    // Interlagos: Senna S drops into Descida do Lago; the middle sector keeps
    // descending toward the lowest point and the final sector climbs back.
    elevationProfile: denseProfile([12, 8, 4, 0, -4, -8, -12, -16, -19, -20, -18, -15, -12, -9, -6, -2]),
  }),
  realTrack('singapore', {
    id: 'builtin-singapore',
    name: 'Singapore',
    width: 12,
    elevation: 2,
    // Singapore: small, smooth street-circuit undulations (no large gradients).
    elevationProfile: denseProfile([1, 2, 3, 4, 5, 4, 3, 2, 1, 1.5, 2, 2.5, 2, 1.5, 1, 1]),
  }),
];
