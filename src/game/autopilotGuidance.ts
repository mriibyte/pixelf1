export interface AutopilotGuidance {
  steer: number;
  throttle: number;
  brake: number;
}

/** Convert racing-line telemetry into conservative continuous controls. */
export function autopilotGuidance(
  headingError: number,
  yawRate: number,
  speedKmh: number,
  targetSpeedKmh: number,
): AutopilotGuidance {
  const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
  const steer = clamp(headingError * 1.9 - yawRate * 0.62, -1, 1);
  const delta = targetSpeedKmh - speedKmh;
  return {
    steer,
    throttle: delta > 4 ? clamp(delta / 18, 0.25, 1) : 0,
    brake: delta < -8 ? clamp((-delta - 8) / 24, 0.18, 0.85) : 0,
  };
}
