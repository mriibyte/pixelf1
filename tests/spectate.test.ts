import { describe, expect, it } from 'vitest';
import { cycleSpectateDriver, pickRunningSpectateDriver } from '../src/game/spectate';

const field = [
  { id: 1, name: 'A', position: 1, finished: true, retired: false },
  { id: 2, name: 'B', position: 2, finished: false, retired: false },
  { id: 3, name: 'C', position: 3, finished: false, retired: false },
  { id: 4, name: 'D', position: 4, finished: false, retired: true },
];

describe('spectator driver selection', () => {
  it('starts on the best-placed driver still racing', () => {
    expect(pickRunningSpectateDriver(field)?.id).toBe(2);
  });

  it('cycles forward and backward between selectable drivers', () => {
    expect(cycleSpectateDriver(field, 2, 1)?.id).toBe(3);
    expect(cycleSpectateDriver(field, 3, 1)?.id).toBe(1);
    expect(cycleSpectateDriver(field, 1, -1)?.id).toBe(3);
  });

  it('skips retired drivers but allows selecting a finished driver to watch their cooldown lap', () => {
    expect(cycleSpectateDriver(field, 3, 1)?.id).toBe(1);
    expect(cycleSpectateDriver(field, 1, 1)?.id).toBe(2);
  });
});
