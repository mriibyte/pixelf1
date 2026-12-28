import * as THREE from 'three';
import type { KerbStyle, LiveryConfig } from '../types';
import { PAL, palAlpha, shade, type PaletteToken } from './palette';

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

/**
 * Pixel textures stay crisp under magnification and keep mipmaps for ground
 * surfaces so distant tiles do not shimmer (art bible section 3).
 */
export function toTexture(c: HTMLCanvasElement, repeat = true, mip = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.magFilter = THREE.NearestFilter;
  t.generateMipmaps = repeat && mip;
  t.minFilter = repeat && mip ? THREE.NearestMipmapLinearFilter : THREE.NearestFilter;
  t.anisotropy = repeat && mip ? 4 : 1;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.needsUpdate = true;
  return t;
}

// ---------------------------------------------------------------- pixel font
const GLYPHS: Record<string, string> = {
  A: '01110/10001/10001/11111/10001/10001/10001',
  B: '11110/10001/10001/11110/10001/10001/11110',
  C: '01111/10000/10000/10000/10000/10000/01111',
  D: '11110/10001/10001/10001/10001/10001/11110',
  E: '11111/10000/10000/11110/10000/10000/11111',
  F: '11111/10000/10000/11110/10000/10000/10000',
  G: '01111/10000/10000/10111/10001/10001/01111',
  H: '10001/10001/10001/11111/10001/10001/10001',
  I: '11111/00100/00100/00100/00100/00100/11111',
  J: '00111/00010/00010/00010/00010/10010/01100',
  K: '10001/10010/10100/11000/10100/10010/10001',
  L: '10000/10000/10000/10000/10000/10000/11111',
  M: '10001/11011/10101/10101/10001/10001/10001',
  N: '10001/11001/10101/10011/10001/10001/10001',
  O: '01110/10001/10001/10001/10001/10001/01110',
  P: '11110/10001/10001/11110/10000/10000/10000',
  Q: '01110/10001/10001/10001/10101/10010/01101',
  R: '11110/10001/10001/11110/10100/10010/10001',
  S: '01111/10000/10000/01110/00001/00001/11110',
  T: '11111/00100/00100/00100/00100/00100/00100',
  U: '10001/10001/10001/10001/10001/10001/01110',
  V: '10001/10001/10001/10001/10001/01010/00100',
  W: '10001/10001/10001/10101/10101/10101/01010',
  X: '10001/10001/01010/00100/01010/10001/10001',
  Y: '10001/10001/01010/00100/00100/00100/00100',
  Z: '11111/00001/00010/00100/01000/10000/11111',
  '0': '01110/10001/10011/10101/11001/10001/01110',
  '1': '00100/01100/00100/00100/00100/00100/01110',
  '2': '01110/10001/00001/00010/00100/01000/11111',
  '3': '11110/00001/00001/01110/00001/00001/11110',
  '4': '00010/00110/01010/10010/11111/00010/00010',
  '5': '11111/10000/11110/00001/00001/10001/01110',
  '6': '00110/01000/10000/11110/10001/10001/01110',
  '7': '11111/00001/00010/00100/01000/01000/01000',
  '8': '01110/10001/10001/01110/10001/10001/01110',
  '9': '01110/10001/10001/01111/00001/00010/01100',
  ' ': '00000/00000/00000/00000/00000/00000/00000',
  '-': '00000/00000/00000/11111/00000/00000/00000',
  '/': '00001/00010/00010/00100/01000/01000/10000',
  '.': '00000/00000/00000/00000/00000/00110/00110',
  '+': '00000/00100/00100/11111/00100/00100/00000',
};

export function pixelTextWidth(text: string, scale: number, tracking = 1): number {
  return Math.max(0, [...text].length * (5 + tracking) * scale - tracking * scale);
}

export function drawPixelText(
  g: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  scale: number,
  color: string,
  align: 'left' | 'center' | 'right' = 'left',
  tracking = 1,
): void {
  const upper = text.toUpperCase();
  const width = pixelTextWidth(upper, scale, tracking);
  let px = Math.round(align === 'center' ? x - width / 2 : align === 'right' ? x - width : x);
  const py = Math.round(y);
  g.fillStyle = color;
  for (const ch of upper) {
    const rows = (GLYPHS[ch] ?? GLYPHS[' ']).split('/');
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 5; c++) {
        if (rows[r][c] === '1') g.fillRect(px + c * scale, py + r * scale, scale, scale);
      }
    }
    px += (5 + tracking) * scale;
  }
}

// -------------------------------------------------------------- authored tiles
/** 128 px = 16 m tile at 8 texels/m. Authored lane bands and patches, no speckle. */
export function asphaltTexture(wet: boolean): THREE.CanvasTexture {
  const c = makeCanvas(128);
  const g = ctx2d(c);
  g.fillStyle = wet ? PAL.RAIN_SLATE : PAL.STEEL;
  g.fillRect(0, 0, 128, 128);

  // Broad longitudinal wear lanes (texture y runs along the track).
  // Lighter base than before; fixed darker lanes give the eye speed direction.
  const lanes: Array<[number, number, PaletteToken, number]> = wet
    ? [
        [6, 34, 'TARMAC', 0.34],
        [50, 24, 'RAIN_BLUE', 0.35],
        [86, 32, 'TARMAC', 0.3],
        [44, 6, 'PUDDLE_SKY', 0.22],
        [118, 6, 'PUDDLE_SKY', 0.2],
      ]
    : [
        [6, 34, 'TARMAC', 0.22],
        [50, 22, 'SLATE', 0.3],
        [84, 34, 'TARMAC', 0.2],
        [44, 6, 'FOG', 0.22],
        [118, 6, 'FOG', 0.2],
      ];
  for (const [x, w, token, alpha] of lanes) {
    g.fillStyle = palAlpha(token, alpha);
    g.fillRect(x, 0, w, 128);
  }

  // Two large authored repair patches with hard seam edges.
  const patches: Array<[number, number, number, number]> = [
    [16, 18, 30, 22], [78, 76, 26, 26],
  ];
  for (const [x, y, w, h] of patches) {
    g.fillStyle = palAlpha('SLATE', wet ? 0.42 : 0.45);
    g.fillRect(x, y, w, h);
    g.fillStyle = palAlpha(wet ? 'RAIN_BLUE' : 'FOG', wet ? 0.5 : 0.35);
    g.fillRect(x, y, w, 2);
    g.fillRect(x, y, 2, h);
  }

  // Authored aggregate blocks: short fixed runs in a few pockets.
  g.fillStyle = palAlpha(wet ? 'PUDDLE_SKY' : 'FOG', wet ? 0.4 : 0.35);
  const stones: Array<[number, number, number, number]> = [
    [26, 58, 5, 3], [33, 59, 3, 2], [40, 57, 4, 2],
    [70, 34, 6, 2], [79, 35, 3, 3],
    [92, 104, 6, 3], [101, 106, 4, 2],
    [58, 92, 4, 3], [64, 93, 3, 2],
    [12, 84, 5, 2], [19, 85, 3, 2],
  ];
  for (const [x, y, w, h] of stones) g.fillRect(x, y, w, h);

  // Tar seams on the tile grid so they repeat cleanly.
  g.fillStyle = palAlpha('INK', 0.75);
  g.fillRect(0, 63, 128, 2);
  g.fillRect(63, 0, 2, 128);
  g.fillStyle = palAlpha('FOG', 0.4);
  g.fillRect(0, 65, 128, 2);

  // Three authored cracks, kept inside the tile and well separated.
  g.fillStyle = palAlpha('INK', 0.6);
  const cracks: Array<[number, number, number, number]> = [
    [14, 28, 40, 38], [88, 44, 110, 56], [24, 100, 48, 112],
  ];
  for (const [x0, y0, x1, y1] of cracks) {
    for (let s = 0; s <= 18; s++) {
      const t = s / 18;
      g.fillRect(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), 2, 1);
    }
  }

  if (wet) {
    // Flat sheen bands in fixed positions, still palette colours.
    g.fillStyle = palAlpha('PUDDLE_SKY', 0.14);
    const sheen: Array<[number, number, number]> = [
      [4, 24, 46], [4, 88, 34], [76, 12, 28], [82, 70, 38], [66, 50, 22],
    ];
    for (const [y, x, w] of sheen) g.fillRect(x, y, w, 3);
  }
  return toTexture(c);
}

/** Grass (or dry sand) tile, 128 px = 16 m. Hand-placed clumps, not noise. */
export function grassTexture(sand: boolean): THREE.CanvasTexture {
  const c = makeCanvas(128);
  const g = ctx2d(c);
  const rnd = rng(sand ? 733 : 29);
  g.fillStyle = sand ? PAL.SAND_HAZE : PAL.GRASS_MID;
  g.fillRect(0, 0, 128, 128);

  if (sand) {
    for (let i = 0; i < 24; i++) {
      const y = Math.floor(rnd() * 124) + 2;
      const x = Math.floor(rnd() * 100);
      const w = 14 + Math.floor(rnd() * 28);
      g.fillStyle = i % 2 ? palAlpha('SUNSET_GOLD', 0.55) : palAlpha('BONE', 0.65);
      g.fillRect(x, y, w, 2);
      g.fillRect(x + 4, y + 2, Math.max(4, w - 12), 1);
    }
    for (let i = 0; i < 18; i++) {
      const x = Math.floor(rnd() * 124);
      const y = Math.floor(rnd() * 124);
      g.fillStyle = palAlpha('SUNSET_ORANGE', 0.35);
      g.fillRect(x, y, 3, 2);
      g.fillStyle = palAlpha('BONE', 0.8);
      g.fillRect(x + 1, y, 2, 1);
    }
    return toTexture(c);
  }

  // broad mowing bands (vertical stripes in world space)
  for (let x = 0; x < 128; x += 32) {
    g.fillStyle = palAlpha('GRASS_DARK', 0.22);
    g.fillRect(x, 0, 16, 128);
  }
  // clumps of 2-3 px blades, grouped in open patches
  const clumps = 34;
  for (let i = 0; i < clumps; i++) {
    const cx = Math.floor(rnd() * 124);
    const cy = Math.floor(rnd() * 124);
    const blades = 4 + Math.floor(rnd() * 8);
    for (let b = 0; b < blades; b++) {
      const x = (cx + Math.floor(rnd() * 14)) % 128;
      const y = (cy + Math.floor(rnd() * 14)) % 128;
      const h = 3 + Math.floor(rnd() * 5);
      g.fillStyle = rnd() < 0.55 ? PAL.GRASS_DARK : rnd() < 0.75 ? PAL.GRASS_LIGHT : palAlpha('GRASS_DARK', 0.7);
      g.fillRect(x, y, 2, h);
    }
  }
  // a few pale dry tufts
  for (let i = 0; i < 9; i++) {
    const x = Math.floor(rnd() * 124);
    const y = Math.floor(rnd() * 124);
    g.fillStyle = palAlpha('BONE', 0.5);
    g.fillRect(x, y, 2, 3);
    g.fillRect(x + 3, y + 1, 2, 2);
  }
  return toTexture(c);
}

/** Off-track gravel/sand band that matches physics' onGravel zone. */
export function gravelTexture(): THREE.CanvasTexture {
  const c = makeCanvas(128);
  const g = ctx2d(c);
  const rnd = rng(505);
  g.fillStyle = PAL.SAND_HAZE;
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 34; i++) {
    const x = Math.floor(rnd() * 116);
    const y = Math.floor(rnd() * 116);
    g.fillStyle = palAlpha('SUNSET_GOLD', 0.55);
    g.fillRect(x, y, 8 + Math.floor(rnd() * 14), 3);
    g.fillRect(x + 3, y + 3, 6, 2);
  }
  for (let i = 0; i < 90; i++) {
    const x = Math.floor(rnd() * 124);
    const y = Math.floor(rnd() * 124);
    const s = 2 + Math.floor(rnd() * 3);
    g.fillStyle = rnd() < 0.5 ? PAL.BONE : rnd() < 0.75 ? PAL.SUNSET_ORANGE : PAL.MIST;
    g.fillRect(x, y, s, s);
    g.fillStyle = palAlpha('SAND_HAZE', 0.9);
    g.fillRect(x + 1, y + 1, 1, 1);
  }
  // horizontal rake marks
  g.fillStyle = palAlpha('MIST', 0.35);
  for (let y = 6; y < 128; y += 16) g.fillRect(0, y, 128, 2);
  return toTexture(c);
}

export function concreteTexture(): THREE.CanvasTexture {
  const c = makeCanvas(128);
  const g = ctx2d(c);
  const rnd = rng(88);
  g.fillStyle = PAL.FOG;
  g.fillRect(0, 0, 128, 128);
  // 8 m panels on a 16 m tile
  for (let y = 0; y < 128; y += 64) {
    for (let x = 0; x < 128; x += 64) {
      g.fillStyle = (x + y) % 128 === 0 ? palAlpha('BONE', 0.35) : palAlpha('MIST', 0.3);
      g.fillRect(x + 2, y + 2, 60, 60);
      g.fillStyle = palAlpha('STEEL', 0.55);
      g.fillRect(x + 6, y + 44, 22, 2);
      g.fillRect(x + 38, y + 12, 14, 2);
    }
  }
  g.fillStyle = PAL.STEEL;
  for (let i = 0; i <= 128; i += 64) {
    g.fillRect(i, 0, 2, 128);
    g.fillRect(0, i, 128, 2);
  }
  // stains and water marks
  for (let i = 0; i < 14; i++) {
    const x = Math.floor(rnd() * 120);
    const y = Math.floor(rnd() * 96);
    const w = 2 + Math.floor(rnd() * 3);
    const h = 8 + Math.floor(rnd() * 18);
    g.fillStyle = palAlpha('MIST', 0.35);
    g.fillRect(x, y, w, h);
  }
  return toTexture(c);
}

const KERB_COLORS: Record<KerbStyle, [string, string]> = {
  redwhite: [PAL.KERB_RED, PAL.PAPER],
  bluewhite: [PAL.SKY_MID, PAL.PAPER],
  yellowblack: [PAL.KERB_YELLOW, PAL.CHARCOAL],
};

/** 32 x 32 px = 4 m tile: two 2 m blocks down the length. */
export function kerbTexture(style: KerbStyle): THREE.CanvasTexture {
  const c = makeCanvas(32, 32);
  const g = ctx2d(c);
  const [a, b] = KERB_COLORS[style];
  g.fillStyle = b;
  g.fillRect(0, 0, 32, 32);
  g.fillStyle = a;
  g.fillRect(0, 16, 32, 16);
  // bevel highlights and shadow in texture space
  g.fillStyle = palAlpha('PAPER', 0.35);
  g.fillRect(0, 16, 32, 2);
  g.fillStyle = palAlpha('INK', 0.45);
  g.fillRect(0, 15, 32, 1);
  g.fillRect(0, 31, 32, 1);
  // restrained scuffs
  const rnd = rng(51);
  for (let i = 0; i < 10; i++) {
    const y = Math.floor(rnd() * 28) + 2;
    const x = Math.floor(rnd() * 24);
    g.fillStyle = palAlpha('INK', 0.25);
    g.fillRect(x, y, 4 + Math.floor(rnd() * 4), 1);
  }
  return toTexture(c);
}

export function checkerTexture(): THREE.CanvasTexture {
  const c = makeCanvas(32, 32);
  const g = ctx2d(c);
  for (let x = 0; x < 2; x++) {
    for (let y = 0; y < 2; y++) {
      g.fillStyle = (x + y) % 2 === 0 ? PAL.PAPER : PAL.CHARCOAL;
      g.fillRect(x * 16, y * 16, 16, 16);
    }
  }
  return toTexture(c);
}

/** 64 x 24 px = 8 m of terrace. Seated blocks in palette groups, not rainbow noise. */
export function crowdTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 24);
  const g = ctx2d(c);
  const rnd = rng(404);
  g.fillStyle = PAL.SLATE;
  g.fillRect(0, 0, 64, 24);
  // concrete rows and railings
  for (let y = 0; y < 24; y += 8) {
    g.fillStyle = PAL.CHARCOAL;
    g.fillRect(0, y, 64, 2);
    g.fillStyle = PAL.STEEL;
    g.fillRect(0, y + 7, 64, 1);
  }
  const groups = [
    [PAL.KERB_RED, PAL.PAPER],
    [PAL.SKY_MID, PAL.CHARCOAL],
    [PAL.KERB_YELLOW, PAL.CHARCOAL],
    [PAL.PAPER, PAL.SKY_HIGH],
    [PAL.GRASS_LIGHT, PAL.CHARCOAL],
    [PAL.SUNSET_ORANGE, PAL.PAPER],
  ];
  // each 16 px section supports one crowd colour group with mixed seats
  for (let section = 0; section < 4; section++) {
    const [shirt, alt] = groups[(section * 2 + 1) % groups.length];
    for (let row = 0; row < 3; row++) {
      const baseY = row * 8 + 2;
      for (let x = section * 16 + 1; x < section * 16 + 16; x += 3) {
        if (rnd() < 0.24) continue; // empty seat
        const y = baseY + (rnd() < 0.3 ? 1 : 0);
        g.fillStyle = rnd() < 0.22 ? alt : shirt;
        g.fillRect(x, y + 1, 2, 3);
        g.fillStyle = rnd() < 0.5 ? PAL.BONE : PAL.MIST;
        g.fillRect(x, y, 2, 1); // head
      }
    }
  }
  return toTexture(c);
}

const BRANDS = ['APEX', 'OCTANE', 'PARALLAX', 'VECTOR', 'NOVA', 'KINETIC', 'ARCLIGHT', 'RALLYE'] as const;

/** Fictional sponsor board, 128 x 40 px (16 texels/m on an 8 m face). */
export function sponsorTexture(seed = 1): THREE.CanvasTexture {
  const c = makeCanvas(128, 40);
  const g = ctx2d(c);
  const rnd = rng(seed * 977 + 13);
  const combos: Array<[string, string, string]> = [
    [PAL.KERB_RED, PAL.PAPER, PAL.INK],
    [PAL.SKY_HIGH, PAL.PAPER, PAL.SKY_LOW],
    [PAL.CHARCOAL, PAL.KERB_YELLOW, PAL.STEEL],
    [PAL.KERB_YELLOW, PAL.INK, PAL.PAPER],
    [PAL.GRASS_MID, PAL.PAPER, PAL.GRASS_LIGHT],
    [PAL.PAPER, PAL.INK, PAL.KERB_RED],
  ];
  const [bg, fg, accent] = combos[Math.floor(rnd() * combos.length)];
  const word = BRANDS[Math.floor(rnd() * BRANDS.length)];
  g.fillStyle = bg;
  g.fillRect(0, 0, 128, 40);
  // hard graphic chevrons and framing bars
  g.fillStyle = accent;
  g.fillRect(0, 0, 128, 4);
  g.fillRect(0, 36, 128, 4);
  for (let i = 0; i < 3; i++) {
    g.fillRect(6 + i * 8, 15, 4, 10);
    g.fillRect(8 + i * 8, 13, 4, 4);
  }
  const scale = pixelTextWidth(word, 4) <= 86 ? 4 : 3;
  drawPixelText(g, word, 112, scale === 4 ? 7 : 12, scale, fg, 'right', 1);
  g.globalAlpha = 0.4;
  g.fillStyle = accent;
  g.fillRect(0, 32, 128, 1);
  g.globalAlpha = 1;
  return toTexture(c, false);
}

export function drsTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 28);
  const g = ctx2d(c);
  g.fillStyle = PAL.INK;
  g.fillRect(0, 0, 64, 28);
  g.fillStyle = PAL.GRASS_LIGHT;
  g.fillRect(0, 0, 64, 3);
  g.fillRect(0, 25, 64, 3);
  drawPixelText(g, 'DRS', 32, 6, 2, PAL.GRASS_LIGHT, 'center', 1);
  return toTexture(c, false);
}

/** Corrugated steel barrier tile, 64 x 64 px = 8 m. */
export function barrierTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 64);
  const g = ctx2d(c);
  g.fillStyle = PAL.STEEL;
  g.fillRect(0, 0, 64, 64);
  // W-beam ridges run along the length (u); v is height.
  for (let y = 6; y < 64; y += 16) {
    g.fillStyle = PAL.FOG;
    g.fillRect(0, y, 64, 3);
    g.fillStyle = PAL.CHARCOAL;
    g.fillRect(0, y + 8, 64, 2);
    g.fillStyle = PAL.MIST;
    g.fillRect(0, y + 3, 64, 1);
  }
  // panel joint every 32 px = 4 m
  for (const x of [0, 32]) {
    g.fillStyle = PAL.INK;
    g.fillRect(x, 0, 2, 64);
    g.fillStyle = PAL.FOG;
    g.fillRect(x + 2, 0, 1, 64);
    g.fillStyle = PAL.BONE;
    for (let y = 10; y < 64; y += 16) g.fillRect(x + 6, y, 2, 2);
  }
  return toTexture(c);
}

/** Clear grid box: connected PAPER outline, BONE fill and a bold centre bar. */
export function gridSlotTexture(): THREE.CanvasTexture {
  const c = makeCanvas(64, 120);
  const g = ctx2d(c);
  g.clearRect(0, 0, 64, 120);
  // Faint fill strip so the box reads as a box, not a white slab.
  g.fillStyle = palAlpha('BONE', 0.06);
  g.fillRect(8, 5, 48, 110);
  g.fillStyle = PAL.PAPER;
  // One connected thin rectangle, 2.6 m wide inside the 3.2 m plane.
  g.fillRect(5, 2, 54, 3);
  g.fillRect(5, 115, 54, 3);
  g.fillRect(5, 2, 3, 116);
  g.fillRect(56, 2, 3, 116);
  // Small front/rear centre marks, joined to the outline.
  g.fillRect(29, 2, 6, 6);
  g.fillRect(29, 112, 6, 6);
  const t = toTexture(c, false, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Player livery: saved colours are used exactly as chosen (not palette-snapped). */
export function liveryTexture(l: LiveryConfig): THREE.CanvasTexture {
  const c = makeCanvas(128);
  const g = ctx2d(c);
  const { primary, secondary, accent } = l;
  g.fillStyle = primary;
  g.fillRect(0, 0, 128, 128);

  const line = (x: number, y: number, w: number, h: number, color: string) => {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  };
  const dark = shade(primary, -0.32);
  const light = shade(primary, 0.28);

  if (l.pattern === 'stripes') {
    line(0, 0, 20, 128, secondary);
    line(108, 0, 20, 128, secondary);
    line(24, 0, 6, 128, accent);
    line(98, 0, 6, 128, accent);
    line(62, 0, 4, 128, light);
  } else if (l.pattern === 'swoop') {
    g.fillStyle = secondary;
    g.beginPath();
    g.moveTo(0, 60);
    g.quadraticCurveTo(46, 14, 128, 38);
    g.lineTo(128, 128);
    g.lineTo(0, 128);
    g.closePath();
    g.fill();
    g.strokeStyle = accent;
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(0, 52);
    g.quadraticCurveTo(46, 6, 128, 30);
    g.stroke();
    line(0, 84, 128, 5, accent);
  } else if (l.pattern === 'twotone') {
    g.fillStyle = secondary;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(128, 0);
    g.lineTo(128, 56);
    g.lineTo(0, 98);
    g.closePath();
    g.fill();
    g.fillStyle = accent;
    g.beginPath();
    g.moveTo(0, 98);
    g.lineTo(128, 56);
    g.lineTo(128, 67);
    g.lineTo(0, 109);
    g.closePath();
    g.fill();
  } else {
    // block pattern: two hard check blocks, not noise
    for (let y = 8; y < 120; y += 28) {
      for (let x = 8; x < 120; x += 28) {
        line(x, y, 18, 16, (x + y) % 56 === 16 ? secondary : accent);
      }
    }
    line(0, 0, 128, 7, accent);
    line(60, 0, 8, 128, secondary);
  }

  // hard panel shading and vents (derived from saved colours)
  line(0, 0, 128, 5, light);
  line(0, 123, 128, 5, dark);
  line(0, 0, 4, 128, light);
  line(124, 0, 4, 128, dark);
  for (let y = 22; y < 108; y += 24) {
    line(14, y, 8, 4, dark);
    line(22, y + 6, 6, 4, dark);
  }
  line(0, 60, 128, 2, dark);
  return toTexture(c);
}

export function numberTexture(num: string, color: string = PAL.PAPER): THREE.CanvasTexture {
  const c = makeCanvas(64);
  const g = ctx2d(c);
  g.clearRect(0, 0, 64, 64);
  const text = (num || '').slice(0, 2);
  const scale = text.length > 1 ? 5 : 7;
  const y = text.length > 1 ? 15 : 8;
  drawPixelText(g, text, 33, y + 1, scale, PAL.INK, 'center', 1);
  drawPixelText(g, text, 32, y, scale, color, 'center', 1);
  const t = toTexture(c, false, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function pitBoxTexture(color: string, label: string): THREE.CanvasTexture {
  const c = makeCanvas(64, 96);
  const g = ctx2d(c);
  g.clearRect(0, 0, 64, 96);
  g.fillStyle = palAlpha('BONE', 0.08);
  g.fillRect(4, 4, 56, 88);
  g.fillStyle = PAL.PAPER;
  g.fillRect(4, 4, 14, 3);
  g.fillRect(4, 4, 3, 14);
  g.fillRect(46, 4, 14, 3);
  g.fillRect(57, 4, 3, 14);
  g.fillRect(4, 89, 14, 3);
  g.fillRect(4, 78, 3, 14);
  g.fillRect(46, 89, 14, 3);
  g.fillRect(57, 78, 3, 14);
  g.fillStyle = color;
  g.fillRect(10, 12, 44, 22);
  g.fillStyle = PAL.INK;
  drawPixelText(g, label, 32, 17, 3, PAL.INK, 'center', 1);
  g.fillStyle = PAL.KERB_YELLOW;
  g.fillRect(10, 74, 44, 4);
  const t = toTexture(c, false, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Signboard over the player's garage, facing the pit lane. */
export function pitMarkerTexture(): THREE.CanvasTexture {
  const c = makeCanvas(160, 48);
  const g = ctx2d(c);
  g.clearRect(0, 0, 160, 48);
  g.fillStyle = PAL.INK;
  g.fillRect(0, 0, 160, 48);
  g.fillStyle = PAL.KERB_YELLOW;
  g.fillRect(0, 0, 160, 4);
  g.fillRect(0, 44, 160, 4);
  drawPixelText(g, 'YOUR BOX', 80, 8, 3, PAL.KERB_YELLOW, 'center', 1);
  drawPixelText(g, 'PIT', 80, 31, 2, PAL.PAPER, 'center', 1);
  const t = toTexture(c, false, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Braking distance board: 100 m / 50 m. Fictional APEX strip at the bottom. */
export function brakingBoardTexture(label: string): THREE.CanvasTexture {
  const c = makeCanvas(64, 48);
  const g = ctx2d(c);
  g.fillStyle = PAL.KERB_RED;
  g.fillRect(0, 0, 64, 48);
  g.fillStyle = PAL.PAPER;
  g.fillRect(2, 2, 60, 3);
  g.fillRect(2, 2, 3, 34);
  g.fillRect(59, 2, 3, 34);
  g.fillRect(2, 33, 60, 3);
  const scale = label.length > 2 ? 3 : 4;
  drawPixelText(g, label, 32, label.length > 2 ? 10 : 7, scale, PAL.PAPER, 'center', 1);
  g.fillStyle = PAL.INK;
  g.fillRect(0, 36, 64, 12);
  drawPixelText(g, 'APEX', 32, 38, 1, PAL.KERB_YELLOW, 'center', 1);
  const t = toTexture(c, false, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function signTexture(
  text: string,
  bg: string,
  fg: string,
  w = 128,
  h = 32,
  border?: string,
): THREE.CanvasTexture {
  const c = makeCanvas(w, h);
  const g = ctx2d(c);
  g.fillStyle = bg;
  g.fillRect(0, 0, w, h);
  if (border) {
    g.fillStyle = border;
    g.fillRect(0, 0, w, 3);
    g.fillRect(0, h - 3, w, 3);
  }
  const scale = Math.max(1, Math.min(4, Math.floor((w - 12) / Math.max(1, pixelTextWidth(text, 1)))));
  const textH = 7 * scale;
  drawPixelText(g, text, Math.round(w / 2), Math.round((h - textH) / 2), scale, fg, 'center', 1);
  const t = toTexture(c, false, false);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function rainTexture(): THREE.CanvasTexture {
  const c = makeCanvas(4, 16);
  const g = ctx2d(c);
  g.clearRect(0, 0, 4, 16);
  g.fillStyle = palAlpha('RAIN_LIGHT', 0.85);
  g.fillRect(1, 0, 2, 16);
  return toTexture(c, false, false);
}
