/**
 * Repeatable visual audit for APEX PIXELS.
 *
 * Drives the built game (dist/) in headless Firefox with Playwright and writes
 * screenshots + render metrics for every theme and built-in environment, plus
 * the main menu screens and a phone viewport.
 *
 * Run with:
 *   npm run build && npm run art:audit
 *   npm run art:audit -- --out=docs/art-audit/after
 */
import { spawn } from 'node:child_process';
import { mkdir, readdir, readFile, stat, writeFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { firefox } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.AUDIT_PORT || 4189);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const BASE = `${ORIGIN}/?test=1`;
const outArg = process.argv.find((a) => a.startsWith('--out='));
const OUT = path.resolve(ROOT, outArg ? outArg.slice(6) : 'docs/art-audit/baseline');
const VITE_BIN = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 844, height: 390 };

const THEMES = [
  { id: 'daylight', theme: 'daylight', weather: 'dry' },
  { id: 'sunset', theme: 'sunset', weather: 'dry' },
  { id: 'night', theme: 'night', weather: 'dry' },
  { id: 'wet', theme: 'daylight', weather: 'wet' },
];

const ENVIRONMENTS = [
  { id: 'builtin-harbor', slug: 'harbor-point' },
  { id: 'builtin-dune', slug: 'dune-ridge' },
  { id: 'builtin-neon', slug: 'neon-street' },
  { id: 'builtin-monza', slug: 'monza' },
  { id: 'builtin-silverstone', slug: 'silverstone' },
  { id: 'builtin-spa', slug: 'spa' },
  { id: 'builtin-suzuka', slug: 'suzuka' },
  { id: 'builtin-monaco', slug: 'monaco' },
  { id: 'builtin-bahrain', slug: 'bahrain' },
  { id: 'builtin-interlagos', slug: 'interlagos' },
  { id: 'builtin-singapore', slug: 'singapore' },
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let server;
let browser;
const metrics = [];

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

async function bundleSize() {
  const files = [];
  const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (/\.(js|css|html)$/.test(entry.name)) files.push(full);
    }
  };
  await walk(path.join(ROOT, 'dist'));
  const list = [];
  let total = 0;
  let gzip = 0;
  for (const file of files) {
    const buf = await readFile(file);
    const gz = gzipSync(buf).length;
    total += buf.length;
    gzip += gz;
    list.push({
      file: path.relative(ROOT, file).replace(/\\/g, '/'),
      bytes: buf.length,
      gzipBytes: gz,
    });
  }
  list.sort((a, b) => b.bytes - a.bytes);
  return { files: list, totalBytes: total, gzipBytes: gzip };
}

/** Read draw calls/triangles for the 3D scene pass and measure rAF FPS. */
async function readRenderMetrics(page) {
  return page.evaluate(async () => {
    const app = window.__app;
    const renderer = app?.renderer?.renderer;
    const info = renderer?.info;
    let sceneStats = null;
    if (info) {
      const prevAuto = info.autoReset;
      info.autoReset = false;
      info.reset();
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const calls = info.render.calls;
      const triangles = info.render.triangles;
      const points = info.render.points;
      sceneStats = {
        // PixelRenderer draws the scene into a target, then blits a full-screen quad.
        drawCalls: Math.max(0, calls - 1),
        triangles: Math.max(0, triangles - 2),
        points,
        geometries: info.memory.geometries,
        textures: info.memory.textures,
      };
      info.autoReset = prevAuto;
      info.reset();
    }
    const frames = await new Promise((resolve) => {
      let count = 0;
      const start = performance.now();
      const step = (now) => {
        count++;
        if (now - start < 1500) requestAnimationFrame(step);
        else resolve({ count, ms: now - start });
      };
      requestAnimationFrame(step);
    });
    const canvas = document.querySelector('#game');
    return {
      fps: frames.count / (frames.ms / 1000),
      scene: sceneStats,
      resolution: app?.renderer?.resolutionName ?? null,
      canvas: canvas ? { width: canvas.width, height: canvas.height } : null,
      viewport: { width: window.innerWidth, height: window.innerHeight },
    };
  });
}

async function record(page, name, shot) {
  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 84 });
  const render = await readRenderMetrics(page);
  metrics.push({ name, ...render });
  console.log(`  shot ${name}.jpg  fps=${render.fps.toFixed(1)} calls=${render.scene?.drawCalls ?? '?'} tris=${render.scene?.triangles ?? '?'}`);
}

async function waitHud(page) {
  await page.locator('.hud-root:not(.hidden)').waitFor({ timeout: 15000 });
}

async function waitRacing(page, timeout = 20000) {
  await page.waitForFunction(
    () => window.__apexTest?.telemetry?.()?.racing === true,
    undefined,
    { timeout },
  );
}

async function throttle(page, ms) {
  await page.keyboard.down('ArrowUp');
  await sleep(ms);
  await page.keyboard.up('ArrowUp');
}

/** Start a race from a fresh page, using the circuit setup screen. */
async function startRace(page, { trackId, theme = 'daylight', weather = 'dry', mode = 'circuits' }) {
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  if (mode === 'qualifying') await page.locator('[data-act="qualify"]').click();
  else await page.locator('[data-act="circuits"]').click();
  await page.locator('.track-grid').waitFor();
  await page.locator(`[data-pick="${trackId}"]`).click();
  await page.locator('.setup-panel').waitFor();
  if (await page.locator(`[data-theme="${theme}"]`).count()) {
    await page.locator(`[data-theme="${theme}"]`).click();
  }
  await page.locator(`[data-weather="${weather}"]`).click();
  await page.locator('[data-act="start"]').click();
  await page.locator('.briefing-panel').waitFor();
}

async function quitRace(page) {
  await page.keyboard.press('Escape');
  await page.locator('.pause-panel').waitFor();
  await page.locator('[data-act="quit"]').click();
  await page.locator('.home-panel').waitFor();
}

async function desktopPass() {
  const context = await browser.newContext({ viewport: DESKTOP, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });

  // ---- home and menu screens
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('.home-panel').waitFor();
  await sleep(900);
  await record(page, '01-menu', true);

  await page.locator('[data-act="circuits"]').click();
  await page.locator('.track-grid').waitFor();
  await sleep(400);
  await record(page, '02-circuits', true);
  await page.locator('[data-act="back"]').click();
  await page.locator('.home-panel').waitFor();

  await page.locator('[data-act="championship"], [data-act="champ"]').first().click();
  await page.locator('.season-builder').waitFor();
  await sleep(300);
  await record(page, '03-season-builder', true);
  await page.locator('.home-panel').waitFor({ state: 'detached' }).catch(() => {});
  await page.goto(BASE);
  await page.locator('.home-panel').waitFor();

  await page.locator('[data-act="garage"]').click();
  await page.locator('.garage-panel').waitFor();
  await sleep(900);
  await record(page, '04-garage', true);
  await page.locator('[data-act="back"]').click();
  await page.locator('.home-panel').waitFor();

  await page.locator('[data-act="settings"]').click();
  await page.locator('.settings-panel').waitFor();
  await sleep(300);
  await record(page, '05-settings', true);
  await page.locator('[data-act="back"]').click();
  await page.locator('.home-panel').waitFor();

  await page.locator('[data-act="draw"]').click();
  await page.locator('.editor-root').waitFor();
  await sleep(800);
  await record(page, '06-track-studio', true);
  await page.goto(BASE);
  await page.locator('.home-panel').waitFor();

  // ---- each theme on Harbor Point, dry day circuit (wet uses rain weather)
  for (const entry of THEMES) {
    await startRace(page, { trackId: 'builtin-harbor', theme: entry.theme, weather: entry.weather });
    if (entry.id === 'daylight') {
      await sleep(400);
      await record(page, '07-setup', true);
    }
    if (entry.id === 'daylight') {
      await sleep(300);
      await record(page, '08-briefing', true);
    }
    await page.locator('[data-act="go"]').click();
    await waitHud(page);
    await waitRacing(page);
    await throttle(page, 2600);
    await popLights(page);
    await record(page, `race-theme-${entry.id}`, true);
    if (entry.id === 'daylight') {
      await record(page, '09-hud-race', true);
      await page.keyboard.press('Escape');
      await page.locator('.pause-panel').waitFor();
      await sleep(250);
      await record(page, '10-pause', true);
      await page.locator('[data-act="quit"]').click();
      await page.locator('.home-panel').waitFor();
    } else {
      await quitRace(page);
    }
  }

  // ---- night in the rain, for the combined low-light/rain look
  await startRace(page, { trackId: 'builtin-harbor', theme: 'night', weather: 'wet' });
  await page.locator('[data-act="go"]').click();
  await waitHud(page);
  await waitRacing(page);
  await throttle(page, 2600);
  await popLights(page);
  await record(page, 'race-theme-night-wet', true);
  await quitRace(page);

  // ---- each built-in environment at daylight
  for (const env of ENVIRONMENTS) {
    await startRace(page, { trackId: env.id, theme: 'daylight', weather: 'dry' });
    await page.locator('[data-act="go"]').click();
    await waitHud(page);
    await waitRacing(page);
    await throttle(page, 2600);
    await popLights(page);
    await record(page, `env-${env.slug}`, true);
    await quitRace(page);
  }

  // ---- pit lane: qualifying with a pit-lane start
  await startRace(page, { trackId: 'builtin-harbor', mode: 'qualifying', weather: 'dry' });
  await page.locator('[data-quali-start="pit"]').click();
  await page.locator('[data-act="go"]').click();
  await waitHud(page);
  await waitRacing(page);
  await sleep(900);
  await record(page, '11-pit-lane', true);
  await throttle(page, 1400);
  await record(page, '11b-pit-lane-out', true);
  await quitRace(page);

  // ---- results screen (finish the session immediately through the test hook)
  await startRace(page, { trackId: 'builtin-harbor', theme: 'daylight', weather: 'dry' });
  await page.locator('[data-act="go"]').click();
  await waitHud(page);
  await waitRacing(page);
  await page.evaluate(() => {
    const app = window.__app;
    const result = app.race.takeResult(true);
    app.onRaceFinish(result);
  });
  await page.locator('.results-panel').waitFor({ timeout: 10000 });
  await sleep(400);
  await record(page, '12-results', true);

  if (errors.length) {
    console.warn(`  page errors: ${errors.length}`);
    await writeFile(path.join(OUT, 'page-errors.txt'), `${errors.join('\n')}\n`);
  }
  await context.close();
}

/** Clear the start-light overlay without changing race state. */
async function popLights(page) {
  await page.waitForFunction(() => {
    const el = document.querySelector('#h-lights');
    return !el || getComputedStyle(el).opacity === '0' || el.classList.contains('hidden');
  }, undefined, { timeout: 8000 }).catch(() => {});
}

async function phonePass() {
  const context = await browser.newContext({
    viewport: PHONE,
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });
  const page = await context.newPage();
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.locator('.home-panel').waitFor();
  await sleep(700);
  await record(page, '13-phone-menu', true);

  await page.locator('[data-act="race"]').click();
  await page.locator('.briefing-panel').waitFor();
  await sleep(200);
  await record(page, '14-phone-briefing', true);
  await page.locator('[data-act="go"]').click();
  await waitHud(page);
  await waitRacing(page);
  await throttle(page, 1800);
  await popLights(page);
  await record(page, '15-phone-race', true);
  await context.close();
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await startServer();
  browser = await firefox.launch({ headless: true });
  console.log(`Visual audit -> ${path.relative(ROOT, OUT)}`);
  await desktopPass();
  await phonePass();
  const bundle = await bundleSize();
  const report = {
    generatedAt: new Date().toISOString(),
    browser: 'firefox headless (Playwright)',
    note: 'FPS and GPU counters are from headless Firefox on this machine; software WebGL may be slower than a real browser or phone.',
    viewport: DESKTOP,
    bundle,
    shots: metrics,
  };
  await writeFile(path.join(OUT, 'metrics.json'), `${JSON.stringify(report, null, 2)}\n`);
  console.log(`Bundle: ${(bundle.totalBytes / 1024).toFixed(1)} KiB (${(bundle.gzipBytes / 1024).toFixed(1)} KiB gzip)`);
  console.log(`Wrote ${metrics.length} screenshots and metrics.json`);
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
  console.error(`Visual audit FAILED: ${err && err.stack ? err.stack : err}`);
  process.exitCode = 1;
} finally {
  await cleanup();
}
