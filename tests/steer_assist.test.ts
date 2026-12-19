import { describe, expect, it } from 'vitest';
import { applySteerAssist } from '../src/game/steerAssist';

describe('adjustable steering assist', () => {
  it('leaves manual steering untouched when disabled', () => {
    expect(applySteerAssist(0.4, 3, -0.2, 'off')).toBe(0.4);
  });
  it('nudges a car back toward the racing line', () => {
    const steer = applySteerAssist(0, 4, 0, 'light');
    expect(steer).toBeLessThan(0);
    expect(steer).toBeGreaterThan(-0.5);
  });
  it('corrects heading in the direction of the circuit tangent', () => {
    expect(applySteerAssist(0, 0, 0.3, 'light')).toBeGreaterThan(0);
    expect(applySteerAssist(0, 0, -0.3, 'light')).toBeLessThan(0);
  });
  it('high assist is stronger than light assist while retaining manual input', () => {
    const light = applySteerAssist(0.2, 3, -0.2, 'light');
    const high = applySteerAssist(0.2, 3, -0.2, 'high');
    expect(high).toBeLessThan(light);
    expect(high).toBeGreaterThan(-1);
  });
  it('clamps extreme corrections', () => {
    expect(applySteerAssist(1, -30, 3, 'high')).toBe(1);
    expect(applySteerAssist(-1, 30, -3, 'high')).toBe(-1);
  });
});
