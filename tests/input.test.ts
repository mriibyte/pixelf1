import { afterEach, describe, expect, it, vi } from 'vitest';
import { Input } from '../src/core/input';
import type { ControllerSettings } from '../src/types';

function pad(overrides: Partial<{ axes: number[]; buttons: number[] }> = {}) {
  const axes = overrides.axes ?? [0, 0, 0, 0, -1, -1];
  const buttons = overrides.buttons ?? new Array(16).fill(0);
  return {
    connected: true,
    axes,
    buttons: buttons.map((value) => ({ value, pressed: value > 0.5 })),
  };
}

function stubPads(pads: unknown[]): void {
  vi.stubGlobal('navigator', { getGamepads: () => pads });
}

const settings = (over: Partial<ControllerSettings> = {}): ControllerSettings => ({
  enabled: true,
  deadzone: 0.14,
  sensitivity: 1,
  ...over,
});

afterEach(() => vi.unstubAllGlobals());

describe('gamepad and touch input', () => {
  it('reads throttle, brake and buttons from a standard mapping', () => {
    const input = new Input();
    const p = pad({ axes: [0, 0, 0, 0, 1, 1], buttons: [1, 1, 0, 0] });
    stubPads([p]);
    input.setControllerSettings(settings());
    expect(input.throttle).toBe(1);
    expect(input.steer).toBeCloseTo(0, 5);
  });

  it('applies the deadzone and sensitivity to steering', () => {
    const input = new Input();
    // inside the deadzone: no steering
    stubPads([pad({ axes: [0.1, 0, 0, 0, -1, -1] })]);
    input.setControllerSettings(settings());
    expect(input.steer).toBeCloseTo(0, 5);

    // full deflection past the deadzone: full steer, sign flipped for the camera
    stubPads([pad({ axes: [1, 0, 0, 0, -1, -1] })]);
    input.setControllerSettings(settings());
    expect(input.steer).toBe(-1);

    // 0.57 with 0.14 deadzone rescales to 0.5 before sensitivity
    stubPads([pad({ axes: [0.57, 0, 0, 0, -1, -1] })]);
    input.setControllerSettings(settings({ sensitivity: 1 }));
    expect(input.steer).toBeCloseTo(-0.5, 2);

    stubPads([pad({ axes: [0.57, 0, 0, 0, -1, -1] })]);
    input.setControllerSettings(settings({ sensitivity: 1.5 }));
    expect(input.steer).toBeCloseTo(-0.75, 2);
  });

  it('reads brake, handbrake and ERS buttons', () => {
    const input = new Input();
    stubPads([pad({ axes: [0, 0, 0, 0, 1, -1], buttons: [1, 1, 0, 0, 0, 0, 1, 0] })]);
    input.setControllerSettings(settings());
    expect(input.brake).toBe(1);
    expect(input.handbrake).toBe(true);
    expect(input.ers).toBe(true);
    expect(input.gamepadActive).toBe(true);
  });

  it('turns off pad input when disabled or disconnected', () => {
    const input = new Input();
    stubPads([pad({ axes: [1, 0, 0, 0, 1, 1], buttons: [1, 1] })]);
    input.setControllerSettings(settings());
    expect(input.gamepadActive).toBe(true);
    input.setControllerSettings(settings({ enabled: false }));
    expect(input.gamepadActive).toBe(false);
    expect(input.throttle).toBe(0);

    stubPads([pad({ axes: [1, 0, 0, 0, 1, 1], buttons: [1, 1] })]);
    input.setControllerSettings(settings());
    stubPads([null]);
    input.setControllerSettings(settings());
    expect(input.gamepadActive).toBe(false);
    expect(input.steer).toBeCloseTo(0, 5);
  });

  it('reads touch buttons and lets them override idle keys', () => {
    const input = new Input();
    input.setTouch({ throttle: true, left: true });
    expect(input.throttle).toBe(1);
    expect(input.steer).toBe(1);
    input.setTouch({ throttle: false, left: false, brake: true, handbrake: true, ers: true });
    expect(input.throttle).toBe(0);
    expect(input.brake).toBe(1);
    expect(input.handbrake).toBe(true);
    expect(input.ers).toBe(true);
    input.clear();
    expect(input.brake).toBe(0);
    expect(input.handbrake).toBe(false);
    expect(input.ers).toBe(false);
  });
});
