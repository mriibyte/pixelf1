export type TyreCompound = 'soft' | 'medium' | 'hard' | 'inter' | 'wet';

export interface TyreSpec {
  id: TyreCompound;
  label: string;
  short: string;
  color: string;
  /** peak grip before wear */
  grip: number;
  /** wear multiplier, 1 = medium baseline */
  wearRate: number;
  /** grip multiplier in the rain: dry rubber goes off, rain rubber comes alive */
  wetMul: number;
  note: string;
}

export const TYRES: Record<TyreCompound, TyreSpec> = {
  soft: {
    id: 'soft',
    label: 'SOFT',
    short: 'S',
    color: '#ff3b3b',
    grip: 1.12,
    wearRate: 2.7,
    wetMul: 0.84,
    note: 'QUICKEST · WEARS FASTEST',
  },
  medium: {
    id: 'medium',
    label: 'MEDIUM',
    short: 'M',
    color: '#ffd447',
    grip: 1,
    wearRate: 1.2,
    wetMul: 0.86,
    note: 'BALANCED PACE AND LIFE',
  },
  hard: {
    id: 'hard',
    label: 'HARD',
    short: 'H',
    color: '#e8e8ee',
    grip: 0.935,
    wearRate: 0.6,
    wetMul: 0.86,
    note: 'SLOWER · LASTS LONGEST',
  },
  inter: {
    id: 'inter',
    label: 'INTERMEDIATE',
    short: 'I',
    color: '#39d353',
    grip: 0.93,
    wearRate: 1.5,
    wetMul: 1.02,
    note: 'DAMP · THE RAIN COMPOUND',
  },
  wet: {
    id: 'wet',
    label: 'FULL WET',
    short: 'W',
    color: '#3b7bff',
    grip: 0.86,
    wearRate: 1.8,
    wetMul: 1.14,
    note: 'HEAVY RAIN · SLOW WHEN DRY',
  },
};

export const COMPOUND_ORDER: TyreCompound[] = ['soft', 'medium', 'hard', 'inter', 'wet'];

/** Grip multiplier for the weather: dry rubber is only quick on a dry track. */
export function tyreWeatherGrip(spec: TyreSpec, wet: boolean): number {
  return wet ? spec.wetMul : 1;
}

/**
 * Grip multiplier for a compound at a given wear level (0 fresh, 1 dead).
 * The curve is gentle for the first half of the tyre's life and falls away
 * after that, so worn rubber costs real lap time without slowing early laps.
 */
export function tyreGrip(spec: TyreSpec, wear: number): number {
  const w = Math.min(1, Math.max(0, wear));
  return spec.grip * (1 - 0.3 * w * w);
}

/** Top-speed multiplier: a worn tyre also costs a little straight-line speed. */
export function tyreTopSpeed(spec: TyreSpec, wear: number): number {
  const w = Math.min(1, Math.max(0, wear));
  return 1 - 0.04 * spec.wearRate * w;
}
