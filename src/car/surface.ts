import * as THREE from 'three';
import type { ThemeId } from '../types';
import {
  BARRIER_WALL_GAP,
  lateralClearance,
  normalBarrierOffset,
  pitBarrierOffset,
  sideClearanceLimit,
  type TrackPath,
} from '../track/path';
import { inPitWall, inPitWindow, type PitLane } from '../track/pit';

export interface SurfaceInfo {
  onTrack: boolean;
  onKerb: boolean;
  onGravel: boolean;
  /** true while the car is on the (drivable) pit lane concrete */
  onPitLane: boolean;
  lateral: number;
  /** Signed road bank angle; positive rises toward the path's right edge. */
  bankAngle: number;
  /** world-space unit vector toward the path's right edge (x, z) */
  rightX: number;
  rightZ: number;
  grip: number;
}

export interface SurfaceResolver {
  /** Barrier offset on one side: +1 = track right, -1 = track left. */
  barrierOffsetAt(index: number, side?: number): number;
  resolve(pos: THREE.Vector3, hint: number): SurfaceInfo & { index: number };
}

/**
 * Classifies the car's position relative to the asphalt, kerbs and gravel.
 * Wet weather lowers the grip baseline.
 */
export function makeSurfaceResolver(
  path: TrackPath,
  theme: ThemeId,
  pit: PitLane | null = null,
): SurfaceResolver {
  const baseGrip = theme === 'wet' ? 0.8 : 1;
  const clearance = lateralClearance(path);
  // Pit geometry ignores a wider stretch of the same continuous road when
  // finding nearby track, so the pit barrier can sit beyond the service lane.
  const pitClearance = pit ? lateralClearance(path, 90) : clearance;
  return {
    // Match the exact per-sample offset used to build the visible guardrails.
    // The outer pit-lane barrier is deliberately moved outward to make room
    // for the service lane. Keep the collision boundary in sync with it;
    // otherwise cars hit an invisible copy of the normal track barrier before
    // they can reach their own pit box.
    barrierOffsetAt(index, side = 1) {
      const hw = path.halfWidth;
      const i = path.wrap(index);
      const dir = side < 0 ? -1 : 1;
      if (pit && dir > 0 && inPitWindow(pit, i, path.count)) {
        const sideLimit = sideClearanceLimit(
          path, pitClearance[i], i, dir, BARRIER_WALL_GAP,
        );
        return pitBarrierOffset(pitClearance[i], hw, pit.outer, sideLimit);
      }
      const sideLimit = sideClearanceLimit(
        path, clearance[i], i, dir, BARRIER_WALL_GAP,
      );
      return normalBarrierOffset(clearance[i], hw, hw + 9.2, sideLimit);
    },
    resolve(pos, hint) {
      const n = path.nearest(pos, hint);
      const hw = path.halfWidth;
      const right = path.sample(n.index).right;
      // Along the wall the lane starts behind the wall. At each open end the
      // concrete joins the circuit, so anything over the white line there is
      // already lane and the car never rolls onto grass on the way in.
      const laneInner =
        pit && inPitWall(pit, n.index, path.count) ? pit.inner : hw + 0.3;
      const onPitLane =
        !!pit &&
        inPitWindow(pit, n.index, path.count) &&
        n.lateral > laneInner &&
        n.lateral <= pit.outer + 1.2;
      if (onPitLane) {
        // pit concrete is drivable, not a gravel trap
        return {
          index: n.index,
          lateral: n.lateral,
          bankAngle: path.bankAngleAt(n.index),
          rightX: right.x,
          rightZ: right.z,
          onTrack: true,
          onKerb: false,
          onGravel: false,
          onPitLane: true,
          grip: baseGrip * 0.98,
        };
      }
      const lat = Math.abs(n.lateral);
      const onTrack = lat <= hw;
      const onKerb = lat > hw && lat <= hw + 1.7;
      const onGravel = lat > hw + 1.7 && lat <= hw + 7;
      let grip = baseGrip;
      if (!onTrack) grip *= onKerb ? 0.92 : 0.64;
      return {
        index: n.index,
        lateral: n.lateral,
        bankAngle: path.bankAngleAt(n.index),
        rightX: right.x,
        rightZ: right.z,
        onTrack,
        onKerb,
        onGravel,
        onPitLane: false,
        grip,
      };
    },
  };
}
