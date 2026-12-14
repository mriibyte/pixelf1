import * as THREE from 'three';
import { PRESETS } from '../src/track/presets';
import { TrackPath } from '../src/track/path';
import { CarPhysics } from '../src/car/physics';
import { makeSurfaceResolver } from '../src/car/surface';
import { AIDriver } from '../src/game/ai';
import { buildCircuit } from '../src/track/geometry';
import { THEMES } from '../src/core/environment';

const def = PRESETS[0];
const settings: any = { width: 18, kerb: 'redwhite', laps: 3, theme: 'daylight', tyre: 'medium' };
const theme = THEMES['daylight'];
const path = new TrackPath(def.points, settings.width / 2, def.elevation, 2, def.banking);
const pit = null;
const resolver = makeSurfaceResolver(path, 'daylight', null);

console.log('track', def.name, 'count', path.count, 'spacing', path.spacing.toFixed(2), 'halfWidth', path.halfWidth);

// 5 AI cars starting spread
const cars: { phys: CarPhysics; ai: AIDriver; idx: number }[] = [];
for (let i = 0; i < 5; i++) {
  const s = path.sample(Math.floor((i / 5) * path.count));
  const phys = new CarPhysics(84 + i, 27);
  phys.reset(s.pos.clone(), Math.atan2(s.tangent.x, s.tangent.z));
  const ai = new AIDriver(0.7 + i * 0.05, i, s.lateral ?? 0);
  cars.push({ phys, ai, idx: 0 });
}

let nanFound = false;
let totalOff = 0;
let maxSlip = 0;
let stuckEvents = 0;
const dt = 1 / 120;
const totalT = 60;
let t = 0;
while (t < totalT) {
  for (const c of cars) {
    const surf = resolver.resolve(c.phys.pos, -1);
    c.idx = surf.index;
    const lat = surf.lateral;
    const w: any = {
      path, phys: c.phys, index: surf.index, lateral: lat,
      progress: surf.index / path.count,
      playerProgress: 0,
      cars: cars.map(o => ({ progress: o.phys ? 0 : 0, lateral: 0, speed: o.phys.speed })),
      grip: 1, pit: null, launch: t < 2,
      speedLimit: 1e9, noOvertake: false,
    };
    // fix cars progress properly
    w.cars = cars.filter(o => o !== c).map(o => {
      const near = path.nearest(o.phys.pos, -1);
      return { progress: near.index / path.count, lateral: near.lateral, speed: o.phys.speed };
    });
    w.progress = surf.index / path.count;
    const drive = c.ai.update(w, 'pro', dt);
    const ev = c.phys.step(drive, surf, dt);
    if (!isFinite(c.phys.speed) || !isFinite(c.phys.yaw) || !isFinite(c.phys.pos.x)) nanFound = true;
    if (ev.offTrack) totalOff++;
    maxSlip = Math.max(maxSlip, ev.slide);
    if (c.phys.speed < 1 && t > 5) stuckEvents++;
  }
  t += dt;
}
console.log('AI 5 cars 60s: nan=', nanFound, 'totalOffSteps=', totalOff, 'maxSlip=', maxSlip.toFixed(3), 'stuckLowSpeedSteps=', stuckEvents);
console.log('final speeds:', cars.map(c => c.phys.speed.toFixed(1)).join(', '));
