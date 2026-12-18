import { describe, expect, it } from 'vitest';
import { RES_ORDER, RES_PRESETS } from '../src/core/resolutions';

describe('pixelated render resolution presets', () => {
  it('starts at 640x360 and offers higher 16:9 resolutions', () => {
    expect(RES_ORDER).toEqual(['640x360', '800x450', '960x540', '1280x720']);
    for (const name of RES_ORDER) {
      const [width, height] = RES_PRESETS[name];
      expect(width / height).toBeCloseTo(16 / 9, 5);
    }
  });

  it('removes the two ultra-chunky presets from the selectable list', () => {
    expect(RES_ORDER).not.toContain('320x180');
    expect(RES_ORDER).not.toContain('426x240');
  });

  it('keeps nearest-neighbour pixel rendering useful at the highest preset', () => {
    expect(RES_PRESETS['1280x720']).toEqual([1280, 720]);
  });
});
