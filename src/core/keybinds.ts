import { DEFAULT_KEYBINDS, type Keybinds } from '../types';

export type ControlAction = keyof Keybinds;

export const CONTROL_ORDER: ControlAction[] = [
  'throttle',
  'brake',
  'left',
  'right',
  'handbrake',
  'ers',
];

export const CONTROL_LABEL: Record<ControlAction, string> = {
  throttle: 'THROTTLE',
  brake: 'BRAKE / REVERSE',
  left: 'STEER LEFT',
  right: 'STEER RIGHT',
  handbrake: 'HANDBRAKE',
  ers: 'ERS BOOST',
};

const KEY_NAMES: Record<string, string> = {
  Space: 'SPACE',
  ShiftLeft: 'L-SHIFT',
  ShiftRight: 'R-SHIFT',
  ControlLeft: 'L-CTRL',
  ControlRight: 'R-CTRL',
  AltLeft: 'L-ALT',
  AltRight: 'R-ALT',
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  Enter: 'ENTER',
  Tab: 'TAB',
  Backspace: 'BKSP',
  CapsLock: 'CAPS',
  Comma: 'COMMA',
  Period: 'PERIOD',
  Slash: 'SLASH',
  Semicolon: 'SEMI',
  Quote: 'QUOTE',
  BracketLeft: '[',
  BracketRight: ']',
  Backquote: '`',
  Minus: '-',
  Equal: '=',
  Backslash: '\\',
};

export function keyLabel(code: string): string {
  if (!code) return '—';
  if (KEY_NAMES[code]) return KEY_NAMES[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return `NUM ${code.slice(6)}`;
  return code.toUpperCase();
}

/**
 * Keys reserved for fixed game shortcuts. A driving control cannot be bound
 * to one of these without breaking the shortcut, so the remap screen rejects
 * it and tells the player why.
 */
export const GLOBAL_SHORTCUTS: Record<string, string> = {
  // Arrow keys are the fixed fallback driving controls, so a custom binding
  // cannot take one without steering and driving at the same time.
  ArrowUp: 'DEFAULT THROTTLE',
  ArrowDown: 'DEFAULT BRAKE / REVERSE',
  ArrowLeft: 'DEFAULT STEER LEFT',
  ArrowRight: 'DEFAULT STEER RIGHT',
  Escape: 'PAUSE / BACK',
  KeyP: 'CYCLE RENDER RESOLUTION',
  KeyM: 'MUTE SOUND',
  KeyC: 'CHANGE CAMERA',
  KeyR: 'RESET CAR TO TRACK',
  KeyT: 'TOGGLE TIMING TOWER',
  Enter: 'CONFIRM / START RACE',
  Digit1: 'PIT TYRE 1',
  Digit2: 'PIT TYRE 2',
  Digit3: 'PIT TYRE 3',
  Digit4: 'PIT TYRE 4',
  Digit5: 'PIT TYRE 5',
};

export interface BindValidation {
  ok: boolean;
  reason?: string;
  /** action that already uses this key, when duplicated */
  duplicateOf?: ControlAction;
}

/** Check a proposed binding against global shortcuts and other controls. */
export function validateBinding(
  action: ControlAction,
  code: string,
  binds: Keybinds,
): BindValidation {
  if (!code) return { ok: false, reason: 'NO KEY DETECTED' };
  if (GLOBAL_SHORTCUTS[code]) {
    return {
      ok: false,
      reason: `${keyLabel(code)} IS RESERVED FOR ${GLOBAL_SHORTCUTS[code]}`,
    };
  }
  for (const other of CONTROL_ORDER) {
    if (other !== action && binds[other] === code) {
      return {
        ok: false,
        reason: `${keyLabel(code)} IS ALREADY USED BY ${CONTROL_LABEL[other]}`,
        duplicateOf: other,
      };
    }
  }
  return { ok: true };
}

/** True when every action has a unique, usable key. */
export function keybindsValid(binds: Keybinds): boolean {
  const seen = new Set<string>();
  for (const action of CONTROL_ORDER) {
    const code = binds[action];
    if (!code || seen.has(code) || GLOBAL_SHORTCUTS[code]) return false;
    seen.add(code);
  }
  return true;
}

/** Remove duplicate or reserved bindings by falling back to the defaults. */
export function sanitizeKeybinds(raw: Partial<Keybinds> | null | undefined): Keybinds {
  const out: Partial<Keybinds> = {};
  const used = new Set<string>();
  if (raw && typeof raw === 'object') {
    for (const action of CONTROL_ORDER) {
      const candidate = typeof raw[action] === 'string' ? raw[action]! : '';
      if (candidate && !used.has(candidate) && !GLOBAL_SHORTCUTS[candidate]) {
        out[action] = candidate;
        used.add(candidate);
      }
    }
  }
  // fill any missing action with its default when that key is free
  for (const action of CONTROL_ORDER) {
    if (out[action]) continue;
    const def = DEFAULT_KEYBINDS[action];
    if (!used.has(def) && !GLOBAL_SHORTCUTS[def]) {
      out[action] = def;
      used.add(def);
    }
  }
  // last resort: pick any free letter key so every action always has one
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (const action of CONTROL_ORDER) {
    if (out[action]) continue;
    for (const ch of letters) {
      const code = `Key${ch}`;
      if (!used.has(code) && !GLOBAL_SHORTCUTS[code]) {
        out[action] = code;
        used.add(code);
        break;
      }
    }
  }
  return out as Keybinds;
}
