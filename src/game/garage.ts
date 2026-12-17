import * as THREE from 'three';
import type { LiveryConfig } from '../types';
import { createCarVisual, type CarVisual } from '../car/model';
import { makeCanvas, toTexture } from '../core/textures';

export class GarageScene {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  private car: CarVisual;
  private turntable = new THREE.Group();
  private time = 0;
  private autoRotate = true;
  private zoom = 1;
  private dragging = false;
  private lastPointerX = 0;
  private readonly basePos = new THREE.Vector3(4.6, 2.9, 7.6);
  private readonly lookTarget = new THREE.Vector3(0, 0.85, 0);

  constructor(livery: LiveryConfig) {
    this.scene.background = new THREE.Color(0x070b14);
    this.camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 120);
    this.camera.position.copy(this.basePos);
    this.camera.lookAt(this.lookTarget);

    const hemi = new THREE.HemisphereLight(0x7ea8ff, 0x0a0e18, 1.1);
    this.scene.add(hemi);
    this.scene.add(new THREE.AmbientLight(0x334466, 0.9));
    const key = new THREE.DirectionalLight(0xffe6c8, 2.2);
    key.position.set(6, 9, 5);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x35e7ff, 1.6);
    rim.position.set(-7, 4, -6);
    this.scene.add(rim);
    const rim2 = new THREE.DirectionalLight(0xff3d81, 1.2);
    rim2.position.set(3, 2, -8);
    this.scene.add(rim2);

    // floor grid texture
    const canvas = makeCanvas(64);
    const g = canvas.getContext('2d')!;
    g.fillStyle = '#0b1220';
    g.fillRect(0, 0, 64, 64);
    g.strokeStyle = 'rgba(53,231,255,0.35)';
    g.lineWidth = 1;
    g.strokeRect(0.5, 0.5, 63, 63);
    g.strokeStyle = 'rgba(53,231,255,0.1)';
    for (let i = 16; i < 64; i += 16) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 64);
      g.stroke();
      g.beginPath();
      g.moveTo(0, i);
      g.lineTo(64, i);
      g.stroke();
    }
    const gridTex = toTexture(canvas);
    gridTex.repeat.set(24, 24);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 60),
      new THREE.MeshPhongMaterial({ map: gridTex, color: 0x7fa8c8 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.02;
    this.scene.add(floor);

    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 5.0, 0.36, 24),
      new THREE.MeshPhongMaterial({ color: 0x131c2c, flatShading: true, shininess: 60 }),
    );
    platform.position.y = 0.05;
    this.scene.add(platform);
    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.7, 0.07, 4, 28),
      new THREE.MeshBasicMaterial({ color: 0x35e7ff }),
    );
    rimRing.rotation.x = -Math.PI / 2;
    rimRing.position.y = 0.25;
    this.scene.add(rimRing);

    // neon pylons in the background
    const colors = [0x35e7ff, 0xff3d81, 0x9dff5c];
    colors.forEach((c, i) => {
      const pylon = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 9, 0.16),
        new THREE.MeshBasicMaterial({ color: c }),
      );
      pylon.position.set(-9 + i * 9, 4.2, -10);
      this.scene.add(pylon);
    });

    this.car = createCarVisual(livery);
    this.car.group.scale.setScalar(1.75);
    this.car.group.position.y = 0.15;
    this.turntable.add(this.car.group);
    this.scene.add(this.turntable);
    this.turntable.rotation.y = -0.6;

    // title plinth
    const label = document.createElement('canvas');
    label.width = 256;
    label.height = 64;
    const lg = label.getContext('2d')!;
    lg.fillStyle = '#070b14';
    lg.fillRect(0, 0, 256, 64);
    lg.fillStyle = '#35e7ff';
    lg.font = 'bold 30px monospace';
    lg.textAlign = 'center';
    lg.textBaseline = 'middle';
    lg.fillText('APEX PIXELS F1', 128, 34);
    const labTex = new THREE.CanvasTexture(label);
    labTex.magFilter = THREE.NearestFilter;
    labTex.minFilter = THREE.NearestFilter;
    labTex.generateMipmaps = false;
    const plinth = new THREE.Mesh(
      new THREE.PlaneGeometry(11, 2.75),
      new THREE.MeshBasicMaterial({ map: labTex }),
    );
    plinth.position.set(0, 3.3, -11);
    this.scene.add(plinth);
  }

  setLivery(l: LiveryConfig): void {
    this.car.setLivery(l);
  }

  setAutoRotate(on: boolean): void {
    this.autoRotate = on;
  }

  get isAutoRotating(): boolean {
    return this.autoRotate;
  }

  setZoom(z: number): void {
    this.zoom = Math.max(0.55, Math.min(1.8, z));
    const offset = this.basePos.clone().sub(this.lookTarget).multiplyScalar(this.zoom);
    this.camera.position.copy(this.lookTarget).add(offset);
    this.camera.lookAt(this.lookTarget);
  }

  zoomBy(delta: number): void {
    this.setZoom(this.zoom + delta);
  }

  rotateBy(deltaRadians: number): void {
    this.turntable.rotation.y += deltaRadians;
  }

  /** Mouse / touch drag rotation and wheel zoom on the main canvas. */
  attachControls(canvas: HTMLCanvasElement, isActive: () => boolean): void {
    canvas.addEventListener('pointerdown', (ev) => {
      if (!isActive() || ev.button > 0) return;
      this.dragging = true;
      this.lastPointerX = ev.clientX;
      try {
        canvas.setPointerCapture(ev.pointerId);
      } catch {
        /* synthetic pointers */
      }
    });
    canvas.addEventListener('pointermove', (ev) => {
      if (!this.dragging || !isActive()) return;
      const dx = ev.clientX - this.lastPointerX;
      this.lastPointerX = ev.clientX;
      this.rotateBy(dx * 0.012);
    });
    const end = () => {
      this.dragging = false;
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    canvas.addEventListener(
      'wheel',
      (ev) => {
        if (!isActive()) return;
        ev.preventDefault();
        this.zoomBy(ev.deltaY > 0 ? 0.12 : -0.12);
      },
      { passive: false },
    );
  }

  update(dt: number): void {
    this.time += dt;
    if (this.autoRotate && !this.dragging) this.turntable.rotation.y += dt * 0.4;
    this.turntable.position.y = Math.sin(this.time * 0.8) * 0.015;
  }

  setAspect(a: number): void {
    this.camera.aspect = a;
    this.camera.updateProjectionMatrix();
  }
}
