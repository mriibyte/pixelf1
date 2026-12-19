export type SteerAssistLevel = 'off' | 'light' | 'high';

/** Blend player input with a centre-line/heading correction; never changes throttle or brakes. */
export function applySteerAssist(playerSteer: number, lateralMetres: number, headingErrorRadians: number, level: SteerAssistLevel): number {
  if (level === 'off') return clamp(playerSteer, -1, 1);
  const strength = level === 'high' ? 0.46 : 0.24;
  const correction = clamp(headingErrorRadians * 1.6 - lateralMetres * 0.085, -1, 1);
  return clamp(playerSteer * (1 - strength) + correction * strength, -1, 1);
}
function clamp(value: number, min: number, max: number): number { return Math.max(min, Math.min(max, value)); }
