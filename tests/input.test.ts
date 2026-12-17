import { afterEach, describe, expect, it, vi } from 'vitest';
import { Input } from '../src/core/input';
import {
  CONTROL_ORDER,
  GLOBAL_SHORTCUTS,
  keybindsValid,
  sanitizeKeybinds,
  validateBinding,
} from '../src/core/keybinds';
import { DEFAULT_KEYBINDS, type ControllerSettings } from '../src/types';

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

const ARROWS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'] as const;

/** Minimal window/document event targets so Input.attach works without a DOM. */
function keyEnv() {
  const listeners = new Map<string, Array<(e: unknown) => void>>();
  const add = (type: string, fn: (e: unknown) => void) => {
    const list = listeners.get(type) ?? [];
    list.push(fn);
    listeners.set(type, list);
  };
  vi.stubGlobal('window', { addEventListener: add });
  vi.stubGlobal('document', { addEventListener: add });
  const fire = (type: string, code: string, target: unknown = null) => {
    const ev = { code, target, preventDefault: vi.fn() };
    for (const fn of listeners.get(type) ?? []) fn(ev);
    return ev;
  };
  return { fire };
}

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

describe('keyboard binds and fallback controls', () => {
  it('keeps default WASD and arrow controls working', () => {
    const env = keyEnv();
    const input = new Input();
    input.attach();

    for (const code of ['ArrowUp', 'KeyW']) {
      env.fire('keydown', code);
      expect(input.throttle).toBe(1);
      expect(input.steer).toBeCloseTo(0, 5);
      env.fire('keyup', code);
      expect(input.throttle).toBe(0);
    }
    for (const code of ['ArrowDown', 'KeyS']) {
      env.fire('keydown', code);
      expect(input.brake).toBe(1);
      env.fire('keyup', code);
      expect(input.brake).toBe(0);
    }
    env.fire('keydown', 'ArrowLeft');
    expect(input.steer).toBe(1);
    env.fire('keydown', 'KeyA');
    expect(input.steer).toBe(1);
    env.fire('keyup', 'ArrowLeft');
    env.fire('keyup', 'KeyA');
    expect(input.steer).toBeCloseTo(0, 5);
    env.fire('keydown', 'ArrowRight');
    expect(input.steer).toBe(-1);
    env.fire('keydown', 'KeyD');
    expect(input.steer).toBe(-1);
    env.fire('keyup', 'ArrowRight');
    env.fire('keyup', 'KeyD');
  });

  it('maps custom keys to one action and keeps non-conflicting arrows as fallback', () => {
    const env = keyEnv();
    const input = new Input();
    input.attach();
    input.setKeybinds({ throttle: 'KeyI', brake: 'KeyK', left: 'KeyJ', right: 'KeyL', handbrake: 'KeyH', ers: 'KeyO' });

    env.fire('keydown', 'KeyI');
    expect(input.throttle).toBe(1);
    expect(input.brake).toBe(0);
    expect(input.steer).toBeCloseTo(0, 5);
    env.fire('keyup', 'KeyI');

    env.fire('keydown', 'KeyJ');
    expect(input.steer).toBe(1);
    expect(input.throttle).toBe(0);
    env.fire('keyup', 'KeyJ');

    // arrows are still usable because no custom key uses them
    env.fire('keydown', 'ArrowUp');
    expect(input.throttle).toBe(1);
    expect(input.steer).toBeCloseTo(0, 5);
    env.fire('keyup', 'ArrowUp');
  });

  it('never fires two actions from one key, even with a raw conflicting arrow bind', () => {
    const env = keyEnv();
    const input = new Input();
    input.attach();

    // throttle on ArrowLeft: pressing it must not also steer left
    input.setKeybinds({ ...DEFAULT_KEYBINDS, throttle: 'ArrowLeft' });
    env.fire('keydown', 'ArrowLeft');
    expect(input.throttle).toBe(1);
    expect(input.steer).toBeCloseTo(0, 5);
    env.fire('keyup', 'ArrowLeft');

    // steer left on ArrowUp: pressing it must not also apply throttle
    input.setKeybinds({ ...DEFAULT_KEYBINDS, left: 'ArrowUp' });
    env.fire('keydown', 'ArrowUp');
    expect(input.steer).toBe(1);
    expect(input.throttle).toBe(0);
    env.fire('keyup', 'ArrowUp');
    expect(input.throttle).toBe(0);
    expect(input.steer).toBeCloseTo(0, 5);
  });
});

describe('keybind validation for arrows, duplicates and shortcuts', () => {
  it('rejects every arrow key for every control action', () => {
    for (const arrow of ARROWS) {
      expect(GLOBAL_SHORTCUTS[arrow]).toBeTruthy();
      for (const action of CONTROL_ORDER) {
        const binds = { ...DEFAULT_KEYBINDS, [action]: arrow };
        const check = validateBinding(action, arrow, binds);
        expect(check.ok, `${action} -> ${arrow}`).toBe(false);
        expect(check.reason).toContain('RESERVED');
        expect(keybindsValid(binds)).toBe(false);
        const cleaned = sanitizeKeybinds(binds);
        expect(cleaned[action]).not.toBe(arrow);
        expect(cleaned).toEqual(DEFAULT_KEYBINDS);
        expect(keybindsValid(cleaned)).toBe(true);
      }
      // a saved configuration with an arrow key on any action is repaired
      const raw = { ...DEFAULT_KEYBINDS, throttle: arrow, left: arrow };
      expect(sanitizeKeybinds(raw)).toEqual(DEFAULT_KEYBINDS);
    }
    expect(ARROWS).toHaveLength(4);
  });

  it('rejects bindings that duplicate another control action', () => {
    const binds = { ...DEFAULT_KEYBINDS };
    for (const action of CONTROL_ORDER) {
      for (const other of CONTROL_ORDER) {
        if (other === action) continue;
        const code = DEFAULT_KEYBINDS[other];
        const check = validateBinding(action, code, binds);
        expect(check.ok, `${action} -> ${code}`).toBe(false);
        expect(check.duplicateOf).toBe(other);
      }
    }
    const raw = { ...DEFAULT_KEYBINDS, left: DEFAULT_KEYBINDS.right, ers: DEFAULT_KEYBINDS.throttle };
    const cleaned = sanitizeKeybinds(raw);
    expect(keybindsValid(cleaned)).toBe(true);
    expect(new Set(Object.values(cleaned)).size).toBe(CONTROL_ORDER.length);
    expect(cleaned.left).toBe(DEFAULT_KEYBINDS.right);
    expect(cleaned.right).not.toBe(cleaned.left);
    expect(cleaned.ers).toBe(DEFAULT_KEYBINDS.ers);
  });

  it('rejects every global shortcut and repairs saved keys that use one', () => {
    const binds = { ...DEFAULT_KEYBINDS };
    for (const code of Object.keys(GLOBAL_SHORTCUTS)) {
      if ((ARROWS as readonly string[]).includes(code)) continue;
      const check = validateBinding('ers', code, binds);
      expect(check.ok, `ers -> ${code}`).toBe(false);
      expect(check.reason).toContain('RESERVED');
      const cleaned = sanitizeKeybinds({ ...DEFAULT_KEYBINDS, ers: code });
      expect(cleaned.ers).not.toBe(code);
      expect(keybindsValid(cleaned)).toBe(true);
      expect(cleaned).toEqual(DEFAULT_KEYBINDS);
    }
    // existing valid custom binds remain loadable
    const custom = { ...DEFAULT_KEYBINDS, handbrake: 'KeyQ', ers: 'KeyE' };
    expect(sanitizeKeybinds(custom)).toEqual(custom);
    expect(keybindsValid(custom)).toBe(true);
  });
});
