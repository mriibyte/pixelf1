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

  it('keeps the HUD clear of the touch controls', () => {
    expect(css).toContain('html.touch-ui .hud-bottom');
    expect(css).toContain('bottom: 124px');
    expect(css).toContain('html.touch-ui .hud-air');
    expect(css).toContain('html.touch-ui .hud-help');
    expect(css).toContain('html.touch-ui .tower');
  });
});
