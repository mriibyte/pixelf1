import type { TrackPath } from '../track/path';

export interface MiniCar {
  x: number;
  z: number;
  yaw: number;
  color: string;
  isPlayer: boolean;
}

export class Minimap {
  private ctx: CanvasRenderingContext2D;
  private base: HTMLCanvasElement;
  private scale = 1;
  private ox = 0;
  private oy = 0;

  constructor(private canvas: HTMLCanvasElement) {
    const g = canvas.getContext('2d');
    if (!g) throw new Error('minimap 2d context unavailable');
    this.ctx = g;
    this.base = document.createElement('canvas');
    this.base.width = canvas.width;
    this.base.height = canvas.height;
  }

  setPath(path: TrackPath): void {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const b = path.bounds();
    const pad = 14;
    const spanX = Math.max(1, b.maxX - b.minX);
    const spanZ = Math.max(1, b.maxZ - b.minZ);
    this.scale = Math.min((w - pad * 2) / spanX, (h - pad * 2) / spanZ);
    this.ox = w / 2 - ((b.minX + b.maxX) / 2) * this.scale;
    this.oy = h / 2 - ((b.minZ + b.maxZ) / 2) * this.scale;

    this.base.width = w;
    this.base.height = h;
    const g = this.base.getContext('2d')!;
    g.clearRect(0, 0, w, h);
    g.lineJoin = 'round';
    g.lineCap = 'round';

    const drawLoop = (width: number, color: string) => {
      g.beginPath();
      for (let i = 0; i <= path.count; i += 2) {
        const s = path.sample(i);
        const x = s.pos.x * this.scale + this.ox;
        const y = s.pos.z * this.scale + this.oy;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.closePath();
      g.strokeStyle = color;
      g.lineWidth = width;
      g.stroke();
    };
    drawLoop(8, 'rgba(0,0,0,0.55)');
    drawLoop(5.5, '#33415a');
    drawLoop(2.4, '#88a2c2');

    // start/finish tick
    const s0 = path.sample(0);
    const x0 = s0.pos.x * this.scale + this.ox;
    const y0 = s0.pos.z * this.scale + this.oy;
    g.strokeStyle = '#ffffff';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(x0 - s0.right.x * 7, y0 - s0.right.z * 7);
    g.lineTo(x0 + s0.right.x * 7, y0 + s0.right.z * 7);
    g.stroke();

    g.fillStyle = 'rgba(255,255,255,0.5)';
    g.fillRect(x0 - 2, y0 - 2, 4, 4);
  }

  draw(cars: MiniCar[]): void {
    const w = this.canvas.width;
    const h = this.canvas.height;
    this.ctx.clearRect(0, 0, w, h);
    this.ctx.drawImage(this.base, 0, 0);
    for (const car of cars) {
      const x = car.x * this.scale + this.ox;
      const y = car.z * this.scale + this.oy;
      if (car.isPlayer) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(Math.atan2(Math.sin(car.yaw), Math.cos(car.yaw)));
        this.ctx.fillStyle = '#ffffff';
        this.ctx.beginPath();
        this.ctx.moveTo(0, -6);
        this.ctx.lineTo(4.5, 5);
        this.ctx.lineTo(-4.5, 5);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.fillStyle = '#ff3d81';
        this.ctx.beginPath();
        this.ctx.moveTo(0, -3.5);
        this.ctx.lineTo(2.8, 3);
        this.ctx.lineTo(-2.8, 3);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.restore();
      } else {
        this.ctx.fillStyle = car.color;
        this.ctx.beginPath();
        this.ctx.arc(x, y, 2.6, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.strokeStyle = 'rgba(0,0,0,0.6)';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
      }
    }
  }
}
