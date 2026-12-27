import { test, expect } from '@playwright/test';

const fakeResult = {
  mode: 'championship',
  standings: [
    { isPlayer: true, finished: true, retired: false, position: 1 },
    { isPlayer: false, finished: false, retired: false, position: 2 },
  ],
};

test('asks before MENU discards an unscored championship round', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  expect(await page.evaluate(() => Boolean((window as unknown as { __app?: unknown }).__app))).toBe(true);

  // Start a real race so the spectate bar has a live race to watch.
  await page.locator('[data-act="race"]').click();
  await page.locator('.briefing-panel').waitFor();
  await page.locator('[data-act="go"]').click();
  await page.locator('.hud-root:not(.hidden)').waitFor();

  await page.evaluate((result) => {
    const app = (window as unknown as { __app: any }).__app;
    app.raceChampRound = 0;
    app.showFinishChoice(result);
  }, fakeResult);
  await expect(page.locator('.finish-card')).toBeVisible();

  let message = '';
  page.once('dialog', async (d) => {
    message = d.message();
    await d.dismiss();
  });
  await page.locator('.finish-card [data-act="menu"]').click();
  expect(message).toMatch(/championship/i);
  await expect(page.locator('.finish-card')).toBeVisible();

  await page.locator('.finish-card [data-act="spectate"]').click();
  await expect(page.locator('.spectate-bar')).toBeVisible();
  const spectateMenu = page.locator('.spectate-bar [data-act="menu"]');
  await expect(spectateMenu).toBeVisible();

  message = '';
  page.once('dialog', async (d) => {
    message = d.message();
    await d.dismiss();
  });
  await spectateMenu.click();
  expect(message).toMatch(/championship/i);
  await expect(page.locator('.spectate-bar')).toBeVisible();

  page.once('dialog', (d) => d.accept());
  await spectateMenu.click();
  await expect(page.locator('.home-panel')).toBeVisible();
});
