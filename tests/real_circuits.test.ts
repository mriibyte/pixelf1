import { describe, expect, it } from 'vitest';
import { PRESETS } from '../src/track/presets';
import { TrackPath } from '../src/track/path';
import { validatePitLaneGeometry } from '../src/track/geometry';
import { gridSlots } from '../src/track/grid';

const OFFICIAL: Record<string, { length: number; width: number; bridges: number }> = {
  'builtin-monza': { length: 5793, width: 13, bridges: 0 },
  'builtin-silverstone': { length: 5891, width: 15, bridges: 0 },
  'builtin-spa': { length: 7004, width: 14, bridges: 0 },
  'builtin-suzuka': { length: 5807, width: 13, bridges: 1 },
  'builtin-monaco': { length: 3337, width: 10, bridges: 0 },
  'builtin-bahrain': { length: 5412, width: 14, bridges: 0 },
  'builtin-interlagos': { length: 4309, width: 13, bridges: 0 },
  'builtin-singapore': { length: 4927, width: 12, bridges: 0 },
};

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

describe('real-world default circuits', () => {
  it('includes all eight requested circuits with realistic widths', () => {
    for (const [id, meta] of Object.entries(OFFICIAL)) {
      const def = PRESETS.find((p) => p.id === id);
      expect(def, `${id} is present`).toBeDefined();
      expect(def!.builtin).toBe(true);
      expect(def!.width).toBe(meta.width);
      expect(def!.points.length).toBeGreaterThan(100);
    }
  });

  it('matches official lap lengths within 2%', () => {
    for (const [id, meta] of Object.entries(OFFICIAL)) {
      const path = pathFor(id);
      expect(Math.abs(path.length - meta.length) / meta.length, id).toBeLessThan(0.02);
    }
  });

  it('has the expected bridge crossings and clear decks', () => {
    for (const [id, meta] of Object.entries(OFFICIAL)) {
      const path = pathFor(id);
      expect(path.bridges.length, id).toBe(meta.bridges);
      for (const bridge of path.bridges) {
        const deck = path.sample(bridge.index);
        const lower = path.sample(bridge.lower);
        expect(Math.hypot(deck.pos.x - lower.pos.x, deck.pos.z - lower.pos.z)).toBeLessThan(8);
        expect(deck.pos.y - lower.pos.y).toBeGreaterThan(5.5);
      }
    }
  });

  it('gives each circuit a distinct elevation profile', () => {
    const ranges: Record<string, number> = {};
    for (const id of Object.keys(OFFICIAL)) {
      const path = pathFor(id);
      let min = Infinity;
      let max = -Infinity;
      for (const s of path.samples) {
        min = Math.min(min, s.pos.y);
        max = Math.max(max, s.pos.y);
      }
      ranges[id] = max - min;
    }
    expect(ranges['builtin-spa']).toBeGreaterThan(30);
    expect(ranges['builtin-suzuka']).toBeGreaterThan(30);
    expect(ranges['builtin-interlagos']).toBeGreaterThan(25);
    expect(ranges['builtin-monza']).toBeLessThan(8);
    expect(ranges['builtin-singapore']).toBeLessThan(8);
  });

  it('leaves room for a pit lane and unique grid slots on every circuit', () => {
    for (const id of Object.keys(OFFICIAL)) {
      const path = pathFor(id);
      expect(validatePitLaneGeometry(path).ok, id).toBe(true);
      const slots = gridSlots(path, 10);
      expect(new Set(slots.map((s) => s.index)).size, id).toBe(10);
      for (const slot of slots) {
        expect(Number.isFinite(slot.pos.x)).toBe(true);
        expect(Number.isFinite(slot.pos.z)).toBe(true);
      }
    }
  });
});
