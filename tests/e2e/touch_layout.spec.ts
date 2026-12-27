import { test, expect } from '@playwright/test';

type Box = { x: number; y: number; width: number; height: number };
function overlaps(a: Box, b: Box): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}

for (const [width, height] of [[844, 390], [667, 375]]) {
  test.describe(`touch layout ${width}x${height}`, () => {
    test.use({ viewport: { width, height }, hasTouch: true, isMobile: true });

    test(`touch HUD and controls fit without overlap at ${width}x${height}`, async ({ page }) => {
      await page.goto('/');
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      expect(await page.evaluate(() => document.documentElement.classList.contains('touch-ui'))).toBe(true);
      await page.locator('[data-act="race"]').click();
      await page.locator('.briefing-panel').waitFor();
      await page.locator('[data-act="go"]').click();
      await page.locator('.hud-root:not(.hidden)').waitFor();

      const boxes = await page.evaluate(() => {
        const read = (sel: string): Box | null => {
          const el = document.querySelector<HTMLElement>(sel);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          if (cs.display === 'none' || cs.visibility === 'hidden') return null;
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        };
        const buttons = Array.from(document.querySelectorAll<HTMLElement>('.touch-controls button')).map((el) => {
          const r = el.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        });
        const topPanels = Array.from(document.querySelectorAll<HTMLElement>('.hud-top > .panel'))
          .filter((el) => getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0)
          .map((el) => {
            const r = el.getBoundingClientRect();
            return { x: r.x, y: r.y, width: r.width, height: r.height };
          });
        return {
          topPanels,
          weather: read('.hud-weather'),
          air: read('.hud-air'),
          actions: read('.touch-actions'),
          left: read('.touch-left'),
          right: read('.touch-right'),
          bottom: read('.hud-bottom'),
          tyre: read('.hud-tyre'),
          lights: read('#h-lights'),
          times: read('.hud-times'),
          tower: read('.tower'),
          lap: read('.hud-lap'),
          buttons,
        };
      });

      expect(boxes.weather).not.toBeNull();
      expect(boxes.weather!.width).toBeGreaterThan(30);
      expect(boxes.air).not.toBeNull();
      expect(boxes.air!.width).toBeGreaterThan(50);
      expect(boxes.actions).not.toBeNull();
      expect(boxes.actions!.height).toBeLessThanOrEqual(36);
      expect(boxes.actions!.y).toBeLessThan(20);
      expect(boxes.actions!.x).toBeGreaterThan(width / 2);

      // The top action row must not overlap the HUD top, the clock/lap timer,
      // or any other visible HUD panel. The start lights must clear the timer.
      expect(boxes.topPanels.length).toBeGreaterThan(2);
      for (const panel of boxes.topPanels) {
        expect(overlaps(boxes.actions!, panel)).toBe(false);
      }
      expect(overlaps(boxes.actions!, boxes.times!)).toBe(false);
      expect(overlaps(boxes.actions!, boxes.weather!)).toBe(false);
      expect(boxes.lights).not.toBeNull();
      expect(overlaps(boxes.lights!, boxes.times!)).toBe(false);

      // The timing tower must sit below the top strip: it must not cover the
      // lap/sector times, position, track, weather or touch action row.
      expect(boxes.tower).not.toBeNull();
      for (const panel of boxes.topPanels) {
        expect(overlaps(boxes.tower!, panel)).toBe(false);
      }
      expect(overlaps(boxes.tower!, boxes.times!)).toBe(false);
      expect(overlaps(boxes.tower!, boxes.lap!)).toBe(false);
      expect(overlaps(boxes.tower!, boxes.weather!)).toBe(false);
      expect(overlaps(boxes.tower!, boxes.actions!)).toBe(false);
      expect(boxes.tower!.x).toBeGreaterThanOrEqual(0);
      expect(boxes.tower!.y).toBeGreaterThanOrEqual(0);
      expect(boxes.tower!.x + boxes.tower!.width).toBeLessThanOrEqual(width);
      expect(boxes.tower!.y + boxes.tower!.height).toBeLessThanOrEqual(height);

      // The bottom HUD, tyre panel and driving controls stay apart.
      expect(boxes.bottom).not.toBeNull();
      expect(boxes.tyre).not.toBeNull();
      expect(overlaps(boxes.actions!, boxes.tyre!)).toBe(false);
      expect(overlaps(boxes.actions!, boxes.bottom!)).toBe(false);
      expect(overlaps(boxes.left!, boxes.bottom!)).toBe(false);
      expect(overlaps(boxes.right!, boxes.bottom!)).toBe(false);
      expect(overlaps(boxes.air!, boxes.left!)).toBe(false);
      expect(overlaps(boxes.air!, boxes.right!)).toBe(false);
      expect(overlaps(boxes.air!, boxes.bottom!)).toBe(false);

      for (const b of boxes.buttons) {
        expect(b.x).toBeGreaterThanOrEqual(0);
        expect(b.y).toBeGreaterThanOrEqual(0);
        expect(b.x + b.width).toBeLessThanOrEqual(width);
        expect(b.y + b.height).toBeLessThanOrEqual(height);
      }
    });
  });
}
