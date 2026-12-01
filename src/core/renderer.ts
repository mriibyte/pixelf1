import * as THREE from 'three';

export const RES_PRESETS = {
  '320x180': [320, 180],
  '426x240': [426, 240],
  '640x360': [640, 360],
} as const;

export type ResName = keyof typeof RES_PRESETS;
export const RES_ORDER: ResName[] = ['320x180', '426x240', '640x360'];

/**
 * Renders the 3D scene into a small offscreen WebGLRenderTarget with nearest-neighbour
 * filtering, then blits it to a low-resolution canvas that CSS upscales with
 * image-rendering: pixelated. This is what produces the PS1/DS pixel look.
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
  private resName: ResName = '426x240';

  constructor(canvas: HTMLCanvasElement, res: ResName = '426x240') {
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

  /** Letterbox the low-res canvas into the window, preserving its aspect ratio. */
  resize(): void {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const aspect = this.width / this.height;
    let w = vw;
    let h = vh;
    if (vw / vh > aspect) w = vh * aspect;
    else h = vw / aspect;
    this.canvas.style.width = `${Math.round(w)}px`;
    this.canvas.style.height = `${Math.round(h)}px`;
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
