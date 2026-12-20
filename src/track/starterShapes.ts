import type { Pt } from '../types';

export type StarterShapeId = 'grand-prix' | 'flowing' | 'technical' | 'street' | 'oval' | 'kart';

/** Deterministic closed-loop starter layouts in the editor's canvas coordinate space. */
export function createStarterShape(
  kind: StarterShapeId,
  width = 900,
  height = 520,
): Pt[] {
  const count = 48;
  const cx = width * 0.5;
  const cz = height * 0.5;
  const rx = kind === 'kart' ? width * 0.245 : kind === 'oval' ? width * 0.333 : width * 0.309;
  const rz = kind === 'kart' ? height * 0.273 : kind === 'oval' ? height * 0.273 : height * 0.338;
  return Array.from({ length: count }, (_, index) => {
    const t = (index / count) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    let x = c;
    let z = s;
    if (kind === 'grand-prix') {
      x = c + 0.13 * Math.cos(2 * t) - 0.045 * Math.sin(5 * t);
      z = s + 0.12 * Math.sin(2 * t + 0.3) + 0.045 * Math.cos(4 * t);
    } else if (kind === 'flowing') {
      const r = 1 + 0.105 * Math.sin(2 * t + 0.4) + 0.045 * Math.cos(5 * t - 0.2);
      x = c * r;
      z = s * r;
    } else if (kind === 'technical') {
      // A tighter rhythm than the flowing layout, but deliberately leave a
      // broad-radius section for the pit/main straight.
      const r = 1 + 0.042 * Math.cos(4 * t + 0.3) + 0.014 * Math.sin(7 * t);
      x = c * r;
      z = s * r;
    } else if (kind === 'street') {
      x = c + 0.13 * Math.cos(2 * t) + 0.035 * Math.sin(5 * t);
      z = 0.92 * s + 0.09 * Math.sin(3 * t);
    } else if (kind === 'oval') {
      x = c;
      z = s;
    } else if (kind === 'kart') {
      const r = 1 + 0.065 * Math.sin(4 * t + 0.4);
      x = c * r;
      z = s * r;
    }
    return {
      x: Math.max(34, Math.min(width - 34, cx + x * rx)),
      z: Math.max(34, Math.min(height - 34, cz + z * rz)),
    };
  });
}
