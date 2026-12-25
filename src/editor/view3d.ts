import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import type { EditorDoc, DocStats } from './document';
import { docToTrackDef } from './document';
import type { TrackPath, PathSample } from '../track/path';
import { TrackPath as TrackPathClass } from '../track/path';
import { buildObjectGroup, disposeObject, GROUND_Y, librarySpec } from '../track/objects';
import { buildPitLane } from '../track/pit';
import { lateralClearance } from '../track/path';
import { wrapDist } from '../track/spline';
import type { ObjectType, TrackObject } from '../types';
import { KERB_STYLE_COLORS } from './editorColors';

export interface View3DCallbacks {
  getDoc(): EditorDoc;
  getStats(): DocStats;
  getSelected(): string | null;
  getSnap(): { enabled: boolean; size: number };
  is3D(): boolean;
  beginEdit(): void;
  commitEdit(): void;
  select(key: string | null): void;
  requestRefresh(): void;
  getPlacement(): ObjectType | null;
  placeObject(type: ObjectType, x: number, z: number): void;
  status(text: string): void;
}

type TransformMode = 'translate' | 'rotate' | 'scale';

export class View3D {
  readonly container: HTMLElement;
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(50, 1, 0.5, 5000);
  readonly orbit: OrbitControls;
  readonly transform: TransformControls;
  private cb: View3DCallbacks;
  private previewRoot = new THREE.Group();
  private objectsRoot = new THREE.Group();
  private helpersRoot = new THREE.Group();
  private ghostRoot = new THREE.Group();
  private grid: THREE.GridHelper;
  private trackPath: TrackPath | null = null;
  private pathSignature = '';
  private objectGroups = new Map<string, THREE.Group>();
  private selectionBox: THREE.BoxHelper | null = null;
  private spanHandles: Array<{ mesh: THREE.Mesh; which: 'from' | 'to'; objId: string }> = [];
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private downPos: { x: number; y: number } | null = null;
  private moved = false;
  private active = false;
  private raf = 0;
  private resizeObs: ResizeObserver | null = null;
  private spanDrag: { objId: string; which: 'from' | 'to' } | null = null;
  private centeredOnce = false;

  constructor(container: HTMLElement, cb: View3DCallbacks) {
    this.container = container;
    this.cb = cb;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x080d0c, 1);
    this.renderer.domElement.className = 'ed-3d-canvas';
    this.container.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color(0x080d0c);
    this.scene.fog = new THREE.Fog(0x0d1413, 1400, 3200);
    this.scene.add(new THREE.HemisphereLight(0xf3f0e8, 0x2a3a2a, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 2.0);
    sun.position.set(240, 360, 180);
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight(0xe9e4d6, 0.5);
    fill.position.set(-200, 180, -220);
    this.scene.add(fill);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(4000, 4000),
      new THREE.MeshPhongMaterial({ color: 0x17261d, shininess: 2 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = GROUND_Y - 0.05;
    this.scene.add(ground);
    this.grid = new THREE.GridHelper(1600, 80, 0x3a463f, 0x1d2723);
    this.grid.position.y = GROUND_Y - 0.01;
    (this.grid.material as THREE.Material).transparent = true;
    (this.grid.material as THREE.Material).opacity = 0.7;
    this.scene.add(this.grid);
    this.scene.add(this.previewRoot, this.objectsRoot, this.helpersRoot, this.ghostRoot);

    this.orbit = new OrbitControls(this.camera, this.renderer.domElement);
    this.orbit.enableDamping = false;
    this.orbit.screenSpacePanning = true;
    this.orbit.minDistance = 8;
    this.orbit.maxDistance = 2400;
    this.orbit.target.set(0, 0, 0);
    this.orbit.update();

    this.transform = new TransformControls(this.camera, this.renderer.domElement);
    this.transform.setSize(0.85);
    this.scene.add(this.transform.getHelper());
    this.transform.addEventListener('dragging-changed', (e: { value?: unknown }) => {
      this.orbit.enabled = !e.value;
      if (e.value) this.cb.beginEdit();
      else {
        this.syncSelectedGroupToDoc();
        this.cb.commitEdit();
        this.cb.requestRefresh();
      }
    });
    this.transform.addEventListener('objectChange', () => {
      this.syncSelectedGroupToDoc();
      this.cb.requestRefresh();
    });

    this.renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
    this.renderer.domElement.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    this.renderer.domElement.addEventListener('pointermove', (e) => this.onPointerMove(e));
    this.renderer.domElement.addEventListener('pointerup', (e) => this.onPointerUp(e));

    this.resizeObs = new ResizeObserver(() => this.resize());
    this.resizeObs.observe(this.container);
    this.resize();
  }

  setActive(active: boolean): void {
    this.active = active;
    if (active) {
      this.resize();
      if (!this.centeredOnce) {
        this.frameCircuit();
        this.centeredOnce = true;
      }
      window.cancelAnimationFrame(this.raf);
      const loop = () => {
        if (!this.active) return;
        this.orbit.update();
        this.renderer.render(this.scene, this.camera);
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
    } else {
      window.cancelAnimationFrame(this.raf);
    }
  }

  resize(): void {
    const r = this.container.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return;
    this.renderer.setSize(r.width, r.height, false);
    this.camera.aspect = r.width / r.height;
    this.camera.updateProjectionMatrix();
  }

  /** Point the orbit camera at the whole circuit. */
  frameCircuit(): void {
    const stats = this.cb.getStats();
    if (!stats.samples.length) return;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const s of stats.samples) {
      minX = Math.min(minX, s.x);
      maxX = Math.max(maxX, s.x);
      minZ = Math.min(minZ, s.z);
      maxZ = Math.max(maxZ, s.z);
    }
    const cx = (minX + maxX) / 2;
    const cz = (minZ + maxZ) / 2;
    const span = Math.max(maxX - minX, maxZ - minZ, 120);
    this.orbit.target.set(cx, 0, cz);
    this.camera.position.set(cx + span * 0.65, span * 0.72 + 40, cz + span * 0.85);
    this.camera.lookAt(cx, 0, cz);
    this.orbit.update();
  }

  focusOn(x: number, y: number, z: number): void {
    const dist = Math.max(25, Math.min(120, this.camera.position.distanceTo(this.orbit.target) * 0.5));
    const dir = new THREE.Vector3(0.5, 0.65, 0.7).normalize();
    this.orbit.target.set(x, y, z);
    this.camera.position.copy(new THREE.Vector3(x, y, z).add(dir.multiplyScalar(dist)));
    this.orbit.update();
  }

  setTransformMode(mode: TransformMode): void {
    this.transform.setMode(mode);
  }

  setSpace(space: 'world' | 'local'): void {
    this.transform.setSpace(space);
  }

  setSnap(enabled: boolean, size: number): void {
    this.transform.setTranslationSnap(enabled ? Math.max(1, size) : null);
    this.transform.setRotationSnap(enabled ? Math.PI / 12 : null);
    this.transform.setScaleSnap(enabled ? 0.1 : null);
  }

  setGridVisible(visible: boolean): void {
    this.grid.visible = visible;
  }

  // ------------------------------------------------------------ preview build
  /** Rebuild the 3D circuit and scenery preview from the document. */
  rebuild(): void {
    const doc = this.cb.getDoc();
    const sig = JSON.stringify({
      n: doc.nodes,
      w: doc.width,
      s: doc.startOffset,
      e: doc.elevation,
      b: doc.banking,
    });
    const pathChanged = sig !== this.pathSignature;
    if (pathChanged) {
      this.pathSignature = sig;
      const def = docToTrackDef(doc);
      this.trackPath = new TrackPathClass(def.points, doc.width / 2, doc.elevation, 2, def.banking);
    }
    const path = this.trackPath;
    // clear old preview (dispose every geometry/material)
    this.clearGroup(this.previewRoot);
    if (!path) return;
    this.buildRoadPreview(doc, path);
    this.buildKerbsPreview(doc, path);
    this.buildPitPreview(doc, path);
    this.buildStartPreview(doc, path);
    this.rebuildObjects();
    this.updateSelectionVisual();
  }

  /** Rebuild one object's mesh (used while stretching spans). */
  rebuildObject(id: string): void {
    const doc = this.cb.getDoc();
    const obj = doc.objects.find((o) => o.id === id);
    const old = this.objectGroups.get(id);
    if (old) {
      this.objectsRoot.remove(old);
      disposeObject(old);
      this.objectGroups.delete(id);
    }
    if (!obj) return;
    const group = buildObjectGroup(obj, this.trackPath ?? undefined);
    group.userData.objId = obj.id;
    this.objectsRoot.add(group);
    this.objectGroups.set(obj.id, group);
    if (this.cb.getSelected() === `obj:${obj.id}`) {
      this.attachTransform(obj, group);
    }
    this.updateSelectionVisual();
  }

  private rebuildObjects(): void {
    for (const g of this.objectGroups.values()) {
      this.objectsRoot.remove(g);
      disposeObject(g);
    }
    this.objectGroups.clear();
    const doc = this.cb.getDoc();
    for (const obj of doc.objects) {
      const group = buildObjectGroup(obj, this.trackPath ?? undefined);
      group.userData.objId = obj.id;
      this.objectsRoot.add(group);
      this.objectGroups.set(obj.id, group);
    }
    this.syncTransformAttachment();
  }

  setSelected(key: string | null): void {
    void key;
    this.syncTransformAttachment();
    this.updateSelectionVisual();
  }

  private syncTransformAttachment(): void {
    if (this.spanDrag) return;
    const key = this.cb.getSelected();
    if (!key?.startsWith('obj:')) {
      this.transform.detach();
      return;
    }
    const id = key.slice(4);
    const doc = this.cb.getDoc();
    const obj = doc.objects.find((o) => o.id === id);
    const group = this.objectGroups.get(id);
    if (!obj || !group) {
      this.transform.detach();
      return;
    }
    if (obj.span) {
      // Span objects use endpoint handles and the properties inspector.
      this.transform.detach();
      return;
    }
    this.attachTransform(obj, group);
  }

  private attachTransform(obj: TrackObject, group: THREE.Group): void {
    if (obj.span) {
      this.transform.detach();
      return;
    }
    if (this.transform.object !== group) this.transform.attach(group);
  }

  private syncSelectedGroupToDoc(): void {
    const key = this.cb.getSelected();
    if (!key?.startsWith('obj:')) return;
    const id = key.slice(4);
    const doc = this.cb.getDoc();
    const obj = doc.objects.find((o) => o.id === id);
    const group = this.objectGroups.get(id);
    if (!obj || !group || obj.span) return;
    obj.x = group.position.x;
    obj.z = group.position.z;
    obj.y = group.position.y - GROUND_Y;
    obj.rotY = group.rotation.y;
    obj.sx = group.scale.x;
    obj.sy = group.scale.y;
    obj.sz = group.scale.z;
    if (this.selectionBox) this.selectionBox.setFromObject(group);
  }

  private clearGroup(group: THREE.Group): void {
    while (group.children.length) {
      const child = group.children[group.children.length - 1];
      group.remove(child);
      disposeObject(child);
    }
  }

  private stripGeometry(
    samples: PathSample[],
    aOff: number,
    bOff: number,
    yLift: number,
    closed: boolean,
  ): THREE.BufferGeometry {
    const verts: number[] = [];
    const idx: number[] = [];
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      const ax = s.pos.x + s.right.x * aOff;
      const az = s.pos.z + s.right.z * aOff;
      const bx = s.pos.x + s.right.x * bOff;
      const bz = s.pos.z + s.right.z * bOff;
      verts.push(ax, s.pos.y + yLift, az);
      verts.push(bx, s.pos.y + yLift, bz);
    }
    const segs = closed ? samples.length : samples.length - 1;
    for (let i = 0; i < segs; i++) {
      const n = (i + 1) % samples.length;
      const a0 = i * 2;
      const b0 = a0 + 1;
      const a1 = n * 2;
      const b1 = a1 + 1;
      idx.push(a0, b0, a1, b0, b1, a1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    return geo;
  }

  private buildRoadPreview(doc: EditorDoc, path: TrackPath): void {
    const hw = doc.width / 2;
    const mat = new THREE.MeshPhongMaterial({
      color: 0x2a3530,
      flatShading: true,
      side: THREE.DoubleSide,
      shininess: 12,
    });
    this.previewRoot.add(new THREE.Mesh(this.stripGeometry(path.samples, -hw, hw, 0.02, true), mat));
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xd6d3ca, side: THREE.DoubleSide });
    for (const sign of [-1, 1]) {
      this.previewRoot.add(
        new THREE.Mesh(
          this.stripGeometry(path.samples, sign * (hw - 0.5), sign * (hw - 0.12), 0.05, true),
          lineMat,
        ),
      );
    }
    // centreline strip for clarity
    const centreMat = new THREE.MeshBasicMaterial({
      color: 0x35e7ff,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    this.previewRoot.add(new THREE.Mesh(this.stripGeometry(path.samples, -0.12, 0.12, 0.04, true), centreMat));
  }

  private buildKerbsPreview(doc: EditorDoc, path: TrackPath): void {
    const N = path.count;
    const hw = doc.width / 2;
    const matCache = new Map<string, THREE.MeshBasicMaterial>();
    const matFor = (style: string) => {
      let m = matCache.get(style);
      if (!m) {
        const cols = KERB_STYLE_COLORS[style as keyof typeof KERB_STYLE_COLORS] ?? ['#e02020', '#f4f4f4'];
        const tex = makeKerbStripeTexture(cols[0], cols[1]);
        m = new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
        matCache.set(style, m);
      }
      return m;
    };
    for (const sec of doc.kerbs) {
      const fa = ((sec.from % 1) + 1) % 1;
      const fb = ((sec.to % 1) + 1) % 1;
      const a = Math.floor(fa * N) % N;
      const b = Math.floor(fb * N) % N;
      const span = (b - a + N) % N;
      if (span < 2) continue;
      const seq: PathSample[] = [];
      for (let i = 0; i <= span; i++) seq.push(path.sample(a + i));
      const sides = sec.sides === 'left' ? [-1] : sec.sides === 'right' ? [1] : [-1, 1];
      for (const side of sides) {
        const geo = this.stripGeometry(
          seq,
          side * (hw - 0.05),
          side * (hw + Math.max(0.5, Math.min(4, sec.width))),
          0.06,
          false,
        );
        // simple planar UVs along the strip
        const pos = geo.attributes.position;
        const uv: number[] = [];
        for (let i = 0; i < pos.count; i++) uv.push(i % 2, Math.floor(i / 2) * 0.35);
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        this.previewRoot.add(new THREE.Mesh(geo, matFor(sec.style)));
      }
    }
  }

  private buildPitPreview(doc: EditorDoc, path: TrackPath): void {
    const N = path.count;
    const hw = doc.width / 2;
    // Same 90 m adjacency skip the circuit builder uses for pit clearance.
    const clearance = lateralClearance(path, 90);
    const pit = buildPitLane({
      count: N,
      spacing: path.spacing,
      halfWidth: hw,
      clearance,
      lapLength: path.length,
      pit: doc.pit,
    });
    const inner = pit.inner;
    const outer = pit.outer;
    const seq: PathSample[] = [];
    for (let i = 0; i <= pit.span; i++) seq.push(path.sample(pit.entry + i));
    if (seq.length < 2) return;
    const mat = new THREE.MeshPhongMaterial({
      color: 0x2a3530,
      side: THREE.DoubleSide,
      flatShading: true,
    });
    this.previewRoot.add(new THREE.Mesh(this.stripGeometry(seq, inner, outer, 0.05, false), mat));
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xd6d3ca, side: THREE.DoubleSide });
    this.previewRoot.add(
      new THREE.Mesh(this.stripGeometry(seq, inner, inner + 0.3, 0.09, false), lineMat),
    );
    this.previewRoot.add(
      new THREE.Mesh(this.stripGeometry(seq, outer - 0.3, outer, 0.09, false), lineMat),
    );
  }

  private buildStartPreview(doc: EditorDoc, path: TrackPath): void {
    const s = path.sample(0);
    const hw = doc.width / 2;
    const group = new THREE.Group();
    group.position.set(s.pos.x, s.pos.y + 0.08, s.pos.z);
    group.rotation.y = Math.atan2(s.tangent.x, s.tangent.z);
    const line = new THREE.Mesh(
      new THREE.PlaneGeometry(doc.width, 2.4),
      makeCheckerMaterial(),
    );
    line.rotation.x = -Math.PI / 2;
    group.add(line);
    // direction arrow
    const arrow = new THREE.Mesh(
      new THREE.ConeGeometry(1.4, 5, 3),
      new THREE.MeshBasicMaterial({ color: 0xc8f36a }),
    );
    arrow.rotation.x = -Math.PI / 2;
    arrow.rotation.z = Math.PI;
    arrow.position.set(0, 0.12, hw + 4);
    group.add(arrow);
    this.previewRoot.add(group);
  }

  // ------------------------------------------------------------- selection
  private updateSelectionVisual(): void {
    if (this.selectionBox) {
      this.helpersRoot.remove(this.selectionBox);
      this.selectionBox.dispose();
      this.selectionBox = null;
    }
    for (const h of this.spanHandles) {
      this.helpersRoot.remove(h.mesh);
      h.mesh.geometry.dispose();
      (h.mesh.material as THREE.Material).dispose();
    }
    this.spanHandles = [];
    const key = this.cb.getSelected();
    if (!key?.startsWith('obj:')) {
      if (this.ghostRoot.visible) return;
      return;
    }
    const id = key.slice(4);
    const doc = this.cb.getDoc();
    const obj = doc.objects.find((o) => o.id === id);
    const group = this.objectGroups.get(id);
    if (!obj || !group) return;
    this.selectionBox = new THREE.BoxHelper(group, 0xc8f36a);
    this.helpersRoot.add(this.selectionBox);
    if (obj.span && this.trackPath) {
      const total = this.trackPath.length;
      const path = this.trackPath;
      for (const which of ['from', 'to'] as const) {
        const d = wrapDist(which === 'from' ? obj.span.from : obj.span.to, total);
        const idx = path.wrap(Math.round(d / path.spacing));
        const s = path.sample(idx);
        const pos = new THREE.Vector3(
          s.pos.x + s.right.x * obj.span.lateral,
          s.pos.y + Math.min(obj.height, 8) * 0.5 + 1,
          s.pos.z + s.right.z * obj.span.lateral,
        );
        const mesh = new THREE.Mesh(
          new THREE.SphereGeometry(2.4, 14, 10),
          new THREE.MeshBasicMaterial({
            color: which === 'from' ? 0xf26745 : 0xc8f36a,
            depthTest: false,
            depthWrite: false,
          }),
        );
        mesh.renderOrder = 20;
        mesh.position.copy(pos);
        mesh.userData.spanHandle = which;
        mesh.userData.objId = obj.id;
        this.helpersRoot.add(mesh);
        this.spanHandles.push({ mesh, which, objId: obj.id });
      }
    }
  }

  // --------------------------------------------------------------- placement ghost
  updateGhost(): void {
    const type = this.cb.getPlacement();
    if (!type) {
      if (this.ghostRoot.children.length) {
        this.clearGroup(this.ghostRoot);
      }
      this.ghostRoot.visible = false;
      return;
    }
    this.ghostRoot.visible = true;
    if (this.ghostRoot.children.length === 0) {
      const spec = librarySpec(type);
      const ghost: TrackObject = {
        id: 'ghost',
        type,
        x: 0,
        z: 0,
        rotY: 0,
        sx: 1,
        sy: 1,
        sz: 1,
        width: spec.defaults.width,
        length: spec.defaults.length,
        height: spec.defaults.height,
      };
      const g = buildObjectGroup(ghost, this.trackPath ?? undefined);
      g.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.material) {
          const mats = Array.isArray(m.material) ? m.material : [m.material];
          for (const mat of mats) {
            (mat as THREE.MeshPhongMaterial).transparent = true;
            (mat as THREE.MeshPhongMaterial).opacity = 0.45;
          }
        }
      });
      this.ghostRoot.add(g);
    }
    this.ghostRoot.position.set(
      this.ghostPos.x,
      GROUND_Y,
      this.ghostPos.z,
    );
  }

  private ghostPos = new THREE.Vector3();

  // ------------------------------------------------------------ pointer input
  private setPointer(ev: PointerEvent): void {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
    this.pointer.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
  }

  private groundIntersection(): THREE.Vector3 | null {
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -GROUND_Y);
    const hit = new THREE.Vector3();
    return this.raycaster.ray.intersectPlane(plane, hit) ? hit : null;
  }

  private raycastObjectId(): string | null {
    const hits = this.raycaster.intersectObjects(this.objectsRoot.children, true);
    if (!hits.length) return null;
    let o: THREE.Object3D | null = hits[0].object;
    while (o) {
      if (o.userData.objId) return String(o.userData.objId);
      o = o.parent;
    }
    return null;
  }

  private raycastSpanHandle(): { objId: string; which: 'from' | 'to' } | null {
    const meshes = this.spanHandles.map((h) => h.mesh);
    if (!meshes.length) return null;
    const hits = this.raycaster.intersectObjects(meshes, false);
    if (!hits.length) return null;
    const ud = hits[0].object.userData as { objId: string; spanHandle: 'from' | 'to' };
    return { objId: ud.objId, which: ud.spanHandle };
  }

  private onPointerDown(ev: PointerEvent): void {
    if (!this.active) return;
    this.setPointer(ev);
    this.downPos = { x: ev.clientX, y: ev.clientY };
    this.moved = false;
    if (ev.button !== 0) return;
    const handle = this.raycastSpanHandle();
    if (handle) {
      this.spanDrag = handle;
      this.transform.detach();
      this.orbit.enabled = false;
      this.cb.beginEdit();
      try { this.renderer.domElement.setPointerCapture(ev.pointerId); } catch { /* synthetic */ }
    }
  }

  private onPointerMove(ev: PointerEvent): void {
    if (!this.active) return;
    this.setPointer(ev);
    if (this.downPos) {
      const dx = ev.clientX - this.downPos.x;
      const dy = ev.clientY - this.downPos.y;
      if (dx * dx + dy * dy > 16) this.moved = true;
    }
    const placement = this.cb.getPlacement();
    if (placement) {
      const hit = this.groundIntersection();
      if (hit) {
        this.ghostPos.copy(hit);
        this.updateGhost();
      }
    }
    if (this.spanDrag) {
      this.dragSpanToPointer();
    }
  }

  private dragSpanToPointer(): void {
    if (!this.spanDrag || !this.trackPath) return;
    const hit = this.groundIntersection();
    if (!hit) return;
    const doc = this.cb.getDoc();
    const obj = doc.objects.find((o) => o.id === this.spanDrag!.objId);
    if (!obj?.span) return;
    const near = this.trackPath.nearest(hit, -1);
    const d = wrapDist(near.index * this.trackPath.spacing, this.trackPath.length);
    const snap = this.cb.getSnap();
    const snapped = snap.enabled ? Math.round(d / snap.size) * snap.size : d;
    obj.span[this.spanDrag.which] = wrapDist(snapped, this.trackPath.length);
    this.rebuildObject(obj.id);
    // rebuildObject detaches/attaches transform; keep handles visible
    this.cb.requestRefresh();
  }

  private onPointerUp(ev: PointerEvent): void {
    if (!this.active) return;
    this.setPointer(ev);
    try { this.renderer.domElement.releasePointerCapture(ev.pointerId); } catch { /* synthetic */ }
    if (this.spanDrag) {
      this.spanDrag = null;
      this.orbit.enabled = true;
      this.cb.commitEdit();
      this.cb.requestRefresh();
      this.updateSelectionVisual();
      this.downPos = null;
      return;
    }
    if (ev.button !== 0) {
      this.downPos = null;
      return;
    }
    const wasClick = !!this.downPos && !this.moved;
    const down = this.downPos;
    this.downPos = null;
    if (!wasClick || !down) return;
    if (this.transform.dragging || this.transform.axis) return;
    const placement = this.cb.getPlacement();
    if (placement) {
      const hit = this.groundIntersection();
      if (hit) {
        this.cb.placeObject(placement, hit.x, hit.z);
        this.updateGhost();
      }
      return;
    }
    const id = this.raycastObjectId();
    if (id) {
      this.cb.select(`obj:${id}`);
      this.cb.requestRefresh();
    } else {
      this.cb.select(null);
      this.cb.requestRefresh();
    }
    void ev;
  }

  /** Screen position helper exposed for tests and editor framing. */
  projectToScreen(x: number, y: number, z: number): { x: number; y: number } {
    const r = this.renderer.domElement.getBoundingClientRect();
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    return {
      x: r.left + ((v.x + 1) / 2) * r.width,
      y: r.top + ((1 - v.y) / 2) * r.height,
    };
  }

  objectScreenPos(id: string): { x: number; y: number } | null {
    const g = this.objectGroups.get(id);
    if (!g) return null;
    const p = new THREE.Vector3();
    g.getWorldPosition(p);
    p.y += 1.5;
    return this.projectToScreen(p.x, p.y, p.z);
  }

  spanHandleScreen(id: string, which: 'from' | 'to'): { x: number; y: number } | null {
    const h = this.spanHandles.find((x) => x.objId === id && x.which === which);
    if (!h) return null;
    return this.projectToScreen(h.mesh.position.x, h.mesh.position.y, h.mesh.position.z);
  }

  objectAxisScreenPositions(id: string): { origin: { x: number; y: number }; x: { x: number; y: number }; y: { x: number; y: number }; z: { x: number; y: number } } | null {
    const g = this.objectGroups.get(id);
    if (!g) return null;
    const p = new THREE.Vector3();
    g.getWorldPosition(p);
    const origin = this.projectToScreen(p.x, p.y, p.z);
    const dist = this.camera.position.distanceTo(p);
    const factor =
      dist *
      Math.min(1.9 * Math.tan((Math.PI * this.camera.fov) / 360), 7) *
      (this.transform.size / 4);
    const axisLen = Math.max(1, factor * 0.5);
    // Scale gizmos are always local; translate/rotate follow the selected space.
    const local = this.transform.mode === 'scale' || this.transform.space === 'local';
    const dir = (x: number, y: number, z: number): THREE.Vector3 =>
      new THREE.Vector3(x, y, z).applyQuaternion(local ? g.quaternion : new THREE.Quaternion());
    const dx = dir(1, 0, 0);
    const dy = dir(0, 1, 0);
    const dz = dir(0, 0, 1);
    return {
      origin,
      x: this.projectToScreen(p.x + dx.x * axisLen, p.y + dx.y * axisLen, p.z + dx.z * axisLen),
      y: this.projectToScreen(p.x + dy.x * axisLen, p.y + dy.y * axisLen, p.z + dy.z * axisLen),
      z: this.projectToScreen(p.x + dz.x * axisLen, p.y + dz.y * axisLen, p.z + dz.z * axisLen),
    };
  }

  dispose(): void {
    this.active = false;
    window.cancelAnimationFrame(this.raf);
    this.resizeObs?.disconnect();
    this.transform.detach();
    this.orbit.dispose();
    this.transform.disconnect();
    const helper = this.transform.getHelper();
    this.scene.remove(helper);
    helper.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      const mats = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mats)) mats.forEach((m) => m.dispose());
      else mats?.dispose();
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

function makeKerbStripeTexture(a: string, b: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 16;
  const g = c.getContext('2d')!;
  g.fillStyle = b;
  g.fillRect(0, 0, 64, 16);
  g.fillStyle = a;
  g.fillRect(0, 0, 32, 16);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.NearestFilter;
  tex.repeat.set(1, 1);
  return tex;
}

function makeCheckerMaterial(): THREE.MeshBasicMaterial {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 16;
  const g = c.getContext('2d')!;
  const cells = 16;
  for (let x = 0; x < cells; x++) {
    for (let y = 0; y < 2; y++) {
      g.fillStyle = (x + y) % 2 === 0 ? '#ffffff' : '#111111';
      g.fillRect((x / cells) * 64, (y / 2) * 16, 64 / cells, 8);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  return new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide });
}
