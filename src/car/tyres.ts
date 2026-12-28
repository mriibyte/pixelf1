import { TYRE_COLORS } from '../art/palette';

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
    color: TYRE_COLORS.soft,
    grip: 1.12,
    wearRate: 2.7,
    wetMul: 0.84,
    note: 'QUICKEST · WEARS FASTEST',
  },
  medium: {
    id: 'medium',
    label: 'MEDIUM',
    short: 'M',
    color: TYRE_COLORS.medium,
    grip: 1,
    wearRate: 1.2,
    wetMul: 0.86,
    note: 'BALANCED PACE AND LIFE',
  },
  hard: {
    id: 'hard',
    label: 'HARD',
    short: 'H',
    color: TYRE_COLORS.hard,
    grip: 0.935,
    wearRate: 0.6,
    wetMul: 0.86,
    note: 'SLOWER · LASTS LONGEST',
  },
  inter: {
    id: 'inter',
    label: 'INTERMEDIATE',
    short: 'I',
    color: TYRE_COLORS.inter,
    grip: 0.93,
    wearRate: 1.5,
    wetMul: 1.02,
    note: 'DAMP · THE RAIN COMPOUND',
  },
  wet: {
    id: 'wet',
    label: 'FULL WET',
    short: 'W',
    color: TYRE_COLORS.wet,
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

export interface TyreWearInputs {
  /** current speed / car top speed, 0..1 */
  speedRatio: number;
  /** fraction of available lateral grip in use */
  lateralLoad: number;
  /** unused traction on throttle, 0..1 */
  wheelspin: number;
  /** brake demand above braking grip, 0..1 */
  locking: number;
  /** normalised tyre temperature (about 0.6 cold, 0.75-0.9 working, >0.9 hot) */
  temperature: number;
  offTrack: boolean;
  kerb: boolean;
  wet: boolean;
  damage: number;
  /** driving-style multiplier (1 neutral, >1 aggressive) */
  style: number;
}

/**
 * Baseline wear fraction per second for a neutral compound at full pace.
 * Kept deliberately small per second: the old 0.0035/s figure consumed a
 * Soft tyre in less than a lap. With the compound wearRate multipliers this
 * gives roughly 20%/10%/5% per dry lap for Soft/Medium/Hard under ordinary
 * AI pace, while every extra load term below adds wear only where earned.
 */
export const TYRE_BASE_WEAR_PER_SECOND = 0.00085;

/** Target normalised temperature from the current load, in the same units. */
export function tyreTemperatureTarget(inputs: {
  lateralLoad: number;
  wheelspin: number;
  locking: number;
  wet: boolean;
  speedRatio: number;
}): number {
  const load = Math.min(1.4, Math.max(0, inputs.lateralLoad));
  const spin = Math.min(1, Math.max(0, inputs.wheelspin));
  const lock = Math.min(1, Math.max(0, inputs.locking));
  const speed = Math.min(1, Math.max(0, inputs.speedRatio));
  const target =
    0.58 +
    0.24 * load +
    0.18 * spin +
    0.08 * lock +
    0.04 * speed -
    (inputs.wet ? 0.09 : 0);
  return Math.min(1.2, Math.max(0.3, target));
}

/** Fractional tyre wear per second for the current state. */
export function tyreWearRate(spec: TyreSpec, inputs: TyreWearInputs): number {
  const load = Math.min(1.4, Math.max(0, inputs.lateralLoad));
  const spin = Math.min(1, Math.max(0, inputs.wheelspin));
  const lock = Math.min(1, Math.max(0, inputs.locking));
  const temp = Math.min(1.2, Math.max(0.3, inputs.temperature));
  const damage = Math.min(1, Math.max(0, inputs.damage));
  const style = Math.min(1.5, Math.max(0.5, inputs.style));
  // Cornering, wheelspin and locking add load on top of simple running.
  const cornerFactor = 0.78 + 1.0 * load;
  const spinFactor = 1 + 1.35 * spin;
  const lockFactor = 1 + 0.55 * lock;
  // Overheating (or running cold) costs extra life; normal working temperature ~0.78.
  const tempFactor = 1 + 0.65 * Math.max(0, temp - 0.86) + 0.12 * Math.max(0, 0.54 - temp);
  const surfaceFactor = inputs.offTrack ? 1.35 : inputs.kerb ? 1.08 : 1;
  const wetFactor = inputs.wet ? 0.9 : 1;
  const damageFactor = 1 + 0.35 * damage;
  return (
    TYRE_BASE_WEAR_PER_SECOND *
    spec.wearRate *
    style *
    cornerFactor *
    spinFactor *
    lockFactor *
    tempFactor *
    surfaceFactor *
    wetFactor *
    damageFactor
  );
}

/**
 * Advance wear deterministically for a time step. The exponential update is
 * exact for a constant rate, so changing simulation frequency or frame rate
 * gives the same tyre life instead of multiplying wear per rendered frame.
 */
export function advanceTyreWear(
  wear: number,
  spec: TyreSpec,
  inputs: TyreWearInputs,
  dt: number,
): number {
  const w = Math.min(1, Math.max(0, wear));
  if (w >= 1) return 1;
  if (dt <= 0) return w;
  const rate = Math.min(2, Math.max(0, tyreWearRate(spec, inputs)));
  return Math.min(1, 1 - (1 - w) * Math.exp(-rate * dt));
}

/** Advance tyre temperature with a stable first-order relaxation toward target. */
export function advanceTyreTemperature(
  current: number,
  target: number,
  dt: number,
  timeConstant = 5,
): number {
  if (dt <= 0) return current;
  const alpha = 1 - Math.exp(-dt / Math.max(0.5, timeConstant));
  return current + (target - current) * alpha;
}
