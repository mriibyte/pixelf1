import { describe, expect, it } from 'vitest';
import {
  aiCornerSpeedLimit,
  aiMaxSpeed,
  aiPaceMultiplier,
  closestTrafficLead,
  safeFollowingSpeed,
} from '../src/game/ai';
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


describe('AI race pace', () => {
  it('uses competitive top-speed ceilings at each difficulty', () => {
    expect(aiMaxSpeed('rookie')).toBeGreaterThan(92);
    expect(aiMaxSpeed('pro')).toBeGreaterThan(99);
    expect(aiMaxSpeed('ace')).toBeGreaterThan(105);
    expect(aiMaxSpeed('rookie')).toBeLessThan(aiMaxSpeed('pro'));
    expect(aiMaxSpeed('pro')).toBeLessThan(aiMaxSpeed('ace'));
  });

  it('gives faster drivers a stronger but bounded personal pace target', () => {
    const rookie = aiPaceMultiplier(0.35, 2, 0.5);
    const pro = aiPaceMultiplier(0.68, 2, 0.5);
    const ace = aiPaceMultiplier(0.96, 2, 0.5);
    expect(rookie).toBeGreaterThan(1);
    expect(pro).toBeGreaterThan(rookie);
    expect(ace).toBeGreaterThan(pro);
    expect(ace).toBeLessThan(1.12);
  });

  it('lets skilled drivers carry more speed through the same corner', () => {
    const rookie = aiCornerSpeedLimit(0.012, 1, 0, 0.35);
    const ace = aiCornerSpeedLimit(0.012, 1, 0, 0.96);
    expect(ace).toBeGreaterThan(rookie);
  });
});
