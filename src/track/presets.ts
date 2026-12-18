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
    elevationProfile: [2.0, 1.2, 0.4, 0.1, 0.4, 1.0, 2.2, 3.0, 2.4, 1.4, 0.6, 1.0, 2.0, 2.6, 2.2, 1.4],
  }),
  realTrack('silverstone', {
    id: 'builtin-silverstone',
    name: 'Silverstone',
    width: 15,
    elevation: 2.5,
    elevationProfile: [1.0, 2.5, 4.0, 5.5, 4.5, 3.0, 2.0, 1.5, 2.5, 4.0, 5.0, 4.0, 2.5, 1.5, 1.0, 1.0],
  }),
  realTrack('spafrancorchamps', {
    id: 'builtin-spa',
    name: 'Spa-Francorchamps',
    width: 14,
    elevation: 18,
    elevationProfile: [0, 1, 3, 8, 18, 30, 38, 40, 36, 28, 18, 10, 4, 0, -2, -1],
  }),
  realTrack('suzuka', {
    id: 'builtin-suzuka',
    name: 'Suzuka',
    width: 13,
    elevation: 16,
    elevationProfile: [2, 6, 12, 20, 30, 38, 40, 36, 28, 20, 14, 10, 6, 4, 2, 1],
  }),
  realTrack('monaco', {
    id: 'builtin-monaco',
    name: 'Monaco',
    width: 10,
    elevation: 4,
    elevationProfile: [1, 2, 4, 7, 9, 10, 8, 6, 4, 3, 2, 1.5, 1, 0.5, 0.5, 1],
  }),
  realTrack('bahrain', {
    id: 'builtin-bahrain',
    name: 'Bahrain',
    width: 14,
    elevation: 7,
    elevationProfile: [2, 4, 7, 10, 12, 13, 11, 8, 5, 3, 1, 0.5, 1, 2, 2.5, 2],
  }),
  realTrack('interlagos', {
    id: 'builtin-interlagos',
    name: 'Interlagos',
    width: 13,
    elevation: 14,
    elevationProfile: [12, 8, 4, 0, -4, -8, -12, -16, -19, -20, -18, -15, -12, -9, -6, -2],
  }),
  realTrack('singapore', {
    id: 'builtin-singapore',
    name: 'Singapore',
    width: 12,
    elevation: 2,
    elevationProfile: [1, 2, 3, 4, 5, 4, 3, 2, 1, 1.5, 2, 2.5, 2, 1.5, 1, 1],
  }),
];
