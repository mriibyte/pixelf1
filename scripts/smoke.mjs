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

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.SMOKE_PORT || 4174);
const BASE = `http://127.0.0.1:${PORT}/`;
const SHOTS = process.env.SMOKE_SHOTS || '/tmp/apex-smoke';
const HEADLESS = process.env.SMOKE_HEADLESS !== '0';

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
  server = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT)], {
    cwd: ROOT,
    stdio: 'ignore',
    env: { ...process.env },
  });
  await waitForServer(BASE);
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
  await driver.actions().sendKeys(key).perform();
  await sleep(250);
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

  const gecko = await downloadGeckodriver();
  const options = new firefox.Options()
    .addArguments('--width=1280', '--height=720')
    .setPreference('webgl.force-enabled', true)
    .setPreference('webgl.disabled', false)
    .setPreference('media.volume_scale', '0.0');
  if (HEADLESS) options.addArguments('-headless');
  driver = await new Builder()
    .forBrowser('firefox')
    .setFirefoxOptions(options)
    .setFirefoxService(new firefox.ServiceBuilder(gecko))
    .build();
  await driver.manage().setTimeouts({ implicit: 0 });
  await driver.manage().window().setRect({ width: 1280, height: 720 });

  console.log('Browser smoke test:');

  // ---------------------------------------------------------------- home
  await driver.get(BASE);
  await exists('.home-panel');
  await watchErrors();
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
    fire('pointerup', 0, -0.5);
  `);
  await click('[data-act="build"]');
  await waitFor(
    async () => (await driver.findElements(By.css('[data-act="save"]'))).length && await js(`return !document.querySelector('[data-act="save"]').classList.contains('hidden')`),
    'save circuit button',
  );
  await js(
    `const n = document.querySelector('#draw-name'); n.value = 'SMOKE CIRCUIT'; n.dispatchEvent(new Event('input', { bubbles: true }));`,
  );
  await click('[data-act="save"]');
  await exists('.setup-panel');
  const savedName = await text('.track-summary .card-name');
  assert(savedName.toUpperCase().includes('SMOKE CIRCUIT'), 'saved custom track opens in setup');
  const stored = await js(`return localStorage.getItem('apexf1.tracks.v1') || ''`);
  assert(stored.includes('SMOKE CIRCUIT'), 'custom track is written to localStorage');
  await shot('04-draw-saved-setup');
  await click('[data-act="back"]');
  await exists('.track-grid');
  const gridNames = await js(`return Array.from(document.querySelectorAll('.track-card .card-name')).map(e => e.textContent)`);
  assert(gridNames.some((n) => n.includes('SMOKE CIRCUIT')), 'custom track appears in circuit list');
  ok('track editor draws, builds and saves a custom circuit that persists');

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
  await setRange('[data-range="laps"]', 1);
  assert((await text('#val-laps')).includes('1'), 'qualifying laps slider works');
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
  await sleep(5200);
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
  assert((await js(`return document.documentElement.dataset.res`)) === resBefore, 'resolution cycles back after three presses');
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

  // ------------------------------------------------------------ final check
  const errors = await js(`return window.__smokeErrors || []`);
  if (errors.length) throw new Error(`Browser reported errors:\n${errors.join('\n')}`);
  ok('no uncaught page errors or console.error calls');
  await shot('15-final');

  console.log(`\nBrowser smoke test passed: ${passed} checks. Screenshots: ${SHOTS}`);
}

try {
  await main();
} catch (err) {
  console.error(`\nBrowser smoke test FAILED: ${err.message}`);
  if (driver) {
    try {
      await mkdir(SHOTS, { recursive: true });
      await shot('failure');
      const errors = await js(`return window.__smokeErrors || []`);
      if (errors.length) console.error('Page errors:', errors.join('\n'));
    } catch {
      /* ignore cleanup errors */
    }
  }
  process.exitCode = 1;
} finally {
  if (driver) {
    try {
      await driver.quit();
    } catch {
      /* ignore */
    }
  }
  if (server) server.kill('SIGTERM');
}
