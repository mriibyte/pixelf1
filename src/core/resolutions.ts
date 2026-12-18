import type { ResId } from '../types';

/**
 * All selectable modes preserve the 16:9 viewport and nearest-neighbour
 * filtering. 640x360 is the retro floor; larger buffers remain pixelated
 * when upscaled, but make HUD-adjacent track details much easier to read.
 */
export const RES_PRESETS: Record<ResId, readonly [number, number]> = {
  '640x360': [640, 360],
  '800x450': [800, 450],
  '960x540': [960, 540],
  '1280x720': [1280, 720],
};

export const RES_ORDER: ResId[] = [
  '640x360',
  '800x450',
  '960x540',
  '1280x720',
];
