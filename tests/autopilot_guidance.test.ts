import { describe, expect, it } from 'vitest';
import { autopilotGuidance } from '../src/game/autopilotGuidance';

describe('browser autopilot guidance', () => {
  it('steers left and right using continuous heading correction', () => {
    expect(autopilotGuidance(0.25, 0, 90, 90).steer).toBeGreaterThan(0);
    expect(autopilotGuidance(-0.25, 0, 90, 90).steer).toBeLessThan(0);
  });
  it('damps steering when yaw is already building toward the target', () => {
    const plain = autopilotGuidance(0.2, 0, 90, 90).steer;
    const damped = autopilotGuidance(0.2, 0.3, 90, 90).steer;
    expect(damped).toBeLessThan(plain);
  });
  it('accelerates below the racing-line speed and brakes above it', () => {
    const slow = autopilotGuidance(0, 0, 70, 110);
    const fast = autopilotGuidance(0, 0, 130, 100);
    expect(slow.throttle).toBeGreaterThan(0);
    expect(slow.brake).toBe(0);
    expect(fast.brake).toBeGreaterThan(0);
    expect(fast.throttle).toBe(0);
  });
  it('keeps all analogue controls in their valid ranges', () => {
    const result = autopilotGuidance(20, -20, 0, 1000);
    expect(result.steer).toBeGreaterThanOrEqual(-1);
    expect(result.steer).toBeLessThanOrEqual(1);
    expect(result.throttle).toBeGreaterThanOrEqual(0);
    expect(result.throttle).toBeLessThanOrEqual(1);
    expect(result.brake).toBeGreaterThanOrEqual(0);
    expect(result.brake).toBeLessThanOrEqual(1);
  });
});
