/**
 * In-page keyboard autopilot for browser tests. It reads the minimap canvas
 * to find the track loop and the player marker, then sends synthetic key
 * events so the real game physics drives the car around the circuit.
 * Execute this function with WebDriver `executeScript(autopilot)`.
 *
 * The autopilot always has a time limit. On timeout or finish it releases
 * every synthetic key and records diagnostics on window.__autoState.
 */
export function autopilot() {
  const canvas = document.querySelector('#h-minimap');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  /** Longest a single lap may take before the autopilot gives up. */
  const MAX_RUN_MS = 175000;
  /** Minimum time spent collecting the track line before trusting a trace. */
  const COLLECT_MS = 4000;
  const SCAN_MS = 150;
  const BUILD_MS = 250;

  const keys = {};
  function setKey(code, on) {
    if (!!keys[code] === on) return;
    keys[code] = on;
    window.dispatchEvent(new KeyboardEvent(on ? 'keydown' : 'keyup', { code, bubbles: true }));
  }
  function releaseAll() {
    for (const k of Object.keys(keys)) setKey(k, false);
  }

  // The track colour is collected over several frames: cars (and the player
  // marker) cover parts of the line, so the union fills those holes in as the
  // field moves away at the start. Pixels are quantised to 2x2 cells.
  const pixelMap = new Map();
  let poly = [];
  let dir = 0;
  let lastIdx = -1;
  let lastP = null;
  let lastMoveP = null;
  let stuck = 0;
  let lastReset = 0;
  let steerDir = 0;
  let lastScan = 0;
  let lastRebuild = 0;
  let lastBuiltSize = -1;
  let builtAtThreshold = false;
  let builds = 0;
  let ready = false;
  let stopped = false;
  let timer = 0;
  const startedAt = Date.now();
  const state = {
    polyLen: 0,
    ready: false,
    dir: 0,
    speed: 0,
    cross: 0,
    bend: 0,
    lap: '',
    reset: 0,
    x: 0,
    y: 0,
    elapsed: 0,
    scanSize: 0,
    builds: 0,
    phase: 'scanning',
    error: null,
  };
  window.__autoState = state;

  function stop(error = null) {
    if (stopped) return;
    stopped = true;
    if (timer) clearInterval(timer);
    timer = 0;
    releaseAll();
    state.elapsed = Math.round((Date.now() - startedAt) / 1000);
    if (error) state.error = error;
    state.phase = error ? 'failed' : 'stopped';
  }

  /** Collect track-coloured minimap pixels into the union map. */
  function scanTrack(now, data) {
    if (now - lastScan < SCAN_MS) return;
    lastScan = now;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        if (r > 118 && r < 156 && g > 146 && g < 180 && b > 176 && b < 214) {
          const key = ((x >> 1) << 10) | (y >> 1);
          if (!pixelMap.has(key)) pixelMap.set(key, { x, y });
        }
      }
    }
  }

  /**
   * Turn the collected pixels into an ordered closed loop. Normal steps stay
   * within 8 px. Larger bridges are only allowed along the current direction
   * of travel, which crosses the start/finish tick, the player marker or a
   * car-hidden gap without jumping across a nearby parallel section.
   */
  function buildPoly() {
    const pts = Array.from(pixelMap.values());
    if (pts.length < 20) return null;
    const used = new Uint8Array(pts.length);
    const out = [];
    let startIdx = 0;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].x + pts[i].y < pts[startIdx].x + pts[startIdx].y) startIdx = i;
    }
    used[startIdx] = 1;
    out.push(pts[startIdx]);
    while (out.length < pts.length) {
      const p = out[out.length - 1];
      let best = -1;
      let bd = 64; // normal step: up to 8 px
      for (let i = 0; i < pts.length; i++) {
        if (used[i]) continue;
        const dx = pts[i].x - p.x;
        const dy = pts[i].y - p.y;
        const d = dx * dx + dy * dy;
        if (d > 0 && d < bd) {
          bd = d;
          best = i;
        }
      }
      if (best < 0) {
        const prev = out[Math.max(0, out.length - 6)];
        const dirx = p.x - prev.x;
        const diry = p.y - prev.y;
        const dirLen = Math.hypot(dirx, diry);
        let score = 30 * 30;
        for (let i = 0; i < pts.length; i++) {
          if (used[i]) continue;
          const dx = pts[i].x - p.x;
          const dy = pts[i].y - p.y;
          const d = dx * dx + dy * dy;
          if (d <= 0 || d >= score) continue;
          if (dirLen > 0.5) {
            const dot = (dx * dirx + dy * diry) / (Math.sqrt(d) * dirLen);
            if (dot < 0.2) continue;
          }
          score = d;
          best = i;
        }
      }
      if (best < 0) break;
      used[best] = 1;
      out.push(pts[best]);
    }
    const closed =
      out.length > 80 &&
      Math.hypot(out[0].x - out[out.length - 1].x, out[0].y - out[out.length - 1].y) < 35;
    return { out, closed };
  }

  function readPlayer(data) {
    let sx = 0;
    let sy = 0;
    let c = 0;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        // The APEX palette remaps the driver's pink marker (#ff3d81)
        // to lime (#c8f36a) on the minimap. Accept both themes so the
        // minimap-driven autopilot keeps finding the player after restyles.
        const isPinkMarker = r > 215 && g < 120 && b > 80 && b < 185;
        const isLimeMarker = r > 175 && g > 210 && b < 145;
        if (isPinkMarker || isLimeMarker) {
          sx += x;
          sy += y;
          c++;
        }
      }
    }
    return c ? { x: sx / c, y: sy / c } : null;
  }

  function pointAt(idx, ahead) {
    const n = poly.length;
    return poly[(((idx + ahead) % n) + n) % n];
  }

  function tick() {
    if (stopped) return;
    const now = Date.now();
    state.elapsed = Math.round((now - startedAt) / 1000);
    if (now - startedAt > MAX_RUN_MS) {
      stop(`autopilot timeout after ${state.elapsed}s`);
      return;
    }
    if (document.querySelector('.finish-card, .results-panel')) {
      stop();
      return;
    }

    // Prefer exact game telemetry when the smoke harness opts in. This reads
    // the prepared racing line, not pixels from a low-resolution minimap, but
    // still drives via normal key events and the real vehicle physics.
    const telemetry = window.__apexTest?.telemetry?.();
    if (telemetry) {
      ready = true;
      state.ready = true;
      state.phase = 'driving';
      state.lap = String(telemetry.lap);
      state.speed = Math.round(telemetry.speedKmh);
      state.offTrack = telemetry.offTrack;
      state.cross = +telemetry.headingError.toFixed(3);
      const steer = Math.max(-1, Math.min(1, telemetry.headingError * 1.9 - telemetry.yawRate * 0.62));
      setKey('ArrowRight', steer > 0.14);
      setKey('ArrowLeft', steer < -0.14);
      setKey('ArrowUp', telemetry.speedKmh < telemetry.targetSpeedKmh - 4);
      setKey('ArrowDown', telemetry.speedKmh > telemetry.targetSpeedKmh + 8);
      if (telemetry.speedKmh < 5 && Date.now() - lastReset > 2500) {
        lastReset = Date.now();
        state.reset++;
        setKey('KeyR', true);
        setTimeout(() => setKey('KeyR', false), 130);
      }
      return;
    }
    // One minimap read per tick covers both the track scan and the marker.
    const data = ctx.getImageData(0, 0, W, H).data;
    if (!ready) {
      scanTrack(now, data);
      state.scanSize = pixelMap.size;
      const thresholdPassed = now - startedAt >= COLLECT_MS;
      const shouldBuild =
        now - lastRebuild >= BUILD_MS &&
        (pixelMap.size !== lastBuiltSize || (thresholdPassed && !builtAtThreshold));
      if (shouldBuild) {
        lastRebuild = now;
        lastBuiltSize = pixelMap.size;
        if (thresholdPassed) builtAtThreshold = true;
        builds++;
        state.builds = builds;
        const built = buildPoly();
        if (built) {
          poly = built.out;
          state.polyLen = poly.length;
          if (built.closed && thresholdPassed) {
            ready = true;
            state.ready = true;
            state.phase = 'driving';
            pixelMap.clear();
          }
        }
      }
      if (!ready) return;
    }

    const p = readPlayer(data);
    if (!p) return;
    state.x = +p.x.toFixed(1);
    state.y = +p.y.toFixed(1);
    const n = poly.length;
    let idx = lastIdx;
    if (idx < 0) {
      let bd = 1e9;
      for (let i = 0; i < n; i++) {
        const d = (poly[i].x - p.x) ** 2 + (poly[i].y - p.y) ** 2;
        if (d < bd) {
          bd = d;
          idx = i;
        }
      }
    } else {
      let bd = 1e9;
      let bi = idx;
      for (let k = -14; k <= 14; k++) {
        const j = (((idx + k) % n) + n) % n;
        const d = (poly[j].x - p.x) ** 2 + (poly[j].y - p.y) ** 2;
        if (d < bd) {
          bd = d;
          bi = j;
        }
      }
      idx = bi;
    }
    lastIdx = idx;
    let mx = 0;
    let my = 0;
    if (lastMoveP) {
      mx = p.x - lastMoveP.x;
      my = p.y - lastMoveP.y;
    }
    if (dir === 0 && Math.hypot(mx, my) > 0.15) {
      const a = pointAt(idx, 3);
      const b = pointAt(idx, -3);
      dir = (a.x - p.x) * mx + (a.y - p.y) * my >= (b.x - p.x) * mx + (b.y - p.y) * my ? 1 : -1;
      state.dir = dir;
    }
    if (!lastP || Math.hypot(p.x - lastP.x, p.y - lastP.y) > 0.2) lastMoveP = p;
    lastP = p;
    state.idx = idx;
    const d = dir || 1;
    const speed = Number((document.querySelector('#h-speed')?.textContent || '0').replace(/[^0-9]/g, ''));
    state.speed = speed;
    state.lap = document.querySelector('#h-lap')?.textContent || '';
    state.wrong = !document.querySelector('#h-warning')?.classList.contains('hidden');

    const tangent = (a, b) => {
      const pa = pointAt(a, -1);
      const pb = pointAt(b, 1);
      const l = Math.hypot(pb.x - pa.x, pb.y - pa.y) || 1;
      return { x: (pb.x - pa.x) / l, y: (pb.y - pa.y) / l };
    };
    const t0 = tangent(idx, idx + d * 3);
    const t1 = tangent(idx + d * 6, idx + d * 12);
    const bend = Math.acos(Math.max(-1, Math.min(1, t0.x * t1.x + t0.y * t1.y)));
    state.bend = +bend.toFixed(2);

    const look = Math.max(8, Math.min(16, 6 + speed * 0.18));
    let ti = idx;
    let acc = 0;
    let prev = poly[idx];
    for (let k = 1; k < n; k++) {
      const j = (((idx + d * k) % n) + n) % n;
      const q = poly[j];
      acc += Math.hypot(q.x - prev.x, q.y - prev.y);
      prev = q;
      if (acc >= look) {
        ti = j;
        break;
      }
    }
    const target = poly[ti];
    let fx = mx;
    let fy = my;
    if (Math.hypot(fx, fy) < 0.05) {
      fx = t0.x * d;
      fy = t0.y * d;
    }
    const fl = Math.hypot(fx, fy) || 1;
    fx /= fl;
    fy /= fl;
    let tx = target.x - p.x;
    let ty = target.y - p.y;
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    const cross = fx * ty - fy * tx;
    state.cross = +cross.toFixed(3);
    state.ti = ti;

    if (cross > 0.06) steerDir = 1;
    else if (cross < -0.06) steerDir = -1;
    else if (Math.abs(cross) < 0.03) steerDir = 0;
    setKey('ArrowRight', steerDir === 1);
    setKey('ArrowLeft', steerDir === -1);

    const targetSpeed = bend > 0.55 ? 36 : bend > 0.32 ? 42 : bend > 0.16 ? 48 : 58;
    if (speed < targetSpeed - 2) setKey('ArrowUp', true);
    else if (speed > targetSpeed + 2) setKey('ArrowUp', false);
    setKey('ArrowDown', speed > targetSpeed + 5);

    if (speed < 4) stuck += 1;
    else stuck = 0;
    state.stuck = stuck;
    if ((stuck > 16 || state.wrong) && Date.now() - lastReset > 2000) {
      lastReset = Date.now();
      state.reset++;
      setKey('KeyR', true);
      setTimeout(() => setKey('KeyR', false), 130);
    }
  }

  timer = setInterval(tick, 50);
  window.__autoStop = () => stop();
}
