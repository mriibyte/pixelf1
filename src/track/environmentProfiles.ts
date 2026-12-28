import type { SceneryKind, SceneryPlacement } from '../types';

export interface CircuitSceneryAnchor {
  kind: SceneryKind;
  at: number;
  side: -1 | 1;
  scale: number;
  rotation?: number;
}

/** Circuit-specific landmark anchors around the lap (fraction 0..1). */
const PROFILES: Record<string, CircuitSceneryAnchor[]> = {
  'builtin-harbor': [
    { kind: 'water', at: 0.06, side: -1, scale: 2.6 },
    { kind: 'water', at: 0.42, side: 1, scale: 2.4 },
    { kind: 'water', at: 0.78, side: -1, scale: 2.8 },
    { kind: 'billboard', at: 0.31, side: 1, scale: 1.0 },
    { kind: 'billboard', at: 0.74, side: 1, scale: 1.0 },
  ],
  'builtin-singapore': [
    { kind: 'water', at: 0.03, side: 1, scale: 2.1 },
    { kind: 'building', at: 0.10, side: -1, scale: 2.8 },
    { kind: 'hotel', at: 0.18, side: 1, scale: 2.1 },
    { kind: 'building', at: 0.28, side: -1, scale: 3.2 },
    { kind: 'billboard', at: 0.35, side: 1, scale: 1.5 },
    { kind: 'building', at: 0.47, side: 1, scale: 2.4 },
    { kind: 'hotel', at: 0.61, side: -1, scale: 2.7 },
    { kind: 'building', at: 0.72, side: 1, scale: 2.8 },
    { kind: 'building', at: 0.87, side: -1, scale: 2.2 },
  ],
  'builtin-monaco': [
    { kind: 'water', at: 0.03, side: 1, scale: 3.0 },
    { kind: 'hotel', at: 0.12, side: -1, scale: 2.2 },
    { kind: 'building', at: 0.24, side: 1, scale: 2.4 },
    { kind: 'tunnel', at: 0.56, side: 1, scale: 1.15 },
    { kind: 'hotel', at: 0.67, side: -1, scale: 2.7 },
    { kind: 'building', at: 0.78, side: 1, scale: 2.4 },
    { kind: 'water', at: 0.92, side: -1, scale: 2.2 },
  ],
  'builtin-monza': [
    { kind: 'grandstand', at: 0.03, side: 1, scale: 1.6 },
    { kind: 'tree', at: 0.12, side: -1, scale: 2.1 },
    { kind: 'tree', at: 0.22, side: 1, scale: 1.9 },
    { kind: 'billboard', at: 0.36, side: -1, scale: 1.3 },
    { kind: 'tree', at: 0.47, side: -1, scale: 2.3 },
    { kind: 'grandstand', at: 0.62, side: 1, scale: 1.3 },
    { kind: 'tree', at: 0.77, side: 1, scale: 2.1 },
  ],
  'builtin-silverstone': [
    { kind: 'grandstand', at: 0.04, side: 1, scale: 1.5 },
    { kind: 'billboard', at: 0.15, side: -1, scale: 1.1 },
    { kind: 'tree', at: 0.26, side: 1, scale: 2.0 },
    { kind: 'building', at: 0.43, side: -1, scale: 1.6 },
    { kind: 'grandstand', at: 0.58, side: -1, scale: 1.35 },
    { kind: 'tree', at: 0.75, side: 1, scale: 2.0 },
    { kind: 'billboard', at: 0.9, side: 1, scale: 1.15 },
  ],
  'builtin-spa': [
    { kind: 'tree', at: 0.04, side: 1, scale: 2.3 },
    { kind: 'tree', at: 0.16, side: -1, scale: 2.4 },
    { kind: 'grandstand', at: 0.31, side: 1, scale: 1.3 },
    { kind: 'tree', at: 0.44, side: 1, scale: 2.7 },
    { kind: 'tree', at: 0.58, side: -1, scale: 2.1 },
    { kind: 'hotel', at: 0.72, side: 1, scale: 1.4 },
    { kind: 'tree', at: 0.86, side: -1, scale: 2.1 },
  ],
  'builtin-suzuka': [
    { kind: 'tree', at: 0.07, side: -1, scale: 2.1 },
    { kind: 'grandstand', at: 0.18, side: 1, scale: 1.25 },
    { kind: 'billboard', at: 0.3, side: 1, scale: 1.2 },
    { kind: 'tree', at: 0.42, side: -1, scale: 2.5 },
    { kind: 'hotel', at: 0.59, side: 1, scale: 1.4 },
    { kind: 'tree', at: 0.74, side: 1, scale: 2.2 },
    { kind: 'grandstand', at: 0.9, side: -1, scale: 1.2 },
  ],
  'builtin-bahrain': [
    { kind: 'building', at: 0.06, side: -1, scale: 2.0 },
    { kind: 'billboard', at: 0.17, side: 1, scale: 1.5 },
    { kind: 'hotel', at: 0.29, side: -1, scale: 2.5 },
    { kind: 'building', at: 0.43, side: 1, scale: 1.8 },
    { kind: 'grandstand', at: 0.57, side: 1, scale: 1.25 },
    { kind: 'building', at: 0.71, side: -1, scale: 2.2 },
    { kind: 'billboard', at: 0.84, side: 1, scale: 1.3 },
  ],
  'builtin-interlagos': [
    { kind: 'tree', at: 0.03, side: 1, scale: 1.8 },
    { kind: 'building', at: 0.17, side: -1, scale: 2.3 },
    { kind: 'grandstand', at: 0.28, side: 1, scale: 1.3 },
    { kind: 'hotel', at: 0.45, side: -1, scale: 1.9 },
    { kind: 'tree', at: 0.61, side: 1, scale: 2.0 },
    { kind: 'building', at: 0.78, side: -1, scale: 1.9 },
    { kind: 'billboard', at: 0.9, side: 1, scale: 1.25 },
  ],
};

export function sceneryProfileFor(trackId: string): CircuitSceneryAnchor[] {
  return (PROFILES[trackId] ?? [
    { kind: 'grandstand', at: 0.06, side: 1, scale: 1.1 },
    { kind: 'billboard', at: 0.24, side: -1, scale: 1.0 },
    { kind: 'tree', at: 0.42, side: 1, scale: 1.5 },
    { kind: 'building', at: 0.65, side: -1, scale: 1.2 },
    { kind: 'tree', at: 0.83, side: 1, scale: 1.4 },
  ]).map((anchor) => ({ ...anchor }));
}

export function placementForWorld(
  kind: SceneryKind,
  x: number,
  z: number,
  id = 'scenery-' + Math.round(x) + '-' + Math.round(z),
): SceneryPlacement {
  return { id, kind, x, z, rotation: 0, scale: 1 };
}
