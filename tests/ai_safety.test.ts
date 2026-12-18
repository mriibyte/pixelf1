import { describe, expect, it } from 'vitest';
import { closestTrafficLead, safeFollowingSpeed } from '../src/game/ai';
import { maxBrakingDeceleration, steeringLock } from '../src/car/physics';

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

  it('ignores cars behind and follows the nearest car ahead', () => {
    const lead = closestTrafficLead([
      { gap: -0.2, lat: 0, speed: 0 },
      { gap: 3.4, lat: 4, speed: 25 },
      { gap: 11, lat: -2, speed: 20 },
    ]);
    expect(lead).toEqual({ gap: 3.4, lat: 4, speed: 25 });
  });

  it('does not invent a leader when every other car is behind', () => {
    const lead = closestTrafficLead([
      { gap: -0.2, lat: 0, speed: 0 },
      { gap: -7, lat: 4, speed: 18 },
    ]);
    expect(lead).toBeNull();
  });

  it('keeps low-speed steering lock stronger than the old high fade', () => {
    expect(steeringLock(35)).toBeGreaterThan(0.4);
    expect(steeringLock(35)).toBeLessThan(steeringLock(5));
  });
});
