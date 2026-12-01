import type { Keybinds } from '../types';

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
