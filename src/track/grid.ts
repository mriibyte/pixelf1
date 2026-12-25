import * as THREE from 'three';
import type { TrackPath } from './path';

export interface GridSlot {
  pos: THREE.Vector3;
  yaw: number;
  index: number;
}

/** Ten staggered starting slots behind the start/finish line. */
export function gridSlots(path: TrackPath, count = 10): GridSlot[] {
  const slots: GridSlot[] = [];
  const used = new Set<number>();
  for (let k = 0; k < count; k++) {
    const row = Math.floor(k / 2);
    const col = k % 2;
    // generous rows: 11 m between cars keeps the pack from concertinaing into
    // the car in front the instant the lights go out. The second column sits
    // 3 m further back, so every slot has its own position on the grid.
    const back = 11 + row * 11 + col * 3;
    const lateral = col === 0 ? -3.2 : 3.2;
    const dist = ((path.length - back) % path.length + path.length) % path.length;
    let index = path.wrap(Math.round(dist / path.spacing));
    // Long circuits have coarser samples than the 3 m column stagger, so two
    // slots can round to the same sample. Nudge the trailing slot back until
    // every grid box has a unique sample index and progress reference.
    while (used.has(index)) index = path.wrap(index - 1);
    used.add(index);
    const s = path.sample(index);
    slots.push({
      pos: new THREE.Vector3(
        s.pos.x + s.right.x * lateral,
        s.pos.y,
        s.pos.z + s.right.z * lateral,
      ),
      yaw: Math.atan2(s.tangent.x, s.tangent.z),
      index,
    });
  }
  return slots;
}
