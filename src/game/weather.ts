export type WeatherMode = 'dry' | 'dynamic' | 'wet';
export type WeatherCondition = 'dry' | 'drizzle' | 'rain' | 'clearing';

export interface WeatherSnapshot {
  condition: WeatherCondition;
  wetness: number;
  rainIntensity: number;
  rainChance: number;
  /** Seconds until precipitation begins; null means no rain is forecast. */
  etaSeconds: number | null;
}

export class WeatherDirector {
  private elapsed = 0;
  private readonly rainChance: number;
  private readonly rainAt: number | null;
  private readonly rainDuration: number;
  private readonly mode: WeatherMode;

  constructor(mode: WeatherMode = 'dynamic', seed = 1) {
    this.mode = mode;
    if (mode === 'dynamic') {
      let state = (Math.abs(Math.trunc(seed)) || 1) >>> 0;
      const random = (): number => {
        state += 0x6d2b79f5;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      this.rainChance = Math.round(10 + random() * 80);
      this.rainAt = this.rainChance >= 28 ? 45 + random() * 150 : null;
      this.rainDuration = 65 + random() * 115;
    } else {
      this.rainChance = mode === 'wet' ? 100 : 0;
      this.rainAt = mode === 'wet' ? 0 : null;
      this.rainDuration = 0;
    }
  }

  advance(dt: number): WeatherSnapshot {
    if (Number.isFinite(dt) && dt > 0 && this.mode !== 'dry' && this.mode !== 'wet') {
      this.elapsed += dt;
    }
    return this.snapshot();
  }

  snapshot(): WeatherSnapshot {
    if (this.mode === 'dry') {
      return { condition: 'dry', wetness: 0, rainIntensity: 0, rainChance: 0, etaSeconds: null };
    }
    if (this.mode === 'wet') {
      return { condition: 'rain', wetness: 1, rainIntensity: 0.65, rainChance: 100, etaSeconds: 0 };
    }
    if (this.rainAt === null) {
      return { condition: 'dry', wetness: 0, rainIntensity: 0, rainChance: this.rainChance, etaSeconds: null };
    }
    const end = this.rainAt + this.rainDuration;
    if (this.elapsed < this.rainAt) {
      return {
        condition: 'dry',
        wetness: 0,
        rainIntensity: 0,
        rainChance: this.rainChance,
        etaSeconds: Math.ceil(this.rainAt - this.elapsed),
      };
    }
    if (this.elapsed < end) {
      const progress = Math.min(1, (this.elapsed - this.rainAt) / 24);
      const rainIntensity = 0.25 + progress * 0.75;
      const wetness = Math.min(1, progress * 0.92);
      return {
        condition: rainIntensity < 0.58 ? 'drizzle' : 'rain',
        wetness,
        rainIntensity,
        rainChance: this.rainChance,
        etaSeconds: 0,
      };
    }
    const drying = Math.max(0, 1 - (this.elapsed - end) / 135);
    return {
      condition: drying > 0.02 ? 'clearing' : 'dry',
      wetness: drying * 0.92,
      rainIntensity: 0,
      rainChance: this.rainChance,
      etaSeconds: null,
    };
  }
}
