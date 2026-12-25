import { beforeEach, describe, expect, it } from 'vitest';
import { loadSettings, STORAGE_KEYS } from '../src/core/storage';
import { DEFAULT_SETTINGS } from '../src/types';
import { installLocalStorage } from './helpers';

beforeEach(() => {
  installLocalStorage();
});

describe('custom circuit width isolation', () => {
  it('repairs a persisted global width outside the setup screen range', () => {
    for (const leaked of [8, 40]) {
      localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify({ ...DEFAULT_SETTINGS, width: leaked }));
      expect(loadSettings().width).toBeGreaterThanOrEqual(14);
      expect(loadSettings().width).toBeLessThanOrEqual(24);
    }
  });

  it('keeps a valid global width unchanged', () => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify({ ...DEFAULT_SETTINGS, width: 17 }));
    expect(loadSettings().width).toBe(17);
  });
});
