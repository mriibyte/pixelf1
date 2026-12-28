/**
 * APEX PIXELS locked art palette (docs/art-bible.md, section 2).
 * World, effects and UI chrome use these 32 colours only.
 * Player livery colours are user data and are not snapped to this list.
 */
export const PAL = {
  // neutrals
  INK: '#0B0D13',
  CHARCOAL: '#171A23',
  SLATE: '#262C3A',
  STEEL: '#3D4759',
  MIST: '#6E7E93',
  FOG: '#A3B0BD',
  BONE: '#D8D1BE',
  PAPER: '#F4EFDF',
  // day
  SKY_HIGH: '#2E6FB3',
  SKY_MID: '#58A6DF',
  SKY_LOW: '#A9DAF0',
  SUN_CREAM: '#FFF0C2',
  SAND_HAZE: '#EAD9B0',
  // sunset
  DUSK_INDIGO: '#3B3663',
  DUSK_MAUVE: '#7C4A68',
  SUNSET_CORAL: '#D9553F',
  SUNSET_ORANGE: '#F1803E',
  SUNSET_GOLD: '#F7BC5E',
  // night
  NIGHT_NAVY: '#101A36',
  NIGHT_BLUE: '#1F335E',
  NIGHT_HAZE: '#3E5882',
  LAMP_YELLOW: '#FFD98A',
  // wet
  RAIN_SLATE: '#4A5A6B',
  RAIN_BLUE: '#788CA1',
  RAIN_LIGHT: '#B6C5D2',
  PUDDLE_SKY: '#DCE7EE',
  // earth and accents
  GRASS_DARK: '#24402A',
  GRASS_MID: '#3B6A36',
  GRASS_LIGHT: '#7A9C4B',
  KERB_RED: '#D63B32',
  KERB_YELLOW: '#E7BC3A',
  TARMAC: '#2A2C35',
} as const;

export type PaletteToken = keyof typeof PAL;

/** Hex helpers for procedural textures and shaders. */
export function palAlpha(token: PaletteToken, alpha: number): string {
  const hex = PAL[token].slice(1);
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function mixHex(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ar = (pa >> 16) & 255;
  const ag = (pa >> 8) & 255;
  const ab = pa & 255;
  const br = (pb >> 16) & 255;
  const bg = (pb >> 8) & 255;
  const bb = pb & 255;
  const r = Math.round(ar + (br - ar) * t);
  const g = Math.round(ag + (bg - ag) * t);
  const bl = Math.round(ab + (bb - ab) * t);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

export function shade(hex: string, amount: number): string {
  // amount > 0 lightens toward white, < 0 darkens toward black
  return amount >= 0 ? mixHex(hex, '#FFFFFF', amount) : mixHex(hex, '#000000', -amount);
}

/** Tyre colours keep their meaning and now come from the locked palette. */
export const TYRE_COLORS = {
  soft: PAL.KERB_RED,
  medium: PAL.KERB_YELLOW,
  hard: PAL.BONE,
  inter: PAL.GRASS_LIGHT,
  wet: PAL.SKY_MID,
} as const;
