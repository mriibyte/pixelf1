import { test, expect, type Page } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const SHOT_DIR = path.resolve('docs/art-audit/phase2/mobile');
const VIEWPORTS: Array<[number, number]> = [
  [835, 280],
  [667, 320],
  [844, 390],
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function installMobileStubs(page: Page, mode: 'resolve' | 'reject'): Promise<void> {
  await page.addInitScript((stubMode) => {
    const w = window as unknown as { __fsCalls?: number; __lockCalls?: number };
    w.__fsCalls = 0;
    w.__lockCalls = 0;
    try {
      Element.prototype.requestFullscreen = function () {
        w.__fsCalls = (w.__fsCalls ?? 0) + 1;
        return stubMode === 'reject'
          ? Promise.reject(new Error('fullscreen denied'))
          : Promise.resolve();
      };
    } catch {
      /* ignore */
    }
    try {
      if (screen.orientation) {
        Object.defineProperty(screen.orientation, 'lock', {
          configurable: true,
          value: () => {
            w.__lockCalls = (w.__lockCalls ?? 0) + 1;
            return stubMode === 'reject'
              ? Promise.reject(new Error('lock denied'))
              : Promise.resolve();
          },
        });
      }
    } catch {
      /* ignore */
    }
  }, mode);
}

async function startFromHome(page: Page): Promise<void> {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  // The app adds .touch-ui when the race HUD is created, not on the
  // home screen. hasTouch/isMobile are configured by the Playwright project.
  await expect(page.locator('.home-panel')).toBeVisible();
}

/** Layout audit: no overlaps, nothing off screen, every button reachable. */
async function auditLayout(page: Page, label: string): Promise<void> {
  await page.addStyleTag({
    content: '*, *::before, *::after { animation: none !important; transition: none !important; }',
  });
  const errors = await page.evaluate(() => {
    const errors: string[] = [];
    const tol = 1;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const visible = (el: Element): boolean => {
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0.5 && r.height > 0.5;
    };
    const describe = (el: Element): string => {
      const id = el.id ? `#${el.id}` : '';
      const cls =
        typeof el.className === 'string' && el.className.trim()
          ? `.${el.className.trim().split(/\s+/).join('.')}`
          : '';
      const text = (el.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 28);
      return `${el.tagName.toLowerCase()}${id}${cls}${text ? ` "${text}"` : ''}`;
    };
    const overlapArea = (a: DOMRect, b: DOMRect): number =>
      Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) *
      Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    const inViewport = (r: DOMRect): boolean =>
      r.left >= -tol && r.top >= -tol && r.right <= vw + tol && r.bottom <= vh + tol;

    // The 3D view must fill the whole screen.
    const game = document.querySelector<HTMLElement>('#game');
    if (!game) errors.push('missing #game canvas');
    else {
      const gr = game.getBoundingClientRect();
      if (gr.width < vw - tol || gr.height < vh - tol) {
        errors.push(`3D canvas does not fill the viewport (${gr.width.toFixed(1)}x${gr.height.toFixed(1)} vs ${vw}x${vh})`);
      }
    }
    if (document.documentElement.scrollWidth > vw + tol) {
      errors.push(`document has horizontal overflow (${document.documentElement.scrollWidth} > ${vw})`);
    }

    const screen = document.querySelector<HTMLElement>('.ui-screen');
    const hinted = Array.from(document.querySelectorAll<HTMLElement>('.mobile-hint')).filter(visible);

    if (screen) {
      const panel = screen.querySelector<HTMLElement>(
        ':scope > .home-panel, :scope > .panel-wide, :scope > .panel-narrow, :scope > .garage-panel, :scope > .finish-card, :scope > .diagnostics-panel',
      );
      if (panel) {
        const pr = panel.getBoundingClientRect();
        if (!inViewport(pr)) errors.push(`panel outside viewport: ${describe(panel)} ${JSON.stringify(pr)}`);
        if (panel.scrollWidth > panel.clientWidth + tol) {
          errors.push(`panel has horizontal overflow: ${describe(panel)} (${panel.scrollWidth} > ${panel.clientWidth})`);
        }
      }
      for (const wrap of Array.from(screen.querySelectorAll<HTMLElement>('.table-wrap')).filter(visible)) {
        if (wrap.scrollWidth > wrap.clientWidth + tol) {
          errors.push(`table has horizontal overflow (${wrap.scrollWidth} > ${wrap.clientWidth})`);
        }
      }

      const controls = Array.from(
        screen.querySelectorAll<HTMLElement>('button, .btn, input, select, .track-card'),
      ).filter(visible);
      for (let i = 0; i < controls.length; i++) {
        for (let j = i + 1; j < controls.length; j++) {
          const a = controls[i].getBoundingClientRect();
          const b = controls[j].getBoundingClientRect();
          if (overlapArea(a, b) > 4) {
            errors.push(`controls overlap: ${describe(controls[i])} <> ${describe(controls[j])}`);
          }
        }
      }

      const clipRect = (el: Element): DOMRect | null => {
        const own = el.getBoundingClientRect();
        let left = own.left;
        let top = own.top;
        let right = own.right;
        let bottom = own.bottom;
        let p = el.parentElement;
        while (p && p !== document.documentElement) {
          const cs = getComputedStyle(p);
          const overflow = `${cs.overflow} ${cs.overflowX} ${cs.overflowY}`;
          if (/(auto|scroll|hidden|clip)/.test(overflow)) {
            const pr = p.getBoundingClientRect();
            left = Math.max(left, pr.left);
            top = Math.max(top, pr.top);
            right = Math.min(right, pr.right);
            bottom = Math.min(bottom, pr.bottom);
            if (right - left <= 0.5 || bottom - top <= 0.5) return null;
          }
          p = p.parentElement;
        }
        return new DOMRect(left, top, right - left, bottom - top);
      };
      const leaves = Array.from(screen.querySelectorAll<HTMLElement>('*'))
        .filter((el) => {
          if (el.children.length > 0) return false;
          if (!(el.textContent ?? '').trim()) return false;
          if (el.closest('.kbd-hint, .corner-legend')) return false;
          return visible(el);
        })
        .map((el) => ({ el, rect: clipRect(el) }))
        .filter((x): x is { el: HTMLElement; rect: DOMRect } => x.rect !== null);
      for (let i = 0; i < leaves.length; i++) {
        for (let j = i + 1; j < leaves.length; j++) {
          if (overlapArea(leaves[i].rect, leaves[j].rect) > 4) {
            errors.push(`text overlaps: ${describe(leaves[i].el)} <> ${describe(leaves[j].el)}`);
          }
        }
      }

      for (const el of controls) {
        if ((el as HTMLButtonElement).disabled) {
          errors.push(`disabled control: ${describe(el)}`);
          continue;
        }
        el.scrollIntoView({ block: 'center', inline: 'center' });
        const r = el.getBoundingClientRect();
        if (!inViewport(r)) {
          errors.push(`control unreachable/off screen: ${describe(el)} ${JSON.stringify(r)}`);
          continue;
        }
        const cx = Math.min(vw - 1, Math.max(1, r.left + r.width / 2));
        const cy = Math.min(vh - 1, Math.max(1, r.top + r.height / 2));
        const hit = document.elementFromPoint(cx, cy);
        if (!hit || !(el === hit || el.contains(hit))) {
          errors.push(`control is covered: ${describe(el)} hit=${hit ? describe(hit) : 'none'}`);
        }
      }
      if (panel) panel.scrollTop = 0;
      for (const wrap of Array.from(screen.querySelectorAll<HTMLElement>('.table-wrap'))) {
        wrap.scrollTop = 0;
        wrap.scrollLeft = 0;
      }
    } else {
      // Race HUD: blocks must not overlap each other or the driving thumbs.
      const selectors = [
        '.hud-pos',
        '.hud-lap',
        '.hud-times',
        '.hud-weather',
        '.hud-bottom .gearbox',
        '.hud-bottom .speedo:not(.gearbox)',
        '.hud-bottom .hud-ers',
        '.hud-bottom .hud-tyre',
        '.hud-bottom .minimap-panel',
        '.tower',
        '.touch-actions',
        '.touch-left',
        '.touch-right',
        '.hud-air',
        '.pitbox',
        '.startlights',
      ];
      const blocks: HTMLElement[] = [];
      for (const sel of selectors) {
        for (const el of Array.from(document.querySelectorAll<HTMLElement>(sel))) {
          if (visible(el)) blocks.push(el);
        }
      }
      for (let i = 0; i < blocks.length; i++) {
        const r = blocks[i].getBoundingClientRect();
        if (!inViewport(r)) errors.push(`HUD block off screen: ${describe(blocks[i])} ${JSON.stringify(r)}`);
        for (let j = i + 1; j < blocks.length; j++) {
          const a = blocks[i].getBoundingClientRect();
          const b = blocks[j].getBoundingClientRect();
          if (overlapArea(a, b) > 4) {
            errors.push(`HUD blocks overlap: ${describe(blocks[i])} <> ${describe(blocks[j])}`);
          }
        }
      }
      const buttons = Array.from(document.querySelectorAll<HTMLElement>('.touch-controls button')).filter(visible);
      for (const el of buttons) {
        const r = el.getBoundingClientRect();
        if (!inViewport(r)) {
          errors.push(`touch button off screen: ${describe(el)} ${JSON.stringify(r)}`);
          continue;
        }
        const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (!hit || !(el === hit || el.contains(hit))) {
          errors.push(`touch button covered: ${describe(el)} hit=${hit ? describe(hit) : 'none'}`);
        }
      }
    }
    // The fullscreen fallback hint is transient and non-blocking.
    if (hinted.length > 1) errors.push('more than one fullscreen hint is visible');
    return errors;
  });
  expect(errors, `${label} layout errors:\n${errors.join('\n')}`).toEqual([]);
}

async function shot(page: Page, name: string): Promise<void> {
  await mkdir(SHOT_DIR, { recursive: true });
  await page.screenshot({ path: path.join(SHOT_DIR, name), fullPage: false });
}

for (const [width, height] of VIEWPORTS) {
  test.describe(`mobile layout ${width}x${height}`, () => {
    test.use({ viewport: { width, height }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
    test.setTimeout(120_000);

    test(`home, setup, briefing, race, pause and results fit at ${width}x${height}`, async ({ page }) => {
      await installMobileStubs(page, 'resolve');
      await startFromHome(page);
      const prefix = `${width}x${height}`;

      // Home
      await page.locator('.home-panel').waitFor();
      await expect(page.locator('.corner-legend')).toBeHidden();
      await expect(page.locator('.home-foot [data-act="fullscreen"]')).toBeVisible();
      await auditLayout(page, `${prefix} home`);
      await shot(page, `${prefix}-home.png`);

      // Setup
      await page.locator('[data-act="circuits"]').click();
      await page.locator('.track-grid').waitFor();
      await page.locator('[data-pick]').first().click();
      await page.locator('.setup-panel').waitFor();
      await expect(page.locator('.kbd-hint').first()).toBeHidden();
      await auditLayout(page, `${prefix} setup`);
      await shot(page, `${prefix}-setup.png`);

      // Briefing
      await page.locator('[data-act="start"]').click();
      await page.locator('.briefing-panel').waitFor();
      await auditLayout(page, `${prefix} briefing`);
      await shot(page, `${prefix}-briefing.png`);

      // Race HUD
      await page.locator('[data-act="go"]').click();
      await page.locator('.hud-root:not(.hidden)').waitFor({ timeout: 15_000 });
      await page.waitForFunction(
        () => (window as unknown as { __app?: { race?: { phase?: string } } }).__app?.race?.phase === 'racing',
        undefined,
        { timeout: 25_000 },
      );
      await sleep(400);
      await expect(page.locator('.hud-track')).toBeHidden();
      await expect(page.locator('.hud-help')).toBeHidden();
      await expect(page.locator('.hud-weather')).toBeHidden();
      await expect(page.locator('.hud-air')).toBeHidden();
      await auditLayout(page, `${prefix} race`);
      await shot(page, `${prefix}-race.png`);

      // Pause (CAM and RESET live here now)
      await page.locator('.touch-actions [data-touch-act="pause"]').click();
      await page.locator('.pause-panel').waitFor();
      await expect(page.locator('.pause-panel [data-act="camera"]')).toBeVisible();
      await expect(page.locator('.pause-panel [data-act="reset"]')).toBeVisible();
      await expect(page.locator('.hud-root')).toBeHidden();
      await auditLayout(page, `${prefix} pause`);
      await shot(page, `${prefix}-pause.png`);

      // Results (finish the session through the test hook)
      await page.locator('.pause-panel [data-act="resume"]').click();
      await expect(page.locator('.hud-root:not(.hidden)')).toBeVisible();
      await page.evaluate(() => {
        const app = (window as unknown as {
          __app: { race: { takeResult: (early: boolean) => unknown }; onRaceFinish: (r: unknown) => void };
        }).__app;
        const result = app.race.takeResult(true);
        app.onRaceFinish(result);
      });
      await page.locator('.results-panel').waitFor({ timeout: 10_000 });
      await expect(page.locator('.hud-root')).toBeHidden();
      await auditLayout(page, `${prefix} results`);
      await shot(page, `${prefix}-results.png`);
    });
  });
}

test.describe('mobile fallbacks', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  test.setTimeout(90_000);

  test('fullscreen refusal shows the Chrome/Home Screen hint once and does not block play', async ({ page }) => {
    await installMobileStubs(page, 'reject');
    await startFromHome(page);

    // The fullscreen button triggers the request too.
    await page.locator('.home-foot [data-act="fullscreen"]').click();
    const hint = page.locator('#mobile-hint');
    await expect(hint).toBeVisible();
    await expect(hint).toHaveText('Open in Chrome or add to Home Screen');
    await expect(page.locator('.home-panel')).toBeVisible();

    // First start tap asks again, but the hint is only shown once and play continues.
    await page.locator('[data-act="race"]').click();
    await page.locator('.briefing-panel').waitFor();
    await page.locator('[data-act="go"]').click();
    await page.locator('.hud-root:not(.hidden)').waitFor({ timeout: 15_000 });
    await expect(page.locator('#mobile-hint')).toHaveCount(1);
    const calls = await page.evaluate(() => {
      const w = window as unknown as { __fsCalls?: number; __lockCalls?: number };
      return { fs: w.__fsCalls ?? 0, lock: w.__lockCalls ?? 0 };
    });
    expect(calls.fs).toBeGreaterThanOrEqual(1);
    expect(calls.lock).toBeGreaterThanOrEqual(1);
    await auditLayout(page, 'fallback race');
  });

  test('portrait shows rotate screen and pauses the race', async ({ page }) => {
    await installMobileStubs(page, 'resolve');
    await startFromHome(page);
    await page.locator('[data-act="race"]').click();
    await page.locator('.briefing-panel').waitFor();
    await page.locator('[data-act="go"]').click();
    await page.locator('.hud-root:not(.hidden)').waitFor({ timeout: 15_000 });
    await page.waitForFunction(
      () => (window as unknown as { __app?: { race?: { phase?: string } } }).__app?.race?.phase === 'racing',
      undefined,
      { timeout: 25_000 },
    );

    await page.setViewportSize({ width: 390, height: 844 });
    const rotate = page.locator('#rotate-overlay');
    await expect(rotate).toBeVisible();
    await expect(rotate).toContainText('ROTATE YOUR PHONE');
    await expect.poll(() => isPaused(page)).toBe(true);
    await expect(page.locator('.pause-panel')).toBeVisible();

    // Back to landscape: overlay hides, but the race stays paused.
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(rotate).toBeHidden();
    await expect.poll(() => isPaused(page)).toBe(true);
    await expect(page.locator('.pause-panel')).toBeVisible();
    await expect(page.locator('.hud-root')).toBeHidden();

    // Only an explicit resume starts the race again.
    await page.locator('.pause-panel [data-act="resume"]').click();
    await expect.poll(() => isPaused(page)).toBe(false);
    await expect(page.locator('.hud-root:not(.hidden)')).toBeVisible();
  });
});

async function isPaused(page: Page): Promise<boolean> {
  return page.evaluate(() => Boolean((window as unknown as { __app?: { paused?: boolean } }).__app?.paused));
}

async function startPortraitRace(page: Page): Promise<void> {
  await page.locator('[data-act="go"]').click();
  await page.waitForFunction(
    () => Boolean((window as unknown as { __app?: { race?: unknown } }).__app?.race),
    undefined,
    { timeout: 15_000 },
  );
}

test.describe('portrait menus and race rotation', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  test.setTimeout(120_000);

  test('launches at 390x844 with usable menus and only rotates during an active race', async ({ page }) => {
    await installMobileStubs(page, 'resolve');
    await startFromHome(page);
    const rotate = page.locator('#rotate-overlay');

    // Home stays interactive in portrait with no overlay.
    await page.locator('.home-panel').waitFor();
    await expect(rotate).toBeHidden();
    await expect(page.locator('.home-panel')).toBeVisible();
    await auditLayout(page, 'portrait home');

    // Circuit selection works in portrait.
    await page.locator('[data-act="circuits"]').click();
    await page.locator('.track-grid').waitFor();
    await expect(rotate).toBeHidden();
    await expect(page.locator('[data-pick]').first()).toBeVisible();
    await auditLayout(page, 'portrait circuits');

    // Setup works in portrait.
    await page.locator('[data-pick]').first().click();
    await page.locator('.setup-panel').waitFor();
    await expect(rotate).toBeHidden();
    await expect(page.locator('.setup-panel [data-act="start"]')).toBeVisible();
    await auditLayout(page, 'portrait setup');

    // Briefing works in portrait and does not show the rotate overlay.
    await page.locator('[data-act="start"]').click();
    await page.locator('.briefing-panel').waitFor();
    await expect(rotate).toBeHidden();
    await auditLayout(page, 'portrait briefing');

    // Starting the race while still in portrait pauses it and shows the overlay.
    await startPortraitRace(page);
    await expect(rotate).toBeVisible();
    await expect(rotate).toContainText('ROTATE YOUR PHONE');
    await expect.poll(() => isPaused(page)).toBe(true);
    await expect(page.locator('.pause-panel')).toBeVisible();

    // Rotating to landscape hides the overlay and keeps the race paused.
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(rotate).toBeHidden();
    await expect.poll(() => isPaused(page)).toBe(true);
    await expect(page.locator('.pause-panel')).toBeVisible();
    await expect(page.locator('.hud-root')).toBeHidden();
    await auditLayout(page, 'portrait-to-landscape pause');

    // Explicit resume continues the race.
    await page.locator('.pause-panel [data-act="resume"]').click();
    await expect.poll(() => isPaused(page)).toBe(false);
    await expect(page.locator('.hud-root:not(.hidden)')).toBeVisible();
  });

  test('garage and settings work in portrait without the overlay', async ({ page }) => {
    await installMobileStubs(page, 'resolve');
    await startFromHome(page);
    const rotate = page.locator('#rotate-overlay');
    await expect(rotate).toBeHidden();

    await page.locator('[data-act="garage"]').click();
    await page.locator('.garage-panel').waitFor();
    await expect(rotate).toBeHidden();
    await auditLayout(page, 'portrait garage');
    await page.locator('.garage-panel [data-act="back"]').click();
    await page.locator('.home-panel').waitFor();

    await page.locator('[data-act="settings"]').click();
    await page.locator('.settings-panel').waitFor();
    await expect(rotate).toBeHidden();
    await auditLayout(page, 'portrait settings');
    await page.locator('.settings-panel [data-act="back"]').click();
    await page.locator('.home-panel').waitFor();
    await expect(rotate).toBeHidden();
  });

  test('fullscreen and orientation-lock rejection leaves portrait menus usable', async ({ page }) => {
    await installMobileStubs(page, 'reject');
    await startFromHome(page);
    const rotate = page.locator('#rotate-overlay');
    await expect(rotate).toBeHidden();
    await expect(page.locator('.home-panel')).toBeVisible();

    await page.locator('[data-act="race"]').click();
    await page.locator('.briefing-panel').waitFor();
    await expect(rotate).toBeHidden();
    await expect(page.locator('#mobile-hint')).toHaveText('Open in Chrome or add to Home Screen');
    await expect(page.locator('#mobile-hint')).toHaveCount(1);

    // Play continues after the rejection; the overlay appears for the race only.
    await startPortraitRace(page);
    await expect(rotate).toBeVisible();
    await expect.poll(() => isPaused(page)).toBe(true);
    const calls = await page.evaluate(() => {
      const w = window as unknown as { __fsCalls?: number; __lockCalls?: number };
      return { fs: w.__fsCalls ?? 0, lock: w.__lockCalls ?? 0 };
    });
    expect(calls.fs).toBeGreaterThanOrEqual(1);
    expect(calls.lock).toBeGreaterThanOrEqual(1);

    await page.setViewportSize({ width: 844, height: 390 });
    await expect(rotate).toBeHidden();
    await page.locator('.pause-panel [data-act="resume"]').click();
    await expect.poll(() => isPaused(page)).toBe(false);
    await expect(page.locator('.hud-root:not(.hidden)')).toBeVisible();
  });
});

test.describe('race rotation from landscape', () => {
  test.use({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true, reducedMotion: 'reduce' });
  test.setTimeout(120_000);

  test('rotating a running race to portrait pauses it and does not auto-resume', async ({ page }) => {
    await installMobileStubs(page, 'resolve');
    await startFromHome(page);
    await page.locator('[data-act="race"]').click();
    await page.locator('.briefing-panel').waitFor();
    await page.locator('[data-act="go"]').click();
    await page.locator('.hud-root:not(.hidden)').waitFor({ timeout: 15_000 });
    await page.waitForFunction(
      () => (window as unknown as { __app?: { race?: { phase?: string } } }).__app?.race?.phase === 'racing',
      undefined,
      { timeout: 25_000 },
    );
    await expect.poll(() => isPaused(page)).toBe(false);

    const rotate = page.locator('#rotate-overlay');
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(rotate).toBeVisible();
    await expect.poll(() => isPaused(page)).toBe(true);
    await expect(page.locator('.pause-panel')).toBeVisible();

    await page.setViewportSize({ width: 844, height: 390 });
    await expect(rotate).toBeHidden();
    await expect.poll(() => isPaused(page)).toBe(true);
    await expect(page.locator('.pause-panel')).toBeVisible();
    await expect(page.locator('.hud-root')).toBeHidden();
    await expect(page.locator('.touch-controls')).toBeHidden();

    // The race must not advance while paused, even after rotating back.
    await page.locator('.pause-panel [data-act="resume"]').click();
    await expect.poll(() => isPaused(page)).toBe(false);
    await expect(page.locator('.hud-root:not(.hidden)')).toBeVisible();
    await expect(page.locator('.touch-controls')).toBeVisible();

    // The results screen is not an active race, so it works in portrait.
    await page.evaluate(() => {
      const app = (window as unknown as {
        __app: { race: { takeResult: (early: boolean) => unknown }; onRaceFinish: (r: unknown) => void };
      }).__app;
      app.onRaceFinish(app.race.takeResult(true));
    });
    await page.locator('.results-panel').waitFor({ timeout: 10_000 });
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(rotate).toBeHidden();
    await auditLayout(page, 'portrait results');
  });
});
