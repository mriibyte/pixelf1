import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Race } from '../src/game/race';
import { PRESETS } from '../src/track/presets';
import { DEFAULT_LIVERY, DEFAULT_SETTINGS } from '../src/types';
import type { Input } from '../src/core/input';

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

const noInput = {
  consume: () => false,
  throttle: 0,
  brake: 0,
  steer: 0,
  ers: false,
  handbrake: false,
} as unknown as Input;

function makeQualifying(
  extra: Partial<ConstructorParameters<typeof Race>[0]> = {},
): Race {
  const race = new Race({
    trackDef: PRESETS[0],
    settings: { ...DEFAULT_SETTINGS, laps: 1 },
    livery: DEFAULT_LIVERY,
    mode: 'qualifying',
    difficulty: 'pro',
    ghostFrames: null,
    ghostTimeMs: null,
    onPlayerFinished: () => {},
    ...extra,
  });
  race.setBriefing(false);
  return race;
}

function advance(race: Race, seconds: number, input: Input = noInput): void {
  const steps = Math.ceil(seconds / 0.05);
  for (let i = 0; i < steps; i++) race.update(0.05, input);
}

function startClock(race: Race, seconds = 1): void {
  advance(race, 4.3);
  expect(race.phase).toBe('racing');
  race.setTestQualifyingDuration(seconds);
}

function placeOnTrack(race: Race, index: number, speed: number): void {
  const car = race.player;
  const n = race.path.count;
  const wrapped = ((index % n) + n) % n;
  const s = race.path.sample(wrapped);
  car.phys.pos.set(s.pos.x, s.pos.y, s.pos.z);
  const yaw = Math.atan2(s.tangent.x, s.tangent.z);
  car.phys.yaw = yaw;
  car.phys.vel.set(s.tangent.x * speed, 0, s.tangent.z * speed);
  car.phys.speed = speed;
  car.hint = wrapped;
  car.index = wrapped;
}

describe('qualifying session clock expiry', () => {
  it('finishes a stopped player when the clock expires', () => {
    const race = makeQualifying();
    try {
      startClock(race);
      advance(race, 1.2);
      expect(race.player.finished).toBe(true);
      expect(race.phase).toBe('finished');
    } finally {
      race.dispose();
    }
  });

  it('finishes a player sitting in the pit lane when the clock expires', () => {
    const race = makeQualifying();
    try {
      race.setQualifyingPitStart(true);
      startClock(race);
      advance(race, 1.2);
      expect(race.player.finished).toBe(true);
    } finally {
      race.dispose();
    }
  });

  it('lets a flying lap already in progress complete after the clock expires', () => {
    const race = makeQualifying();
    try {
      startClock(race);
      const car = race.player;
      car.crossings = 1;
      placeOnTrack(race, Math.floor(race.path.count / 2), 35);
      race.setAutopilotControls({ steer: 0, throttle: 0.4, brake: 0 });
      advance(race, 1.2);
      expect(car.finished).toBe(false);
      expect(race.phase).toBe('racing');
      // Bring the car across the line: the lap completes and the session ends.
      placeOnTrack(race, race.path.count - 2, 35);
      advance(race, 0.4);
      expect(car.finished).toBe(true);
      expect(car.lastLap).not.toBeNull();
    } finally {
      race.dispose();
    }
  });
});

describe('qualifying parked car safety', () => {
  it('keeps an idle player undamaged for the whole session', () => {
    const race = makeQualifying({ settings: { ...DEFAULT_SETTINGS, laps: 1, grid: 1 } });
    try {
      advance(race, 4.3);
      expect(race.phase).toBe('racing');
      race.setTestQualifyingDuration(8);
      for (let i = 0; i < 200; i++) {
        race.update(0.05, noInput);
        expect(race.player.damage).toBe(0);
      }
      expect(race.player.finished).toBe(true);
      expect(race.player.damage).toBe(0);
      expect(race.player.retired).toBe(false);
    } finally {
      race.dispose();
    }
  });

  it('resolves the session promptly when the player retires', () => {
    let finishedResult: string | null = null;
    const race = makeQualifying({
      onPlayerFinished: (r) => {
        finishedResult = r.mode;
      },
    });
    try {
      advance(race, 4.3);
      (race as unknown as { retire: (car: typeof race.player) => void }).retire(race.player);
      advance(race, 2.2);
      expect(finishedResult).toBe('qualifying');
    } finally {
      race.dispose();
    }
  });
});
