import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const main = readFileSync('src/main.ts', 'utf8');
const race = readFileSync('src/game/race.ts', 'utf8');
const css = readFileSync('src/style.css', 'utf8');

describe('touch controls', () => {
  it('adds pause, camera, reset and pit tyre actions', () => {
    for (const act of ['pause', 'camera', 'reset', 'tyre']) {
      expect(main).toContain(`data-touch-act="${act}"`);
    }
    expect(main).toContain('this.race?.cycleCamera()');
    expect(main).toContain('this.race?.resetPlayerCar()');
    expect(main).toContain('this.race?.cyclePitTyre()');
    expect(race).toContain('cycleCamera(): void');
    expect(race).toContain('resetPlayerCar(): void');
    expect(race).toContain('cyclePitTyre(): TyreCompound');
  });

  it('uses coarse pointer detection only, not maxTouchPoints', () => {
    expect(main).toContain("matchMedia('(pointer: coarse)').matches");
    expect(main).not.toContain('maxTouchPoints');
  });

  it('moves the action cluster to a small top row and keeps compact overlays', () => {
    const actions = css.match(/\.touch-actions\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(actions).toMatch(/position:\s*absolute/);
    expect(actions).toMatch(/top:\s*6px/);
    expect(actions).toMatch(/right:\s*6px/);
    expect(actions).toMatch(/display:\s*flex/);

    const weather = css.match(/html\.touch-ui \.hud-weather\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(weather).toMatch(/display:\s*flex/);
    const air = css.match(/html\.touch-ui \.hud-air\s*\{([^}]*)\}/)?.[1] ?? '';
    expect(air).toMatch(/display:\s*block/);
    expect(css).toMatch(/html\.touch-ui \.startlights\s*\{[^}]*top:\s*82px/);
  });

  it('keeps the touch HUD clear of the driving controls', () => {
    expect(css).toContain('html.touch-ui .hud-bottom');
    expect(css).toContain('bottom: 124px');
    expect(css).toContain('html.touch-ui .hud-help');
    expect(css).toContain('html.touch-ui .tower');
  });
});
