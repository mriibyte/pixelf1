/**
 * In-page keyboard autopilot for browser tests. It reads the minimap canvas
 * to find the track loop and the player marker, then sends synthetic key
 * events so the real game physics drives the car around the circuit.
 * Execute this function with WebDriver `executeScript(autopilot)`.
 */
export function autopilot() {
  const canvas = document.querySelector('#h-minimap');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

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
  // field moves away at the start.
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
  let ready = false;
  const startedAt = Date.now();
  const state = { polyLen: 0, ready: false, dir: 0, speed: 0, cross: 0, bend: 0, lap: '', reset: 0, x: 0, y: 0 };
  window.__autoState = state;

  function scanTrack(now) {
    if (now - lastScan < 150) return false;
    lastScan = now;
    const img = ctx.getImageData(0, 0, W, H).data;
    let added = false;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const r = img[i];
        const g = img[i + 1];
        const b = img[i + 2];
        if (r > 118 && r < 156 && g > 146 && g < 180 && b > 176 && b < 214) {
          const qx = x >> 1;
          const qy = y >> 1;
          const key = (qx << 10) | qy;
          if (!pixelMap.has(key)) {
            pixelMap.set(key, { x, y });
            added = true;
          }
        }
      }
    }
    return added;
  }

  function buildPoly() {
    const pts = Array.from(pixelMap.values());
    if (pts.length < 20) return null;
    const used = new Array(pts.length).fill(false);
    const out = [];
    let startIdx = 0;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].x + pts[i].y < pts[startIdx].x + pts[startIdx].y) startIdx = i;
    }
    used[startIdx] = true;
    out.push(pts[startIdx]);
    while (out.length < 4000) {
      let best = -1;
      let bd = 64; // normal step: up to 8 px
      const p = out[out.length - 1];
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
        // bridge the gap hidden by the white start/finish tick
        bd = 26 * 26;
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
      }
      if (best < 0) break;
      used[best] = true;
      out.push(pts[best]);
    }
    // a closed loop ends near where it started
    const closed =
      out.length > 80 &&
      Math.hypot(out[0].x - out[out.length - 1].x, out[0].y - out[out.length - 1].y) < 35;
    return { out, closed };
  }

  function readPlayer() {
    const d = ctx.getImageData(0, 0, W, H).data;
    let sx = 0;
    let sy = 0;
    let c = 0;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        if (r > 215 && g < 120 && b > 80 && b < 185) {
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
    return poly[((idx + ahead) % n + n) % n];
  }

  function tick() {
    if (document.querySelector('.finish-card, .results-panel')) {
      releaseAll();
      return;
    }
    const now = Date.now();
    if (!ready) {
      scanTrack(now);
      if (now - lastRebuild > 250) {
        lastRebuild = now;
        const built = buildPoly();
        if (built) {
          poly = built.out;
          state.polyLen = poly.length;
          // wait a few seconds so cars move off the line and the pixel union
          // covers the whole loop before trusting the trace
          if (built.closed && now - startedAt > 4000) {
            ready = true;
            state.ready = true;
          }
        }
      }
      if (!ready) return;
    }
    const p = readPlayer();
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
        const j = ((idx + k) % n + n) % n;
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
      const j = ((idx + d * k) % n + n) % n;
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
    if ((stuck > 16 || state.wrong) && Date.now() - lastReset > 2000) {
      lastReset = Date.now();
      state.reset++;
      setKey('KeyR', true);
      setTimeout(() => setKey('KeyR', false), 130);
    }
  }

  const timer = setInterval(tick, 50);
  window.__autoStop = () => {
    clearInterval(timer);
    releaseAll();
  };
}
