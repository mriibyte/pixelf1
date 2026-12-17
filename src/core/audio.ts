/**
 * Procedural race audio. Every sound is synthesised with WebAudio, so the
 * project stays asset-free: engine note follows gear and revs, wind and tyre
 * squeal track speed and slip, and impacts/beeps are short noise or tone
 * bursts. The context is created on the first user gesture, as browsers
 * require.
 */

import type { AudioSettings } from '../types';
import { loadAudioSettings, saveAudioSettings } from './storage';

export interface EngineState {
  speed: number;
  maxSpeed: number;
  gear: number;
  throttle: number;
  brake: number;
  boost: boolean;
  /** 0..1 how much the tyres are sliding */
  slip: number;
  offTrack: boolean;
}

const GEAR_COUNT = 8;

class RaceAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private effectsBus: GainNode | null = null;
  private oscA: OscillatorNode | null = null;
  private oscB: OscillatorNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private engineGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private tyreGain: GainNode | null = null;
  private rumbleGain: GainNode | null = null;
  private boostOsc: OscillatorNode | null = null;
  private boostGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private settings: AudioSettings = loadAudioSettings();
  private paused = false;
  private active = false;

  constructor() {
    if (typeof window === 'undefined') return;
    const unlock = (): void => {
      this.ensure();
      void this.ctx?.resume();
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
  }

  get isMuted(): boolean {
    return this.settings.muted;
  }

  get volumeSettings(): AudioSettings {
    return { ...this.settings };
  }

  private masterLevel(): number {
    if (this.settings.muted || this.paused || !this.active) return 0;
    return 0.6 * this.settings.master;
  }

  private applyVolumes(): void {
    if (!this.master) return;
    const t = this.now();
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setTargetAtTime(this.masterLevel(), t, 0.03);
    if (this.effectsBus) {
      this.effectsBus.gain.setTargetAtTime(this.settings.effects, t, 0.03);
    }
  }

  private ensure(): void {
    if (this.ctx || typeof window === 'undefined') return;
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    const ctx = new Ctor();
    this.ctx = ctx;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 4;
    comp.connect(ctx.destination);
    const master = ctx.createGain();
    master.gain.value = this.masterLevel();
    master.connect(comp);
    this.master = master;

    // one-shots (impacts, beeps, gear shift) go through their own bus
    const effectsBus = ctx.createGain();
    effectsBus.gain.value = this.settings.effects;
    effectsBus.connect(master);
    this.effectsBus = effectsBus;

    // one second of noise feeds wind, tyre squeal, rumble and impacts
    const frames = Math.floor(ctx.sampleRate);
    const buf = ctx.createBuffer(1, frames, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < frames; i++) data[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;

    const noiseSource = (): AudioBufferSourceNode => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.start();
      return src;
    };

    // ---- engine: two saws plus a sub through a moving lowpass ------------
    const engineGain = ctx.createGain();
    engineGain.gain.value = 0;
    engineGain.connect(master);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600;
    filter.Q.value = 1.2;
    filter.connect(engineGain);
    const mix = ctx.createGain();
    mix.gain.value = 0.34;
    mix.connect(filter);
    this.engineFilter = filter;
    this.engineGain = engineGain;

    this.oscA = ctx.createOscillator();
    this.oscA.type = 'sawtooth';
    this.oscB = ctx.createOscillator();
    this.oscB.type = 'sawtooth';
    this.oscB.detune.value = 14;
    this.oscSub = ctx.createOscillator();
    this.oscSub.type = 'square';
    for (const osc of [this.oscA, this.oscB, this.oscSub]) {
      osc.frequency.value = 60;
      osc.connect(mix);
      osc.start();
    }

    // ---- continuous noise layers ----------------------------------------
    const layer = (type: BiquadFilterType, freq: number, q: number): GainNode => {
      const src = noiseSource();
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = q;
      const g = ctx.createGain();
      g.gain.value = 0;
      src.connect(f);
      f.connect(g);
      g.connect(master);
      return g;
    };
    this.windGain = layer('lowpass', 700, 0.7);
    this.tyreGain = layer('bandpass', 1400, 5.5);
    this.rumbleGain = layer('lowpass', 260, 0.9);

    // ---- ERS whine -------------------------------------------------------
    this.boostGain = ctx.createGain();
    this.boostGain.gain.value = 0;
    this.boostGain.connect(master);
    this.boostOsc = ctx.createOscillator();
    this.boostOsc.type = 'triangle';
    this.boostOsc.frequency.value = 520;
    this.boostOsc.connect(this.boostGain);
    this.boostOsc.start();
  }

  private now(): number {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  /** Smoothly approach a value so the note never clicks. */
  private glide(param: AudioParam | null, value: number, time = 0.04): void {
    if (!param) return;
    param.setTargetAtTime(value, this.now(), time);
  }

  setActive(active: boolean): void {
    this.active = active;
    if (!active) {
      this.glide(this.engineGain?.gain ?? null, 0, 0.12);
      this.glide(this.windGain?.gain ?? null, 0, 0.12);
      this.glide(this.tyreGain?.gain ?? null, 0, 0.1);
      this.glide(this.rumbleGain?.gain ?? null, 0, 0.1);
      this.glide(this.boostGain?.gain ?? null, 0, 0.1);
      this.glide(this.master?.gain ?? null, 0, 0.12);
    } else {
      this.applyVolumes();
    }
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
    this.applyVolumes();
  }

  /** Update one or more volume controls and persist immediately. */
  setVolumes(patch: Partial<AudioSettings>): void {
    const next: AudioSettings = { ...this.settings };
    if (typeof patch.master === 'number') next.master = Math.min(1, Math.max(0, patch.master));
    if (typeof patch.engine === 'number') next.engine = Math.min(1, Math.max(0, patch.engine));
    if (typeof patch.environment === 'number') next.environment = Math.min(1, Math.max(0, patch.environment));
    if (typeof patch.effects === 'number') next.effects = Math.min(1, Math.max(0, patch.effects));
    if (typeof patch.muted === 'boolean') next.muted = patch.muted;
    this.settings = next;
    saveAudioSettings(next);
    this.applyVolumes();
  }

  toggleMute(): boolean {
    this.setVolumes({ muted: !this.settings.muted });
    return this.settings.muted;
  }

  /** Engine, wind, tyre and rumble levels for this frame. */
  update(s: EngineState): void {
    if (!this.ctx || !this.active || this.paused) return;
    const span = s.maxSpeed / GEAR_COUNT;
    const band = Math.min(1, Math.max(0, (s.speed - (s.gear - 1) * span) / span));
    const freq = 44 + s.gear * 6 + band * 58;
    this.glide(this.oscA?.frequency ?? null, freq, 0.03);
    this.glide(this.oscB?.frequency ?? null, freq * 1.004, 0.03);
    this.glide(this.oscSub?.frequency ?? null, freq * 0.5, 0.03);
    this.glide(this.engineFilter?.frequency ?? null, 380 + band * 900 + s.throttle * 620, 0.05);

    const load = (0.045 + s.throttle * 0.15 + band * 0.045) * this.settings.engine;
    this.glide(this.engineGain?.gain ?? null, load, 0.05);

    const speedRatio = Math.min(1, s.speed / Math.max(1, s.maxSpeed));
    const env = this.settings.environment;
    const fx = this.settings.effects;
    this.glide(this.windGain?.gain ?? null, (0.012 + speedRatio * speedRatio * 0.075) * env, 0.08);
    this.glide(this.tyreGain?.gain ?? null, Math.min(0.12, s.slip * 0.11) * fx, 0.05);
    this.glide(
      this.rumbleGain?.gain ?? null,
      s.offTrack ? (0.09 + speedRatio * 0.05) * env : 0,
      0.06,
    );
    this.glide(this.boostGain?.gain ?? null, s.boost ? 0.035 * this.settings.engine : 0, 0.06);
    if (s.boost) this.glide(this.boostOsc?.frequency ?? null, 620 + speedRatio * 500, 0.2);
  }

  /** Gear change: a short mechanical clack and a dip in the engine note. */
  shift(up: boolean): void {
    this.noiseBurst(up ? 2100 : 1500, 6, 0.09, 0.1);
    const gain = this.engineGain?.gain ?? null;
    if (gain) {
      const t = this.now();
      gain.cancelScheduledValues(t);
      gain.setValueAtTime(Math.max(0.01, gain.value * 0.4), t);
      gain.setTargetAtTime(0.16 * this.settings.engine, t + 0.02, 0.06);
    }
  }

  /** Wall or car contact, strength 0..1. */
  impact(strength: number): void {
    const k = Math.min(1, Math.max(0.15, strength));
    this.noiseBurst(220, 0.8, 0.22 + 0.18 * k, 0.12 + 0.4 * k);
    this.tone(70, 55, 0.22, 'sine', 0.12 + 0.35 * k);
  }

  countdown(go: boolean): void {
    this.tone(go ? 880 : 520, go ? 660 : 520, go ? 0.4 : 0.1, 'square', 0.12);
  }

  limiter(on: boolean): void {
    this.tone(on ? 700 : 480, on ? 700 : 480, 0.09, 'square', 0.06);
  }

  pitStop(): void {
    this.noiseBurst(1800, 3, 0.12, 0.14);
    this.tone(320, 220, 0.18, 'square', 0.07);
  }

  pitDone(): void {
    this.tone(660, 990, 0.16, 'square', 0.09);
  }

  private tone(
    from: number,
    to: number,
    duration: number,
    type: OscillatorType,
    volume: number,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.effectsBus || this.settings.muted || !this.active) return;
    const t = this.now();
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + duration);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g);
    g.connect(this.effectsBus);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  private noiseBurst(freq: number, q: number, duration: number, volume: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.effectsBus || !this.noiseBuffer || this.settings.muted || !this.active) return;
    const t = this.now();
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(volume, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    src.connect(f);
    f.connect(g);
    g.connect(this.effectsBus);
    src.start(t);
    src.stop(t + duration + 0.02);
  }
}

let instance: RaceAudio | null = null;

export function getAudio(): RaceAudio {
  if (!instance) instance = new RaceAudio();
  return instance;
}

export type { AudioSettings };
