import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import {
  blankDoc,
  defaultPitConfig,
  docFromTrack,
  docStats,
  docToSavedTrack,
  docToTrackDef,
  makeKerbSection,
  makeObject,
  makeSpanObject,
  savedToDef,
  setStartOffset,
  validateDoc,
} from '../src/editor/document';
import {
  insertNodeOnCurve,
  maxTangentBreak,
  nearestOnSamples,
  nodeHandles,
  nodesFromStroke,
  resetNodeHandles,
  sampleAtDistance,
  sampleSpline,
  setNodeHandle,
  splineLength,
} from '../src/track/spline';
import {
  MIN_PIT_SPAN,
  PIT_BOX_AFTER_ENTRY,
  buildPitLane,
  inPitWall,
  inPitWindow,
  validatePit,
} from '../src/track/pit';
import { lateralClearance, TrackPath } from '../src/track/path';
import { makeSurfaceResolver } from '../src/car/surface';
import {
  OBJECT_LIBRARY,
  buildObjectGroup,
  librarySpec,
} from '../src/track/objects';
import { validateSavedTrack } from '../src/core/storage';
import type { SavedTrack } from '../src/types';

function circleStroke(count = 80, rx = 260, rz = 190): Array<{ x: number; z: number }> {
  const pts: Array<{ x: number; z: number }> = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    // slightly wavy hand-drawn loop
    const wobble = 1 + 0.05 * Math.sin(a * 3);
    pts.push({ x: Math.cos(a) * rx * wobble, z: Math.sin(a) * rz });
  }
  return pts;
}

describe('closed spline geometry', () => {
  it('builds a smooth closed loop from a freehand stroke', () => {
    const nodes = nodesFromStroke(circleStroke());
    expect(nodes.length).toBeGreaterThanOrEqual(4);
    expect(nodes.length).toBeLessThanOrEqual(22);
    expect(maxTangentBreak(nodes)).toBeLessThan(1e-6);
    const sampled = sampleSpline(nodes, { spacing: 5.5 });
    expect(sampled.length).toBeGreaterThan(800);
    expect(sampled.count).toBeGreaterThan(120);
    // the loop is closed: last sample connects back to the first at one spacing
    const first = sampled.samples[0];
    const last = sampled.samples[sampled.count - 1];
    const gap = Math.hypot(first.x - last.x, first.z - last.z);
    expect(gap).toBeLessThan(sampled.spacing * 2.5);
  });

  it('inserts a control point without making the curve pointy or changing length much', () => {
    const doc = blankDoc();
    const before = splineLength(doc.nodes);
    const mid = sampleAtDistance(sampleSpline(doc.nodes).samples, before * 0.3)!;
    const inserted = insertNodeOnCurve(doc.nodes, mid.x, mid.z);
    expect(inserted.length).toBe(doc.nodes.length + 1);
    expect(maxTangentBreak(inserted)).toBeLessThan(1e-6);
    const after = splineLength(inserted);
    expect(Math.abs(after - before) / before).toBeLessThan(0.01);
  });

  it('keeps tangent handles collinear when dragging and supports broken handles', () => {
    const doc = blankDoc();
    const moved = setNodeHandle(doc.nodes, 2, 'out', 30, 10, false);
    const h = nodeHandles(moved, 2);
    // collinear and opposite
    const cross = h.hIn.x * h.hOut.z - h.hIn.z * h.hOut.x;
    expect(Math.abs(cross)).toBeLessThan(1e-4);
    expect(h.hIn.x * h.hOut.x + h.hIn.z * h.hOut.z).toBeLessThan(0);
    expect(maxTangentBreak(moved)).toBeLessThan(1e-6);

    const broken = setNodeHandle(doc.nodes, 2, 'out', 30, 10, true);
    const hb = nodeHandles(broken, 2);
    const crossB = Math.abs(hb.hIn.x * hb.hOut.z - hb.hIn.z * hb.hOut.x);
    expect(crossB).toBeGreaterThan(1);
    expect(broken[2].broken).toBe(true);

    const reset = resetNodeHandles(moved, 2);
    expect(reset[2].hIn).toBeUndefined();
    expect(reset[2].hOut).toBeUndefined();
    expect(maxTangentBreak(reset)).toBeLessThan(1e-6);
  });

  it('uniformly samples from the start offset and supports nearest lookup', () => {
    const doc = blankDoc();
    const s0 = sampleSpline(doc.nodes, { spacing: 5.5, startOffset: 0 });
    const s1 = sampleSpline(doc.nodes, { spacing: 5.5, startOffset: 150 });
    expect(s1.length).toBeCloseTo(s0.length, 3);
    const expected = sampleAtDistance(s0.samples, 150)!;
    expect(Math.hypot(s1.samples[0].x - expected.x, s1.samples[0].z - expected.z)).toBeLessThan(2);
    const rx = -expected.tz;
    const rz = expected.tx;
    const hit = nearestOnSamples(s0.samples, expected.x + rx * 3, expected.z + rz * 3)!;
    expect(Math.abs(hit.lateral)).toBeGreaterThan(2.5);
    expect(Math.abs(hit.lateral)).toBeLessThan(3.5);
  });
});

describe('track document and persistence', () => {
  it('creates a valid driveable default document with a valid pit lane', () => {
    const doc = blankDoc('Test Circuit');
    const stats = docStats(doc);
    expect(stats.length).toBeGreaterThan(800);
    expect(stats.closed).toBe(true);
    expect(stats.smoothBreak).toBeLessThan(1e-6);
    const check = validateDoc(doc, stats);
    expect(check.errors).toEqual([]);
    expect(check.ok).toBe(true);
  });

  it('rotates the start/finish line without moving physical pit and span positions', () => {
    const doc = blankDoc();
    const total = splineLength(doc.nodes);
    doc.pit = { entry: 600, exit: 860, outer: 14 };
    doc.objects = [makeSpanObject('tunnel', 200, 280, 0)];
    doc.kerbs = [makeKerbSection(doc, 0.2, 0.3)];
    setStartOffset(doc, total * 0.4);
    expect(doc.startOffset).toBeCloseTo(total * 0.4, 3);
    // physical tunnel raw position (start + lap dist) stays the same
    const rawFrom = ((doc.objects[0].span!.from + doc.startOffset) % total + total) % total;
    expect(rawFrom).toBeCloseTo(200, 3);
    const rawPit = ((doc.pit.entry + doc.startOffset) % total + total) % total;
    expect(rawPit).toBeCloseTo(600, 3);
    const def = docToTrackDef(doc);
    expect(def.points.length).toBeGreaterThan(80);
    // point 0 is the authored start/finish position
    const spline = sampleSpline(doc.nodes, { spacing: 2.6, startOffset: doc.startOffset });
    expect(def.points[0].x).toBeCloseTo(spline.samples[0].x, 0);
    expect(def.points[0].z).toBeCloseTo(spline.samples[0].z, 0);
  });

  it('survives save and reload with all editor fields intact', () => {
    const doc = blankDoc('Persistence Test');
    doc.width = 21;
    doc.kerbs = [makeKerbSection(doc, 0.1, 0.22)];
    doc.kerbs[0].sides = 'left';
    doc.kerbs[0].style = 'bluewhite';
    doc.kerbs[0].width = 2.2;
    doc.pit = { ...defaultPitConfig(docStats(doc).length, doc.width), outer: 24.5 };
    const grand = makeObject('grandstand', 120.5, -80.25, {
      rotY: 0.75,
      sx: 1.2,
      sy: 1.1,
      sz: 0.9,
      width: 16,
      length: 48,
      height: 12,
    });
    const tunnel = makeSpanObject('tunnel', 140, 260, 2.5);
    tunnel.width = 20;
    tunnel.height = 7.5;
    doc.objects = [grand, tunnel];
    doc.startOffset = 90;

    const saved = docToSavedTrack(doc, 'yellowblack');
    const raw = JSON.parse(JSON.stringify(saved)) as SavedTrack;
    const loaded = docFromTrack(raw, 18);
    expect(loaded.name).toBe(doc.name);
    expect(loaded.width).toBe(21);
    expect(loaded.startOffset).toBe(90);
    expect(loaded.nodes.length).toBe(doc.nodes.length);
    expect(loaded.nodes[3].x).toBeCloseTo(doc.nodes[3].x, 4);
    expect(loaded.nodes[3].z).toBeCloseTo(doc.nodes[3].z, 4);
    expect(loaded.kerbs).toHaveLength(1);
    expect(loaded.kerbs[0]).toMatchObject({
      sides: 'left',
      style: 'bluewhite',
      width: 2.2,
    });
    expect(loaded.kerbs[0].from).toBeCloseTo(0.1, 6);
    expect(loaded.kerbs[0].to).toBeCloseTo(0.22, 6);
    expect(loaded.pit.outer).toBe(24.5);
    expect(loaded.objects).toHaveLength(2);
    expect(loaded.objects[0]).toMatchObject({
      type: 'grandstand',
      x: 120.5,
      z: -80.25,
      rotY: 0.75,
      sx: 1.2,
      sy: 1.1,
      sz: 0.9,
      width: 16,
      length: 48,
      height: 12,
    });
    expect(loaded.objects[1].window).toBeUndefined();
    expect(loaded.objects[1].span).toEqual({ from: 140, to: 260, lateral: 2.5 });
    expect(loaded.objects[1].width).toBe(20);
    expect(loaded.objects[1].height).toBe(7.5);
    // simulation definition carries the same data
    const def = savedToDef(raw);
    expect(def.points.length).toBeGreaterThan(80);
    expect(def.nodes?.length).toBe(doc.nodes.length);
    expect(def.kerbs).toHaveLength(1);
    expect(def.pit?.outer).toBe(24.5);
    expect(def.objects).toHaveLength(2);
  });

  it('loads legacy point-only saved tracks without losing compatibility', () => {
    const source = docToTrackDef(blankDoc('Modern'));
    const legacy: SavedTrack = {
      id: 'legacy-1',
      name: 'Legacy Oval',
      points: source.points,
      width: 17,
      kerb: 'redwhite',
      updated: 123,
      banking: [3, 4, 5],
    };
    const def = savedToDef(legacy, 18);
    expect(def.points).toBe(legacy.points);
    expect(def.nodes).toBeUndefined();
    expect(def.width).toBe(17);
    expect(def.banking).toEqual([3, 4, 5]);
    // it still builds a drivable path
    const path = new TrackPath(def.points, 8.5, def.elevation, 2, def.banking);
    expect(path.length).toBeGreaterThan(800);
    expect(path.corners.length).toBeGreaterThanOrEqual(1);
    // opening it in the editor derives editable smooth nodes
    const doc = docFromTrack(legacy, 18);
    expect(doc.width).toBe(17);
    expect(doc.nodes.length).toBeGreaterThanOrEqual(4);
    expect(maxTangentBreak(doc.nodes)).toBeLessThan(1e-6);
    const saved = docToSavedTrack(doc);
    expect(saved.nodes?.length).toBe(doc.nodes.length);
    expect(saved.points.length).toBeGreaterThan(80);
  });

  it('rejects invalid tracks and invalid kerbs before save', () => {
    const doc = blankDoc();
    doc.nodes = doc.nodes.slice(0, 2);
    expect(validateDoc(doc).ok).toBe(false);
    const doc2 = blankDoc();
    doc2.kerbs = [{ ...makeKerbSection(doc2, 0.2, 0.2) }];
    expect(validateDoc(doc2).ok).toBe(false);
    expect(validateDoc(doc2).errors.join(' ')).toMatch(/zero length/i);
  });
});

describe('pit lane geometry and validation', () => {
  it('validates a short or misplaced pit lane and accepts a sensible one', () => {
    const doc = blankDoc();
    const stats = docStats(doc);
    expect(validateDoc(doc).ok).toBe(true);
    doc.pit = { ...doc.pit, entry: stats.length * 0.2, exit: stats.length * 0.2 + 20 };
    const short = validateDoc(doc);
    expect(short.ok).toBe(false);
    expect(short.errors.join(' ')).toMatch(/too short/i);
    doc.pit = { ...defaultPitConfig(stats.length, doc.width), outer: 13 };
    const narrow = validateDoc(doc);
    expect(narrow.ok).toBe(false);
    expect(narrow.errors.join(' ')).toMatch(/narrow|outside/i);
  });

  it('builds a race pit lane with enough room for all bays and the wall gaps', () => {
    const doc = blankDoc();
    doc.pit = defaultPitConfig(splineLength(doc.nodes), doc.width);
    const def = docToTrackDef(doc);
    const path = new TrackPath(def.points, doc.width / 2, def.elevation, 2, def.banking);
    const clearance = lateralClearance(path, 90);
    const pit = buildPitLane({
      count: path.count,
      spacing: path.spacing,
      halfWidth: path.halfWidth,
      clearance,
      lapLength: path.length,
      pit: def.pit,
    });
    expect(pit.span).toBeGreaterThanOrEqual(MIN_PIT_SPAN);
    expect(pit.boxIndex).toBe((pit.entry + PIT_BOX_AFTER_ENTRY) % path.count);
    expect(pit.outer).toBeGreaterThan(pit.inner + 2.9);
    expect(inPitWindow(pit, pit.entry, path.count)).toBe(true);
    expect(inPitWindow(pit, (pit.entry - 2 + path.count) % path.count, path.count)).toBe(false);
    expect(inPitWall(pit, pit.entry + 40, path.count)).toBe(true);
    // all bays sit inside the pit window and before the exit gap
    for (let slot = 0; slot < 10; slot++) {
      const idx = (pit.boxIndex + slot * 5) % path.count;
      expect(inPitWindow(pit, idx, path.count)).toBe(true);
    }
    // pit lane surface and walls use the authored geometry
    const resolver = makeSurfaceResolver(path, 'daylight', pit);
    const mid = (pit.inner + pit.outer) / 2;
    const inside = path.offsetPoint(pit.boxIndex, mid);
    const resolved = resolver.resolve(inside, pit.boxIndex);
    expect(resolved.onPitLane).toBe(true);
    expect(resolved.grip).toBeCloseTo(0.98, 3);
    const outsideTrack = path.offsetPoint(pit.boxIndex, -(path.halfWidth + 3));
    const off = resolver.resolve(outsideTrack, pit.boxIndex);
    expect(off.onPitLane).toBe(false);
    expect(off.onGravel || off.onKerb).toBe(true);
    expect(resolver.barrierOffsetAt(pit.boxIndex)).toBeGreaterThan(path.halfWidth + 2);
    // validation helper agrees with buildPitLane
    const valid = validatePit({
      pit: def.pit!,
      count: path.count,
      spacing: path.spacing,
      halfWidth: path.halfWidth,
      clearance,
      lapLength: path.length,
    });
    expect(valid.ok).toBe(true);
  });
});

describe('scenery library and span geometry', () => {
  it('creates every library object type without errors', () => {
    for (const spec of OBJECT_LIBRARY) {
      const obj = makeObject(spec.type, 40, -30, {
        width: spec.defaults.width,
        length: spec.defaults.length,
        height: spec.defaults.height,
      });
      expect(librarySpec(obj.type).label.length).toBeGreaterThan(0);
      const group = buildObjectGroup(obj);
      expect(group.children.length).toBeGreaterThan(0);
    }
  });

  it('stretches tunnels and bridges along the actual track section', () => {
    const doc = blankDoc();
    const def = docToTrackDef(doc);
    const path = new TrackPath(def.points, doc.width / 2, def.elevation, 2, def.banking);
    const tunnel = makeSpanObject('tunnel', 220, 360, 0);
    tunnel.width = 20;
    tunnel.height = 7;
    const group = buildObjectGroup(tunnel, path);
    const box = new THREE.Box3().setFromObject(group);
    // roof covers the centreline all along the span
    for (const d of [230, 290, 350]) {
      const idx = path.wrap(Math.round(d / path.spacing));
      const s = path.sample(idx);
      expect(s.pos.x).toBeGreaterThan(box.min.x - 15);
      expect(s.pos.x).toBeLessThan(box.max.x + 15);
      expect(s.pos.z).toBeGreaterThan(box.min.z - 15);
      expect(s.pos.z).toBeLessThan(box.max.z + 15);
    }
    // walls are wider than the road and the roof sits at the requested height
    const mid = path.sample(path.wrap(Math.round(290 / path.spacing)));
    const half = tunnel.width / 2;
    const leftPoint = mid.pos.clone().addScaledVector(mid.right, -half);
    const rightPoint = mid.pos.clone().addScaledVector(mid.right, half);
    expect(box.distanceToPoint(leftPoint)).toBeLessThan(50);
    expect(box.distanceToPoint(rightPoint)).toBeLessThan(50);
    expect(box.max.y).toBeGreaterThan(5);
    // stretching end position changes the built geometry length
    const longer = makeSpanObject('tunnel', 220, 520, 0);
    longer.width = 20;
    longer.height = 7;
    const longGroup = buildObjectGroup(longer, path);
    const longBox = new THREE.Box3().setFromObject(longGroup);
    const sizeShort = box.getSize(new THREE.Vector3());
    const sizeLong = longBox.getSize(new THREE.Vector3());
    expect(Math.max(sizeLong.x, sizeLong.z)).toBeGreaterThan(Math.max(sizeShort.x, sizeShort.z));

    const bridge = makeSpanObject('bridge', 400, 520, 0);
    bridge.width = 18;
    bridge.height = 7;
    const bGroup = buildObjectGroup(bridge, path);
    const bBox = new THREE.Box3().setFromObject(bGroup);
    expect(bBox.min.y).toBeLessThan(-0.5); // pillars reach the ground
    expect(bBox.max.y).toBeGreaterThan(5.5); // deck and rails are raised
    // grandstand span repeats seating modules along the section
    const stand = makeSpanObject('grandstand', 500, 620, 26);
    stand.width = 12;
    stand.height = 9;
    stand.length = 20;
    const standGroup = buildObjectGroup(stand, path);
    expect(standGroup.children.length).toBeGreaterThan(3);
  });

  it('places point scenery at the authored world transform', () => {
    const obj = makeObject('hotel', 100, -50, {
      y: 2,
      rotY: 0.5,
      sx: 1.5,
      sy: 2,
      sz: 0.8,
    });
    const g = buildObjectGroup(obj);
    expect(g.position.x).toBe(100);
    expect(g.position.z).toBe(-50);
    expect(g.position.y).toBeCloseTo(-0.9 + 2, 5);
    expect(g.rotation.y).toBeCloseTo(0.5, 5);
    expect(g.scale.toArray()).toEqual([1.5, 2, 0.8]);
  });
});

describe('saved track storage compatibility', () => {
  it('keeps every editor field through storage validation', () => {
    const doc = blankDoc('Storage Test');
    doc.width = 21;
    doc.kerbs = [makeKerbSection(doc, 0.15, 0.3)];
    doc.kerbs[0].style = 'yellowblack';
    doc.objects = [
      makeObject('hotel', 90, -40, { rotY: 0.4, sx: 1.2, sy: 1.5, sz: 1 }),
      makeSpanObject('bridge', 300, 420, 0),
    ];
    doc.startOffset = 55;
    const saved = docToSavedTrack(doc, 'bluewhite');
    const parsed: unknown = JSON.parse(JSON.stringify(saved));
    const valid = validateSavedTrack(parsed);
    expect(valid).not.toBeNull();
    expect(valid!.width).toBe(21);
    expect(valid!.kerb).toBe('bluewhite');
    expect(valid!.nodes?.length).toBe(doc.nodes.length);
    expect(valid!.startOffset).toBe(55);
    expect(valid!.pit).toEqual(saved.pit);
    expect(valid!.kerbs).toHaveLength(1);
    expect(valid!.kerbs?.[0].style).toBe('yellowblack');
    expect(valid!.objects).toHaveLength(2);
    expect(valid!.objects?.[1].span).toEqual(saved.objects[1].span);
    expect(valid!.environment).toEqual(saved.environment);
    // older saved tracks without the new fields still validate
    const legacy = validateSavedTrack({
      id: 'legacy-x',
      name: 'Legacy',
      points: saved.points,
      width: 17,
      kerb: 'redwhite',
      updated: 1,
      environment: { startOffset: 0.2, pitEntryPosition: 0.8, objects: [{ id: 'o1', kind: 'tree', x: 5, z: 6, rotation: 0, scale: 1 }] },
    });
    expect(legacy).not.toBeNull();
    expect(legacy!.environment?.runoffWidth).toBeUndefined();
    expect(legacy!.environment?.objects).toHaveLength(1);
    expect(legacy!.nodes).toBeUndefined();
  });

  it('hydrates legacy environment data into editable editor fields', () => {
    const base = docToSavedTrack(blankDoc('Legacy Env'), 'redwhite');
    const legacy: SavedTrack = {
      id: 'legacy-env',
      name: 'Legacy Env',
      points: base.points,
      width: 18,
      kerb: 'redwhite',
      updated: 1,
      environment: {
        startOffset: 0.25,
        pitEntryPosition: 0.8,
        barrierStyle: 'tecpro',
        runoffWidth: 9,
        objects: [{ id: 'g1', kind: 'grandstand', x: 110, z: -70, rotation: 0.5, scale: 1.3 }],
      },
    };
    const doc = docFromTrack(legacy, 18);
    expect(doc.environment?.barrierStyle).toBe('tecpro');
    expect(doc.environment?.runoffWidth).toBe(9);
    expect(doc.environment?.objects).toBeUndefined();
    expect(doc.environment?.startOffset).toBeUndefined();
    expect(doc.startOffset).toBeGreaterThan(0);
    expect(doc.objects).toHaveLength(1);
    expect(doc.objects[0]).toMatchObject({ type: 'grandstand', x: 110, z: -70, rotY: 0.5 });
    const def = docToTrackDef(doc);
    // legacy keys must not be applied a second time by the builder
    expect(def.environment?.startOffset).toBeUndefined();
    expect(def.environment?.objects).toBeUndefined();
    expect(def.environment?.barrierStyle).toBe('tecpro');
    expect(def.pit).toBeDefined();
    expect(def.objects).toHaveLength(1);
  });
});
