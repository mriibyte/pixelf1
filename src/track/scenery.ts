export interface PointXZ {
  x: number;
  z: number;
}

function pointSegmentDistanceSq(point: PointXZ, start: PointXZ, end: PointXZ): number {
  const dx = end.x - start.x;
  const dz = end.z - start.z;
  const lengthSq = dx * dx + dz * dz;
  if (lengthSq <= 1e-9) {
    const px = point.x - start.x;
    const pz = point.z - start.z;
    return px * px + pz * pz;
  }

  const t = Math.max(
    0,
    Math.min(1, ((point.x - start.x) * dx + (point.z - start.z) * dz) / lengthSq),
  );
  const closestX = start.x + dx * t;
  const closestZ = start.z + dz * t;
  const px = point.x - closestX;
  const pz = point.z - closestZ;
  return px * px + pz * pz;
}

/**
 * True when a scenery object's footprint centre is inside the pit-lane
 * corridor plus a safety margin. Segment distance avoids gaps between the
 * discrete path samples used to build the pit road.
 */
export function isWithinPitLaneExclusionZone(
  point: PointXZ,
  centerline: readonly PointXZ[],
  laneHalfWidth: number,
  margin = 0,
): boolean {
  if (centerline.length < 2) return false;
  const radius = Math.max(0, laneHalfWidth + margin);
  const radiusSq = radius * radius;

  for (let i = 0; i < centerline.length - 1; i++) {
    if (pointSegmentDistanceSq(point, centerline[i], centerline[i + 1]) <= radiusSq) {
      return true;
    }
  }
  return false;
}
