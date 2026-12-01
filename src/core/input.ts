import { DEFAULT_KEYBINDS, type Keybinds } from '../types';
import type { ControlAction } from './keybinds';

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

export class Input {
  private down = new Set<string>();
  private pressed = new Set<string>();
  private binds: Keybinds = { ...DEFAULT_KEYBINDS };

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
  };

  setKeybinds(k: Keybinds): void {
    this.binds = { ...k };
  }

  attach(): void {
    window.addEventListener('keydown', this.onKeyDown, true);
    window.addEventListener('keyup', this.onKeyUp, true);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('visibilitychange', this.onBlur);
  }

  isDown(...codes: string[]): boolean {
    return codes.some((c) => this.down.has(c));
  }

  consume(code: string): boolean {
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
  }

  private held(action: ControlAction, ...fallback: string[]): boolean {
    return this.isDown(this.binds[action], ...fallback);
  }

  get throttle(): number {
    return this.held('throttle', 'ArrowUp') ? 1 : 0;
  }

  get brake(): number {
    return this.held('brake', 'ArrowDown') ? 1 : 0;
  }

  get steer(): number {
    // Positive yaw turns toward world +X, which sits on the LEFT of the chase
    // camera, so the key sign is flipped here to match what the player sees.
    let s = 0;
    if (this.held('left', 'ArrowLeft')) s += 1;
    if (this.held('right', 'ArrowRight')) s -= 1;
    return s;
  }

  get handbrake(): boolean {
    return this.held('handbrake');
  }

  get ers(): boolean {
    return this.held('ers');
  }
}
