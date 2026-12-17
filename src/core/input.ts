import {
  DEFAULT_CONTROLLER,
  DEFAULT_KEYBINDS,
  type ControllerSettings,
  type Keybinds,
} from '../types';
import { CONTROL_ORDER, type ControlAction } from './keybinds';

const GAME_KEYS = new Set([
  'Space',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ShiftLeft',
  'ShiftRight',
]);

export interface TouchState {
  left: boolean;
  right: boolean;
  throttle: boolean;
  brake: boolean;
  handbrake: boolean;
  ers: boolean;
}

const EMPTY_TOUCH: TouchState = {
  left: false,
  right: false,
  throttle: false,
  brake: false,
  handbrake: false,
  ers: false,
};

export class Input {
  private down = new Set<string>();
  private pressed = new Set<string>();
  private binds: Keybinds = { ...DEFAULT_KEYBINDS };
  private controller: ControllerSettings = { ...DEFAULT_CONTROLLER };
  private touch: TouchState = { ...EMPTY_TOUCH };
  private padThrottle = 0;
  private padBrake = 0;
  private padSteer = 0;
  private padHandbrake = false;
  private padErs = false;
  private lastPoll = 0;

  private isTextTarget(e: KeyboardEvent): boolean {
    const t = e.target as HTMLElement | null;
    if (!t) return false;
    if (t.isContentEditable) return true;
    return t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT';
  }

  private isGameKey(code: string): boolean {
    if (GAME_KEYS.has(code)) return true;
    return Object.values(this.binds).includes(code);
  }

  private onKeyDown = (e: KeyboardEvent) => {
    if (this.isTextTarget(e)) return;
    if (this.isGameKey(e.code)) e.preventDefault();
    if (!this.down.has(e.code)) this.pressed.add(e.code);
    this.down.add(e.code);
  };

  private onKeyUp = (e: KeyboardEvent) => {
    if (this.isTextTarget(e)) return;
    this.down.delete(e.code);
  };

  private onBlur = () => {
    this.down.clear();
    this.clearGamepad();
    this.touch = { ...EMPTY_TOUCH };
  };

  private clearGamepad(): void {
    this.padThrottle = 0;
    this.padBrake = 0;
    this.padSteer = 0;
    this.padHandbrake = false;
    this.padErs = false;
  }

  /** Read one connected gamepad. Disconnecting simply yields zero input. */
  private pollGamepad(force = false): void {
    if (!this.controller.enabled) {
      this.clearGamepad();
      return;
    }
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') {
      this.clearGamepad();
      return;
    }
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    if (!force && now - this.lastPoll < 16) return;
    this.lastPoll = now;
    let pads: (Gamepad | null)[] = [];
    try {
      pads = navigator.getGamepads ? Array.from(navigator.getGamepads()) : [];
    } catch {
      pads = [];
    }
    const pad = pads.find((p): p is Gamepad => !!p && p.connected);
    if (!pad) {
      this.clearGamepad();
      return;
    }
    const axes = pad.axes ?? [];
    const buttons = pad.buttons ?? [];
    const btn = (i: number): number => {
      const b = buttons[i];
      return b ? (typeof b === 'number' ? b : b.value) : 0;
    };
    const rawSteer = Math.abs(axes[0] ?? 0) > this.controller.deadzone ? axes[0] : 0;
    // rescale past the deadzone so steering starts smoothly at the edge
    const sign = Math.sign(rawSteer);
    const scaled =
      rawSteer === 0
        ? 0
        : sign *
          Math.min(1, (Math.abs(rawSteer) - this.controller.deadzone) / (1 - this.controller.deadzone));
    this.padSteer = Math.max(-1, Math.min(1, scaled * this.controller.sensitivity));
    // standard mapping: RT = throttle (axis 5 or button 7), LT = brake (axis 4 or button 6)
    const rt = Math.max(btn(7), axes[5] != null ? (axes[5] + 1) / 2 : 0);
    const lt = Math.max(btn(6), axes[4] != null ? (axes[4] + 1) / 2 : 0);
    this.padThrottle = Math.max(0, Math.min(1, rt));
    this.padBrake = Math.max(0, Math.min(1, lt));
    this.padHandbrake = btn(0) > 0.5 || btn(2) > 0.5;
    this.padErs = btn(1) > 0.5 || btn(3) > 0.5;
  }

  setKeybinds(k: Keybinds): void {
    this.binds = { ...k };
  }

  setControllerSettings(c: ControllerSettings): void {
    this.controller = { ...c };
    this.pollGamepad(true);
  }

  setTouch(state: Partial<TouchState>): void {
    this.touch = { ...this.touch, ...state };
  }

  attach(): void {
    window.addEventListener('keydown', this.onKeyDown, true);
    window.addEventListener('keyup', this.onKeyUp, true);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('visibilitychange', this.onBlur);
    window.addEventListener('gamepaddisconnected', () => this.clearGamepad());
    window.addEventListener('gamepadconnected', () => this.pollGamepad(true));
  }

  isDown(...codes: string[]): boolean {
    return codes.some((c) => this.down.has(c));
  }

  consume(code: string): boolean {
    this.pollGamepad();
    if (this.pressed.has(code)) {
      this.pressed.delete(code);
      return true;
    }
    return false;
  }

  endFrame(): void {
    this.pressed.clear();
  }

  clear(): void {
    this.down.clear();
    this.pressed.clear();
    this.clearGamepad();
    this.touch = { ...EMPTY_TOUCH };
  }

  private held(action: ControlAction, ...fallback: string[]): boolean {
    if (this.isDown(this.binds[action])) return true;
    // Arrow keys are shared fallbacks. Never let a fallback fire when a
    // custom binding uses that key for a different action.
    for (const code of fallback) {
      const taken = CONTROL_ORDER.some((a) => this.binds[a] === code);
      if (!taken && this.isDown(code)) return true;
    }
    return false;
  }

  get throttle(): number {
    this.pollGamepad();
    const key = this.held('throttle', 'ArrowUp') || this.touch.throttle ? 1 : 0;
    return Math.max(key, this.padThrottle);
  }

  get brake(): number {
    this.pollGamepad();
    const key = this.held('brake', 'ArrowDown') || this.touch.brake ? 1 : 0;
    return Math.max(key, this.padBrake);
  }

  get steer(): number {
    this.pollGamepad();
    // Positive yaw turns toward world +X, which sits on the LEFT of the chase
    // camera, so the key sign is flipped here to match what the player sees.
    let s = 0;
    if (this.held('left', 'ArrowLeft') || this.touch.left) s += 1;
    if (this.held('right', 'ArrowRight') || this.touch.right) s -= 1;
    if (s !== 0) return s;
    // gamepad stick right is positive X, same sense as keyboard steer
    return -this.padSteer;
  }

  get handbrake(): boolean {
    this.pollGamepad();
    return this.held('handbrake') || this.touch.handbrake || this.padHandbrake;
  }

  get ers(): boolean {
    this.pollGamepad();
    return this.held('ers') || this.touch.ers || this.padErs;
  }

  /** True when a physical gamepad is currently reporting input. */
  get gamepadActive(): boolean {
    this.pollGamepad();
    return (
      this.padThrottle > 0.05 ||
      this.padBrake > 0.05 ||
      Math.abs(this.padSteer) > 0.05 ||
      this.padHandbrake ||
      this.padErs
    );
  }
}
