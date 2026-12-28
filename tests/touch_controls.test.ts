import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const main = readFileSync('src/main.ts', 'utf8');
const race = readFileSync('src/game/race.ts', 'utf8');
const ui = readFileSync('src/ui/ui.ts', 'utf8');
const css = readFileSync('src/style.css', 'utf8');
const mobileCss = readFileSync('src/ui/mobile.css', 'utf8');
const mobile = readFileSync('src/ui/mobile.ts', 'utf8');
const html = readFileSync('index.html', 'utf8');
const manifest = JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')) as {
  display?: string;
  orientation?: string;
};

describe('touch controls', () => {
  it('keeps pause, pit tyre, camera and reset actions wired', () => {
    expect(main).toContain('data-touch-act="pause"');
    expect(main).toContain('data-touch-act="tyre"');
    expect(main).toContain('this.race?.cyclePitTyre()');
    expect(main).toContain('onCamera: () => this.race?.cycleCamera()');
    expect(main).toContain('onReset: () => this.race?.resetPlayerCar()');
    expect(ui).toContain('data-act="camera"');
    expect(ui).toContain('data-act="reset"');
    expect(race).toContain('cycleCamera(): void');
    expect(race).toContain('resetPlayerCar(): void');
    expect(race).toContain('cyclePitTyre(): TyreCompound');
  });

  it('uses coarse pointer detection only, not maxTouchPoints', () => {
    expect(main).toContain("matchMedia('(pointer: coarse)').matches");
    expect(main).not.toContain('maxTouchPoints');
  });

  it('declutters the touch HUD to the requested panels', () => {
    expect(mobileCss).toMatch(/html\.touch-ui body #hud \.hud-track[\s\S]{0,240}display:\s*none/s);
    expect(mobileCss).toMatch(/html\.touch-ui body #hud \.hud-help[\s\S]{0,240}display:\s*none/s);
    expect(mobileCss).toMatch(/html\.touch-ui body #hud \.hud-weather\s*\{[^}]*display:\s*none !important/s);
    expect(mobileCss).toMatch(/html\.touch-ui body #hud \.hud-weather\.matters\s*\{[^}]*display:\s*flex !important/s);
    expect(mobileCss).toMatch(/html\.touch-ui body #hud \.hud-air\s*\{[^}]*display:\s*none !important/s);
    expect(mobileCss).toMatch(/html\.touch-ui body #hud \.hud-air\.matters\s*\{[^}]*display:\s*block !important/s);
    expect(mobileCss).toMatch(/html\.touch-ui body #hud \.hud-times \.trow\.sectors\s*\{[^}]*display:\s*none/s);
    expect(mobileCss).toMatch(/html\.touch-ui \.touch-pit-btn\s*\{[^}]*display:\s*none !important/s);
    expect(mobileCss).toMatch(/html\.touch-ui #hud\.pit-relevant \.touch-pit-btn\s*\{[^}]*display:\s*flex !important/s);
    expect(mobileCss).toMatch(/\.touch-actions\s*\{[^}]*position:\s*absolute/s);
    expect(mobileCss).toMatch(/\.touch-actions\s*\{[^}]*top:\s*calc\(4px/s);
    expect(mobileCss).toMatch(/\.touch-actions\s*\{[^}]*right:\s*calc\(6px/s);
    expect(mobileCss).toContain('.hud-bottom .minimap-panel');
    expect(mobileCss).toMatch(/\.hud-bottom \.minimap-panel\s*\{[^}]*right:\s*calc\(46px/s);
  });

  it('keeps the 3D view full screen and the touch controls clear of the HUD', () => {
    expect(css).toMatch(/#app\s*\{[^}]*height:\s*100dvh/s);
    expect(css).toMatch(/#game\s*\{[^}]*inset:\s*0/s);
    expect(mobileCss).toContain('html.touch-ui body #hud .hud-bottom');
    expect(mobileCss).toContain('html.touch-ui body #hud .tower');
    expect(mobileCss).toContain('html.touch-ui .touch-left');
    expect(mobileCss).toContain('html.touch-ui .touch-right');
  });

  it('requests fullscreen and landscape lock, and ships a fullscreen manifest', () => {
    expect(main).toContain('requestImmersive');
    expect(main).toContain('toggleFullscreen');
    expect(mobile).toContain('requestFullscreen');
    expect(mobile).toContain("orientation.lock('landscape')");
    expect(mobile).toMatch(/syncOrientationOverlay\(activeRace: boolean\): boolean/);
    expect(mobile).toMatch(/const show = activeRace && isTouchUi\(\) && isPortraitViewport\(\)/);
    expect(mobile).not.toMatch(/const portrait = isTouchUi\(\) && isPortraitViewport\(\)/);
    expect(main).toContain('syncOrientationOverlay(this.raceInProgress())');
    expect(main).toContain('private raceInProgress(): boolean');
    expect(mobile).toContain('Open in Chrome or add to Home Screen');
    expect(mobile).toContain('ROTATE YOUR PHONE');
    expect(mobile).toMatch(/catch\s*\{\s*\/\/ Orientation lock is best effort/);
    expect(html).toContain('rel="manifest"');
    expect(html).toContain('viewport-fit=cover');
    expect(manifest.display).toBe('fullscreen');
    expect(manifest.orientation).toBe('landscape');
  });
});
