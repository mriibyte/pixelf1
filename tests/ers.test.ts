import { describe, expect, it } from 'vitest';
import { advanceERS, ERS_BRAKE_HARVEST_RATE, ERS_DEPLOY_RATE, ERS_LIFT_HARVEST_RATE } from '../src/car/ers';

describe('ERS energy timing', () => {
  it('deploys a full charge in about five seconds', () => {
    expect(1 / ERS_DEPLOY_RATE).toBeGreaterThanOrEqual(4.8);
    expect(1 / ERS_DEPLOY_RATE).toBeLessThanOrEqual(5.2);
    let charge = 1;
    for (let i = 0; i < 300; i++) charge = advanceERS(charge, { deploy: true, throttle: 1, brake: 0, speed: 50 }, 1 / 60);
    expect(charge).toBeLessThan(0.03);
  });
  it('recharges about one second faster under braking and lift-off', () => {
    expect(1 / ERS_BRAKE_HARVEST_RATE).toBeCloseTo(6.67, 1);
    expect(1 / ERS_LIFT_HARVEST_RATE).toBeCloseTo(15.625, 2);
  });
  it('does not deploy below throttle threshold and never exceeds full charge', () => {
    expect(advanceERS(0.5, { deploy: true, throttle: 0.05, brake: 0, speed: 30 }, 1)).toBeCloseTo(0.5 + ERS_LIFT_HARVEST_RATE);
    expect(advanceERS(0.98, { deploy: false, throttle: 0, brake: 1, speed: 30 }, 10)).toBe(1);
  });
  it('does not change charge for non-positive frame time', () => {
    expect(advanceERS(0.4, { deploy: true, throttle: 1, brake: 0, speed: 30 }, 0)).toBe(0.4);
  });
});
