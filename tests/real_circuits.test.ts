import { describe, expect, it } from 'vitest';
import { PRESETS } from '../src/track/presets';
import {
  BARRIER_WALL_GAP,
  TrackPath,
  lateralClearance,
  normalBarrierOffset,
  safeLateralOffset,
  sideClearanceLimit,
} from '../src/track/path';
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

  it('keeps shoulders and barriers clear of nearby roads on tight circuits', () => {
    for (const id of Object.keys(OFFICIAL)) {
      const path = pathFor(id);
      const hw = path.halfWidth;
      const clearance = lateralClearance(path);
      for (let i = 0; i < path.count; i++) {
        const c = clearance[i];
        const s = path.samples[i];
        const radius = Math.abs(s.curvature) > 1e-6 ? 1 / Math.abs(s.curvature) : Infinity;
        for (const side of [-1, 1]) {
          const barrier = normalBarrierOffset(
            c, hw, hw + 9.2,
            sideClearanceLimit(path, c, i, side, BARRIER_WALL_GAP),
          );
          const shoulder = safeLateralOffset(
            c, hw, hw + 13, 0.25,
            sideClearanceLimit(path, c, i, side, 0.25),
          );
          // At real ground-level road gaps, neither feature enters the other road.
          if (c > hw * 2 + 0.5) {
            expect(barrier, `${id} barrier ${i}`).toBeLessThanOrEqual(c - hw + 1e-6);
            expect(shoulder, `${id} shoulder ${i}`).toBeLessThanOrEqual(c - hw + 1e-6);
            // Opposite barriers and shoulders do not overlap each other.
            expect(barrier * 2, `${id} barrier gap ${i}`).toBeLessThan(c);
            expect(shoulder * 2, `${id} shoulder gap ${i}`).toBeLessThan(c);
          }
          // Inside a tight corner the strip must not fold over its own centre.
          if (s.curvature * side > 1e-6 && radius > hw + 1) {
            expect(barrier, `${id} barrier fold ${i}`).toBeLessThan(radius - 0.5);
            expect(shoulder, `${id} shoulder fold ${i}`).toBeLessThan(radius - 0.5);
          }
        }
      }
    }
  });

  it('does not fold the road surface into itself on tight corners', () => {
    for (const id of Object.keys(OFFICIAL)) {
      const path = pathFor(id);
      const hw = path.halfWidth;
      let worstMargin = Infinity;
      for (let i = 0; i < path.count; i++) {
        const a = path.samples[i];
        for (const side of [-1, 1]) {
          const px = a.pos.x + a.right.x * side * hw;
          const pz = a.pos.z + a.right.z * side * hw;
          for (let j = 0; j < path.count; j++) {
            const b = path.samples[j];
            // Separate bridge decks sit at different heights.
            if (Math.abs(a.pos.y - b.pos.y) > 4) continue;
            const margin = Math.hypot(b.pos.x - px, b.pos.z - pz) - hw;
            if (margin < worstMargin) worstMargin = margin;
          }
        }
      }
      // Small negative tolerance covers discrete sampling and 0.1 m rounding.
      expect(worstMargin, id).toBeGreaterThan(-0.15);
    }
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
