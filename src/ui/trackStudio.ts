import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from 'three/addons/controls/TransformControls.js';
import type { TrackDef, SceneryKind, SceneryPlacement } from '../types';
import { buildDrawnTrack, polylineLength } from '../track/loopBuilder';

type Tool = 'draw' | 'edit' | 'object' | 'start' | 'pit' | 'kerbs';
type View = '2d' | '3d';
type Placeable = SceneryKind | 'bridge';

interface TrackStudioOptions {
  onSave: (def: TrackDef) => void;
  onCancel: () => void;
}

const OBJECTS: Array<{ kind: Placeable; label: string; hint: string }> = [
  { kind: 'grandstand', label: 'Grandstand', hint: 'Spectator structure' },
  { kind: 'billboard', label: 'Trackside board', hint: 'Advertising board' },
  { kind: 'building', label: 'Building', hint: 'Paddock / city structure' },
  { kind: 'hotel', label: 'Hotel', hint: 'Large landmark' },
  { kind: 'tree', label: 'Tree', hint: 'Trackside greenery' },
  { kind: 'tunnel', label: 'Tunnel', hint: 'Long track-spanning structure' },
  { kind: 'bridge', label: 'Bridge', hint: 'Raised span / overpass' },
  { kind: 'water', label: 'Water', hint: 'Harbour / water feature' },
];

function smoothPath(points: THREE.Vector3[]): THREE.Vector3[] {
  if (points.length < 3) return points.map((p) => p.clone());
  const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal', 0.45);
  return curve.getPoints(Math.max(160, points.length * 18)).slice(0, -1);
}

function createRoadGeometry(points: THREE.Vector3[], width: number): THREE.BufferGeometry {
  const samples = smoothPath(points);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i < samples.length; i++) {
    const current = samples[i];
    const tangent = samples[(i + 1) % samples.length].clone().sub(samples[(i - 1 + samples.length) % samples.length]).normalize();
    const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();
    const left = current.clone().addScaledVector(side, width * 0.5);
    const right = current.clone().addScaledVector(side, -width * 0.5);
    positions.push(left.x, left.y + 0.035, left.z, right.x, right.y + 0.035, right.z);
    uvs.push(0, i / samples.length * 18, 1, i / samples.length * 18);
    const next = (i + 1) % samples.length;
    indices.push(i * 2, i * 2 + 1, next * 2, i * 2 + 1, next * 2 + 1, next * 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function createProp(kind: Placeable, length = 100, width = 28): THREE.Group {
  const root = new THREE.Group();
  const concrete = new THREE.MeshStandardMaterial({ color: 0x687585, roughness: 0.82 });
  const roof = new THREE.MeshStandardMaterial({ color: 0x263544, roughness: 0.7 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x4d9ab4, roughness: 0.22, metalness: 0.18 });
  const foliage = new THREE.MeshStandardMaterial({ color: 0x4e7957, roughness: 0.94 });
  const water = new THREE.MeshStandardMaterial({ color: 0x267d98, roughness: 0.28, metalness: 0.14 });
  const box = (w: number, h: number, d: number, mat: THREE.Material, x: number, y: number, z: number) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    root.add(mesh);
  };
  if (kind === 'grandstand') {
    for (let row = 0; row < 4; row++) {
      box(length, 1.05, 3, concrete, 0, 0.55 + row * 1.05, -row * 3);
      box(length * 0.94, 0.65, 0.12, glass, 0, 0.7 + row * 1.05, -row * 3 + 1.55);
    }
    box(length + 2, 0.9, 15, roof, 0, 7.5, -4);
  } else if (kind === 'tree') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 8, 7), concrete);
    trunk.position.y = 4;
    root.add(trunk);
    const crown = new THREE.Mesh(new THREE.ConeGeometry(7, 16, 8), foliage);
    crown.position.y = 14;
    crown.castShadow = true;
    root.add(crown);
  } else if (kind === 'tunnel') {
    const span = Math.max(36, length);
    box(width + 8, 3.6, span, concrete, 0, 11, 0);
    box(3.5, 11, span, concrete, -width * 0.5 - 2, 5.5, 0);
    box(3.5, 11, span, concrete, width * 0.5 + 2, 5.5, 0);
    box(width + 6, 0.8, 1.5, roof, 0, 9.8, span * 0.5 - 0.75);
    box(width + 6, 0.8, 1.5, roof, 0, 9.8, -span * 0.5 + 0.75);
  } else if (kind === 'bridge') {
    const span = Math.max(36, length);
    box(width, 3, span, roof, 0, 9, 0);
    for (const z of [-span * 0.38, span * 0.38]) {
      box(3.5, 9, 4, concrete, -width * 0.34, 4.5, z);
      box(3.5, 9, 4, concrete, width * 0.34, 4.5, z);
    }
    box(width + 2, 0.7, span, glass, 0, 10.85, 0);
  } else if (kind === 'building' || kind === 'hotel') {
    const w = kind === 'hotel' ? 36 : 28;
    const d = kind === 'hotel' ? 28 : 22;
    const h = kind === 'hotel' ? 42 : 30;
    box(w, h, d, concrete, 0, h * 0.5, 0);
    for (let y = 5; y < h - 2; y += 7) {
      for (let x = -w * 0.38; x <= w * 0.38; x += 8) box(5, 3.4, 0.18, glass, x, y, d * 0.5 + 0.12);
    }
    box(w + 2, 2, d + 2, roof, 0, h + 1, 0);
  } else if (kind === 'billboard') {
    box(2, 13, 2, concrete, -8, 6.5, 0);
    box(2, 13, 2, concrete, 8, 6.5, 0);
    box(20, 8, 1.2, glass, 0, 14, 0);
    box(22, 0.7, 1.5, roof, 0, 18.2, 0);
  } else if (kind === 'water') {
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(160, 120), water);
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0.08;
    root.add(plane);
  }
  root.userData.kind = kind;
  root.userData.length = length;
  root.userData.width = width;
  return root;
}

export class TrackStudio {
  private root: HTMLElement;
  private options: TrackStudioOptions;
  private canvas: HTMLCanvasElement | null = null;
  private canvas2d: CanvasRenderingContext2D | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private controls: OrbitControls | null = null;
  private gizmo: TransformControls | null = null;
  private ground: THREE.Mesh | null = null;
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private tool: Tool = 'draw';
  private view: View = '2d';
  private activeKind: Placeable = 'grandstand';
  private points: Array<{ x: number; z: number }> = [];
  private dragIndex = -1;
  private selectedPointIndex = -1;
  private drawing = false;
  private selectedObject: THREE.Group | null = null;
  private objects: THREE.Group[] = [];
  private history: Array<Array<{ x: number; z: number }>> = [];
  private redo: Array<Array<{ x: number; z: number }>> = [];
  private built: TrackDef | null = null;
  private pathPoints: THREE.Vector3[] = [];
  private startOffset = 0;
  private pitEntryPosition = 0.86;
  private kerbStart: number | null = null;
  private kerbSegments: Array<{ start: number; end: number; side: -1 | 0 | 1 }> = [];
  private kerbSide: -1 | 0 | 1 = 0;
  private trackWidth = 18;
  private frame = 0;
  private disposed = false;
  private resizeObserver: ResizeObserver | null = null;
  private readonly sessionId = 'track-studio-' + Math.random().toString(36).slice(2);

  constructor(root: HTMLElement, options: TrackStudioOptions) {
    this.root = root;
    this.options = options;
  }

  mount(): void {
    this.root.innerHTML = [
      '<div class="ts-shell">',
      ' <header class="ts-header"><div><div class="ts-kicker">APEX PIXELS / CIRCUIT WORKSHOP</div><h2>TRACK STUDIO</h2><p>Shape the racing line. Build the environment. Preview it in 3D.</p></div>',
      ' <div class="ts-head-actions"><span class="ts-status" id="ts-status">UNSAVED TRACK</span><button class="btn small" id="ts-back">EXIT</button><button class="btn small primary" id="ts-save" disabled>SAVE TRACK</button></div></header>',
      ' <nav class="ts-toolbar"><div class="ts-tool-group"><button class="ts-tool active" data-tool="draw">Draw spline</button><button class="ts-tool" data-tool="edit">Edit points</button><button class="ts-tool" data-tool="object">Place objects</button><button class="ts-tool" data-tool="start">Start / finish</button><button class="ts-tool" data-tool="pit">Pit entry</button><button class="ts-tool" data-tool="kerbs">Kerb spans</button></div>',
      ' <div class="ts-toolbar-right"><button class="ts-view active" data-view="2d">2D PLAN</button><button class="ts-view" data-view="3d">3D SCENE</button><button class="ts-action" id="ts-undo" disabled>UNDO</button><button class="ts-action" id="ts-redo" disabled>REDO</button><button class="ts-action" id="ts-clear">CLEAR</button></div></nav>',
      ' <div class="ts-main"><aside class="ts-sidebar">',
      '  <section class="ts-card" id="ts-draw-panel"><div class="ts-card-title">ROAD GEOMETRY</div><label class="ts-field">Track width <b id="ts-width-value">18 m</b><input id="ts-width" type="range" min="8" max="28" step="1" value="18"></label><div class="ts-note">Freehand strokes are automatically faired into a smooth closed spline. Switch to Edit points to move or refine the curve.</div><label class="ts-field">Kerb side<select id="ts-kerb-side"><option value="0">Both sides</option><option value="-1">Left side</option><option value="1">Right side</option></select></label><button class="ts-action" id="ts-clear-kerbs">CLEAR KERB SPANS (0)</button></section>',
      '  <section class="ts-card" id="ts-object-panel"><div class="ts-card-title">OBJECT LIBRARY</div><div class="ts-object-grid" id="ts-object-grid"></div><div class="ts-note">Choose an object, then click the 3D ground plane to place it. Use the gizmo to move, rotate and scale it.</div><div class="ts-segment"><button data-transform="translate" class="active">MOVE</button><button data-transform="rotate">ROTATE</button><button data-transform="scale">SCALE</button></div></section>',
      '  <section class="ts-card"><div class="ts-card-title">SELECTED OBJECT</div><div id="ts-selected-name" class="ts-selected-name">Nothing selected</div><label class="ts-field">Span length <b id="ts-length-value">100 m</b><input id="ts-object-length" type="range" min="30" max="360" step="5" value="100" disabled></label><label class="ts-field">Width <b id="ts-object-width-value">28 m</b><input id="ts-object-width" type="range" min="8" max="90" step="2" value="28" disabled></label><button class="ts-action ts-danger" id="ts-delete-object" disabled>DELETE OBJECT</button></section>',
      '  <section class="ts-card"><div class="ts-card-title">TRACK SETTINGS</div><label class="ts-field">Circuit name<input id="ts-name" maxlength="28" value="MY CIRCUIT"></label><div class="ts-note" id="ts-marker-note">Start/finish and pit entry are positioned by clicking directly on the track in 2D Plan mode.</div><div class="ts-stats"><div><span>EST. LENGTH</span><b id="ts-track-length">—</b></div><div><span>CONTROL POINTS</span><b id="ts-point-count">0</b></div><div><span>SCENERY OBJECTS</span><b id="ts-object-count">0</b></div></div></section>',
      ' </aside><main class="ts-viewport"><div class="ts-viewport-top"><span id="ts-view-label">2D TRACK PLAN</span><span>SCROLL TO ZOOM · DRAW / EDIT IN PLAN · ORBIT IN 3D</span></div><div class="ts-plan-wrap" id="ts-plan-wrap"><canvas id="ts-plan" width="1200" height="720"></canvas><div class="ts-plan-hint" id="ts-plan-hint">DRAG TO DRAW A CLOSED TRACK · RELEASE TO PREVIEW THE SMOOTH SPLINE</div></div><div class="ts-three-wrap hidden" id="ts-three-wrap"></div><div class="ts-viewport-bottom"><span id="ts-tool-hint">DRAW: click and drag to sketch a complete lap.</span><span id="ts-build-error"></span></div></main></div>',
      ' <footer class="ts-footer"><span>CURVE-BASED ROAD AUTHORING</span><span>2D PLAN ↔ 3D SCENE · UNDO / REDO · DIRECT PLACEMENT</span></footer>',
      '</div>',
    ].join('');
    this.canvas = this.root.querySelector<HTMLCanvasElement>('#ts-plan');
    this.canvas2d = this.canvas?.getContext('2d') ?? null;
    this.bindUI();
    this.render2D();
    this.setTool('draw');
    this.resizeObserver = new ResizeObserver(() => this.resizeThree());
    const wrap = this.root.querySelector<HTMLElement>('#ts-three-wrap');
    if (wrap) this.resizeObserver.observe(wrap);
    window.addEventListener('keydown', this.onKeyDown);
  }

  private bindUI(): void {
    this.root.querySelector('#ts-back')?.addEventListener('click', () => this.disposeAnd(this.options.onCancel));
    this.root.querySelector('#ts-save')?.addEventListener('click', () => this.save());
    this.root.querySelectorAll<HTMLElement>('[data-tool]').forEach((button) => button.addEventListener('click', () => this.setTool(button.dataset.tool as Tool)));
    this.root.querySelectorAll<HTMLElement>('[data-view]').forEach((button) => button.addEventListener('click', () => this.setView(button.dataset.view as View)));
    this.root.querySelectorAll<HTMLElement>('[data-transform]').forEach((button) => button.addEventListener('click', () => {
      const mode = button.dataset.transform;
      this.gizmo?.setMode(mode as 'translate' | 'rotate' | 'scale');
      this.root.querySelectorAll('[data-transform]').forEach((el) => el.classList.toggle('active', el === button));
    }));
    this.root.querySelector('#ts-undo')?.addEventListener('click', () => this.undoTrack());
    this.root.querySelector('#ts-redo')?.addEventListener('click', () => this.redoTrack());
    this.root.querySelector('#ts-clear')?.addEventListener('click', () => {
      this.pushHistory();
      this.points = [];
      this.selectedPointIndex = -1;
      this.kerbSegments = [];
      this.kerbStart = null;
      this.built = null;
      this.pathPoints = [];
      this.refreshTrack();
      this.setStatus('EMPTY SKETCH');
    });
    this.root.querySelector<HTMLInputElement>('#ts-width')?.addEventListener('input', (event) => {
      this.trackWidth = Number((event.currentTarget as HTMLInputElement).value);
      this.setText('#ts-width-value', this.trackWidth + ' m');
      this.refreshTrack();
    });
    this.root.querySelector<HTMLInputElement>('#ts-object-length')?.addEventListener('input', (event) => {
      if (!this.selectedObject) return;
      const value = Number((event.currentTarget as HTMLInputElement).value);
      this.selectedObject.userData.length = value;
      this.setText('#ts-length-value', value + ' m');
      this.rebuildSelectedProp();
    });
    this.root.querySelector<HTMLInputElement>('#ts-object-width')?.addEventListener('input', (event) => {
      if (!this.selectedObject) return;
      const value = Number((event.currentTarget as HTMLInputElement).value);
      this.selectedObject.userData.width = value;
      this.setText('#ts-object-width-value', value + ' m');
      this.rebuildSelectedProp();
    });
    this.root.querySelector('#ts-delete-object')?.addEventListener('click', () => this.deleteSelectedObject());
    this.root.querySelector<HTMLSelectElement>('#ts-kerb-side')?.addEventListener('change', (event) => { this.kerbSide = Number((event.currentTarget as HTMLSelectElement).value) as -1 | 0 | 1; });
    this.root.querySelector('#ts-clear-kerbs')?.addEventListener('click', () => { this.kerbSegments = []; this.render2D(); this.updateStats(); this.setStatus('KERB SPANS CLEARED'); });
    const grid = this.root.querySelector<HTMLElement>('#ts-object-grid');
    if (grid) {
      grid.innerHTML = OBJECTS.map((object) => '<button class="ts-object" data-kind="' + object.kind + '"><span>' + object.label + '</span><small>' + object.hint + '</small></button>').join('');
      grid.querySelectorAll<HTMLElement>('[data-kind]').forEach((button) => button.addEventListener('click', () => {
        this.activeKind = button.dataset.kind as Placeable;
        grid.querySelectorAll('[data-kind]').forEach((item) => item.classList.toggle('active', item === button));
        this.setTool('object');
        this.setView('3d');
      }));
    }
    this.canvas?.addEventListener('pointerdown', this.onPlanDown);
    this.canvas?.addEventListener('pointermove', this.onPlanMove);
    this.canvas?.addEventListener('pointerup', this.onPlanUp);
    this.canvas?.addEventListener('pointercancel', this.onPlanUp);
    this.canvas?.addEventListener('wheel', (event) => {
      if (this.view !== '2d') return;
      event.preventDefault();
      this.planZoom = Math.max(0.65, Math.min(2.3, this.planZoom + (event.deltaY < 0 ? 0.08 : -0.08)));
      this.render2D();
    }, { passive: false });
  }

  private planZoom = 1;
  private onKeyDown = (event: KeyboardEvent): void => {
    if (!(this.root.isConnected)) return;
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      if (event.shiftKey) this.redoTrack(); else this.undoTrack();
    } else if (event.key === 'Escape') {
      this.disposeAnd(this.options.onCancel);
    } else if (event.key === 'Delete') {
      if (this.tool === 'edit' && this.selectedPointIndex >= 0 && this.points.length > 8) {
        event.preventDefault();
        this.pushHistory();
        this.points.splice(this.selectedPointIndex, 1);
        this.selectedPointIndex = -1;
        this.dragIndex = -1;
        this.refreshTrack();
        this.setStatus('CONTROL POINT REMOVED');
      } else {
        this.deleteSelectedObject();
      }
    }
  };

  private setTool(tool: Tool): void {
    this.tool = tool;
    this.root.querySelectorAll<HTMLElement>('[data-tool]').forEach((el) => el.classList.toggle('active', el.dataset.tool === tool));
    const objectPanel = this.root.querySelector<HTMLElement>('#ts-object-panel');
    const drawPanel = this.root.querySelector<HTMLElement>('#ts-draw-panel');
    if (objectPanel) objectPanel.classList.toggle('muted', tool !== 'object');
    if (drawPanel) drawPanel.classList.toggle('muted', tool === 'object');
    const hints: Record<Tool, string> = {
      draw: 'DRAW: click and drag to sketch a complete lap.',
      edit: 'EDIT: drag a control point to reshape the smooth spline. Add a point by clicking the curve.',
      object: 'OBJECT: click the ground plane in 3D to place the selected scenery item.',
      start: 'START / FINISH: click directly on the track to move the timing line.',
      pit: 'PIT ENTRY: click directly on the track to set the pit-lane entry marker.',
      kerbs: 'KERBS: drag along a section of track to place kerbs. Choose the side in Road Geometry.',
    };
    this.setText('#ts-tool-hint', hints[tool]);
    if (tool === 'object') this.setView('3d');
    else if (tool === 'draw' || tool === 'edit' || tool === 'kerbs') this.setView('2d');
  }

  private setView(view: View): void {
    this.view = view;
    this.root.querySelectorAll<HTMLElement>('[data-view]').forEach((el) => el.classList.toggle('active', el.dataset.view === view));
    this.root.querySelector('#ts-plan-wrap')?.classList.toggle('hidden', view !== '2d');
    this.root.querySelector('#ts-three-wrap')?.classList.toggle('hidden', view !== '3d');
    this.setText('#ts-view-label', view === '2d' ? '2D TRACK PLAN' : '3D SCENE VIEWPORT');
    if (view === '3d') {
      this.ensureThree();
      this.resizeThree();
    }
    this.render2D();
  }

  private ensureThree(): void {
    if (this.renderer) return;
    const wrap = this.root.querySelector<HTMLElement>('#ts-three-wrap');
    if (!wrap) return;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x101923);
    this.scene.fog = new THREE.Fog(0x101923, 900, 3600);
    this.camera = new THREE.PerspectiveCamera(48, 1, 0.1, 9000);
    this.camera.position.set(750, 620, 880);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    wrap.appendChild(this.renderer.domElement);
    this.renderer.domElement.addEventListener('pointerdown', this.onThreePointer);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.maxPolarAngle = Math.PI * 0.48;
    this.controls.minDistance = 45;
    this.controls.maxDistance = 4200;
    const hemi = new THREE.HemisphereLight(0xdcecff, 0x263529, 2.15);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffedcf, 2.25);
    sun.position.set(-500, 950, 350);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    this.scene.add(sun);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0x344b3d, roughness: 1 });
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(5000, 5000), groundMat);
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.position.y = -0.4;
    this.ground.receiveShadow = true;
    this.ground.name = 'ground';
    this.scene.add(this.ground);
    const grid = new THREE.GridHelper(2400, 60, 0x557166, 0x42554b);
    grid.position.y = -0.25;
    this.scene.add(grid);
    this.gizmo = new TransformControls(this.camera, this.renderer.domElement);
    this.gizmo.setSize(0.85);
    this.gizmo.addEventListener('dragging-changed', (event) => {
      if (this.controls) this.controls.enabled = !event.value;
    });
    this.gizmo.addEventListener('objectChange', () => this.syncObjectSelection());
    this.scene.add(this.gizmo.getHelper());
    this.rebuildThreeTrack();
    this.frameLoop();
  }

  private frameLoop = (): void => {
    if (this.disposed || !this.renderer || !this.scene || !this.camera) return;
    this.frame = requestAnimationFrame(this.frameLoop);
    this.controls?.update();
    this.renderer.render(this.scene, this.camera);
  };

  private resizeThree(): void {
    if (!this.renderer || !this.camera) return;
    const wrap = this.root.querySelector<HTMLElement>('#ts-three-wrap');
    if (!wrap) return;
    const width = Math.max(1, wrap.clientWidth);
    const height = Math.max(1, wrap.clientHeight);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  private rebuildThreeTrack(): void {
    if (!this.scene) return;
    const previous = this.scene.getObjectByName('track-root');
    if (previous) this.scene.remove(previous);
    const group = new THREE.Group();
    group.name = 'track-root';
    if (this.pathPoints.length >= 8) {
      const geometry = createRoadGeometry(this.pathPoints, this.trackWidth);
      const asphalt = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x333b45, roughness: 0.94, side: THREE.DoubleSide }));
      asphalt.receiveShadow = true;
      group.add(asphalt);
      const edgeLine = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(smoothPath(this.pathPoints).map((point) => point.clone().setY(0.09))),
        new THREE.LineBasicMaterial({ color: 0x9daab5, transparent: true, opacity: 0.85 }),
      );
      group.add(edgeLine);
      const samples = smoothPath(this.pathPoints);
      const start = samples[Math.floor(this.startOffset * samples.length)];
      if (start) {
        const marker = new THREE.Mesh(new THREE.BoxGeometry(this.trackWidth + 2, 0.35, 3), new THREE.MeshStandardMaterial({ color: 0xe9edf2 }));
        marker.position.copy(start);
        marker.position.y = 0.22;
        group.add(marker);
      }
      this.kerbSegments.forEach((segment) => {
        const from = Math.floor(segment.start * samples.length);
        const span = Math.max(2, Math.floor((((segment.end - segment.start) % 1 + 1) % 1) * samples.length));
        const drawKerbSide = (side: number) => {
          const linePoints: THREE.Vector3[] = [];
          for (let i = 0; i <= span; i++) {
            const index = (from + i) % samples.length;
            const current = samples[index];
            const before = samples[(index - 1 + samples.length) % samples.length];
            const after = samples[(index + 1) % samples.length];
            const tangent = after.clone().sub(before).normalize();
            const normal = new THREE.Vector3(-tangent.z, 0, tangent.x);
            linePoints.push(current.clone().addScaledVector(normal, side * (this.trackWidth * 0.5 + 1.6)).setY(0.13));
          }
          group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(linePoints), new THREE.LineBasicMaterial({ color: 0xe7b95a })));
        };
        if (segment.side === 0) { drawKerbSide(-1); drawKerbSide(1); } else drawKerbSide(segment.side);
      });
      const pit = samples[Math.floor(this.pitEntryPosition * samples.length)];
      if (pit) {
        const marker = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 1.1, 12), new THREE.MeshStandardMaterial({ color: 0xff9a58, emissive: 0x5c2610 }));
        marker.position.set(pit.x, 1.1, pit.z);
        group.add(marker);
      }
    }
    this.scene.add(group);
    this.objects.forEach((object) => this.scene?.add(object));
    if (this.selectedObject && this.gizmo) this.gizmo.attach(this.selectedObject);
  }

  private rebuildPath(): void {
    if (this.points.length < 8) {
      this.pathPoints = [];
      this.built = null;
      return;
    }
    const result = buildDrawnTrack(this.points, 'PREVIEW', 0, this.sessionId, {
      smoothness: 0.92,
      width: this.trackWidth,
    });
    if (!result.def) {
      this.pathPoints = [];
      this.built = null;
      return;
    }
    this.built = result.def;
    this.pathPoints = result.def.points.map((point) => new THREE.Vector3(point.x, 0, point.z));
    this.rebuildThreeTrack();
  }

  private refreshTrack(): void {
    this.rebuildPath();
    this.render2D();
    this.updateStats();
  }

  private render2D(): void {
    if (!this.canvas || !this.canvas2d) return;
    const ctx = this.canvas2d;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#101923';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(126,157,177,0.12)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.scale(this.planZoom, this.planZoom);
    ctx.translate(-w * 0.5, -h * 0.5);
    if (this.points.length > 2) {
      const preview = this.points.map((p) => new THREE.Vector3((p.x - w * 0.5) * 2, 0, (p.z - h * 0.5) * 2));
      const sampled = smoothPath(preview);
      const mapped = sampled.map((p) => ({ x: p.x * 0.5 + w * 0.5, z: p.z * 0.5 + h * 0.5 }));
      const trace = () => {
        ctx.beginPath();
        mapped.forEach((p, index) => index === 0 ? ctx.moveTo(p.x, p.z) : ctx.lineTo(p.x, p.z));
        ctx.closePath();
      };
      trace(); ctx.strokeStyle = 'rgba(0,0,0,0.72)'; ctx.lineWidth = 40; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
      trace(); ctx.strokeStyle = '#3b4c5c'; ctx.lineWidth = 29; ctx.stroke();
      trace(); ctx.strokeStyle = '#a1afbb'; ctx.lineWidth = 1.4; ctx.setLineDash([12, 10]); ctx.stroke(); ctx.setLineDash([]);
      this.kerbSegments.forEach((segment) => {
        const from = Math.floor(segment.start * mapped.length);
        const span = Math.max(2, Math.floor((((segment.end - segment.start) % 1 + 1) % 1) * mapped.length));
        const drawSide = (side: number) => {
          ctx.beginPath();
          for (let i = 0; i <= span; i++) {
            const point = mapped[(from + i) % mapped.length];
            const before = mapped[(from + i - 1 + mapped.length) % mapped.length];
            const after = mapped[(from + i + 1) % mapped.length];
            const dx = after.x - before.x, dz = after.z - before.z;
            const mag = Math.max(1, Math.hypot(dx, dz));
            const x = point.x - dz / mag * side * 17;
            const z = point.z + dx / mag * side * 17;
            if (i === 0) ctx.moveTo(x, z); else ctx.lineTo(x, z);
          }
          ctx.strokeStyle = '#e7b95a'; ctx.lineWidth = 5; ctx.setLineDash([]); ctx.stroke();
        };
        if (segment.side === 0) { drawSide(-1); drawSide(1); } else drawSide(segment.side);
      });
      const drawMarker = (progress: number, color: string, label: string) => {
        const point = mapped[Math.floor(progress * mapped.length) % mapped.length];
        if (!point) return;
        ctx.beginPath(); ctx.arc(point.x, point.z, 9, 0, Math.PI * 2);
        ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#101923'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#f3f7fa'; ctx.font = 'bold 12px monospace'; ctx.fillText(label, point.x + 12, point.z - 9);
      };
      drawMarker(this.startOffset, '#e9edf2', 'S/F');
      drawMarker(this.pitEntryPosition, '#ff9a58', 'PIT');
    }
    this.points.forEach((point, index) => {
      ctx.beginPath(); ctx.arc(point.x, point.z, index === this.dragIndex ? 10 : 6, 0, Math.PI * 2);
      ctx.fillStyle = index === this.selectedPointIndex ? '#e7b95a' : index === 0 ? '#f4cb69' : '#55d7e8'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = '#101923'; ctx.stroke();
    });
    ctx.restore();
    ctx.fillStyle = 'rgba(233,239,245,0.7)';
    ctx.font = '16px monospace';
    ctx.fillText('CONTROL POINTS  ' + this.points.length, 22, 34);
    if (this.startOffset) ctx.fillText('START / FINISH  ' + Math.round(this.startOffset * 100) + '%', 22, 60);
  }

  private onPlanDown = (event: PointerEvent): void => {
    if (!this.canvas) return;
    const point = this.planPoint(event);
    if (this.tool === 'draw') {
      this.pushHistory();
      this.points = [point];
      this.selectedPointIndex = -1;
      this.drawing = true;
      this.dragIndex = -1;
      this.canvas.setPointerCapture(event.pointerId);
      this.refreshTrack();
      return;
    }
    if (this.tool === 'edit') {
      let nearest = -1;
      let best = 19 * 19;
      this.points.forEach((p, index) => {
        const d = (p.x - point.x) ** 2 + (p.z - point.z) ** 2;
        if (d < best) { nearest = index; best = d; }
      });
      this.pushHistory();
      if (nearest >= 0) { this.dragIndex = nearest; this.selectedPointIndex = nearest; }
      else {
        let segment = 0;
        let min = Infinity;
        for (let i = 0; i < this.points.length; i++) {
          const a = this.points[i], b = this.points[(i + 1) % this.points.length];
          const d = this.segmentDistance(point, a, b);
          if (d < min) { min = d; segment = i; }
        }
        this.points.splice(segment + 1, 0, point);
        this.dragIndex = segment + 1;
        this.selectedPointIndex = segment + 1;
      }
      this.canvas.setPointerCapture(event.pointerId);
      this.refreshTrack();
      return;
    }
    if (this.tool === 'kerbs') {
      this.kerbStart = this.closestTrackProgress(point);
      if (this.kerbStart != null) this.canvas.setPointerCapture(event.pointerId);
      return;
    }
    if (this.tool === 'start' || this.tool === 'pit') {
      const progress = this.closestTrackProgress(point);
      if (progress != null) {
        if (this.tool === 'start') this.startOffset = progress;
        else this.pitEntryPosition = Math.max(0.72, Math.min(0.96, progress));
        this.rebuildThreeTrack();
        this.refreshTrack();
        this.setText('#ts-marker-note', 'START: ' + Math.round(this.startOffset * 100) + '% · PIT ENTRY: ' + Math.round(this.pitEntryPosition * 100) + '%');
      }
    }
  };

  private onPlanMove = (event: PointerEvent): void => {
    if (!this.canvas) return;
    const point = this.planPoint(event);
    if (this.drawing) {
      const last = this.points[this.points.length - 1];
      if (!last || Math.hypot(last.x - point.x, last.z - point.z) > 8) {
        this.points.push(point);
        this.refreshTrack();
      }
    } else if (this.dragIndex >= 0 && this.tool === 'edit') {
      this.points[this.dragIndex] = point;
      this.refreshTrack();
    }
  };

  private onPlanUp = (event?: PointerEvent): void => {
    this.drawing = false;
    if (this.kerbStart != null && event) {
      const end = this.closestTrackProgress(this.planPoint(event));
      if (end != null) {
        const span = ((end - this.kerbStart) % 1 + 1) % 1;
        if (span > 0.008) this.kerbSegments.push({ start: this.kerbStart, end, side: this.kerbSide });
        this.setStatus(span > 0.008 ? 'KERB STRETCH ADDED' : 'KERB STRETCH TOO SHORT');
      }
      this.kerbStart = null;
      this.render2D();
      this.updateStats();
      return;
    }
    this.dragIndex = -1;
    if (this.points.length >= 8) {
      this.refreshTrack();
      this.setStatus('SPLINE PREVIEW READY');
      this.root.querySelector('#ts-save')?.removeAttribute('disabled');
    }
  };

  private planPoint(event: PointerEvent): { x: number; z: number } {
    const rect = this.canvas!.getBoundingClientRect();
    const sx = (event.clientX - rect.left) * this.canvas!.width / rect.width;
    const sz = (event.clientY - rect.top) * this.canvas!.height / rect.height;
    return {
      x: Math.max(18, Math.min(this.canvas!.width - 18, 600 + (sx - 600) / this.planZoom)),
      z: Math.max(18, Math.min(this.canvas!.height - 18, 360 + (sz - 360) / this.planZoom)),
    };
  }

  private segmentDistance(p: { x: number; z: number }, a: { x: number; z: number }, b: { x: number; z: number }): number {
    const dx = b.x - a.x, dz = b.z - a.z;
    const length = dx * dx + dz * dz;
    const t = length < 1e-9 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / length));
    return (p.x - a.x - dx * t) ** 2 + (p.z - a.z - dz * t) ** 2;
  }

  private closestTrackProgress(point: { x: number; z: number }): number | null {
    if (this.points.length < 3) return null;
    let best = Infinity, bestIndex = 0;
    const samples = smoothPath(this.points.map((p) => new THREE.Vector3(p.x, 0, p.z)));
    samples.forEach((sample, index) => {
      const x = sample.x * 0.5 + 600, z = sample.z * 0.5 + 360;
      const d = (x - point.x) ** 2 + (z - point.z) ** 2;
      if (d < best) { best = d; bestIndex = index; }
    });
    return bestIndex / samples.length;
  }

  private onThreePointer = (event: PointerEvent): void => {
    if (!this.renderer || !this.camera || !this.scene || !this.ground) return;
    if (this.gizmo?.dragging) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const gizmoHelper = this.gizmo?.getHelper();
    if (gizmoHelper && this.raycaster.intersectObject(gizmoHelper, true).length) return;
    const road = this.scene.getObjectByName('track-root');
    if (this.tool === 'start' || this.tool === 'pit') {
      const trackHit = road ? this.raycaster.intersectObject(road, true)[0] : undefined;
      if (!trackHit) return;
      const progress = this.closestWorldProgress(trackHit.point);
      if (this.tool === 'start') this.startOffset = progress; else this.pitEntryPosition = Math.max(0.72, Math.min(0.96, progress));
      this.rebuildThreeTrack();
      this.setText('#ts-marker-note', 'START: ' + Math.round(this.startOffset * 100) + '% · PIT ENTRY: ' + Math.round(this.pitEntryPosition * 100) + '%');
      return;
    }
    if (this.tool !== 'object') return;
    const objectMeshes = this.objects.flatMap((object) => object.children);
    const objectHit = objectMeshes.length ? this.raycaster.intersectObjects(objectMeshes, true)[0] : undefined;
    if (objectHit) {
      let candidate: THREE.Object3D | null = objectHit.object;
      while (candidate && !(candidate instanceof THREE.Group && candidate.userData.kind)) candidate = candidate.parent;
      if (candidate instanceof THREE.Group) this.selectObject(candidate);
      return;
    }
    const hit = this.raycaster.intersectObject(this.ground, false)[0];
    if (!hit) return;
    const group = createProp(this.activeKind, 100, 28);
    group.position.set(hit.point.x, 0, hit.point.z);
    const nearest = this.closestWorldPath(hit.point);
    if (nearest) group.rotation.y = nearest.yaw;
    this.objects.push(group);
    this.scene.add(group);
    this.selectObject(group);
    this.updateStats();
    this.setStatus(this.activeKind.toUpperCase() + ' PLACED');
  };

  private closestWorldProgress(point: THREE.Vector3): number {
    const samples = smoothPath(this.pathPoints);
    let best = Infinity, index = 0;
    samples.forEach((p, i) => {
      const d = (p.x - point.x) ** 2 + (p.z - point.z) ** 2;
      if (d < best) { best = d; index = i; }
    });
    return samples.length ? index / samples.length : 0;
  }

  private closestWorldPath(point: THREE.Vector3): { yaw: number } | null {
    if (this.pathPoints.length < 3) return null;
    const samples = smoothPath(this.pathPoints);
    let best = Infinity, index = 0;
    samples.forEach((p, i) => {
      const d = (p.x - point.x) ** 2 + (p.z - point.z) ** 2;
      if (d < best) { best = d; index = i; }
    });
    const a = samples[index], b = samples[(index + 1) % samples.length];
    return { yaw: Math.atan2(b.x - a.x, b.z - a.z) };
  }

  private selectObject(group: THREE.Group | null): void {
    this.selectedObject = group;
    if (group && this.gizmo) this.gizmo.attach(group);
    else this.gizmo?.detach();
    this.setText('#ts-selected-name', group ? String(group.userData.kind).toUpperCase() : 'Nothing selected');
    const length = this.root.querySelector<HTMLInputElement>('#ts-object-length');
    const width = this.root.querySelector<HTMLInputElement>('#ts-object-width');
    const del = this.root.querySelector<HTMLButtonElement>('#ts-delete-object');
    if (length) { length.disabled = !group; length.value = String(group?.userData.length ?? 100); }
    if (width) { width.disabled = !group; width.value = String(group?.userData.width ?? 28); }
    if (del) del.disabled = !group;
    this.setText('#ts-length-value', (group?.userData.length ?? 100) + ' m');
    this.setText('#ts-object-width-value', (group?.userData.width ?? 28) + ' m');
  }

  private rebuildSelectedProp(): void {
    if (!this.selectedObject || !this.scene) return;
    const old = this.selectedObject;
    const replacement = createProp(old.userData.kind as Placeable, Number(old.userData.length ?? 100), Number(old.userData.width ?? 28));
    replacement.position.copy(old.position);
    replacement.rotation.copy(old.rotation);
    replacement.scale.copy(old.scale);
    const index = this.objects.indexOf(old);
    if (index >= 0) this.objects[index] = replacement;
    this.scene.remove(old);
    this.scene.add(replacement);
    this.selectObject(replacement);
  }

  private syncObjectSelection(): void {
    if (!this.selectedObject) return;
    this.selectedObject.updateMatrixWorld(true);
    this.updateStats();
  }

  private deleteSelectedObject(): void {
    if (!this.selectedObject) return;
    this.scene?.remove(this.selectedObject);
    this.objects = this.objects.filter((item) => item !== this.selectedObject);
    this.selectObject(null);
    this.updateStats();
  }

  private pushHistory(): void {
    this.history.push(this.points.map((p) => ({ ...p })));
    if (this.history.length > 50) this.history.shift();
    this.redo.length = 0;
    this.updateHistoryButtons();
  }

  private undoTrack(): void {
    if (!this.history.length) return;
    this.redo.push(this.points.map((p) => ({ ...p })));
    this.points = this.history.pop() ?? [];
    this.refreshTrack();
    this.updateHistoryButtons();
  }

  private redoTrack(): void {
    if (!this.redo.length) return;
    this.history.push(this.points.map((p) => ({ ...p })));
    this.points = this.redo.pop() ?? [];
    this.refreshTrack();
    this.updateHistoryButtons();
  }

  private updateHistoryButtons(): void {
    const undo = this.root.querySelector<HTMLButtonElement>('#ts-undo');
    const redo = this.root.querySelector<HTMLButtonElement>('#ts-redo');
    if (undo) undo.disabled = this.history.length === 0;
    if (redo) redo.disabled = this.redo.length === 0;
  }

  private updateStats(): void {
    const length = this.pathPoints.length > 2
      ? polylineLength(this.built?.points ?? [], true) / 1000
      : 0;
    this.setText('#ts-track-length', length ? length.toFixed(2) + ' km' : '—');
    this.setText('#ts-point-count', String(this.points.length));
    this.setText('#ts-object-count', String(this.objects.length));
    const clearKerbs = this.root.querySelector<HTMLElement>('#ts-clear-kerbs');
    if (clearKerbs) clearKerbs.textContent = 'CLEAR KERB SPANS (' + this.kerbSegments.length + ')';
  }

  private setText(selector: string, value: string): void {
    const el = this.root.querySelector<HTMLElement>(selector);
    if (el) el.textContent = value;
  }

  private setStatus(value: string): void {
    this.setText('#ts-status', value);
  }

  private save(): void {
    const name = this.root.querySelector<HTMLInputElement>('#ts-name')?.value.trim() || 'My Circuit';
    const result = buildDrawnTrack(this.points, name, 0, this.sessionId, {
      smoothness: 0.92,
      width: this.trackWidth,
    });
    const error = this.root.querySelector<HTMLElement>('#ts-build-error');
    if (!result.def) {
      if (error) error.textContent = result.error ?? 'Add a little more track before saving.';
      return;
    }
    result.def.environment = {
      startOffset: this.startOffset,
      pitEntryPosition: this.pitEntryPosition,
      kerbSegments: this.kerbSegments.map((segment) => ({ ...segment })),
      objects: this.objects.map((object, index) => ({
        id: 'placed-' + index,
        kind: object.userData.kind as SceneryKind,
        x: object.position.x,
        z: object.position.z,
        rotation: object.rotation.y,
        scale: Math.max(0.4, Math.min(5, object.scale.x)),
        length: Number(object.userData.length ?? 100),
        width: Number(object.userData.width ?? 28),
      })) as SceneryPlacement[],
    };
    this.setStatus('SAVING TRACK');
    this.dispose();
    this.options.onSave(result.def);
  }

  private dispose(): void {
    this.disposed = true;
    if (this.frame) cancelAnimationFrame(this.frame);
    window.removeEventListener('keydown', this.onKeyDown);
    this.resizeObserver?.disconnect();
    this.controls?.dispose();
    this.gizmo?.dispose();
    this.renderer?.domElement.removeEventListener('pointerdown', this.onThreePointer);
    this.renderer?.dispose();
    this.renderer?.domElement.remove();
  }

  private disposeAnd(callback: () => void): void {
    this.dispose();
    callback();
  }
}
