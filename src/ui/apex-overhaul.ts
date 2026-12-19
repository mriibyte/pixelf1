import { CameraRig } from '../game/camera';
import './apex-theme-1.css';
import './apex-theme-2.css';
import './apex-theme-3.css';
import './apex-theme-4.css';
import './apex-theme-5.css';
import './apex-labels.css';
import './apex-ui-polish.css';

const baseUpdate = CameraRig.prototype.update;
CameraRig.prototype.update = function (dt, pos, yaw, speed, shake, events) {
  const result = baseUpdate.call(this, dt, pos, yaw, speed, shake, events);
  if (this.mode === 1) {
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    this.camera.position.set(pos.x - fx * 0.12, pos.y + 1.48, pos.z - fz * 0.12);
    this.camera.lookAt(pos.x + fx * 52, pos.y + 1.02, pos.z + fz * 52);
    this.camera.fov = 86;
    this.camera.updateProjectionMatrix();
  }
  return result;
};
const oldCycle = CameraRig.prototype.cycle;
CameraRig.prototype.cycle = function () {
  const mode = oldCycle.call(this);
  (this as unknown as { init: boolean }).init = false;
  return mode;
};

const cameraNames = ['CHASE CAM', 'HELMET CAM', 'HIGH CHASE', 'BROADCAST'];
let cameraMode = 0;
const hud = document.getElementById('hud');
const syncBadge = () => {
  if (!hud || hud.classList.contains('hidden') || !hud.classList.contains('hud-root')) return;
  let badge = hud.querySelector<HTMLElement>('.hud-camera');
  if (!badge) {
    badge = document.createElement('div');
    badge.className = 'hud-camera';
    badge.innerHTML = '<i></i><span></span>';
    hud.appendChild(badge);
  }
  const label = badge.querySelector('sp¶»§q«^