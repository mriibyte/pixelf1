/**
 * Phase 2 review screenshots: Harbor Point in motion at normal desktop size
 * (1440 x 900) for day, sunset, night, wet and night + wet. Used to check the
 * HUD, road, car and shared-texture regressions after review fixes.
 *
 * Usage: npm run build && npm run art:review
 */
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { firefox } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.REVIEW_PORT || 4193);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const BASE = `${ORIGIN}/?test=1`;
const outArg = process.argv.find((a) => a.startsWith('--out='));
const OUT = path.resolve(ROOT, outArg ? outArg.slice(6) : 'docs/art-audit/phase2/review');
const VITE_BIN = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
const VIEWPORT = { width: 1440, height: 900 };
const SHOTS = [
  { name: 'harbor-day-motion', theme: 'daylight', weather: 'dry' },
  { name: 'harbor-sunset-motion', theme: 'sunset', weather: 'dry' },
  { name: 'harbor-night-motion', theme: 'night', weather: 'dry' },
  { name: 'harbor-wet-motion', theme: 'daylight', weather: 'wet' },
  { name: 'harbor-night-wet-motion', theme: 'night', weather: 'wet' },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let server;
let browser;

function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const attempt = () => {
      const req = http.get(url, (res) => {
        res.resume();
        if (res.statusCode === 200) resolve();
        else retry();
      });
      req.on('error', retry);
    };
    const retry = () => {
      if (Date.now() - start > timeoutMs) reject(new Error(`Server did not start at ${url}`));
      else setTimeout(attempt, 200);
    };
    attempt();
  });
}

async function startServer() {
  await waitForServer(`${ORIGIN}/`).catch(async () => {
    server = spawn(
      process.execPath,
      [VITE_BIN, 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
      { cwd: ROOT, stdio: 'ignore', env: { ...process.env } },
    );
    await waitForServer(`${ORIGIN}/`);
  });
}

async function stopServer() {
  const proc = server;
  server = null;
  if (!proc || proc.exitCode !== null) return;
  await new Promise((resolve) => {
    const timer = setTimeout(() => {
      try {
        proc.kill('SIGKILL');
      } catch {
        /* already gone */
      }
      resolve();
    }, 3000);
    proc.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
    try {
      proc.kill('SIGTERM');
    } catch {
      clearTimeout(timer);
      resolve();
    }
  });
}

async function startHarbor(page, theme, weather) {
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('[data-act="circuits"]').click();
  await page.locator('.track-grid').waitFor();
  await page.locator('[data-pick="builtin-harbor"]').click();
  await page.locator('.setup-panel').waitFor();
  await page.locator(`[data-theme="${theme}"]`).click();
  await page.locator(`[data-weather="${weather}"]`).click();
  await page.locator('[data-act="start"]').click();
  await page.locator('.briefing-panel').waitFor();
  await page.locator('[data-act="go"]').click();
  await page.locator('.hud-root:not(.hidden)').waitFor({ timeout: 15000 });
  await page.waitForFunction(
    () => window.__apexTest?.telemetry?.()?.racing === true,
    undefined,
    { timeout: 20000 },
  );
  await page.keyboard.down('ArrowUp');
  await sleep(2600);
  await page.keyboard.up('ArrowUp');
  await page.waitForFunction(() => {
    const el = document.querySelector('#h-lights');
    return !el || getComputedStyle(el).opacity === '0' || el.classList.contains('hidden');
  }, undefined, { timeout: 8000 }).catch(() => {});
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await startServer();
  browser = await firefox.launch({ headless: true });
  const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  for (const shot of SHOTS) {
    await startHarbor(page, shot.theme, shot.weather);
    await page.screenshot({ path: path.join(OUT, `${shot.name}.jpg`), type: 'jpeg', quality: 84 });
    console.log(`  shot ${shot.name}.jpg`);
  }
  if (errors.length) await writeFile(path.join(OUT, 'page-errors.txt'), `${errors.join('\n')}\n`);
  await context.close();
}

async function cleanup() {
  if (browser) {
    const b = browser;
    browser = null;
    try {
      await b.close();
    } catch {
      /* ignore */
    }
  }
  await stopServer();
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    cleanup().finally(() => process.exit(1));
  });
}

try {
  await main();
} catch (err) {
  console.error(`Review shots FAILED: ${err && err.stack ? err.stack : err}`);
  process.exitCode = 1;
} finally {
  await cleanup();
}
