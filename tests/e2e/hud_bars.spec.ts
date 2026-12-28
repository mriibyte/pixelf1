import { test, expect } from '@playwright/test';

test.describe('race HUD meters', () => {
  test('ERS and tyre fill bars render with non-zero width', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.locator('[data-act="race"]').click();
    await page.locator('.briefing-panel').waitFor();
    await page.locator('[data-act="go"]').click();
    await page.locator('.hud-root:not(.hidden)').waitFor();

    const fills = await page.evaluate(() => {
      const read = (sel: string) => {
        const el = document.querySelector<HTMLElement>(sel);
        const bar = el?.parentElement ?? null;
        if (!el || !bar) return null;
        const r = el.getBoundingClientRect();
        const b = bar.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
          width: r.width,
          height: r.height,
          barWidth: b.width,
          display: cs.display,
          visibility: cs.visibility,
          inlineWidth: el.style.width,
        };
      };
      return { ers: read('#h-ers'), tyre: read('#h-tyrewear') };
    });

    for (const [name, fill] of [['ERS', fills.ers], ['tyre', fills.tyre]] as const) {
      expect(fill, `${name} fill element must exist`).not.toBeNull();
      expect(fill!.display, `${name} fill must not be hidden`).not.toBe('none');
      expect(fill!.visibility).not.toBe('hidden');
      expect(fill!.width, `${name} fill must have non-zero width`).toBeGreaterThan(2);
      expect(fill!.height).toBeGreaterThan(0);
      expect(fill!.width).toBeLessThanOrEqual(fill!.barWidth + 0.5);
    }
  });
});
