import { describe, expect, it } from 'vitest';
import { WeatherDirector } from '../src/game/weather';

describe('dynamic race weather', () => {
  it('keeps a dry session dry with no rain forecast', () => {
    const weather = new WeatherDirector('dry', 42);
    expect(weather.snapshot().condition).toBe('dry');
    expect(weather.snapshot().rainChance).toBe(0);
    expect(weather.advance(600).wetness).toBe(0);
  });
  it('starts forced-wet sessions with wet tyres conditions immediately', () => {
    const weather = new WeatherDirector('wet', 42);
    expect(weather.snapshot().wetness).toBe(1);
    expect(weather.snapshot().condition).toBe('rain');
  });
  it('produces a repeatable forecast for the same session seed', () => {
    const a = new WeatherDirector('dynamic', 2026).snapshot();
    const b = new WeatherDirector('dynamic', 2026).snapshot();
    expect(a.rainChance).toBe(b.rainChance);
    expect(a.etaSeconds).toBe(b.etaSeconds);
  });
  it('announces incoming rain, then ramps rain and track wetness up', () => {
    const weather = new WeatherDirector('dynamic', 1);
    const initial = weather.snapshot();
    expect(initial.rainChance).toBeGreaterThan(0);
    expect(initial.etaSeconds).not.toBeNull();
    const beforeRain = weather.advance(Math.max(0, (initial.etaSeconds ?? 0) - 1));
    expect(beforeRain.wetness).toBe(0);
    const arriving = weather.advance(30);
    expect(arriving.rainIntensity).toBeGreaterThan(0);
    expect(arriving.wetness).toBeGreaterThan(0);
  });
  it('clears after the shower and leaves a drying track', () => {
    const weather = new WeatherDirector('dynamic', 1);
    weather.advance(500);
    const clearing = weather.advance(150);
    expect(['clearing', 'dry']).toContain(clearing.condition);
    expect(clearing.wetness).toBeLessThan(1);
  });
});
