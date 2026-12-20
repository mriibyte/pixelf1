/**
 * Interactive browser smoke test for the built game (dist/).
 * Starts `vite preview`, drives real Firefox with Selenium, and checks the
 * main flows: menus, settings, garage, track drawing/persistence, practice,
 * HUD driving, pause/rules, qualifying setup and championship setup.
 *
 * Run with: npm run test:browser
 * Set SMOKE_HEADLESS=0 to watch the browser. Screenshots go to /tmp/apex-smoke.
 */
import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Builder, By, Key, until } from 'selenium-webdriver';
import firefox from 'selenium-webdriver/firefox.js';
import { download as downloadGeckodriver } from 'geckodriver';
import { autopilot } from './autopilot.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.SMOKE_PORT || 4174);
const BASE = `http://127.0.0.1:${PORT}/?test=1`;
const SHOTS = process.env.SMOKE_SHOTS || '/tmp/apex-smoke';
const HEADLESS = process.env.SMOKE_HEADLESS !== '0';
/** --lap adds two full autopilot laps: qualifying and a championship race. */
const FULL = process.argv.includes('--lap');
const VITE_BIN = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let driver;
let server;
let passed = 0;

function ok(message) {
  passed++;
  console.log(`  ok ${passed} - ${message}`);
}

function assert(cond, message) {
  if (!cond) throw new Error(`Assertion failed: ${message}`);
}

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
  // Spawn Vite directly so SIGTERM reaches the server process, not an npx wrapper.
  server = spawn(
    process.execPath,
    [VITE_BIN, 'preview', '--host', '127.0.0.1', '--port', String(PORT)],
    { cwd: ROOT, stdio: 'ignore', env: { ...process.env } },
  );
  await waitForServer(BASE);
}

async function stopServer() {
  const proc = server;
  server = null;
  if (!proc || proc.exitCode !== null) return;
  await new Promise((resolve) => {
    const killTimer = setTimeout(() => {
      try {
        proc.kill('SIGKILL');
      } catch {
        /* already gone */
      }
      resolve();
    }, 3000);
    proc.once('exit', () => {
      clearTimeout(killTimer);
      resolve();
    });
    try {
      proc.kill('SIGTERM');
    } catch {
      clearTimeout(killTimer);
      resolve();
    }
  });
}

async function waitFor(fn, desc, timeout = 10000) {
  const end = Date.now() + timeout;
  let last;
  while (Date.now() < end) {
    try {
      last = await fn();
      if (last) return last;
    } catch (err) {
      last = err;
    }
    await sleep(100);
  }
  throw new Error(`Timeout waiting for ${desc}${last instanceof Error ? `: ${last.message}` : ''}`);
}

async function js(code, ...args) {
  return driver.executeScript(code, ...args);
}

async function exists(sel, timeout = 10000) {
  return waitFor(async () => (await driver.findElements(By.css(sel))).length > 0, sel, timeout);
}

async function gone(sel, timeout = 10000) {
  return waitFor(async () => (await driver.findElements(By.css(sel))).length === 0, `no ${sel}`, timeout);
}

async function click(sel, timeout = 10000) {
  await exists(sel, timeout);
  const el = await driver.findElement(By.css(sel));
  await driver.executeScript('arguments[0].click()', el);
  await sleep(150);
}

async function text(sel) {
  const el = await driver.wait(until.elementLocated(By.css(sel)), 8000);
  return (await driver.executeScript('return arguments[0].textContent', el)).trim();
}

async function textIncludes(sel, expected, timeout = 8000) {
  return waitFor(async () => {
    const t = await text(sel);
    return t.toUpperCase().includes(expected.toUpperCase()) ? t : false;
  }, `${sel} contains ${expected}`, timeout);
}

async function setRange(sel, value) {
  await js(
    `const el = document.querySelector(arguments[0]);
     if (!el) throw new Error('missing range ' + arguments[0]);
     el.value = arguments[1];
     el.dispatchEvent(new Event('input', { bubbles: true }));`,
    sel,
    String(value),
  );
  await sleep(100);
}

async function shot(name) {
  const png = await driver.takeScreenshot();
  await writeFile(path.join(SHOTS, `${name}.png`), png, 'base64');
}

async function press(key) {
  const value = String(key);
  const special = value === Key.ESCAPE ? { key: 'Escape', code: 'Escape' } : null;
  const character = value.length === 1 ? value : '';
  const mapped = special ?? (/^[0-9]$/.test(character)
    ? { key: character, code: 'Digit' + character }
    : /^[a-z]$/i.test(character)
      ? { key: character.toLowerCase(), code: 'Key' + character.toUpperCase() }
      : null);
  if (!mapped) {
    await driver.actions().sendKeys(key).perform();
  } else {
    await driver.executeScript((keyName, codeName) => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: keyName, code: codeName, bubbles: true, cancelable: true }));
      window.dispatchEvent(new KeyboardEvent('keyup', { key: keyName, code: codeName, bubbles: true, cancelable: true }));
    }, mapped.key, mapped.code);
  }
  await sleep(250);
}

/** Let the in-page autopilot drive until a finish card or results screen comes up. */
async function driveLap(timeoutMs = 200000) {
  await driver.executeScript(autopilot);
  const start = Date.now();
  let kind = null;
  let state = null;
  while (Date.now() - start < timeoutMs) {
    if ((await driver.findElements(By.css('.results-panel'))).length) {
      kind = 'results';
      break;
    }
    if ((await driver.findElements(By.css('.finish-card'))).length) {
      kind = 'finish';
      break;
    }
    state = await driver.executeScript('return window.__autoState || null');
    if (state && state.error) {
      await driver.executeScript('window.__autoStop && window.__autoStop()');
      throw new Error(`Autopilot stopped early: ${state.error}; state=${JSON.stringify(state)}`);
    }
    await sleep(1000);
  }
  await driver.executeScript('window.__autoStop && window.__autoStop()');
  if (!kind) {
    state = await driver.executeScript('return window.__autoState || null');
    throw new Error(
      `Autopilot lap timed out after ${Math.round((Date.now() - start) / 1000)}s: ${JSON.stringify(state)}`,
    );
  }
  // The autopilot must have been driving, not still scanning or stopped with an error.
  if (!state || !state.ready || state.error) {
    state = await driver.executeScript('return window.__autoState || null');
    throw new Error(`Autopilot finished without a complete trace: ${JSON.stringify(state)}`);
  }
  return kind;
}

async function writeFailureDiagnostics(err) {
  const lines = [`Failure: ${err && err.message ? err.message : String(err)}`, `Time: ${new Date().toISOString()}`];
  if (driver) {
    try {
      await mkdir(SHOTS, { recursive: true });
      await shot('failure');
    } catch {
      /* screenshot is best effort */
    }
    try {
      const info = await js(`
        return {
          url: location.href,
          errors: window.__smokeErrors || [],
          auto: window.__autoState || null,
          title: document.querySelector('.brand h1')?.textContent || '',
          ui: (document.querySelector('#ui')?.innerText || '').slice(0, 2000),
        };
      `);
      lines.push(`URL: ${info.url}`, `Page errors: ${JSON.stringify(info.errors)}`);
      lines.push(`Autopilot state: ${JSON.stringify(info.auto)}`);
      lines.push('UI snapshot:', info.ui || '(empty)');
    } catch (diagErr) {
      lines.push(`Could not read page diagnostics: ${diagErr.message}`);
    }
  }
  console.error(lines.join('\n'));
  try {
    await mkdir(SHOTS, { recursive: true });
    await writeFile(path.join(SHOTS, 'failure.txt'), `${lines.join('\n')}\n`);
  } catch {
    /* log file is best effort */
  }
}

async function watchErrors() {
  await js(`
    window.__smokeErrors = [];
    window.addEventListener('error', (e) => window.__smokeErrors.push('error: ' + e.message));
    window.addEventListener('unhandledrejection', (e) => window.__smokeErrors.push('rejection: ' + String(e.reason)));
    const original = console.error;
    console.error = (...args) => {
      window.__smokeErrors.push('console: ' + args.map(String).join(' '));
      original.apply(console, args);
    };
  `);
}

async function main() {
  await mkdir(SHOTS, { recursive: true });
  await startServer();

  const geckoPath = process.env.GECKODRIVER_BIN || (await downloadGeckodriver());
  const firefoxBin = process.env.FIREFOX_BIN || process.env.FIREFOX_PATH;
  console.log(`  firefox: ${firefoxBin || 'system PATH'}; geckodriver: ${geckoPath}`);
  const options = new firefox.Options()
    .addArguments('--width=1280', '--height=720')
    .setPreference('webgl.force-enabled', true)
    .setPreference('webgl.disabled', false)
    .setPreference('webgl.enable-webgl2', true)
    .setPreference('webgl.forbid-software', false)
    .setPreference('gfx.webrender.software', true)
    .setPreference('gfx.webrender.software.opengl', true)
    .setPreference('media.volume_scale', '0.0');
  if (firefoxBin) options.setBinary(firefoxBin);
  if (HEADLESS) options.addArguments('-headless');
  driver = await new Builder()
    .forBrowser('firefox')
    .setFirefoxOptions(options)
    .setFirefoxService(new firefox.ServiceBuilder(geckoPath))
    .build();
  await driver.manage().setTimeouts({ implicit: 0 });
  await driver.manage().window().setRect({ width: 1280, height: 720 });

  console.log('Browser smoke test:');

  // ---------------------------------------------------------------- home
  await driver.get(BASE);
  await watchErrors();
  await exists('.home-panel');
  const title = (await text('.brand h1')).replace(/\s+/g, '');
  assert(title.includes('APEX') && title.includes('PIXELS'), 'home title shows APEX PIXELS');
  for (const act of ['race', 'circuits', 'time', 'practice', 'qualify', 'champ', 'garage', 'draw', 'settings']) {
    await exists(`[data-act="${act}"]`);
  }
  await shot('01-home');
  ok('home screen renders and shows all menu actions');

  // ------------------------------------------------------------ settings
  await click('[data-act="settings"]');
  await exists('.settings-panel');
  const resolutionOptions = await js(`return Array.from(document.querySelectorAll('.settings-res [data-res]')).map((el) => el.dataset.res)`);
  assert(
    JSON.stringify(resolutionOptions) === JSON.stringify(['640x360', '800x450', '960x540', '1280x720']),
    `settings offer readable pixel resolutions (got ${resolutionOptions.join(', ')})`,
  );
  await setRange('[data-audio="master"]', 55);
  assert((await text('#val-audio-master')).includes('55%'), 'audio master slider updates label');
  const storedAudio = await js(`return localStorage.getItem('apexf1.audio.v1') || ''`);
  assert(storedAudio.includes('0.55'), 'audio volume is saved to localStorage');
  await click('[data-act="back"]');
  await exists('.home-panel');
  await shot('02-settings');
  ok('settings screen opens, audio slider works, back returns home');

  // -------------------------------------------------------------- garage
  await click('[data-act="garage"]');
  await exists('.garage-panel');
  await click('[data-act="zoom-in"]');
  await click('[data-act="auto"]');
  assert((await text('[data-act="auto"]')).includes('TURNTABLE'), 'turntable toggle has label');
  await click('[data-act="back"]');
  await exists('.home-panel');
  await shot('03-garage');
  ok('garage opens, zoom and turntable buttons respond');

  // ----------------------------------------------------- draw and persist
  await click('[data-act="draw"]');
  await exists('#draw-canvas');
  await exists('#draw-smooth');
  await exists('#draw-width');
  await exists('#draw-length');
  for (const selector of [
    '[data-draw-mode="freehand"]', '[data-draw-mode="points"]',
    '[data-draw-edit="undo"]', '[data-draw-edit="redo"]', '[data-draw-edit="reverse"]',
    '[data-draw-zoom="in"]', '[data-draw-zoom="out"]', '[data-draw-zoom="reset"]',
    '[data-draw-template="grand-prix"]', '[data-draw-template="flowing"]',
    '[data-draw-template="technical"]', '[data-draw-template="street"]',
    '[data-draw-template="oval"]', '[data-draw-template="kart"]',
  ]) await exists(selector);
  await click('[data-draw-template="flowing"]');
  assert(await js(`return document.querySelector('#draw-canvas').dataset.loopClosed === 'true'`), 'Flowing starter generates a closed circuit preview');
  await click('[data-draw-zoom="in"]');
  assert((await text('#draw-zoom-value')) === '120%', 'canvas zooms in');
  await click('[data-draw-zoom="out"]');
  assert((await text('#draw-zoom-value')) === '100%', 'canvas zooms out to 100%');
  await click('[data-draw-zoom="in"]');
  await click('[data-draw-zoom="reset"]');
  assert((await text('#draw-zoom-value')) === '100%', 'fit resets canvas zoom');
  await click('[data-draw-edit="undo"]');
  assert(await js(`return document.querySelector('#draw-canvas').dataset.loopClosed === 'false'`), 'undo restores the empty pre-preset sketch');
  await click('[data-draw-edit="redo"]');
  assert(await js(`return document.querySelector('#draw-canvas').dataset.loopClosed === 'true'`), 'redo restores the starter circuit');
  await click('[data-draw-edit="reverse"]');
  assert(await js(`return document.querySelector('#draw-canvas').dataset.loopClosed === 'true'`), 'reverse keeps a valid closed circuit');
  await click('[data-draw-zoom="reset"]');
  assert((await driver.findElements(By.css('#draw-len'))).length === 0, 'old fixed length control is removed');
  await setRange('#draw-smooth', 72);
  await setRange('#draw-width', 18);
  await setRange('#env-start-offset', 8);
  await setRange('#env-pit-entry', 85);
  await setRange('#env-elevation', 125);
  await setRange('#env-runoff', 10);
  await js(`const barrier = document.querySelector('#env-barrier'); barrier.value = 'concrete'; barrier.dispatchEvent(new Event('input', { bubbles: true })); barrier.dispatchEvent(new Event('change', { bubbles: true }));`);
  await js(`
    const c = document.querySelector('#draw-canvas');
    const r = c.getBoundingClientRect();
    const fire = (type, nx, nz) => {
      const ev = new PointerEvent(type, {
        bubbles: true,
        clientX: r.left + ((nx + 1) / 2) * r.width,
        clientY: r.top + ((nz + 1) / 2) * r.height,
        pointerId: 1,
        isPrimary: true,
      });
      c.dispatchEvent(ev);
    };
    fire('pointerdown', 0, -0.5);
    for (let i = 1; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2 - Math.PI / 2;
      fire('pointermove', Math.cos(a) * 0.55, Math.sin(a) * 0.55);
    }
    if (c.dataset.loopClosed !== 'false') throw new Error('track preview closed before pointer release');
    fire('pointerup', 0, -0.5);
    if (c.dataset.loopClosed !== 'true') throw new Error('track preview did not close after pointer release');
  `);
  const autoLength = await text('#draw-len-val');
  const estimatedKm = Number(autoLength.replace(/[^0-9.]/g, ''));
  assert(estimatedKm >= 1 && estimatedKm <= 8, `drawing produces an adaptive 1–8 km estimate (got "${autoLength}")`);
  await setRange('#draw-length', 4.2);
  assert((await text('#draw-length-val')).includes('4.20 KM'), 'manual target length updates to 4.20 km');
  await click('[data-act="build"]');
  await waitFor(
    async () => (await driver.findElements(By.css('[data-act="save"]'))).length && await js(`return !document.querySelector('[data-act="save"]').classList.contains('hidden')`),
    'save circuit button',
  );
  await click('#env-place-object');
  await js(`
    const c = document.querySelector('#draw-canvas');
    const r = c.getBoundingClientRect();
    c.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: r.left + r.width * 0.78, clientY: r.top + r.height * 0.5, pointerId: 7, isPrimary: true, button: 0 }));
  `);
  await click('#env-place-object');
  await js(
    `const n = document.querySelector('#draw-name'); n.value = 'SMOKE CIRCUIT'; n.dispatchEvent(new Event('input', { bubbles: true }));`,
  );
  await click('[data-act="save"]');
  await exists('.setup-panel');
  const savedName = await text('.track-summary .card-name');
  assert(savedName.toUpperCase().includes('SMOKE CIRCUIT'), 'saved custom track opens in setup');
  const savedTracks = await js(`return JSON.parse(localStorage.getItem('apexf1.tracks.v1') || '[]')`);
  const smokeTrack = savedTracks.find((track) => track.name === 'SMOKE CIRCUIT');
  assert(!!smokeTrack, 'custom track is written to localStorage');
  assert(smokeTrack.width === 18, `chosen track width is stored (got ${smokeTrack.width})`);
  assert(smokeTrack.environment?.startOffset === 0.08, `start line offset is stored (got ${smokeTrack.environment?.startOffset})`);
  assert(smokeTrack.environment?.pitEntryPosition === 0.85, `pit entry setting is stored (got ${smokeTrack.environment?.pitEntryPosition})`);
  assert(smokeTrack.environment?.elevationScale === 1.25, `elevation scale is stored (got ${smokeTrack.environment?.elevationScale})`);
  assert(smokeTrack.environment?.runoffWidth === 10, `runoff width is stored (got ${smokeTrack.environment?.runoffWidth})`);
  assert(smokeTrack.environment?.barrierStyle === 'concrete', `barrier style is stored (got ${smokeTrack.environment?.barrierStyle})`);
  assert((smokeTrack.environment?.objects?.length ?? 0) === 1, 'hand-placed scenery is saved with the circuit');
  const savedLength = smokeTrack.points.reduce((total, point, index, points) => {
    const next = points[(index + 1) % points.length];
    return total + Math.hypot(next.x - point.x, next.z - point.z);
  }, 0);
  assert(savedLength > 4150 && savedLength < 4250, `manual track length override is used (got ${Math.round(savedLength)} m)`);
  const xs = smokeTrack.points.map((point) => point.x);
  const zs = smokeTrack.points.map((point) => point.z);
  const aspect = (Math.max(...xs) - Math.min(...xs)) / (Math.max(...zs) - Math.min(...zs));
  assert(aspect > 1.5 && aspect < 2.0, `drawn aspect ratio is preserved (got ${aspect.toFixed(2)})`);
  await shot('04-draw-saved-setup');
  await click('[data-act="back"]');
  await exists('.track-grid');
  const gridNames = await js(`return Array.from(document.querySelectorAll('.track-card .card-name')).map(e => e.textContent)`);
  assert(gridNames.some((n) => n.includes('SMOKE CIRCUIT')), 'custom track appears in circuit list');
  for (const real of ['Monza', 'Silverstone', 'Spa-Francorchamps', 'Suzuka', 'Monaco', 'Bahrain', 'Interlagos', 'Singapore']) {
    assert(gridNames.some((n) => n.toLowerCase().includes(real.toLowerCase())), `real circuit listed: ${real}`);
  }
  ok('track editor draws, builds and saves a custom circuit that persists; all real circuits are listed');

  // ---------------------------------------------- practice, controls, HUD
  await click('[data-act="back"]'); // circuits -> home
  await exists('.home-panel');
  await click('[data-act="practice"]');
  await exists('.track-grid');
  await click('[data-pick]');
  await exists('.setup-panel');
  await textIncludes('.setup-panel .mode-tag', 'PRACTICE');
  ok('practice setup shows PRACTICE');
  await exists('[data-range="grid"]');
  await setRange('[data-range="grid"]', 1);
  assert((await text('#val-grid')).includes('P1'), 'grid slider sets P1');
  assert((await text('[data-act="start"]')).includes('START PRACTICE'), 'practice start button label');
  await click('[data-act="controls"]');
  await exists('.controls-panel');
  await click('[data-bind="handbrake"]');
  await press('h');
  const bindText = await text('[data-bind="handbrake"]');
  assert(bindText.includes('H'), `handbrake rebinds to H (got "${bindText}")`);
  await click('[data-act="back"]');
  await exists('.setup-panel');
  await shot('05-practice-setup');
  ok('practice setup, grid slider, control rebinding all work');

  await click('[data-act="start"]');
  await exists('.briefing-panel');
  const strategy = await text('#brief-strategy');
  assert(strategy.length > 3, `briefing shows strategy hint (got "${strategy}")`);
  await click('[data-brief-tyre="soft"]');
  await shot('06-briefing');
  await click('[data-act="go"]');
  await waitFor(async () => await js(`return !document.querySelector('#hud').classList.contains('hidden')`), 'HUD visible');
  await textIncludes('#h-mode', 'PRACTICE');
  // wait out the start lights, then hold throttle to drive
  await sleep(5200);
  await driver.actions().keyDown(Key.ARROW_UP).perform();
  await sleep(3000);
  await driver.actions().keyUp(Key.ARROW_UP).perform();
  const speedText = await text('#h-speed');
  const speed = Number(speedText.replace(/[^0-9]/g, ''));
  await shot('07-practice-hud');
  assert(speed > 0, `holding throttle moves the car (speed ${speedText})`);
  ok(`race HUD updates in practice; car reached ${speedText} after 3 s of throttle`);

  // ---------------------------------------------------- pause and presets
  await press(Key.ESCAPE);
  await exists('.pause-panel');
  await click('[data-rule-preset="arcade"]');
  await exists('.pause-panel');
  assert((await text('[data-opt="penalties"]')).includes('OFF'), 'arcade preset turns penalties off');
  assert((await text('[data-opt="collisions"]')).includes('OFF'), 'arcade preset turns collisions off');
  assert(await js(`return document.querySelector('[data-rule-preset="arcade"]').classList.contains('active')`), 'arcade preset highlighted');
  await click('[data-rule-preset="full"]');
  await exists('.pause-panel');
  assert((await text('[data-opt="penalties"]')).includes('ON'), 'full preset turns penalties on');
  await shot('08-pause');
  await click('[data-act="resume"]');
  await gone('.pause-panel');
  await press(Key.ESCAPE);
  await exists('.pause-panel');
  await click('[data-act="quit"]');
  await exists('.home-panel');
  ok('pause menu, rule presets and quit-to-menu work');

  // ---------------------------------------------------------- qualifying
  await click('[data-act="qualify"]');
  await exists('.track-grid');
  await click('[data-pick]');
  await exists('.setup-panel');
  await textIncludes('.setup-panel .mode-tag', 'QUALIFYING');
  assert((await driver.findElements(By.css('[data-range="grid"]'))).length === 0, 'qualifying setup hides grid slider');
  await exists('.qualifying-session-length');
  await textIncludes('.qualifying-session-length', '5 MINUTES');
  assert((await driver.findElements(By.css('[data-range="laps"]'))).length === 0, 'qualifying setup uses timed session instead of lap-count slider');
  await click('[data-act="start"]');
  await exists('.briefing-panel');
  assert((await text('[data-act="go"]')).includes('QUALIFYING'), 'qualifying briefing button label');
  await shot('09-qualifying-briefing');
  await click('[data-act="go"]');
  await waitFor(async () => await js(`return !document.querySelector('#hud').classList.contains('hidden')`), 'qualifying HUD');
  await sleep(5200);
  await textIncludes('#h-mode', 'QUALIFYING');
  await shot('10-qualifying-hud');
  ok('qualifying session starts with solo HUD and correct labels');
  await press(Key.ESCAPE);
  await exists('.pause-panel');
  await click('[data-act="quit"]');
  await exists('.home-panel');

  // --------------------------------------------------------- championship
  await click('[data-act="champ"]');
  await exists('.season-builder');
  await click('[data-act="confirm"]');
  await exists('.champ-panel');
  await click('[data-act="start"]');
  await exists('.setup-panel');
  await textIncludes('.setup-panel .mode-tag', 'CHAMPIONSHIP');
  await exists('[data-act="qualify"]');
  await exists('[data-range="grid"]');
  await shot('11-championship-setup');
  ok('championship season builder, round setup, grid and qualify buttons work');

  // ------------------------------------------------------------- time trial
  await driver.get(BASE);
  await exists('.home-panel');
  await watchErrors();
  await click('[data-act="time"]');
  await exists('.track-grid');
  await click('[data-pick]');
  await exists('.setup-panel');
  await textIncludes('.setup-panel .mode-tag', 'TIME TRIAL');
  assert((await driver.findElements(By.css('[data-range="grid"]'))).length === 0, 'time trial setup hides grid slider');
  await click('[data-act="start"]');
  await exists('.briefing-panel');
  assert((await text('[data-act="go"]')).includes('LIGHTS OUT'), 'time trial briefing button label');
  await click('[data-act="go"]');
  await waitFor(async () => await js(`return !document.querySelector('#hud').classList.contains('hidden')`), 'time trial HUD');
  await textIncludes('#h-mode', 'TIME TRIAL');
  await waitFor(async () => await js(`return window.__apexTest?.telemetry?.()?.racing === true`), 'time trial green flag');
  assert((await text('#h-extra')).includes('GHOST'), 'time trial always has a visible ghost target');
  // next-tyre keys update the pit compound
  await press('3');
  await textIncludes('#h-tyrenext', 'H');
  await press('1');
  await textIncludes('#h-tyrenext', 'S');
  // camera cycle does not throw
  for (let i = 0; i < 4; i++) await press('c');
  // resolution cycle changes the pixel scale and wraps back
  const resBefore = await js(`return document.documentElement.dataset.res`);
  await press('p');
  const resAfter = await js(`return document.documentElement.dataset.res`);
  assert(resBefore !== resAfter, `P cycles render resolution (${resBefore} -> ${resAfter})`);
  await press('p');
  await press('p');
  await press('p');
  assert((await js(`return document.documentElement.dataset.res`)) === resBefore, 'resolution cycles back after four presses');
  await shot('12-time-trial');
  ok('time trial starts, tyre keys, camera cycle and resolution key all work');
  await press(Key.ESCAPE);
  await exists('.pause-panel');
  await click('[data-act="quit"]');
  await exists('.home-panel');

  // ------------------------------------------------------------ quick race
  await click('[data-act="race"]');
  await exists('.briefing-panel');
  await textIncludes('.briefing-panel .mode-tag', 'QUICK RACE');
  await click('[data-act="go"]');
  await waitFor(async () => await js(`return !document.querySelector('#hud').classList.contains('hidden')`), 'quick race HUD');
  await textIncludes('#h-mode', 'QUICK RACE');
  await sleep(5600);
  const towerRows = await js(`return document.querySelectorAll('#h-tower-rows > *').length`);
  assert(towerRows > 0, `timing tower shows rows (got ${towerRows})`);
  assert(await js(`return !document.querySelector('#h-tower').classList.contains('hidden')`), 'timing tower is visible');
  await press('t');
  assert(await js(`return document.querySelector('#h-tower').classList.contains('hidden')`), 'T hides the timing tower');
  await press('t');
  assert(await js(`return !document.querySelector('#h-tower').classList.contains('hidden')`), 'T shows the timing tower again');
  await shot('13-quick-race');
  ok('quick race HUD shows timing tower and T toggles it');
  await press(Key.ESCAPE);
  await exists('.pause-panel');
  await click('[data-act="restart"]');
  await exists('.briefing-panel');
  ok('restart from pause returns to the pre-race briefing');
  await click('[data-act="quit"]');
  await exists('.home-panel');

  // ------------------------------------------------------- save failure UX
  await click('[data-act="garage"]');
  await exists('.garage-panel');
  await js(`
    window.__origSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function () { throw new Error('QuotaExceededError'); };
  `);
  await js(`
    const input = document.querySelector('#g-team');
    input.value = 'NO SPACE RACING';
    input.dispatchEvent(new Event('input', { bubbles: true }));
  `);
  await sleep(300);
  const toast = await text('.ui-toast');
  assert(toast.includes('SAVE FAILED'), `save failure shows a toast (got "${toast}")`);
  await js(`Storage.prototype.setItem = window.__origSetItem;`);
  ok('a failed localStorage write shows the SAVE FAILED toast');

  // -------------------------------------------------- corrupt save recovery
  const errorsBeforeReload = await js(`return window.__smokeErrors || []`);
  if (errorsBeforeReload.length) throw new Error(`Browser reported errors:\n${errorsBeforeReload.join('\n')}`);
  await js(`
    localStorage.setItem('apexf1.tracks.v1', '{bad json');
    localStorage.setItem('apexf1.champ.v1', '{"season":"x","drivers":42}');
    localStorage.setItem('apexf1.settings.v1', '[]');
    localStorage.setItem('apexf1.livery.v1', 'null');
    localStorage.setItem('apexf1.bests.v1', 'nope');
    localStorage.setItem('apexf1.audio.v1', '42');
    localStorage.setItem('apexf1.graphics.v1', '{"res":"999x1"}');
    localStorage.setItem('apexf1.keys.v1', '{"throttle":123}');
  `);
  await driver.get(BASE);
  await exists('.home-panel');
  await watchErrors();
  await click('[data-act="settings"]');
  await exists('.settings-panel');
  assert((await text('#val-audio-master')).includes('80%'), 'corrupt audio save falls back to defaults');
  await click('[data-act="back"]');
  await exists('.home-panel');
  await shot('14-recovered');
  ok('corrupt saved data is repaired and the app reloads to a working home screen');

  if (FULL) {
    // ------------------------------------------ qualifying full lap and grid
    await click('[data-act="qualify"]');
    await exists('.track-grid');
    await click('[data-pick]');
    await exists('.setup-panel');
    await exists('.qualifying-session-length');
    await textIncludes('.qualifying-session-length', '5 MINUTES');
    await click('[data-act="start"]');
    await exists('.briefing-panel');
    await click('[data-act="go"]');
    await waitFor(async () => await js(`return !document.querySelector('#hud').classList.contains('hidden')`), 'qualifying HUD');
    await waitFor(async () => await js(`return window.__apexTest?.telemetry?.()?.racing === true`), 'qualifying green flag');
    await js(`window.__apexTest?.setQualifyingDuration?.(10)`);
    await sleep(5400);
    await driveLap();
    await exists('.results-panel');
    await textIncludes('.results-panel .screen-head h2', 'QUALIFYING RESULT');
    await textIncludes('.results-panel .mode-tag', 'QUALIFYING');
    const qRows = await js(`return document.querySelectorAll('.results-panel .standings tbody tr').length`);
    assert(qRows === 10, `qualifying result lists all 10 drivers (got ${qRows})`);
    const qPos = Number((await text('.results-panel .hero-pos')).replace(/[^0-9]/g, ''));
    assert(qPos >= 1 && qPos <= 10, `qualifying shows player position (got ${qPos})`);
    const playerRow = await js(`
      const rows = Array.from(document.querySelectorAll('.results-panel .standings tbody tr'));
      return rows.find((r) => r.innerText.includes('YOU'))?.innerText || '';
    `);
    assert(playerRow.length > 0, 'qualifying table includes the player row');
    assert(playerRow.includes(`P${qPos}`), `qualifying row shows P${qPos} (got "${playerRow}")`);
    assert(/\d+:\d+\.\d{3}/.test(playerRow), `qualifying row has a real lap time (got "${playerRow}")`);
    assert(!/DNF|DSQ/i.test(playerRow), `qualifying player was classified (got "${playerRow}")`);
    await shot('16-qualifying-result');
    ok(`qualifying lap completes, sets P${qPos} and shows a 10-driver classification`);

    assert((await text('[data-act="continue"]')).includes('START RACE'), 'qualifying offers START RACE');
    await click('[data-act="continue"]');
    await exists('.briefing-panel');
    await textIncludes('.briefing-panel .mode-tag', 'QUICK RACE');
    await click('[data-act="go"]');
    await waitFor(async () => await js(`return !document.querySelector('#hud').classList.contains('hidden')`), 'grid race HUD');
    await sleep(500);
    await textIncludes('#h-mode', 'QUICK RACE');
    const racePos = await text('#h-pos');
    assert(racePos === `P${qPos}`, `race grid follows qualifying (quali P${qPos}, race ${racePos})`);
    const raceLapLabel = await text('#h-lap');
    assert(/^1\/\d+$/.test(raceLapLabel), `race HUD starts at lap 1 with a valid total (${raceLapLabel})`);
    await shot('17-grid-race');
    ok(`START RACE uses the qualifying grid (player starts ${racePos})`);
    await press(Key.ESCAPE);
    await exists('.pause-panel');
    await click('[data-act="quit"]');
    await exists('.home-panel');

    // --------------------------------------- championship full lap and points
    await click('[data-act="champ"]');
    await exists('.season-builder');
    await click('[data-act="confirm"]');
    await exists('.champ-panel');
    await click('[data-act="start"]');
    await exists('.setup-panel');
    await textIncludes('.setup-panel .mode-tag', 'CHAMPIONSHIP');
    await setRange('[data-range="laps"]', 1);
    await click('[data-act="start"]');
    await exists('.briefing-panel');
    await click('[data-act="go"]');
    await waitFor(async () => await js(`return !document.querySelector('#hud').classList.contains('hidden')`), 'championship HUD');
    await sleep(5400);
    const cDone = await driveLap();
    if (cDone === 'finish') {
      await textIncludes('.finish-card', 'CHEQUERED FLAG');
      await click('[data-act="results"]');
      await sleep(300);
      const confirmVisible = await js(`
        const el = document.querySelector('#finish-confirm');
        return !!el && !el.classList.contains('hidden');
      `);
      if (confirmVisible) await click('[data-act="confirm-early"]');
    }
    await exists('.results-panel');
    await textIncludes('.results-panel .screen-head h2', 'RACE RESULT');
    await textIncludes('.results-panel .mode-tag', 'CHAMPIONSHIP');
    await textIncludes('.results-panel .mode-tag', 'FINAL CLASSIFICATION');
    const cRows = await js(`return document.querySelectorAll('.results-panel .standings tbody tr').length`);
    assert(cRows === 10, `championship result lists all 10 drivers (got ${cRows})`);
    const champRow = await js(`
      const rows = Array.from(document.querySelectorAll('.results-panel .standings tbody tr'));
      return rows.find((r) => r.innerText.includes('YOU'))?.innerText || '';
    `);
    assert(champRow.includes('YOU'), `championship classification includes the player (got "${champRow}")`);
    assert(!/DNF|DSQ/i.test(champRow), `championship player was classified (got "${champRow}")`);
    assert(/\d+:\d+\.\d{3}/.test(champRow), `championship row has a total time (got "${champRow}")`);
    const pointsMatch = champRow.match(/\+(\d+)/);
    assert(pointsMatch && Number(pointsMatch[1]) > 0, `championship result awards points (got "${champRow}")`);
    const awardedPoints = Number(pointsMatch[1]);
    await shot('18-championship-result');
    ok(`championship race finishes, classified with a time and awards +${awardedPoints} points`);

    await click('[data-act="continue"]');
    await exists('.champ-panel');
    await textIncludes('.champ-panel .mode-tag', 'ROUND 2');
    const savedChamp = await js(`return JSON.parse(localStorage.getItem('apexf1.champ.v1') || 'null')`);
    assert(savedChamp && savedChamp.round === 1, 'championship advances to round 2');
    assert(savedChamp.season.length >= 3, 'championship keeps its full calendar');
    const savedPlayer = savedChamp.drivers.find((d) => d.isPlayer);
    assert(savedPlayer && savedPlayer.points === awardedPoints, `player championship points are saved (got ${savedPlayer && savedPlayer.points}, expected ${awardedPoints})`);
    await shot('19-championship-standings');
    ok('championship standings, round and saved points update after the race');
    await click('[data-act="back"]');
    await exists('.home-panel');
  }

  // ------------------------------------------------------------ final check
  const errors = await js(`return window.__smokeErrors || []`);
  if (errors.length) throw new Error(`Browser reported errors:\n${errors.join('\n')}`);
  ok('no uncaught page errors or console.error calls');
  await shot('15-final');

  console.log(`\nBrowser smoke test passed: ${passed} checks. Screenshots: ${SHOTS}`);
}

async function cleanup() {
  if (driver) {
    const d = driver;
    driver = null;
    try {
      await d.quit();
    } catch {
      /* ignore cleanup errors */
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
  console.error(`\nBrowser smoke test FAILED: ${err.message}`);
  await writeFailureDiagnostics(err);
  process.exitCode = 1;
} finally {
  await cleanup();
}
