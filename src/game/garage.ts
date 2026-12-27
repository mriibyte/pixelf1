import * as THREE from 'three';
import type { LiveryConfig } from '../types';
import { createCarVisual, type CarVisual } from '../car/model';
import { concreteTexture, makeCanvas, toTexture, drawPixelText } from '../core/textures';
import { PAL } from '../art/palette';

const hex = (s: string): number => parseInt(s.slice(1), 16);

export class GarageScene {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly turntable = new THREE.Group();
  private car: CarVisual;
  private time = 0;
  private autoRotate = true;
  private zoom = 1;
  private dragging = false;
  private lastPointerX = 0;
  private readonly basePos = new THREE.Vector3(4.6, 2.9, 7.6);
  private readonly lookTarget = new THREE.Vector3(0, 0.95, 0);

  constructor(livery: LiveryConfig) {
    // Bright daylight showroom: the car must read in good light for close-ups.
    this.scene.background = new THREE.Color(hex(PAL.SKY_LOW));
    this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 140);
    this.camera.position.copy(this.basePos);
    this.camera.lookAt(this.lookTarget);

    this.scene.add(new THREE.HemisphereLight(hex(PAL.SKY_LOW), hex(PAL.SAND_HAZE), 1.15));
    this.scene.add(new THREE.AmbientLight(hex(PAL.FOG), 0.45));
    const key = new THREE.DirectionalLight(hex(PAL.SUN_CREAM), 2.5);
    key.position.set(7, 11, 7);
    this.scene.add(key);
    const fill = new THREE.DirectionalLight(hex(PAL.SKY_LOW), 1.0);
    fill.position.set(-8, 5, 4);
    this.scene.add(fill);
    const rim = new THREE.DirectionalLight(hex(PAL.PAPER), 0.9);
    rim.position.set(-3, 5, -9);
    this.scene.add(rim);

    // Concrete showroom floor with 8 m panel joints on a 16 m tile.
    const floorTex = concreteTexture();
    floorTex.repeat.set(6, 6);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 90),
      new THREE.MeshPhongMaterial({
        map: floorTex,
        color: 0xffffff,
        shininess: 8,
        specular: new THREE.Color(hex(PAL.SLATE)),
      }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    this.scene.add(floor);

    // Low octagonal turntable with a yellow ring and a paper inner line.
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(4.9, 5.15, 0.38, 16),
      new THREE.MeshPhongMaterial({ color: hex(PAL.CHARCOAL), flatShading: true, shininess: 12 }),
    );
    platform.position.y = 0.02;
    this.scene.add(platform);
    const rimRing = new THREE.Mesh(
      new THREE.RingGeometry(4.45, 4.75, 16),
      new THREE.MeshBasicMaterial({ color: hex(PAL.KERB_YELLOW), side: THREE.DoubleSide }),
    );
    rimRing.rotation.x = -Math.PI / 2;
    rimRing.position.y = 0.225;
    this.scene.add(rimRing);
    const innerLine = new THREE.Mesh(
      new THREE.RingGeometry(2.15, 2.25, 24),
      new THREE.MeshBasicMaterial({ color: hex(PAL.BONE), side: THREE.DoubleSide }),
    );
    innerLine.rotation.x = -Math.PI / 2;
    innerLine.position.y = 0.225;
    this.scene.add(innerLine);

    // Back wall: neutral panels with a red ribbon and dark floor band.
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(46, 13, 0.6),
      new THREE.MeshPhongMaterial({ color: hex(PAL.BONE), flatShading: true }),
    );
    wall.position.set(0, 6.4, -13);
    this.scene.add(wall);
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(46, 0.8, 0.66),
      new THREE.MeshPhongMaterial({ color: hex(PAL.KERB_RED), flatShading: true }),
    );
    ribbon.position.set(0, 7.4, -12.7);
    this.scene.add(ribbon);
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(46, 1.4, 0.66),
      new THREE.MeshPhongMaterial({ color: hex(PAL.CHARCOAL), flatShading: true }),
    );
    band.position.set(0, 0.7, -12.7);
    this.scene.add(band);
    for (const x of [-15, 15]) {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 13, 1.2),
        new THREE.MeshPhongMaterial({ color: hex(PAL.SLATE), flatShading: true }),
      );
      pillar.position.set(x, 6.4, -12.5);
      this.scene.add(pillar);
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(1.18, 1.0, 1.26),
        new THREE.MeshPhongMaterial({ color: hex(PAL.KERB_YELLOW), flatShading: true }),
      );
      stripe.position.set(x, 4.2, -12.5);
      this.scene.add(stripe);
    }

    // Pixel wordmark on the back wall.
    const titleCanvas = makeCanvas(384, 96);
    const tg = titleCanvas.getContext('2d')!;
    tg.imageSmoothingEnabled = false;
    tg.fillStyle = PAL.CHARCOAL;
    tg.fillRect(0, 0, 384, 96);
    tg.fillStyle = PAL.KERB_RED;
    tg.fillRect(0, 0, 384, 6);
    tg.fillRect(0, 90, 384, 6);
    drawPixelText(tg, 'APEX', 22, 20, 8, PAL.PAPER, 'left', 1);
    drawPixelText(tg, 'PIXELS', 232, 20, 5, PAL.KERB_YELLOW, 'left', 1);
    drawPixelText(tg, 'FORMULA 1', 232, 62, 3, PAL.SKY_LOW, 'left', 1);
    const titleTex = toTexture(titleCanvas, false, false);
    const title = new THREE.Mesh(
      new THREE.PlaneGeometry(15, 3.75),
      new THREE.MeshBasicMaterial({ map: titleTex, transparent: false }),
    );
    title.position.set(0, 5.2, -12.62);
    this.scene.add(title);

    this.car = createCarVisual(livery);
    this.car.group.scale.setScalar(1.45);
    this.car.group.position.y = 0.21;
    this.turntable.add(this.car.group);
    this.scene.add(this.turntable);
    this.turntable.rotation.y = -0.6;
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
