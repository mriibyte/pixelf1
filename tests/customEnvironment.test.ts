import { describe, expect, it } from 'vitest';
import { savedToTrackDef, trackDefToSaved } from '../src/track/custom';
import { DEFAULT_SETTINGS } from '../src/types';

describe('custom track environment persistence', () => {
  it('copies scenery and kerb spans when loading a saved track', () => {
    const saved = {
      id: 'custom-a',
      name: 'Test Circuit',
      points: [{ x: 0, z: 0 }, { x: 50, z: 0 }, { x: 50, z: 50 }, { x: 0, z: 50 }],
      width: 18,
      kerb: 'redwhite' as const,
      updated: 1,
      environment: {
        objects: [{ id: 'stand-1', kind: 'grandstand' as const, x: 1, z: 2, rotation: 0, scale: 1, length: 140, width: 32 }],
        kerbSegments: [{ start: 0.1, end: 0.3, side: -1 as const }],
      },
    };
    const def = savedToTrackDef(saved);
    def.environment!.objects![0].x = 999;
    def.environment!.kerbSegments![0].start = 0.8;
    expect(saved.environment.objects[0].x).toBe(1);
    expect(saved.environment.kerbSegments[0].start).toBe(0.1);
  });

  it('copies scenery and kerb spans when saving a track', () => {
    const def = {
      id: 'custom-b',
      name: 'Test Circuit',
      points: [{ x: 0, z: 0 }, { x: 50, z: 0 }, { x: 50, z: 50 }, { x: 0, z: 50 }],
      elevation: 0.4,
      environment: {
        objects: [{ id: 'tunnel-1', kind: 'tunnel' as const, x: 1, z: 2, rotation: 0, scale: 1, length: 220, width: 26 }],
        kerbSegments: [{ start: 0.2, end: 0.5, side: 1 as const }],
      },
    };
    const saved = trackDefToSaved(def, DEFAULT_SETTINGS);
    saved.environment!.objects![0].x = 999;
    saved.environment!.kerbSegments![0].start = 0.8;
    expect(def.environment.objects[0].x).toBe(1);
    expect(def.environment.kerbSegments[0].start).toBe(0.2);
  });
});
