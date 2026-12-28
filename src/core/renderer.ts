import * as THREE from 'three';
import { RES_ORDER, RES_PRESETS } from './resolutions';
import type { ResId } from '../types';

export type ResName = ResId;

/**
 * Renders the 3D scene into a small offscreen WebGLRenderTarget with nearest-neighbour
 * filtering, then blits it to a low-resolution canvas that CSS upscales with
 * image-rendering: pixelated. This is what produces the PS1/DS pixel look.
 *
 * The render target keeps the preset's vertical resolution and widens to the
 * real viewport aspect, so the 3D view fills the full screen without stretching
 * on wide phone displays. Cameras receive the same aspect and adapt their FOV.
 */
export class PixelRenderer {
  readonly renderer: THREE.WebGLRenderer;
  readonly canvas: HTMLCanvasElement;
  private target: THREE.WebGLRenderTarget;
  private quadScene: THREE.Scene;
  private quadCamera: THREE.OrthographicCamera;
  private quadMat: THREE.MeshBasicMaterial;
  private quad: THREE.Mesh;
  width: number;
  height: number;
  private presetHeight = 360;
  private resName: ResName = '640x360';

  constructor(canvas: HTMLCanvasElement, res: ResName = '640x360') {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setPixelRatio(1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.renderer.shadowMap.enabled = false;
    this.renderer.autoClear = false;

    const [w, h] = RES_PRESETS[res];
    this.width = w;
    this.height = h;
    this.presetHeight = h;
    this.resName = res;

    this.target = this.makeTarget(w, h);
    this.quadScene = new THREE.Scene();
    this.quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quadMat = new THREE.MeshBasicMaterial({
      map: this.target.texture,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.quadMat);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);

    this.renderer.setSize(w, h, false);
    this.canvas.width = w;
    this.canvas.height = h;
    this.resize();
  }

  private makeTarget(w: number, h: number): THREE.WebGLRenderTarget {
    const t = new THREE.WebGLRenderTarget(w, h, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
      depthBuffer: true,
      stencilBuffer: false,
      samples: 0,
    });
    t.texture.colorSpace = THREE.LinearSRGBColorSpace;
    return t;
  }

  setResolution(name: ResName): void {
    if (name === this.resName) return;
    const [w, h] = RES_PRESETS[name];
    this.resName = name;
    this.width = w;
    this.height = h;
    this.presetHeight = h;
    this.target.dispose();
    this.target = this.makeTarget(w, h);
    this.quadMat.map = this.target.texture;
    this.quadMat.needsUpdate = true;
    this.renderer.setSize(w, h, false);
    this.canvas.width = w;
    this.canvas.height = h;
    this.resize();
  }

  get resolutionName(): ResName {
    return this.resName;
  }

  cycleResolution(): ResName {
    const idx = RES_ORDER.indexOf(this.resName);
    const next = RES_ORDER[(idx + 1) % RES_ORDER.length];
    this.setResolution(next);
    return next;
  }

  /**
   * Fill the whole viewport. The low-res target matches the viewport aspect so
   * pixels stay square; the camera gets the same aspect instead of a stretch.
   */
  resize(): void {
    const host = this.canvas.parentElement;
    const vw = Math.max(1, Math.round(host?.clientWidth || window.innerWidth || 1));
    const vh = Math.max(1, Math.round(host?.clientHeight || window.innerHeight || 1));
    const aspect = vw / vh;
    const h = this.presetHeight;
    const w = Math.max(1, Math.round(h * aspect));
    if (w !== this.width || h !== this.height) {
      this.width = w;
      this.height = h;
      this.target.setSize(w, h);
      this.renderer.setSize(w, h, false);
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
  }

  render(scene: THREE.Scene, camera: THREE.Camera): void {
    this.renderer.setRenderTarget(this.target);
    this.renderer.clear();
    this.renderer.render(scene, camera);
    this.renderer.setRenderTarget(null);
    this.renderer.clear();
    this.renderer.render(this.quadScene, this.quadCamera);
  }
}
