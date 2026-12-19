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
// Track Studio canvas: preserve a 16:10 work area and render the path as a
// layered circuit ribbon instead of the old single neon stroke.
const nativeCanvasStroke = CanvasRenderingContext2D.prototype.stroke as (this: CanvasRenderingContext2D, path?: Path2D) => void;
CanvasRenderingContext2D.prototype.stroke = function (path?: Path2D): void {
  const draw = () => path ? nativeCanvasStroke.call(this, path) : nativeCanvasStroke.call(this);
  const style = this.strokeStyle;
  const width = this.lineWidth;
  const isRoad = style === '#d9dfd1' && width >= 6;
  if (!isRoad) return draw();

  const dash = this.getLineDash();
  const dashOffset = this.lineDashOffset;
  const stroke = (color: string, lineWidth: number, lineDash: number[] = [], offset = 0) => {
    this.strokeStyle = color;
    this.lineWidth = lineWidth;
    this.setLineDash(lineDash);
    this.lineDashOffset = offset;
    draw();
  };
  stroke('rgba(0,0,0,.72)', width + 30);
  stroke('#a9b2a7', width + 22);
  stroke('#c94b43', width + 16, [18, 18]);
  stroke('#e5e6d9', width + 16, [18, 18], 18);
  stroke('#353c3a', width + 10);
  stroke('#59625c', width + 4);
  stroke('#353c3a', width);
  stroke('rgba(236,239,226,.92)', 2.2);
  stroke('rgba(236,239,226,.38)', 1.2, [5, 13]);
  this.strokeStyle = style;
  this.lineWidth = width;
  this.setLineDash(dash);
  this.lineDashOffset = dashOffset;
};
