import * as THREE from 'three';
import type { ThemeId } from '../types';
import type { TrackPath } from '../track/path';
import { inPitWindow, type PitLane } from '../track/pit';

export interface SurfaceInfo {
  onTrack: boolean;
  onKerb: boolean;
  onGravel: boolean;
  /** true while the car is on the (drivable) pit lane concrete */
  onPitLane: boolean;
  lateral: number;
  /** Signed road bank angle; positive rises toward the path's right edge. */
  bankAngle: number;
  grip: number;
}

export interface SurfaceResolver {
  barrierOffset: number;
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
  return {
    barrierOffset: path.halfWidth + 9.2,
    resolve(pos, hint) {
      const n = path.nearest(pos, hint);
      const hw = path.halfWidth;
      const onPitLane =
        !!pit &&
        inPitWindow(pit, n.index, path.count) &&
        n.lateral > pit.inner &&
        n.lateral <= pit.outer + 1.2;
      if (onPitLane) {
        // pit concrete is drivable, not a gravel trap
        return {
          index: n.index,
          lateral: n.lateral,
          bankAngle: path.bankAngleAt(n.index),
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
      if (!onTrack) grip *= onKerb ? 0.92 : 0.55;
      return {
        index: n.index,
        lateral: n.lateral,
        bankAngle: path.bankAngleAt(n.index),
        onTrack,
        onKerb,
        onGravel,
        onPitLane: false,
        grip,
      };
    },
  };
}
