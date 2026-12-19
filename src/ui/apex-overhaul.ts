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
  const label = badge.querySelector('span');
  if (label && label.textContent !== cameraNames[cameraMode]) label.textContent = cameraNames[cameraMode];
};
if (hud) new MutationObserver(syncBadge).observe(hud, {attributes:true, attributeFilter:['class']});
window.addEventListener('keydown', event => {
  if (event.code === 'KeyC' && !event.repeat && hud && !hud.classList.contains('hidden')) {
    cameraMode = (cameraMode + 1) % cameraNames.length;
    syncBadge();
  }
}, true);

const colors: Record<string,string> = {
  '#35e7ff':'#f0eee3', '#152b3b':'#080e0d', '#ff3d81':'#c8f36a',
  'rgba(53,231,255,0.075)':'rgba(214,229,211,0.055)',
  'rgba(53,231,255,0.12)':'rgba(242,103,69,0.16)',
  'rgba(73,172,204,0.9)':'#d9dfd1', 'rgba(230,251,255,0.92)':'rgba(200,243,106,0.92)',
  'rgba(255,61,129,0.18)':'rgba(242,103,69,0.16)', 'rgba(255,61,129,0.9)':'rgba(242,103,69,0.92)',
  'rgba(155,184,206,0.42)':'rgba(229,235,221,0.30)',
};
const ctx = CanvasRenderingContext2D.prototype;
for (const property of ['strokeStyle','fillStyle'] as const) {
  const d = Object.getOwnPropertyDescriptor(ctx, property);
  if (!d?.get || !d.set) continue;
  Object.defineProperty(ctx, property, {
    configurable:d.configurable, enumerable:d.enumerable, get:d.get,
    set(value: string | CanvasGradient | CanvasPattern) {
      d.set!.call(this, typeof value === 'string' ? colors[value] ?? value : value);
    },
  });
}