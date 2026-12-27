/**
 * Deterministic Phase 2 slice audit: Harbor Point by day, the race HUD, the
 * phone HUD and close car views from identical camera positions.
 *
 * Usage: npm run build && npm run art:slice -- --out=docs/art-audit/phase2/before
 */
import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { firefox } from '@playwright/test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.AUDIT_PORT || 4191);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const BASE = `${ORIGIN}/?test=1`;
const outArg = process.argv.find((a) => a.startsWith('--out='));
const OUT = path.resolve(ROOT, outArg ? outArg.slice(6) : 'docs/art-audit/phase2/before');
const VITE_BIN = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 844, height: 390 };

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let server;
let browser;
const shots = [];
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

async function startHarborDay(page, mode = 'circuits', weather = 'dry') {
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  if (mode === 'qualifying') await page.locator('[data-act="qualify"]').click();
  else await page.locator('[data-act="circuits"]').click();
  await page.locator('.track-grid').waitFor();
  await page.locator('[data-pick="builtin-harbor"]').click();
  await page.locator('.setup-panel').waitFor();
  await page.locator('[data-theme="daylight"]').click();
  await page.locator(`[data-weather="${weather}"]`).click();
  await page.locator('[data-act="start"]').click();
  await page.locator('.briefing-panel').waitFor();
  await page.locator('[data-act="go"]').click();
  await waitHud(page);
  await waitRacing(page);
}

/** Freeze the race with the player car at a fixed lap fraction and the standard chase camera. */
async function freezeAt(page, fraction) {
  await page.evaluate((f) => {
    const app = window.__app;
    const race = app.race;
    const path = race.path;
    const car = race.player;
    const idx = path.wrap(Math.round(f * path.count));
    const s = path.sample(idx);
    const yaw = Math.atan2(s.tangent.x, s.tangent.z);
    car.phys.pos.set(s.pos.x, s.pos.y, s.pos.z);
    car.phys.vel.set(0, 0, 0);
    car.phys.speed = 0;
    car.phys.yaw = yaw;
    car.phys.yawRate = 0;
    car.phys.steerSmooth = 0;
    car.visX = s.pos.x;
    car.visY = s.pos.y;
    car.visZ = s.pos.z;
    car.visual.group.position.set(car.visX, car.visY, car.visZ);
    car.visual.group.rotation.order = 'YXZ';
    car.visual.group.rotation.set(0, yaw, 0);
    car.visual.group.updateMatrixWorld(true);
    race.cameraRig.mode = 0;
    race.cameraRig.snap(race.camPosOf(car), yaw);
    // Stop the simulation so the camera and all cars stay exactly here.
    app.paused = true;
    race.setPaused(true);
  }, fraction);
  await sleep(350);
}

/** Draw calls and triangles for the 3D scene pass (see scripts/visual-audit.mjs). */
async function readMetrics(page) {
  return page.evaluate(async () => {
    const app = window.__app;
    const info = app?.renderer?.renderer?.info;
    let scene = null;
    if (info) {
      const prev = info.autoReset;
      info.autoReset = false;
      info.reset();
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const calls = info.render.calls;
      const triangles = info.render.triangles;
      scene = {
        // PixelRenderer blits one full-screen quad after the scene pass.
        drawCalls: Math.max(0, calls - 1),
        triangles: Math.max(0, triangles - 2),
        points: info.render.points,
        geometries: info.memory.geometries,
        textures: info.memory.textures,
      };
      info.autoReset = prev;
      info.reset();
    }
    const canvas = document.querySelector('#game');
    return {
      scene,
      resolution: app?.renderer?.resolutionName ?? null,
      canvas: canvas ? { width: canvas.width, height: canvas.height } : null,
      viewport: { width: window.innerWidth, height: window.innerHeight },
    };
  });
}

async function shot(page, name, canvasOnly = false) {
  if (canvasOnly) {
    // Capture the real WebGL canvas: page.screenshot would include the dark
    // UI scrim that sits above the canvas in the garage screen.
    const url = await page.evaluate(() => {
      const app = window.__app;
      app.renderer.render(app.garage.scene, app.garage.camera);
      const canvas = document.getElementById('game');
      return canvas.toDataURL('image/jpeg', 0.84);
    });
    await writeFile(path.join(OUT, `${name}.jpg`), Buffer.from(url.split(',')[1], 'base64'));
  } else {
    await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 84 });
  }
  const render = await readMetrics(page);
  metrics.push({ name, ...render });
  shots.push(`${name}.jpg`);
  console.log(`  shot ${name}.jpg  calls=${render.scene?.drawCalls ?? '?'} tris=${render.scene?.triangles ?? '?'}`);
}

async function carView(page, name, pos, lookAt, turntable = 0) {
  await page.evaluate(({ p, l, t }) => {
    const app = window.__app;
    const g = app.garage;
    g.setAutoRotate(false);
    g.turntable.rotation.y = t;
    g.camera.position.set(p[0], p[1], p[2]);
    g.camera.lookAt(l[0], l[1], l[2]);
    g.camera.updateMatrixWorld(true);
  }, { p: pos, l: lookAt, t: turntable });
  await sleep(250);
  await shot(page, name, true);
}

async function desktopPass() {
  const context = await browser.newContext({ viewport: DESKTOP, deviceScaleFactor: 1 });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  await startHarborDay(page);

  // Start straight: grandstand, pit lane, gantry and HUD.
  await freezeAt(page, 0.025);
  await shot(page, 'harbor-day-chase');

  // Corner approach: kerbs, runoff and braking boards.
  await freezeAt(page, 0.14);
  await shot(page, 'harbor-day-corner');

  // Far side of the lap: surroundings and horizon.
  await freezeAt(page, 0.55);
  await shot(page, 'harbor-day-landscape');

  // Wet day, same camera position: checks the wet road stays readable.
  await startHarborDay(page, 'circuits', 'wet');
  await freezeAt(page, 0.025);
  await shot(page, 'harbor-wet');

  // Close car views in the garage, with the UI hidden so only the 3D canvas shows.
  await page.goto(BASE);
  await page.locator('.home-panel').waitFor();
  await page.locator('[data-act="garage"]').click();
  await page.locator('.garage-panel').waitFor();
  await sleep(600);
  await page.evaluate(() => {
    const panel = document.querySelector('.garage-panel');
    if (panel instanceof HTMLElement) panel.style.visibility = 'hidden';
  });
  await carView(page, 'car-front', [5.0, 2.8, 8.4], [0, 1.05, 0.55], 0);
  await carView(page, 'car-side', [9.8, 2.3, 0.4], [0, 0.98, 0], 0);
  await carView(page, 'car-rear', [-5.0, 2.9, -8.2], [0, 1.05, -0.45], 0);
  await carView(page, 'car-garage', [7.4, 3.8, 10.4], [0, 1.0, 0], -0.5);

  // Phone HUD at 844 x 390.
  const phone = await browser.newContext({
    viewport: PHONE,
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });
  const pp = await phone.newPage();
  await startHarborDay(pp);
  await freezeAt(pp, 0.025);
  await shot(pp, 'phone-race');
  await phone.close();

  if (errors.length) await writeFile(path.join(OUT, 'page-errors.txt'), `${errors.join('\n')}\n`);
  await context.close();
}

async function main() {
  await mkdir(OUT, { recursive: true });
  await startServer();
  browser = await firefox.launch({ headless: true });
  console.log(`Slice audit -> ${path.relative(ROOT, OUT)}`);
  await desktopPass();
  await writeFile(path.join(OUT, 'shots.json'), `${JSON.stringify({ generatedAt: new Date().toISOString(), shots }, null, 2)}\n`);
  await writeFile(
    path.join(OUT, 'metrics.json'),
    `${JSON.stringify({
      generatedAt: new Date().toISOString(),
      browser: 'firefox headless (Playwright)',
      note: 'Headless Firefox software WebGL. Draw calls and triangles count the 3D scene pass only; the final full-screen blit is subtracted.',
      shots: metrics,
    }, null, 2)}\n`,
  );
  console.log(`Wrote ${shots.length} shots`);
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
  console.error(`Slice audit FAILED: ${err && err.stack ? err.stack : err}`);
  process.exitCode = 1;
} finally {
  await cleanup();
}
