import { describe, expect, it } from 'vitest';
import {
  estimateStintLaps,
  gridAssignment,
  isFinishComplete,
  lapAdvance,
  orderGrid,
  RULE_PRESETS,
  rulePresetId,
  stepTrackLimits,
  strategyPlan,
  type TrackLimitState,
} from '../src/game/rules';
import { CameraRig } from '../src/game/camera';
import { RaceControl, RED_SLOW_TIME, type ControlCar, type ControlContext } from '../src/game/raceControl';

describe('lap counting and finish detection', () => {
  it('detects a start/finish crossing and ignores normal forward steps', () => {
    const N = 300;
    const straight = lapAdvance(10, 11, N);
    expect(straight.signed).toBe(1);
    expect(straight.crossedLine).toBe(false);
    const wrap = lapAdvance(N - 2, 1, N);
    expect(wrap.signed).toBe(3);
    expect(wrap.crossedLine).toBe(true);
    const reverse = lapAdvance(1, N - 2, N);
    expect(reverse.signed).toBe(-3);
    expect(reverse.crossedLine).toBe(false);
  });

  it('detects both sector boundaries once per lap', () => {
    const N = 300;
    const t1 = Math.floor(N / 3);
    const t2 = Math.floor((2 * N) / 3);
    expect(lapAdvance(t1 - 1, t1, N).crossedSectors).toEqual([true, false]);
    expect(lapAdvance(t2 - 1, t2, N).crossedSectors).toEqual([false, true]);
    expect(lapAdvance(5, 6, N).crossedSectors).toEqual([false, false]);
  });

  it('counts exactly the laps when a car drives around the loop', () => {
    const N = 300;
    let index = 0;
    let crossings = 0;
    const step = 3;
    for (let i = 0; i < Math.ceil((N * 4) / step); i++) {
      const next = (index + step) % N;
      if (lapAdvance(index, next, N).crossedLine) crossings++;
      index = next;
    }
    expect(crossings).toBeGreaterThanOrEqual(4);
    expect(isFinishComplete(4, 3)).toBe(true);
    expect(isFinishComplete(3, 3)).toBe(false);
  });
});

describe('track limits and penalties', () => {
  it('penalises only leaving the road and gaining a place', () => {
    const state: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 0 };
    // go off track for 2 seconds, recording place 5
    let penalised = false;
    for (let i = 0; i < 240; i++) {
      penalised = stepTrackLimits(state, true, true, true, 30, 0.1, 5, 1 / 120);
      if (i === 0) expect(state.offProgress?.place).toBe(5);
    }
    expect(penalised).toBe(false);
    // rejoin in place 4 having moved forward: gained a place -> penalty
    penalised = stepTrackLimits(state, true, true, false, 30, 0.1005, 4, 1 / 120);
    expect(penalised).toBe(true);
    expect(state.offProgress).toBeNull();
  });

  it('does not penalise when no place was gained or rules are off', () => {
    const state: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 0 };
    for (let i = 0; i < 240; i++) stepTrackLimits(state, true, true, true, 30, 0.1, 5, 1 / 120);
    expect(stepTrackLimits(state, true, true, false, 30, 0.1005, 5, 1 / 120)).toBe(false);

    const offState: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 0 };
    for (let i = 0; i < 240; i++) stepTrackLimits(offState, false, true, true, 30, 0.1, 5, 1 / 120);
    expect(stepTrackLimits(offState, false, true, false, 30, 0.1005, 4, 1 / 120)).toBe(false);
    expect(offState.offProgress).toBeNull();
  });

  it('respects the cooldown between penalties', () => {
    const state: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 3 };
    for (let i = 0; i < 240; i++) stepTrackLimits(state, true, true, true, 30, 0.1, 5, 1 / 120);
    expect(stepTrackLimits(state, true, true, false, 30, 0.1005, 4, 1 / 120)).toBe(false);
    expect(state.offProgress).toBeNull();
    expect(state.offTimer).toBe(0);

    // after a penalised excursion, the cooldown blocks the next one
    const cooled: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 0 };
    for (let i = 0; i < 240; i++) stepTrackLimits(cooled, true, true, true, 30, 0.1, 5, 1 / 120);
    expect(stepTrackLimits(cooled, true, true, false, 30, 0.1005, 4, 1 / 120)).toBe(true);
    cooled.limitsCooldown = 3;
    for (let i = 0; i < 240 && cooled.limitsCooldown > 0; i++) {
      stepTrackLimits(cooled, true, true, true, 30, 0.2, 5, 1 / 120);
    }
    expect(stepTrackLimits(cooled, true, true, false, 30, 0.2005, 4, 1 / 120)).toBe(false);
  });

  it('keeps the excursion open while off-track below the speed threshold', () => {
    const state: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 0 };
    // go off at normal speed long enough to pass the 1.2 s threshold
    for (let i = 0; i < 240; i++) {
      expect(stepTrackLimits(state, true, true, true, 30, 0.1, 5, 1 / 120)).toBe(false);
    }
    expect(state.offTimer).toBeCloseTo(2, 5);
    expect(state.offProgress?.place).toBe(5);
    const timerBefore = state.offTimer;

    // slow down while still off the track: no penalty may fire yet
    for (let i = 0; i < 300; i++) {
      expect(stepTrackLimits(state, true, true, true, 2, 0.101, 4, 1 / 120)).toBe(false);
    }
    expect(state.offTimer).toBeCloseTo(timerBefore, 5);
    expect(state.offProgress?.place).toBe(5);

    // rejoining with the gained place and forward progress still penalises
    expect(stepTrackLimits(state, true, true, false, 30, 0.101, 4, 1 / 120)).toBe(true);
    expect(state.offTimer).toBe(0);
    expect(state.offProgress).toBeNull();
    expect(state.wasOffTrack).toBe(false);
  });

  it('does not penalise joining after a slow off-track moment with no advantage', () => {
    const state: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 0 };
    for (let i = 0; i < 120; i++) stepTrackLimits(state, true, true, true, 30, 0.1, 5, 1 / 120);
    // still off track at crawling speed, then rejoin in the same place
    for (let i = 0; i < 300; i++) stepTrackLimits(state, true, true, true, 1, 0.1, 5, 1 / 120);
    expect(stepTrackLimits(state, true, true, false, 5, 0.1005, 5, 1 / 120)).toBe(false);
    expect(state.offProgress).toBeNull();

    // joining slowly without gaining a place is also safe
    const noGain: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 0 };
    for (let i = 0; i < 240; i++) stepTrackLimits(noGain, true, true, true, 30, 0.1, 5, 1 / 120);
    for (let i = 0; i < 120; i++) stepTrackLimits(noGain, true, true, true, 2, 0.1, 5, 1 / 120);
    expect(stepTrackLimits(noGain, true, true, false, 5, 0.1005, 5, 1 / 120)).toBe(false);
  });

  it('resets track-limit state when racing ends or the rule is disabled', () => {
    const state: TrackLimitState = { offTimer: 0, offProgress: null, limitsCooldown: 2 };
    for (let i = 0; i < 240; i++) stepTrackLimits(state, true, true, true, 30, 0.1, 5, 1 / 120);
    expect(state.offProgress).not.toBeNull();
    expect(state.wasOffTrack).toBe(true);
    expect(stepTrackLimits(state, true, false, false, 30, 0.1005, 4, 1 / 120)).toBe(false);
    expect(state.offTimer).toBe(0);
    expect(state.offProgress).toBeNull();
    expect(state.wasOffTrack).toBe(false);
    expect(state.limitsCooldown).toBe(0);

    for (let i = 0; i < 240; i++) stepTrackLimits(state, false, true, true, 30, 0.1, 5, 1 / 120);
    expect(stepTrackLimits(state, false, true, false, 30, 0.1005, 4, 1 / 120)).toBe(false);
    expect(state.offTimer).toBe(0);
    expect(state.offProgress).toBeNull();
    expect(state.wasOffTrack).toBe(false);
  });
});

function car(overrides: Partial<ControlCar> = {}): ControlCar {
  return {
    id: 1,
    index: 100,
    speed: 50,
    progress: 0.3,
    offTrack: false,
    onTrack: true,
    inPit: false,
    retired: false,
    finished: false,
    damage: 0,
    ...overrides,
  };
}

function ctx(overrides: Partial<ControlContext> = {}): ControlContext {
  return {
    count: 300,
    lapsLeft: 5,
    racing: true,
    raceTime: 30,
    spacing: 5,
    queueFormed: true,
    ...overrides,
  };
}

function advance(control: RaceControl, cars: ControlCar[], context: ControlContext, seconds: number, step = 0.2): void {
  for (let t = 0; t < seconds; t += step) control.update(step, cars, context);
}

describe('yellow flags, VSC and safety car transitions', () => {
  it('waves a local yellow for a stranded car then deploys the safety car', () => {
    const control = new RaceControl();
    const cars = [car({ speed: 0 })];
    advance(control, cars, ctx(), 2.4);
    expect(control.flag).not.toBe('green');
    expect(control.zones.length).toBeGreaterThan(0);
    expect(control.flag === 'yellow' || control.flag === 'double-yellow').toBe(true);
    advance(control, cars, ctx(), 12);
    const events = control.takeEvents();
    expect(events.some((e) => typeof e === 'object' && e.kind === 'sc-deploy')).toBe(true);
    expect(control.scPhase === 'deploying' || control.scPhase === 'leading').toBe(true);
  });

  it('runs the full safety car cycle to green', () => {
    const control = new RaceControl();
    const cars = [car({ speed: 0 })];
    advance(control, cars, ctx(), 12);
    control.takeEvents();
    control.markLeading();
    // hazard cleared: car moves away
    cars[0] = car({ speed: 40 });
    advance(control, cars, ctx(), 30);
    expect(control.scPhase === 'in-lap' || control.scPhase === 'ending').toBe(true);
    expect(control.takeEvents().some((e) => typeof e === 'object' && e.kind === 'sc-in')).toBe(true);
    control.scPulledIn();
    expect(control.scPhase).toBe('ending');
    control.scEnded();
    expect(control.scPhase).toBe('none');
    expect(control.flag).toBe('green');
  });

  it('uses a VSC for a beached car and ends it when the track clears', () => {
    const control = new RaceControl();
    const cars = [car({ speed: 0, offTrack: true, onTrack: false })];
    advance(control, cars, ctx(), 14);
    expect(control.vscPhase).toBe('active');
    expect(control.takeEvents().some((e) => typeof e === 'object' && e.kind === 'vsc' && e.on)).toBe(true);
    // car is recovered and drives again
    cars[0] = car({ speed: 45, offTrack: false, onTrack: true });
    advance(control, cars, ctx(), 20);
    expect(control.vscPhase).toBe('none');
    expect(control.flag).toBe('green');
  });
});

describe('red flag suspension and restart', () => {
  it('slows the field, suspends, then restarts green', () => {
    const control = new RaceControl();
    const cars = [car({ speed: 0, index: 50 })];
    let sawRed = false;
    for (let t = 0; t < 90; t += 0.2) {
      control.update(0.2, cars, ctx({ raceTime: 30 + t }));
      if (control.redPhase !== 'none') {
        sawRed = true;
        break;
      }
    }
    expect(sawRed).toBe(true);
    expect(control.flag).toBe('red');
    // field slows for RED_SLOW_TIME before the suspension
    control.update(0.2, cars, ctx({ raceTime: 130 }));
    expect(control.redSlowDone).toBe(false);
    for (let t = 0; t < RED_SLOW_TIME + 0.5; t += 0.2) {
      control.update(0.2, cars, ctx({ raceTime: 130 + t }));
    }
    expect(control.redSlowDone).toBe(true);
    control.onRedStopped();
    expect(control.suspended).toBe(true);
    expect(control.speedFactorAt(100, 300)).toBe(0);
    control.onRestarted();
    expect(control.suspended).toBe(false);
    expect(control.redPhase).toBe('none');
    expect(control.flag).toBe('green');
    expect(control.speedFactorAt(100, 300)).toBeGreaterThan(0);
  });

  it('forbids overtaking while suspended or under neutralisation', () => {
    const control = new RaceControl();
    control.onRedStopped();
    expect(control.overtakingAllowed(10, 300)).toBe(false);
    control.onRestarted();
    expect(control.overtakingAllowed(10, 300)).toBe(true);
  });
});

describe('custom grid, strategy hint and camera modes', () => {
  it('puts the player on the chosen grid slot without duplicates', () => {
    const back = gridAssignment(10, false);
    expect(back.playerSlot).toBe(9);
    expect(back.playerGrid).toBe(10);
    expect(back.aiSlots.map((s) => s.slot)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    expect(back.aiSlots.map((s) => s.grid)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);

    const pole = gridAssignment(1, false);
    expect(pole.playerSlot).toBe(0);
    expect(pole.playerGrid).toBe(1);
    expect(pole.aiSlots.some((s) => s.slot === 0)).toBe(false);
    expect(pole.aiSlots.map((s) => s.grid)).toEqual([2, 3, 4, 5, 6, 7, 8, 9, 10]);

    const mid = gridAssignment(5, false);
    const allSlots = [mid.playerSlot, ...mid.aiSlots.map((s) => s.slot)].sort((a, b) => a - b);
    expect(allSlots).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect([mid.playerGrid, ...mid.aiSlots.map((s) => s.grid)].sort((a, b) => a - b)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);

    // clamped to a valid slot
    expect(gridAssignment(0, false).playerSlot).toBe(0);
    expect(gridAssignment(99, false).playerSlot).toBe(9);
    // time trial has no AI and always starts first
    expect(gridAssignment(7, true)).toEqual({ playerSlot: 0, playerGrid: 1, aiSlots: [] });
  });

  it('builds a stop plan from the wear model', () => {
    expect(estimateStintLaps(60, 2.7)).toBe(1);
    expect(estimateStintLaps(60, 1.2)).toBe(2);
    expect(estimateStintLaps(60, 0.6)).toBe(4);

    const noStop = strategyPlan(3, 2500, 'hard', false, 0.6);
    expect(noStop.stops).toBe(0);
    expect(noStop.pitLap).toBeNull();
    expect(noStop.text).toContain('NO STOP');

    const oneStop = strategyPlan(3, 2500, 'medium', false, 1.2);
    expect(oneStop.stops).toBe(1);
    expect(oneStop.pitLap).toBe(2);
    expect(oneStop.text).toContain('1 STOP');

    const twoStops = strategyPlan(3, 2500, 'soft', false, 2.7);
    expect(twoStops.stops).toBe(2);
    expect(twoStops.pitLap).toBe(1);
    expect(twoStops.text).toContain('2 STOPS');

    const wetDry = strategyPlan(1, 2500, 'medium', true, 1.2);
    expect(wetDry.text).toContain('WRONG TYRES');
  });

  it('cycles through four camera modes', () => {
    const rig = new CameraRig(16 / 9);
    expect(rig.mode).toBe(0);
    expect([rig.cycle(), rig.cycle(), rig.cycle(), rig.cycle()]).toEqual([1, 2, 3, 0]);
  });
});

describe('rule presets and custom grid order', () => {
  it('maps rule presets to penalties and collisions', () => {
    expect(RULE_PRESETS.arcade.rules).toEqual({ penalties: false, collisions: false });
    expect(RULE_PRESETS.clean.rules).toEqual({ penalties: true, collisions: false });
    expect(RULE_PRESETS.full.rules).toEqual({ penalties: true, collisions: true });
    expect(rulePresetId({ penalties: false, collisions: false })).toBe('arcade');
    expect(rulePresetId({ penalties: true, collisions: false })).toBe('clean');
    expect(rulePresetId({ penalties: true, collisions: true })).toBe('full');
    // a mixed combination from the manual toggles matches no preset
    expect(rulePresetId({ penalties: false, collisions: true })).toBeNull();
  });

  it('orders the grid from a preferred list and appends missing drivers', () => {
    const keys = ['player', 'a', 'b', 'c'];
    expect(orderGrid(keys, ['c', 'player'])).toEqual(['c', 'player', 'a', 'b']);
    // unknown and repeated keys are ignored
    expect(orderGrid(keys, ['x', 'b', 'b', 'x'])).toEqual(['b', 'player', 'a', 'c']);
    // no preferred order keeps the original list
    expect(orderGrid(keys, null)).toEqual(keys);
    // duplicate input keys appear once
    expect(orderGrid(['a', 'a', 'b'], null)).toEqual(['a', 'b']);
  });
});
