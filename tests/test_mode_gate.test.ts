import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { isTestMode } from '../src/core/testMode';

describe('debug hook test mode', () => {
  it('is enabled in dev builds and with an explicit test query', () => {
    expect(isTestMode(true, '')).toBe(true);
    expect(isTestMode(false, '?test=1')).toBe(true);
    expect(isTestMode(false, '?foo=bar&test')).toBe(true);
  });

  it('is disabled in production without the test query', () => {
    expect(isTestMode(false, '')).toBe(false);
    expect(isTestMode(false, '?foo=bar')).toBe(false);
  });

  it('gates both window debug hooks', () => {
    const main = readFileSync('src/main.ts', 'utf8');
    const editor = readFileSync('src/editor/editor.ts', 'utf8');
    expect(main).toContain('if (isTestMode()) (window as unknown as { __app?: unknown }).__app = app;');
    expect(editor).toContain('if (isTestMode()) (window as unknown as { __trackEditor?: TrackEditor }).__trackEditor = this;');
  });
});
