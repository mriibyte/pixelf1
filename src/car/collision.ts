import type { CarPhysics } from './physics';

interface Axis {
  x: number;
  z: number;
}

interface Contact {
  normal: Axis;
  penetration: number;
  pointX: number;
  pointZ: number;
}

export interface VehicleCollisionResult {
  collided: boolean;
  penetration: number;
  closingSpeed: number;
}

function axesFor(car: CarPhysics): { forward: Axis; right: Axis } {
  const forward = { x: Math.sin(car.yaw), z: Math.cos(car.yaw) };
  return { forward, right: { x: forward.z, z: -forward.x } };
}

function projectRadius(axis: Axis, forward: Axis, right: Axis, halfLength: number, halfWidth: number): number {
  return halfLength * Math.abs(axis.x * forward.x + axis.z * forward.z) +
    halfWidth * Math.abs(axis.x * right.x + axis.z * right.z);
}

function supportPoint(
  car: CarPhysics,
  forward: Axis,
  right: Axis,
  direction: Axis,
  halfLength: number,
  halfWidth: number,
): Axis {
  const along = direction.x * forward.x + direction.z * forward.z;
  const across = direction.x * right.x + direction.z * right.z;
  // A face-on contact should use the middle of that face, not an arbitrary
  // corner. Choosing +1 for a zero projection added fake torque to side hits.
  const alongSign = Math.abs(along) < 1e-6 ? 0 : Math.sign(along);
  const acrossSign = Math.abs(across) < 1e-6 ? 0 : Math.sign(across);
  return {
    x: car.pos.x + forward.x * alongSign * halfLength +
      right.x * acrossSign * halfWidth,
    z: car.pos.z + forward.z * alongSign * halfLength +
      right.z * acrossSign * halfWidth,
  };
}

function findContact(
  a: CarPhysics,
  b: CarPhysics,
  halfLength: number,
  halfWidth: number,
): Contact | null {
  const aa = axesFor(a);
  const bb = axesFor(b);
  const dx = b.pos.x - a.pos.x;
  const dz = b.pos.z - a.pos.z;
  let bestOverlap = Number.POSITIVE_INFINITY;
  let bestNormal: Axis | null = null;

  for (const axis of [aa.forward, aa.right, bb.forward, bb.right]) {
    const distance = dx * axis.x + dz * axis.z;
    const radiusA = projectRadius(axis, aa.forward, aa.right, halfLength, halfWidth);
    const radiusB = projectRadius(axis, bb.forward, bb.right, halfLength, halfWidth);
    const overlap = radiusA + radiusB - Math.abs(distance);
    if (overlap <= 0) return null;
    if (overlap < bestOverlap) {
      const sign = distance === 0 ? 1 : Math.sign(distance);
      bestOverlap = overlap;
      bestNormal = { x: axis.x * sign, z: axis.z * sign };
    }
  }

  if (!bestNormal) return null;
  const pointA = supportPoint(a, aa.forward, aa.right, bestNormal, halfLength, halfWidth);
  const pointB = supportPoint(
    b,
    bb.forward,
    bb.right,
    { x: -bestNormal.x, z: -bestNormal.z },
    halfLength,
    halfWidth,
  );
  return {
    normal: bestNormal,
    penetration: bestOverlap,
    pointX: (pointA.x + pointB.x) * 0.5,
    pointZ: (pointA.z + pointB.z) * 0.5,
  };
}

/**
 * Resolves one pair of F1-sized oriented boxes. Positional correction prevents
 * overlap; a low-restitution normal impulse and capped lateral friction keep
 * contact stable without the large bounce of the previous circle-pair solver.
 */
export function resolveVehicleCollision(
  a: CarPhysics,
  b: CarPhysics,
  halfLength = 2.1,
  halfWidth = 0.95,
): VehicleCollisionResult {
  const contact = findContact(a, b, halfLength, halfWidth);
  if (!contact) return { collided: false, penetration: 0, closingSpeed: 0 };

  const { normal, penetration } = contact;
  const correction = Math.max(0, penetration - 0.025) * 0.52;
  a.pos.x -= normal.x * correction;
  a.pos.z -= normal.z * correction;
  b.pos.x += normal.x * correction;
  b.pos.z += normal.z * correction;

  const relativeX = b.vel.x - a.vel.x;
  const relativeZ = b.vel.z - a.vel.z;
  const normalVelocity = relativeX * normal.x + relativeZ * normal.z;
  const closingSpeed = Math.max(0, -normalVelocity);

  if (normalVelocity >= 0) {
    return { collided: true, penetration, closingSpeed: 0 };
  }

  const restitution = closingSpeed < 5 ? 0.025 : 0.07;
  const normalImpulse = ((1 + restitution) * closingSpeed) / 2;
  const tangentVelocityX = relativeX - normal.x * normalVelocity;
  const tangentVelocityZ = relativeZ - normal.z * normalVelocity;
  const tangentLength = Math.hypot(tangentVelocityX, tangentVelocityZ);
  const tangent = tangentLength > 1e-6
    ? { x: tangentVelocityX / tangentLength, z: tangentVelocityZ / tangentLength }
    : { x: -normal.z, z: normal.x };
  const tangentImpulse = tangentLength > 1e-6
    ? Math.max(-normalImpulse * 0.18, Math.min(normalImpulse * 0.18, -tangentLength / 2))
    : 0;
  const impulseX = normal.x * normalImpulse + tangent.x * tangentImpulse;
  const impulseZ = normal.z * normalImpulse + tangent.z * tangentImpulse;
  const armAX = (contact.pointX - a.pos.x) * 0.24;
  const armAZ = (contact.pointZ - a.pos.z) * 0.24;
  const armBX = (contact.pointX - b.pos.x) * 0.24;
  const armBZ = (contact.pointZ - b.pos.z) * 0.24;

  a.applyImpulse(-impulseX, -impulseZ, armAX, armAZ);
  b.applyImpulse(impulseX, impulseZ, armBX, armBZ);

  const damage = Math.max(0, closingSpeed - 6) ** 2 / 5200;
  a.addDamage(damage);
  b.addDamage(damage);
  return { collided: true, penetration, closingSpeed };
}
