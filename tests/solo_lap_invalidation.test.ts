import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { Race } from '../src/game/race';
import { PRESETS } from '../src/track/presets';
import { DEFAULT_LIVERY, DEFAULT_SETTINGS } from '../src/types';
import type { Input } from '../src/core/input';
import { installLocalStorage } from './helpers';

function installCanvasStub(): void {
  const context = () =>
    new Proxy(
      {},
      {
        get(_target, prop) {
          if (prop === 'measureText') return () => ({ width: 0 });
          if (prop === 'createLinearGradient' || prop === 'createRadialGradient') {
            return () => ({ addColorStop() {} });
          }
          if (prop === 'getImageData') return () => ({ data: new Uint8ClampedArray(4) });
          if (prop === 'canvas') return undefined;
          return () => undefined;
        },
        set() {
          return true;
        },
      },
    ) as unknown as CanvasRenderingContext2D;
  const canvas = () => ({ width: 0, height: 0, style: {}, getContext: () => context() });
  vi.stubGlobal('document', {
    createElement: (tag: string) => (tag === 'canvas' ? canvas() : { style: {} }),
  });
}

beforeAll(() => installCanvasStub());
afterAll(() => vi.unstubAllGlobals());
beforeEach(() => installLocalStorage());

const noInput = {
  consume: () => false,
  throttle: 0,
  brake: 0,
  steer: 0,
  ers: false,
  handbrake: false,
} as unknown as Input;

function makeSolo(mode: 'time' | 'qualifying'): Race {
  const race = new Race({
    trackDef: PRESETS[0],
    settings: { ...DEFAULT_SETTINGS, laps: 1 },
    livery: DEFAULT_LIVERY,
    mode,
    difficulty: 'pro',
    ghostFrames: null,
    ghostTimeMs: null,
    onPlayerFinished: () => {},
  });
  race.setBriefing(false);
  return race;
}

function advance(race: Race, seconds: number, input: Input = noInput): void {
  const steps = Math.ceil(seconds / 0.05);
  for (let i = 0; i < steps; i++) race.update(0.05, input);
}

function place(race: Race, index: number, lateral: number, speed: number): void {
  const car = race.player;
  const n = race.path.count;
  const s = race.path.sample(((index % n) + n) % n);
  car.phys.pos.set(
    s.pos.x + s.right.x * lateral,
    s.pos.y,
    s.pos.z + s.right.z * lateral,
  );
  car.phys.yaw = Math.atan2(s.tangent.x, s.tangent.z);
  car.phys.vel.set(s.tangent.x * speed, 0, s.tangent.z * speed);
  car.phys.speed = speed;
  car.hint = race.path.wrap(index);
  car.index = car.hint;
}

function crossLine(race: Race): void {
  const car = race.player;
  car.crossings = 1;
  car.lapStart = 0;
  place(race, race.path.count - 2, 0, 35);
  race.setAutopilotControls({ steer: 0, throttle: 0.3, brake: 0 });
  advance(race, 0.4);
}

describe('solo lap invalidation', () => {
  it('invalidates an off-track lap in time trial and shows LAP INVALID', () => {
    const race = makeSolo('time');
    try {
      advance(race, 4.3);
      expect(race.phase).toBe('racing');
      race.player.crossings = 1;
      place(race, Math.floor(race.path.count / 2), race.path.halfWidth + 3, 25);
      race.setAutopilotControls({ steer: 0, throttle: 0.2, brake: 0 });
      advance(race, 0.3);
      expect(race.player.lapInvalid).toBe(true);
      expect(race.getHudState().message).toContain('LAP INVALID');
      crossLine(race);
      expect(race.player.lastLap).toBeNull();
      expect(race.player.bestLap).toBeNull();
    } finally {
      race.dispose();
    }
  });

  it('invalidates a manually reset lap in qualifying', () => {
    const race = makeSolo('qualifying');
    try {
      advance(race, 4.3);
      race.player.crossings = 1;
      place(race, Math.floor(race.path.count / 2), 0, 30);
      (race as unknown as { resetPlayer: () => void }).resetPlayer();
      expect(race.player.lapInvalid).toBe(true);
      expect(race.getHudState().message).toContain('LAP INVALID');
      crossLine(race);
      expect(race.player.bestLap).toBeNull();
    } finally {
      race.dispose();
    }
  });

  it('does not invalidate a lap for driving through the pit lane', () => {
    const race = makeSolo('time');
    try {
      advance(race, 4.3);
      race.player.crossings = 1;
      place(race, Math.floor(race.path.count / 2), 0, 25);
      race.setAutopilotControls({ steer: 0, throttle: 0.2, brake: 0 });
      advance(race, 0.3);
      expect(race.player.lapInvalid).toBe(false);
      expect(race.player.offTrack).toBe(false);
    } finally {
      race.dispose();
    }
  });
});
