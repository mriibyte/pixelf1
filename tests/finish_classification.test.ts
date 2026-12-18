import { describe, expect, it } from 'vitest';
import { classifyFinishOrder } from '../src/game/finish';

describe('early race finalisation', () => {
  it('keeps cars still racing in the projected classification instead of marking every runner DNF', () => {
    const cars = [
      { id: 1, finished: false, retired: false, finishTime: 0, progress: 0.82, penalty: 0 },
      { id: 2, finished: true, retired: false, finishTime: 118, progress: 1, penalty: 0 },
      { id: 3, finished: false, retired: false, finishTime: 0, progress: 0.94, penalty: 0 },
    ];
    const order = classifyFinishOrder(cars, (car) => 100 + (1 - car.progress) * 100);

    expect(order.map((entry) => entry.car.id)).toEqual([3, 2, 1]);
    expect(order[0].totalTime).toBe(106);
    expect(order[1].totalTime).toBe(118);
    expect(order[2].totalTime).toBe(118);
    expect(order.every((entry) => entry.totalTime !== null)).toBe(true);
    expect(cars.filter((car) => !car.finished).every((car) => !car.retired)).toBe(true);
  });

  it('keeps genuinely retired cars classified as DNFs behind running and finished cars', () => {
    const cars = [
      { id: 1, finished: false, retired: true, finishTime: 0, progress: 0.9, penalty: 0 },
      { id: 2, finished: false, retired: false, finishTime: 0, progress: 0.7, penalty: 0 },
    ];
    const order = classifyFinishOrder(cars, () => 140);
    expect(order.map((entry) => entry.car.id)).toEqual([2, 1]);
    expect(order[1].totalTime).toBeNull();
  });
});
