import { describe, expect, it } from 'vitest';
import { CarPhysics } from '../src/car/physics';
import { resolveVehicleCollision } from '../src/car/collision';

function makeCar(x: number, z: number, yaw = 0): CarPhysics {
  const car = new CarPhysics(90, 30);
  car.reset(new (requireThreeVector())(x, 0, z), yaw);
  return car;
}

function requireThreeVector(): typeof import('three').Vector3 {
  // Kept as a function so the helper remains explicit at each test site.
  return require('three').Vector3;
}

describe('vehicle-to-vehicle collision response', () => {
  it('separates side-by-side cars without injecting a large impulse when they are not closing', () => {
    const a = makeCar(0, 0);
    const b = makeCar(1.5, 0);
    a.vel.set(0, 0, 18);
    b.vel.set(0, 0, 18);
    const beforeA = a.speed;
    const beforeB = b.speed;

    const result = resolveVehicleCollision(a, b);
    expect(result.collided).toBe(true);
    expect(a.speed).toBeCloseTo(beforeA, 4);
    expect(b.speed).toBeCloseTo(beforeB, 4);
    expect(a.pos.x).toBeLessThan(b.pos.x);
  });

  it('reduces closing speed in a rear-end collision without reversing the cars', () => {
    const follower = makeCar(0, 0);
    const leader = makeCar(0, 3.5);
    follower.vel.set(0, 0, 28);
    leader.vel.set(0, 0, 0);
    const beforeClosingSpeed = follower.speed - leader.speed;

    const result = resolveVehicleCollision(follower, leader);
    expect(result.collided).toBe(true);
    expect(follower.speed - leader.speed).toBeLessThan(beforeClosingSpeed);
    expect(Number.isFinite(follower.yawRate)).toBe(true);
    expect(Number.isFinite(leader.yawRate)).toBe(true);
  });

  it('does not affect cars whose oriented hitboxes do not overlap', () => {
    const a = makeCar(0, 0);
    const b = makeCar(5, 0);
    a.vel.set(0, 0, 20);
    b.vel.set(0, 0, 20);
    const result = resolveVehicleCollision(a, b);
    expect(result.collided).toBe(false);
    expect(a.pos.x).toBe(0);
    expect(b.pos.x).toBe(5);
  });
});
