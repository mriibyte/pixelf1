import * as THREE from 'three';
import type { PhysicsEvents } from '../car/physics';

export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  mode = 0;
  private smoothed = new THREE.Vector3();
  private look = new THREE.Vector3();
  private fov = 70;
  private init = false;

  constructor(aspect: number) {
    this.camera = new THREE.PerspectiveCamera(70, aspect, 0.3, 1600);
    this.camera.position.set(0, 6, -12);
  }

  cycle(): number {
    this.mode = (this.mode + 1) % 4;
    return this.mode;
  }

  setAspect(a: number): void {
    this.camera.aspect = a;
    this.camera.updateProjectionMatrix();
  }

  snap(pos: THREE.Vector3, yaw: number): void {
    this.init = false;
    this.update(0.016, pos, yaw, 0, 0, null);
  }

  update(
    dt: number,
    pos: THREE.Vector3,
    yaw: number,
    speed: number,
    shakeAmount: number,
    events: PhysicsEvents | null,
  ): void {
    const fx = Math.sin(yaw);
    const fz = Math.cos(yaw);
    let shake = shakeAmount;
    if (events?.kerb) shake = Math.max(shake, 0.22);
    if (events?.offTrack) shake = Math.max(shake, 0.4);

    let desiredX = 0;
    let desiredY = 0;
    let desiredZ = 0;
    let lookX = 0;
    let lookY = 0;
    let lookZ = 0;
    let targetFov = 70;
    let rate = 7;

    if (this.mode === 0) {
      const back = 8.6 + speed * 0.026;
      const up = 3.3 + speed * 0.008;
      desiredX = pos.x - fx * back;
      desiredY = pos.y + up;
      desiredZ = pos.z - fz * back;
      lookX = pos.x + fx * (6 + speed * 0.06);
      lookY = pos.y + 1.1;
      lookZ = pos.z + fz * (6 + speed * 0.06);
      targetFov = 68 + Math.min(12, speed * 0.2);
      rate = 6.5;
    } else if (this.mode === 1) {
      desiredX = pos.x + fx * 0.35 + Math.cos(yaw) * 0;
      desiredY = pos.y + 1.16;
      desiredZ = pos.z + fz * 0.35;
      lookX = pos.x + fx * 30;
      lookY = pos.y + 1.35;
      lookZ = pos.z + fz * 30;
      targetFov = 78;
      rate = 22;
    } else if (this.mode === 2) {
      const back = 16 + speed * 0.05;
      desiredX = pos.x - fx * back;
      desiredY = pos.y + 8.2;
      desiredZ = pos.z - fz * back;
      lookX = pos.x + fx * 4;
      lookY = pos.y + 0.7;
      lookZ = pos.z + fz * 4;
      targetFov = 64 + Math.min(8, speed * 0.1);
      rate = 4.2;
    } else {
      // broadcast TV camera: high and wide, slowly following the car
      const back = 10 + speed * 0.03;
      desiredX = pos.x - fx * back;
      desiredY = pos.y + 26;
      desiredZ = pos.z - fz * back;
      lookX = pos.x + fx * 10;
      lookY = pos.y + 0.5;
      lookZ = pos.z + fz * 10;
      targetFov = 52;
      rate = 4;
    }

    if (!this.init) {
      this.smoothed.set(desiredX, desiredY, desiredZ);
      this.look.set(lookX, lookY, lookZ);
      this.init = true;
    } else {
      const k = 1 - Math.exp(-dt * rate);
      this.smoothed.x += (desiredX - this.smoothed.x) * k;
      this.smoothed.y += (desiredY - this.smoothed.y) * k;
      this.smoothed.z += (desiredZ - this.smoothed.z) * k;
      const lk = this.mode === 1 ? 1 : 1 - Math.exp(-dt * 9);
      this.look.x += (lookX - this.look.x) * lk;
      this.look.y += (lookY - this.look.y) * lk;
      this.look.z += (lookZ - this.look.z) * lk;
    }

    const jitter = shake * 0.28;
    this.camera.position.set(
      this.smoothed.x + (Math.random() - 0.5) * jitter,
      Math.max(pos.y + 0.55, this.smoothed.y + (Math.random() - 0.5) * jitter),
      this.smoothed.z + (Math.random() - 0.5) * jitter,
    );
    this.camera.lookAt(this.look);
    if (this.mode === 1) {
      this.camera.rotation.z += (Math.random() - 0.5) * shake * 0.03;
    }

    this.fov += (targetFov - this.fov) * Math.min(1, dt * 3);
    if (Math.abs(this.camera.fov - this.fov) > 0.05) {
      this.camera.fov = this.fov;
      this.camera.updateProjectionMatrix();
    }
  }
}
