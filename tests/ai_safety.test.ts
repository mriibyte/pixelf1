import { describe, expect, it } from 'vitest';
import { safeFollowingSpeed } from '../src/game/ai';
import { maxBrakingDeceleration } from '../src/car/physics';

describe('AI braking safety', () => {
  it('uses the same tyre-limited braking ceiling as car physics', () => {
    expect(maxBrakingDeceleration(1)).toBeCloseTo(9.81 * 0.9, 4);
    expect(maxBrakingDeceleration(0.5)).toBeCloseTo(9.81 * 0.9 * 0.5, 4);
  });

  it('brakes to a stop instead of driving into a stationary car at short range', () => {
    const target = safeFollowingSpeed(35, 0, 8, maxBrakingDeceleration(1));
    expect(target).toBe(0);
  });

  it('starts reducing speed while there is still room to brake smoothly', () => {
    const target = safeFollowingSpeed(35, 0, 52, maxBrakingDeceleration(1));
    expect(target).toBeGreaterThan(0);
    expect(target).toBeLessThan(35);
  });

  it('does not brake unnecessarily when the gap and leader speed are safe', () => {
    const target = safeFollowingSpeed(32, 29, 90, maxBrakingDeceleration(1));
    expect(target).toBe(32);
  });
});
