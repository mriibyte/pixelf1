import type { GhostFrame } from '../core/storage';
import type { TrackPath } from '../track/path';

const REFERENCE_CORNER_G = 2.8;
const REFERENCE_BRAKING = 8.5;
const REFERENCE_MIN_SPEED = 24;
const REFERENCE_MAX_SPEED = 55;
const REFERENCE_PACE_FACTOR = 0.86;

/**
 * Build a deterministic, deliberately beatable pace lap for a first-time
 * time-trial session. Saved personal ghosts should always take precedence.
 */
export function createReferenceGhostFrames(
  path: TrackPath,
  targetTimeSeconds?: number | null,
): GhostFrame[] {
  const count = path.count;
  if (count < 2 || path.length <= 0 || path.spacing <= 0) return [];

  const speeds = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    const curvature = Math.abs(path.sample(i).curvature);
    const cornerSpeed =
      curvature > 1e-5
        ? Math.sqrt((9.81 * REFERENCE_CORNER_G) / curvature)
        : REFERENCE_MAX_SPEED;
    speeds[i] =
      Math.max(REFERENCE_MIN_SPEED, Math.min(REFERENCE_MAX_SPEED, cornerSpeed)) *
      REFERENCE_PACE_FACTOR;
  }

  // Apply a circular braking profile so the reference car slows before a
  // corner instead of changing speed abruptly at the apex.
  for (let pass = 0; pass < 2; pass++) {
    for (let i = count - 1; i >= 0; i--) {
      const next = (i + 1) % count;
      const reachable = Math.sqrt(
        speeds[next] * speeds[next] + 2 * REFERENCE_BRAKING * path.spacing,
      );
      speeds[i] = Math.min(speeds[i], reachable);
    }
  }

  const times = new Float64Array(count + 1);
  for (let i = 0; i < count; i++) {
    const next = (i + 1) % count;
    const averageSpeed = Math.max(1, (speeds[i] + speeds[next]) * 0.5);
    times[i + 1] = times[i] + path.spacing / averageSpeed;
  }

  const generatedTime = times[count];
  const scale =
    typeof targetTimeSeconds === 'number' &&
    Number.isFinite(targetTimeSeconds) &&
    targetTimeSeconds > 0
      ? targetTimeSeconds / generatedTime
      : 1;
  const stride = Math.max(1, Math.floor(count / 1600));
  const frames: GhostFrame[] = [];

  for (let i = 0; i < count; i += stride) {
    const sample = path.sample(i);
    frames.push({
      t: times[i] * scale,
      x: sample.pos.x,
      y: sample.pos.y,
      z: sample.pos.z,
      yaw: path.yawAt(i),
    });
  }

  const start = path.sample(0);
  frames.push({
    t: generatedTime * scale,
    x: start.pos.x,
    y: start.pos.y,
    z: start.pos.z,
    yaw: path.yawAt(0),
  });
  return frames;
}
