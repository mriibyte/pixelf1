import { describe, expect, it } from 'vitest';
import { applySteerAssist } from '../src/game/steerAssist';

describe('adjustable racing-line steering assist', () => {
  it('leaves manual steering untouched when disabled', () => {
    expect(applySteerAssist(0.4, 0.2, 0.1, 'off')).toBe(0.4);
  });

  it('steers in the same direction as the forward racing-line target', () => {
    expect(applySteerAssist(0, 0.2, 0, 'light')).toBeGreaterThan(0);
    expect(applySteerAssist(0, -0.2, 0, 'light')).toBeLessThan(0);
  });

  it('does not steer on a straight when the racing-line target is straight ahead', () => {
    expect(applySteerAssist(0, 0, 0, 'light')).toBe(0);
  });

  it('damps yaw-rate oscillation instead of adding to it', () => {
    expect(applySteerAssist(0, 0, 0.3, 'light')).toBeLessThan(0);
    expect(applySteerAssist(0, 0, -0.3, 'light')).toBeGreaterThan(0);
  });

  it('high assist is stronger than light assist while retaining manual input', () => {
    const light = applySteerAssist(0.2, -0.2, 0, 'light');
    const high = applySteerAssist(0.2, -0.2, 0, 'high');
    expect(high).toBeLessThan(light);
    expect(high).toBeGreaterThan(-0.5);
  });

  it('keeps the correction gentle and clamps extreme inputs', () => {
    expect(Math.abs(applySteerAssist(0, 1, 0, 'high'))).toBeLessThanOrEqual(0.55);
    expect(applySteerAssist(1, 4, 0, 'high')).toBeLessThanOrEqual(1);
    expect(applySteerAssist(1, 4, 0, 'high')).toBeGreaterThan(0.8);
    expect(applySteerAssist(-1, -4, 0, 'high')).toBeGreaterThanOrEqual(-1);
    expect(applySteerAssist(-1, -4, 0, 'high')).toBeLessThan(-0.8);
  });
});
