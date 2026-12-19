export type SteerAssistLevel = 'off' | 'light' | 'high';

/**
 * Blend manual steering with a small correction toward a forward racing-line
 * target. headingError is target bearing minus car yaw; yawRate is used to
 * damp overshoot. The caller supplies a target on the prepared racing line.
 */
export function applySteerAssist(
  playerSteer: number,
  headingErrorRadians: number,
  yawRate: number,
  level: SteerAssistLevel,
): number {
  const manual = clamp(playerSteer, -1, 1);
  if (level === 'off') return manual;

  const strength = level === 'high' ? 0.28 : 0.16;
  const correction = clamp(headingErrorRadians * 2.2 - yawRate * 0.68, -0.55, 0.55);
  return clamp(manual * (1 - strength) + correction * strength, -1, 1);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
