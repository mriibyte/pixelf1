import type { Pt, TrackDef } from '../types';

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
];

export function defaultTrack(): TrackDef {
  return PRESETS[0];
}
