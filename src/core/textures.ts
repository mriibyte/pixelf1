import * as THREE from 'three';
import type { KerbStyle, LiveryConfig } from '../types';

export function makeCanvas(w: number, h = w): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function ctx2d(c: HTMLCanvasElement): CanvasRenderingContext2D {
  const g = c.getContext('2d');
  if (!g) throw new Error('2D canvas unavailable');
  g.imageSmoothingEnabled = false;
  return g;
}

function rng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function toTexture(c: HTMLCanvasElement, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.needsUpdate = true;
  return t;
}

export function asphaltTexture(wet: boolean): THREE.CanvasTexture {
  const c = makeCanvas(64);
  const g = ctx2d(c);
  const rnd = rng(wet ? 991 : 17);
  g.fillStyle = wet ? '#23262f' : '#3d3d47';
  g.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 2200; i++) {
    const x = Math.floor(rnd() * 64);
    const y = Math.floor(rnd() * 64);
    const v = rnd();
    if (v < 0.5) {
      g.fillStyle = wet ? 'rgba(10,12,18,0.55)' : 'rgba(20,20,26,0.5)';
    } else {
      g.fillStyle = wet ? 'rgba(90,110,140,0.22)' : 'rgba(150,150,164,0.28)';
    }
    g.fillRect(x, y, 1, 1);
  }
  for (let i = 0; i < 14; i++) {
    const x = Math.floor(rnd() * 64);
    const y = Math.floor(rnd() * 64);
    const w = 2 + Math.floor(rnd() * 4);
    const h = 2 + Math.floor(rnd() * 4);
    g.fillStyle = wet ? 'rgba(70,86,112,0.20)' : 'rgba(120,120,132,0.18)';
    g.fillRect(x, y, w, h);
  }
  if (wet) {
    for (let i = 0; i < 10; i++) {
      const y = Math.floor(rnd() * 64);
      g.fillStyle = 'rgba(140,180,220,0.18)';
      g.fillRect(0, y, 64, 1);
    }
  }
  // subtle expansion seams
  g.fillStyle = wet ? 'rgba(6,8,12,0.6)' : 'rgba(22,22,28,0.5)';
  g.fillRect(0, 31, 64, 1);
  g.fillRect(31, 0, 1, 64);
  return toTexture(c);
}

export function grassTexture(sand: boolean): THREE.CanvasTexture {
  const c = makeCanvas(32);
  const g = ctx2d(c);
  const rnd = rng(sand ? 733 : 29);
  g.fillStyle = sand ? '#b08a50' : '#35682f';
  g.fillRect(0, 0, 32, 32);
  for (let i = 0; i < 620; i++) {
    const x = Math.floor(rnd() * 32);
    const y = Math.floor(rnd() * 32);
    if (sand) {
      const v = rnd();
      g.fillStyle = v < 0.4 ? '#c09a5c' : v < 0.75 ? '#9c7843' : '#cba869';
    } else {
      const v = rnd();
      g.fillStyle = v < 0.35 ? '#3f7b37' : v < 0.7 ? '#2b5727' : '#4b8d40';
    }
    g.fillRect(x, y, 1, 1);
  }
  for (let i = 0; i < 6; i++) {
    g.fillStyle = sand ? 'rgba(215,190,140,0.35)' : 'rgba(120,170,90,0.25)';
    g.fillRect(Math.floor(rnd() * 30), Math.floor(rnd() * 30), 2, 1);
  }
  return toTexture(c);
}

const KERB_COLORS: Record<KerbStyle, [string, string, string]> = {
  redwhite: ['#e02020', '#f4f4f4', '#3c1010'],
  bluewhite: ['#1b52e0', '#f4f4f4', '#101d3c'],
  yellowblack: ['#e8c11a', '#1a1a1a', '#3c3210'],
};

export function kerbTexture(style: KerbStyle): THREE.CanvasTexture {
  const c = makeCanvas(32, 32);
  const g = ctx2d(c);
  const [a, b, shadow] = KERB_COLORS[style];
  g.fillStyle = a;
  g.fillRect(0, 0, 32, 16);
  g.fillStyle = b;
  g.fillRect(0, 16, 32, 16);
  g.fillStyle = shadow;
  g.fillRect(0, 15, 32, 1);
  g.fillRect(0, 31, 32, 1);
  const rnd = rng(51);
  for (let i = 0; i < 120; i++) {
    g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.14)';
    g.fillRect(Math.floor(rnd() * 32), Math.floor(rnd() * 32), 1, 1);
  }
  return toTexture(c);
}

export function checkerTexture(): THREE.CanvasTexture {
  const c = makeCanvas(32, 32);
  const g = ctx2d(c);
  for (let x = 0; x < 8; x++) {
    for (let y = 0; y < 8; y++) {
      g.fillStyle = (x + y) % 2 === 0 ? '#f2f2f2' : '#15151b';
      g.fillRect(x * 4, y * 4, 4, 4);
    }
  }
  return toTexture(c);
}

export function crowdTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 24);
  const g = ctx2d(c);
  const rnd = rng(404);
  g.fillStyle = '#1a1f2a';
  g.fillRect(0, 0, 64, 24);
  g.fillStyle = '#2a3242';
  for (let x = 0; x < 64; x += 8) g.fillRect(x, 0, 1, 24);
  const palette = ['#ff5f6d', '#ffd166', '#5ee0c0', '#6ea8ff', '#ffffff', '#ff9f43', '#c084fc'];
  for (let i = 0; i < 260; i++) {
    g.fillStyle = palette[Math.floor(rnd() * palette.length)];
    g.globalAlpha = 0.65 + rnd() * 0.35;
    g.fillRect(Math.floor(rnd() * 64), Math.floor(rnd() * 22), 1 + Math.floor(rnd() * 2), 2);
  }
  g.globalAlpha = 1;
  return toTexture(c);
}

const SPONSOR_WORDS = ['PIXEL', 'TURBO', 'APEX', 'NITRO', 'OCTANE', 'GRID', 'VOLT', 'DRIFT'];

export function sponsorTexture(seed = 1): THREE.CanvasTexture {
  const c = makeCanvas(64, 32);
  const g = ctx2d(c);
  const rnd = rng(seed * 977 + 13);
  const bgs = ['#ff3355', '#1e6bff', '#ffd23f', '#22d3a5', '#f97316', '#f5f5fa'];
  const bg = bgs[Math.floor(rnd() * bgs.length)];
  g.fillStyle = bg;
  g.fillRect(0, 0, 64, 32);
  g.fillStyle = 'rgba(0,0,0,0.25)';
  g.fillRect(0, 28, 64, 4);
  const fg = bg === '#ffd23f' || bg === '#f5f5fa' ? '#101018' : '#ffffff';
  g.fillStyle = fg;
  g.font = 'bold 14px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(SPONSOR_WORDS[Math.floor(rnd() * SPONSOR_WORDS.length)], 32, 15);
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.fillRect(3, 3, 6, 2);
  return toTexture(c);
}

export function drsTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 28);
  const g = ctx2d(c);
  g.fillStyle = '#0b1220';
  g.fillRect(0, 0, 64, 28);
  g.fillStyle = '#22d47a';
  g.fillRect(0, 0, 64, 4);
  g.fillRect(0, 24, 64, 4);
  g.font = 'bold 16px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('DRS', 32, 14);
  return toTexture(c);
}

export function barrierTexture(): THREE.CanvasTexture {
  const c = makeCanvas(32, 32);
  const g = ctx2d(c);
  g.fillStyle = '#e6ecf5';
  g.fillRect(0, 0, 32, 32);
  g.fillStyle = '#2159c9';
  for (let i = -32; i < 64; i += 16) {
    g.beginPath();
    g.moveTo(i, 32);
    g.lineTo(i + 8, 32);
    g.lineTo(i + 24, 0);
    g.lineTo(i + 16, 0);
    g.closePath();
    g.fill();
  }
  g.fillStyle = '#c33';
  g.fillRect(0, 0, 32, 3);
  g.fillRect(0, 29, 32, 3);
  return toTexture(c);
}

export function concreteTexture(): THREE.CanvasTexture {
  const c = makeCanvas(32);
  const g = ctx2d(c);
  const rnd = rng(88);
  g.fillStyle = '#9a9aa6';
  g.fillRect(0, 0, 32, 32);
  for (let i = 0; i < 500; i++) {
    g.fillStyle = rnd() < 0.5 ? 'rgba(70,70,80,0.25)' : 'rgba(210,210,220,0.25)';
    g.fillRect(Math.floor(rnd() * 32), Math.floor(rnd() * 32), 1, 1);
  }
  g.fillStyle = 'rgba(60,60,70,0.5)';
  g.fillRect(0, 15, 32, 1);
  g.fillRect(15, 0, 1, 32);
  return toTexture(c);
}

export function gridSlotTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 64);
  const g = ctx2d(c);
  g.clearRect(0, 0, 64, 64);
  g.fillStyle = 'rgba(255,255,255,0.10)';
  g.fillRect(0, 0, 64, 64);
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.lineWidth = 4;
  g.strokeRect(5, 5, 54, 54);
  g.fillStyle = 'rgba(255,255,255,0.9)';
  g.fillRect(28, 8, 8, 8);
  const t = toTexture(c, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function liveryTexture(l: LiveryConfig): THREE.CanvasTexture {
  const c = makeCanvas(64);
  const g = ctx2d(c);
  g.fillStyle = l.primary;
  g.fillRect(0, 0, 64, 64);

  const secondary = l.secondary;
  const accent = l.accent;

  if (l.pattern === 'stripes') {
    g.fillStyle = secondary;
    g.fillRect(0, 0, 14, 64);
    g.fillRect(50, 0, 14, 64);
    g.fillStyle = accent;
    g.fillRect(16, 0, 4, 64);
    g.fillRect(44, 0, 4, 64);
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.fillRect(30, 0, 2, 64);
  } else if (l.pattern === 'swoop') {
    g.fillStyle = secondary;
    g.beginPath();
    g.moveTo(0, 36);
    g.quadraticCurveTo(26, 6, 64, 22);
    g.lineTo(64, 64);
    g.lineTo(0, 64);
    g.closePath();
    g.fill();
    g.strokeStyle = accent;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 32);
    g.quadraticCurveTo(26, 3, 64, 18);
    g.stroke();
    g.fillStyle = accent;
    g.fillRect(0, 46, 64, 3);
  } else if (l.pattern === 'twotone') {
    g.fillStyle = secondary;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(64, 0);
    g.lineTo(64, 30);
    g.lineTo(0, 52);
    g.closePath();
    g.fill();
    g.fillStyle = accent;
    g.beginPath();
    g.moveTo(0, 52);
    g.lineTo(64, 30);
    g.lineTo(64, 36);
    g.lineTo(0, 58);
    g.closePath();
    g.fill();
  } else {
    g.fillStyle = secondary;
    for (let y = 8; y < 64; y += 16) {
      for (let x = 4; x < 64; x += 16) {
        g.fillRect(x, y, 10, 8);
      }
    }
    g.fillStyle = accent;
    g.fillRect(4, 0, 56, 4);
    g.fillRect(30, 4, 4, 58);
  }

  // vents / panel lines
  g.fillStyle = 'rgba(0,0,0,0.35)';
  for (let y = 12; y < 60; y += 10) g.fillRect(4, y, 2, 4);
  g.fillStyle = 'rgba(255,255,255,0.18)';
  g.fillRect(0, 3, 64, 1);
  g.fillRect(0, 60, 64, 1);

  const t = toTexture(c);
  return t;
}

export function numberTexture(num: string, color = '#ffffff'): THREE.CanvasTexture {
  const c = makeCanvas(32);
  const g = ctx2d(c);
  g.clearRect(0, 0, 32, 32);
  g.fillStyle = 'rgba(0,0,0,0.35)';
  g.fillRect(2, 6, 28, 20);
  g.fillStyle = color;
  g.font = 'bold 19px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(num.slice(0, 2), 16, 17);
  return toTexture(c, false);
}

export function pitBoxTexture(color: string, label: string): THREE.CanvasTexture {
  const c = makeCanvas(32, 64);
  const g = ctx2d(c);
  g.clearRect(0, 0, 32, 64);
  g.fillStyle = 'rgba(255,255,255,0.12)';
  g.fillRect(0, 0, 32, 64);
  g.strokeStyle = 'rgba(245,245,250,0.95)';
  g.lineWidth = 3;
  g.strokeRect(3, 3, 26, 58);
  g.fillStyle = color;
  g.fillRect(6, 6, 20, 12);
  g.fillStyle = '#0a0d14';
  g.font = 'bold 11px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(label, 16, 12.5);
  g.fillStyle = 'rgba(10,12,18,0.22)';
  g.fillRect(9, 40, 4, 18);
  g.fillRect(19, 40, 4, 18);
  const t = toTexture(c, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Signboard hanging over the player's garage, facing the pit lane. */
export function pitMarkerTexture(): THREE.CanvasTexture {
  const c = makeCanvas(128, 40);
  const g = ctx2d(c);
  g.fillStyle = '#0b1220';
  g.fillRect(0, 0, 128, 40);
  g.fillStyle = '#e63b2e';
  g.fillRect(0, 0, 128, 4);
  g.fillRect(0, 36, 128, 4);
  g.fillStyle = '#ffd447';
  g.font = 'bold 15px monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('YOUR BOX', 64, 15);
  g.beginPath();
  g.moveTo(56, 25);
  g.lineTo(72, 25);
  g.lineTo(64, 33);
  g.closePath();
  g.fill();
  const t = toTexture(c, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function rainTexture(): THREE.CanvasTexture {
  const c = makeCanvas(4, 16);
  const g = ctx2d(c);
  g.clearRect(0, 0, 4, 16);
  g.fillStyle = 'rgba(200,225,255,0.85)';
  g.fillRect(1, 0, 2, 16);
  return toTexture(c, false);
}
