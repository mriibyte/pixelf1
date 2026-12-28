import { test, expect } from '@playwright/test';

test.describe('touch HUD declutter 844x390', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });

  test('keeps only the compact touch HUD and shows timer rows on demand', async ({ page }) => {
    await page.addInitScript(() => {
      try {
        Element.prototype.requestFullscreen = () => Promise.resolve();
      } catch {
        /* ignore */
      }
    });
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.classList.contains('touch-ui'))).toBe(true);
    await page.locator('[data-act="race"]').click();
    await page.locator('.briefing-panel').waitFor();
    await page.locator('[data-act="go"]').click();
    await page.locator('.hud-root:not(.hidden)').waitFor();

    // Decluttered: session panel, keyboard help, weather and slipstream are off.
    await expect(page.locator('.hud-track')).toBeHidden();
    await expect(page.locator('.hud-help')).toBeHidden();
    await expect(page.locator('.hud-weather')).toBeHidden();
    await expect(page.locator('.hud-air')).toBeHidden();
    await expect(page.locator('.hud-times .trow.sectors')).toBeHidden();
    await expect(page.locator('.hud-times .trow').nth(1)).toBeHidden();
    await expect(page.locator('.hud-times .trow').first()).toBeVisible();

    // Top right: small minimap and pause; top left: position, lap, lap time.
    await expect(page.locator('.minimap-panel')).toBeVisible();
    await expect(page.locator('.touch-actions button')).toHaveCount(1);
    await expect(page.locator('.touch-actions [data-touch-act="pause"]')).toBeVisible();
    await expect(page.locator('.hud-pos')).toBeVisible();
    await expect(page.locator('.hud-lap')).toBeVisible();

    // Left thumb steering; right thumb GO, BRAKE, ERS and small HB. TYRE is hidden.
    await expect(page.locator('.touch-left button')).toHaveCount(2);
    await expect(page.locator('.touch-right [data-touch="throttle"]')).toBeVisible();
    await expect(page.locator('.touch-right [data-touch="brake"]')).toBeVisible();
    await expect(page.locator('.touch-right [data-touch="ers"]')).toBeVisible();
    await expect(page.locator('.touch-right [data-touch="handbrake"]')).toBeVisible();
    await expect(page.locator('.touch-pit-btn')).toBeHidden();
    await expect(page.locator('.touch-right [data-touch-act="camera"]')).toHaveCount(0);
    await expect(page.locator('.touch-right [data-touch-act="reset"]')).toHaveCount(0);

    // Bottom centre: speed, gear, thin ERS and tyre bars.
    await expect(page.locator('.hud-ers .ersbar')).toBeVisible();
    await expect(page.locator('.hud-tyre .tyrebar')).toBeVisible();
    const fills = await page.evaluate(() => {
      const read = (sel: string) => {
        const el = document.querySelector<HTMLElement>(sel);
        const bar = el?.parentElement;
        if (!el || !bar) return null;
        const r = el.getBoundingClientRect();
        const b = bar.getBoundingClientRect();
        return { width: r.width, height: r.height, barWidth: b.width, barHeight: b.height };
      };
      return { ers: read('#h-ers'), tyre: read('#h-tyrewear') };
    });
    expect(fills.ers!.width).toBeGreaterThan(2);
    expect(fills.tyre!.width).toBeGreaterThan(2);
    expect(fills.ers!.barHeight).toBeLessThanOrEqual(8);
    expect(fills.tyre!.barHeight).toBeLessThanOrEqual(8);

    // Timing tower shows only the car ahead, you and the car behind.
    const tower = await page.evaluate(() => {
      const rows = Array.from(document.querySelectorAll('.tower-row'));
      return { total: rows.length, me: rows.filter((r) => r.classList.contains('me')).length };
    });
    expect(tower.total).toBeGreaterThan(0);
    expect(tower.total).toBeLessThanOrEqual(3);
    expect(tower.me).toBe(1);

    // Pause holds the race HUD closed and offers CAM and RESET.
    await page.locator('.touch-actions [data-touch-act="pause"]').click();
    await expect(page.locator('.pause-panel')).toBeVisible();
    await expect(page.locator('.pause-panel [data-act="camera"]')).toBeVisible();
    await expect(page.locator('.pause-panel [data-act="reset"]')).toBeVisible();
    await expect(page.locator('.hud-root')).toBeHidden();
    await expect(page.locator('.touch-controls')).toBeHidden();

    await page.locator('.pause-panel [data-act="resume"]').click();
    await expect(page.locator('.hud-root:not(.hidden)')).toBeVisible();
  });
});
