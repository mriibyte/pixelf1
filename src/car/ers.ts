export interface ERSInputs { deploy: boolean; throttle: number; brake: number; speed: number; }
export const ERS_DEPLOY_RATE = 0.20;
export const ERS_BRAKE_HARVEST_RATE = 0.15;
export const ERS_LIFT_HARVEST_RATE = 0.064;
export const ERS_CRUISE_HARVEST_RATE = 0.012;
export function advanceERS(charge: number, input: ERSInputs, dt: number): number {
  const current = Math.max(0, Math.min(1, charge));
  if (dt <= 0) return current;
  if (input.deploy && current > 0.02 && input.throttle > 0.1) return Math.max(0, current - ERS_DEPLOY_RATE * dt);
  const rate = input.brake > 0 && input.speed > 6 ? ERS_BRAKE_HARVEST_RATE : input.throttle < 0.2 ? ERS_LIFT_HARVEST_RATE : ERS_CRUISE_HARVEST_RATE;
  return Math.min(1, current + rate * dt);
}
