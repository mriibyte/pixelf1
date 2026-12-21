import type { EditorDoc, DocStats } from './document';
import {
  cloneDoc,
  defaultPitConfig,
  makeKerbSection,
  setStartOffset,
  spanLength,
} from './document';
import {
  boundsOfSamples,
  insertNodeOnCurve,
  nearestNode,
  nearestOnSamples,
  nodeHandles,
  nodesFromStroke,
  sampleAtDistance,
  setNodeHandle,
  splineLength,
  wrapDist,
  type NearestHit,
} from '../track/spline';
import { KERB_STYLE_COLORS, OBJECT_COLORS } from './editorColors';

export type Tool2D = 'select' | 'freehand' | 'pen' | 'insert' | 'kerb' | 'start' | 'pit';

export interface View2DCallbacks {
  getDoc(): EditorDoc;
  getStats(): DocStats;
  getSelected(): string | null;
  getSnap(): { enabled: boolean; size: number };
  is3D(): boolean;
  beginEdit(): void;
  commitEdit(): void;
  cancelEdit(): void;
  select(key: string | null): void;
  requestRefresh(): void;
  toolChanged(tool: Tool2D): void;
  status(text: string): void;
}

interface Pt2 {
  x: number;
  z: number;
}

interface ScreenPt {
  x: number;
  y: number;
}

type Drag =
  | { kind: 'pan'; sx: number; sy: number; cx: number; cz: number }
  | { kind: 'node'; index: number; ox: number; oz: number }
  | { kind: 'handle'; index: number; which: 'in' | 'out'; broken: boolean }
  | { kind: 'start' }
  | { kind: 'pit'; which: 'entry' | 'exit' }
  | { kind: 'span'; objId: string; which: 'from' | 'to' }
  | { kind: 'kerb'; startDist: number; endDist: number }
  | { kind: 'freehand'; stroke: Pt2[] }
  | null;

export class View2D {
  readonly canvas: HTMLCanvasElement;
  private g: CanvasRenderingContext2D;
  private cb: View2DCallbacks;
  private w = 800;
  private h = 600;
  private scale = 1.4; // pixels per metre
  private cx = 0;
  private cz = 0;
  private dpr = 1;
  private dirty = false;
  private raf = 0;
  private drag: Drag = null;
  private pitStage: 0 | 1 = 0;
  private spaceDown = false;
  private hover: Pt2 | null = null;
  tool: Tool2D = 'select';

  constructor(canvas: HTMLCanvasElement, cb: View2DCallbacks) {
    this.canvas = canvas;
    this.cb = cb;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas not available');
    this.g = ctx;
    this.canvas.tabIndex = 0;
    this.bind();
    this.resize();
    this.fit();
  }

  setTool(tool: Tool2D): void {
    this.tool = tool;
    this.drag = null;
    this.pitStage = 0;
    this.cb.toolChanged(tool);
    this.canvas.style.cursor = tool === 'select' ? 'default' : 'crosshair';
    this.requestRender();
  }

  resize(): void {
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    if (!rect || rect.width < 2 || rect.height < 2) return;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.w = rect.width;
    this.h = rect.height;
    this.canvas.width = Math.round(this.w * this.dpr);
    this.canvas.height = Math.round(this.h * this.dpr);
    this.g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.requestRender();
  }

  /** Fit the whole circuit into the viewport. */
  fit(): void {
    const stats = this.cb.getStats();
    const doc = this.cb.getDoc();
    if (!stats.samples.length) return;
    const b = boundsOfSamples(stats.samples);
    let minX = b.minX;
    let maxX = b.maxX;
    let minZ = b.minZ;
    let maxZ = b.maxZ;
    for (const o of doc.objects) {
      if (o.span) continue;
      minX = Math.min(minX, o.x - o.width);
      maxX = Math.max(maxX, o.x + o.width);
      minZ = Math.min(minZ, o.z - o.length);
      maxZ = Math.max(maxZ, o.z + o.length);
    }
    const margin = Math.max(doc.width + 12, 26);
    minX -= margin;
    maxX += margin;
    minZ -= margin;
    maxZ += margin;
    this.cx = (minX + maxX) / 2;
    this.cz = (minZ + maxZ) / 2;
    const bw = Math.max(10, maxX - minX);
    const bh = Math.max(10, maxZ - minZ);
    this.scale = Math.max(0.05, Math.min(20, Math.min(this.w / bw, this.h / bh) * 0.9));
    this.requestRender();
  }

  zoomBy(factor: number, px?: number, py?: number): void {
    const before = px !== undefined && py !== undefined ? this.toWorld(px, py) : null;
    this.scale = Math.max(0.08, Math.min(30, this.scale * factor));
    if (before && px !== undefined && py !== undefined) {
      const after = this.toWorld(px, py);
      this.cx += before.x - after.x;
      this.cz += before.z - after.z;
    }
    this.requestRender();
  }

  private toWorld(px: number, py: number): Pt2 {
    return {
      x: this.cx + (px - this.w / 2) / this.scale,
      z: this.cz + (py - this.h / 2) / this.scale,
    };
  }

  private toScreen(x: number, z: number): ScreenPt {
    return {
      x: this.w / 2 + (x - this.cx) * this.scale,
      y: this.h / 2 + (z - this.cz) * this.scale,
    };
  }

  private snap(p: Pt2, enabled = true): Pt2 {
    const snap = this.cb.getSnap();
    if (!enabled || !snap.enabled) return p;
    const s = Math.max(1, snap.size);
    return { x: Math.round(p.x / s) * s, z: Math.round(p.z / s) * s };
  }

  requestRender(): void {
    if (this.dirty) return;
    this.dirty = true;
    this.raf = requestAnimationFrame(() => {
      this.dirty = false;
      if (!this.cb.is3D()) this.render();
    });
  }

  // -------------------------------------------------------------- rendering
  render(): void {
    const g = this.g;
    const doc = this.cb.getDoc();
    const stats = this.cb.getStats();
    const selected = this.cb.getSelected();
    const w = this.w;
    const h = this.h;
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#080d0c';
    g.fillRect(0, 0, w, h);
    this.drawGrid();
    if (!stats.samples.length) {
      this.drawCenteredHint('Draw a loop to start.');
      return;
    }
    const samples = stats.samples;
    const hw = doc.width / 2;
    const N = samples.length;

    // ---- pit lane ----
    this.drawPit(doc, stats);
    // ---- road ribbon ----
    const rightAt = (i: number) => ({ x: -samples[i].tz, z: samples[i].tx });
    g.beginPath();
    for (let i = 0; i < N; i++) {
      const s = samples[i];
      const r = rightAt(i);
      const p = this.toScreen(s.x - r.x * hw, s.z - r.z * hw);
      if (i === 0) g.moveTo(p.x, p.y);
      else g.lineTo(p.x, p.y);
    }
    for (let i = N - 1; i >= 0; i--) {
      const s = samples[i];
      const r = rightAt(i);
      const p = this.toScreen(s.x + r.x * hw, s.z + r.z * hw);
      g.lineTo(p.x, p.y);
    }
    g.closePath();
    g.fillStyle = '#2a332f';
    g.fill();
    g.lineWidth = 1.5;
    g.strokeStyle = '#f3f0e8';
    g.stroke();

    // centre line
    g.beginPath();
    for (let i = 0; i <= N; i++) {
      const s = samples[i % N];
      const p = this.toScreen(s.x, s.z);
      if (i === 0) g.moveTo(p.x, p.y);
      else g.lineTo(p.x, p.y);
    }
    g.strokeStyle = 'rgba(220,234,221,0.28)';
    g.lineWidth = 1;
    g.setLineDash([5, 7]);
    g.stroke();
    g.setLineDash([]);

    // ---- kerbs ----
    for (const sec of doc.kerbs) {
      this.drawKerbSection(doc, stats, sec, selected === `kerb:${sec.id}`);
    }
    if (this.drag?.kind === 'kerb') this.drawKerbPreview(doc, stats, this.drag);

    // ---- start/finish ----
    this.drawStartLine(doc, stats, selected === 'start');

    // ---- objects ----
    for (const obj of doc.objects) {
      this.drawObject2D(doc, stats, obj, selected === `obj:${obj.id}`);
    }

    // ---- control points & handles ----
    const nodeSel = selected?.startsWith('node:') ? Number(selected.slice(5)) : -1;
    for (let i = 0; i < doc.nodes.length; i++) {
      const n = doc.nodes[i];
      const p = this.toScreen(n.x, n.z);
      const active = i === nodeSel;
      g.beginPath();
      g.arc(p.x, p.y, active ? 6.5 : 4.5, 0, Math.PI * 2);
      g.fillStyle = active ? '#c8f36a' : '#f0eee3';
      g.fill();
      g.lineWidth = 1.5;
      g.strokeStyle = '#0a1110';
      g.stroke();
    }
    if (nodeSel >= 0 && doc.nodes[nodeSel]) {
      this.drawNodeHandles(doc, nodeSel);
    }

    // in-progress freehand stroke
    if (this.drag?.kind === 'freehand' && this.drag.stroke.length > 1) {
      g.beginPath();
      this.drag.stroke.forEach((p, i) => {
        const q = this.toScreen(p.x, p.z);
        if (i === 0) g.moveTo(q.x, q.y);
        else g.lineTo(q.x, q.y);
      });
      g.strokeStyle = '#c8f36a';
      g.lineWidth = 3;
      g.stroke();
    }

    // pit entry/exit labels
    this.drawPitMarkers(doc, stats, selected);
    // mode hint bottom-left
    this.drawHint(doc, stats);
  }

  private drawGrid(): void {
    const g = this.g;
    const base = 10;
    let step = base;
    while (step * this.scale < 16) step *= 5;
    const left = this.cx - this.w / 2 / this.scale;
    const right = this.cx + this.w / 2 / this.scale;
    const top = this.cz - this.h / 2 / this.scale;
    const bottom = this.cz + this.h / 2 / this.scale;
    g.lineWidth = 1;
    for (let x = Math.floor(left / step) * step; x <= right; x += step) {
      const p = this.toScreen(x, 0);
      const major = Math.round(x / (step * 5)) * (step * 5) === x;
      g.strokeStyle = major ? 'rgba(220,234,221,0.14)' : 'rgba(220,234,221,0.06)';
      g.beginPath();
      g.moveTo(Math.round(p.x) + 0.5, 0);
      g.lineTo(Math.round(p.x) + 0.5, this.h);
      g.stroke();
    }
    for (let z = Math.floor(top / step) * step; z <= bottom; z += step) {
      const p = this.toScreen(0, z);
      const major = Math.round(z / (step * 5)) * (step * 5) === z;
      g.strokeStyle = major ? 'rgba(220,234,221,0.14)' : 'rgba(220,234,221,0.06)';
      g.beginPath();
      g.moveTo(0, Math.round(p.y) + 0.5);
      g.lineTo(this.w, Math.round(p.y) + 0.5);
      g.stroke();
    }
    // origin axes
    const o = this.toScreen(0, 0);
    g.strokeStyle = 'rgba(200,243,106,0.35)';
    g.beginPath();
    g.moveTo(o.x, 0);
    g.lineTo(o.x, this.h);
    g.stroke();
    g.strokeStyle = 'rgba(200,243,106,0.35)';
    g.beginPath();
    g.moveTo(0, o.y);
    g.lineTo(this.w, o.y);
    g.stroke();
  }

  private pathPoint(samples: { x: number; z: number; tx: number; tz: number }[], idx: number, off: number): Pt2 {
    const s = samples[idx % samples.length];
    return { x: s.x - s.tz * off, z: s.z + s.tx * off };
  }

  private strokeRibbon(
    pts: Pt2[],
    halfWidth: number,
    fill: string,
    stroke?: string,
  ): void {
    const g = this.g;
    if (pts.length < 2) return;
    // approximate offset ribbon using perpendiculars
    const left: Pt2[] = [];
    const right: Pt2[] = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const l = Math.hypot(dx, dz) || 1;
      const nx = -dz / l;
      const nz = dx / l;
      left.push({ x: pts[i].x + nx * halfWidth, z: pts[i].z + nz * halfWidth });
      right.push({ x: pts[i].x - nx * halfWidth, z: pts[i].z - nz * halfWidth });
    }
    g.beginPath();
    left.forEach((p, i) => {
      const q = this.toScreen(p.x, p.z);
      if (i === 0) g.moveTo(q.x, q.y);
      else g.lineTo(q.x, q.y);
    });
    for (let i = right.length - 1; i >= 0; i--) {
      const q = this.toScreen(right[i].x, right[i].z);
      g.lineTo(q.x, q.y);
    }
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = 1;
      g.stroke();
    }
  }

  private drawPit(doc: EditorDoc, stats: DocStats): void {
    const g = this.g;
    const samples = stats.samples;
    if (!samples.length) return;
    const hw = doc.width / 2;
    const total = stats.length;
    const inner = doc.pit.inner ?? hw + 2.2;
    const outer = Math.max(inner + 1, doc.pit.outer);
    const entry = wrapDist(doc.pit.entry, total);
    const exit = wrapDist(doc.pit.exit, total);
    let span = exit - entry;
    if (span <= 0) span += total;
    const step = Math.max(stats.spacing, span / 140);
    const innerPts: Pt2[] = [];
    const outerPts: Pt2[] = [];
    for (let d = 0; d <= span + 1e-6; d += step) {
      const s = sampleAtDistance(samples, entry + d);
      if (!s) continue;
      const rx = -s.tz;
      const rz = s.tx;
      innerPts.push({ x: s.x + rx * inner, z: s.z + rz * inner });
      outerPts.push({ x: s.x + rx * outer, z: s.z + rz * outer });
    }
    if (innerPts.length >= 2) {
      g.beginPath();
      innerPts.forEach((p, i) => {
        const q = this.toScreen(p.x, p.z);
        if (i === 0) g.moveTo(q.x, q.y);
        else g.lineTo(q.x, q.y);
      });
      for (let i = outerPts.length - 1; i >= 0; i--) {
        const q = this.toScreen(outerPts[i].x, outerPts[i].z);
        g.lineTo(q.x, q.y);
      }
      g.closePath();
      g.fillStyle = 'rgba(152,165,155,0.35)';
      g.fill();
      g.strokeStyle = 'rgba(220,234,221,0.5)';
      g.lineWidth = 1;
      g.stroke();
      // wall line along the inner edge
      g.beginPath();
      innerPts.forEach((p, i) => {
        const q = this.toScreen(p.x, p.z);
        if (i === 0) g.moveTo(q.x, q.y);
        else g.lineTo(q.x, q.y);
      });
      g.strokeStyle = '#d6d3ca';
      g.lineWidth = 2;
      g.stroke();
    }
  }

  private drawPitMarkers(doc: EditorDoc, stats: DocStats, selected: string | null): void {
    const g = this.g;
    const hw = doc.width / 2;
    const inner = doc.pit.inner ?? hw + 2.2;
    const outer = Math.max(inner + 1, doc.pit.outer);
    const mid = (inner + outer) / 2;
    const total = stats.length;
    const markers: Array<{ which: 'entry' | 'exit'; d: number; color: string }> = [
      { which: 'entry', d: wrapDist(doc.pit.entry, total), color: '#f26745' },
      { which: 'exit', d: wrapDist(doc.pit.exit, total), color: '#c8f36a' },
    ];
    for (const m of markers) {
      const s = sampleAtDistance(stats.samples, m.d);
      if (!s) continue;
      const rx = -s.tz;
      const rz = s.tx;
      const x = s.x + rx * mid;
      const z = s.z + rz * mid;
      const p = this.toScreen(x, z);
      const active = selected === `pit-${m.which}`;
      g.beginPath();
      g.arc(p.x, p.y, active ? 8 : 6, 0, Math.PI * 2);
      g.fillStyle = m.color;
      g.fill();
      g.lineWidth = 2;
      g.strokeStyle = '#080d0c';
      g.stroke();
      g.fillStyle = '#080d0c';
      g.font = 'bold 9px monospace';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(m.which === 'entry' ? 'IN' : 'OUT', p.x, p.y + 0.5);
    }
  }

  private drawStartLine(doc: EditorDoc, stats: DocStats, active: boolean): void {
    const g = this.g;
    const s = sampleAtDistance(stats.samples, 0);
    if (!s) return;
    const hw = doc.width / 2;
    const rx = -s.tz;
    const rz = s.tx;
    const a = this.toScreen(s.x - rx * hw, s.z - rz * hw);
    const b = this.toScreen(s.x + rx * hw, s.z + rz * hw);
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.lineWidth = active ? 6 : 4;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.lineWidth = 2;
    g.setLineDash([4, 4]);
    g.strokeStyle = active ? '#c8f36a' : '#f0eee3';
    g.stroke();
    g.setLineDash([]);
    const mid = this.toScreen(s.x, s.z);
    g.beginPath();
    g.arc(mid.x, mid.y, active ? 7 : 5, 0, Math.PI * 2);
    g.fillStyle = '#c8f36a';
    g.fill();
    // direction arrow
    const tip = this.toScreen(s.x + s.tx * (hw + 7), s.z + s.tz * (hw + 7));
    g.beginPath();
    g.moveTo(tip.x, tip.y);
    g.lineTo(tip.x - s.tx * 9 * this.scale * 0.1 - s.tz * 5, tip.y - s.tz * 9 * this.scale * 0.1 + s.tx * 5);
    g.lineTo(tip.x - s.tx * 9 * this.scale * 0.1 + s.tz * 5, tip.y - s.tz * 9 * this.scale * 0.1 - s.tx * 5);
    g.closePath();
    g.fillStyle = '#f0eee3';
    g.fill();
  }

  private drawKerbSection(
    doc: EditorDoc,
    stats: DocStats,
    sec: EditorDoc['kerbs'][number],
    active: boolean,
  ): void {
    const g = this.g;
    const N = stats.samples.length;
    if (!N) return;
    const hw = doc.width / 2;
    const samples = stats.samples;
    let a = Math.floor((((sec.from % 1) + 1) % 1) * N) % N;
    let b = Math.floor((((sec.to % 1) + 1) % 1) * N) % N;
    let span = (b - a + N) % N;
    if (span < 1) return;
    const colors = KERB_STYLE_COLORS[sec.style];
    const sides = sec.sides === 'left' ? [-1] : sec.sides === 'right' ? [1] : [-1, 1];
    const step = Math.max(1, Math.round(4 / Math.max(0.1, stats.spacing)));
    for (const side of sides) {
      for (let k = 0; k < span; k += step) {
        const i0 = (a + k) % N;
        const i1 = (a + Math.min(span, k + step)) % N;
        const s0 = samples[i0];
        const s1 = samples[i1];
        const r0x = -s0.tz;
        const r0z = s0.tx;
        const r1x = -s1.tz;
        const r1z = s1.tx;
        const off = side * (hw + sec.width / 2);
        const p0 = this.toScreen(s0.x + r0x * off, s0.z + r0z * off);
        const p1 = this.toScreen(s1.x + r1x * off, s1.z + r1z * off);
        g.beginPath();
        g.moveTo(p0.x, p0.y);
        g.lineTo(p1.x, p1.y);
        g.lineWidth = Math.max(3, sec.width * this.scale);
        g.strokeStyle = active ? '#ffffff' : (k / step) % 2 === 0 ? colors[0] : colors[1];
        g.lineCap = 'butt';
        g.stroke();
      }
      if (active) {
        const s0 = samples[a];
        const s1 = samples[(a + span) % N];
        for (const s of [s0, s1]) {
          const r = { x: -s.tz, z: s.tx };
          const p = this.toScreen(s.x + r.x * side * (hw + sec.width / 2), s.z + r.z * side * (hw + sec.width / 2));
          g.beginPath();
          g.arc(p.x, p.y, 5, 0, Math.PI * 2);
          g.fillStyle = '#c8f36a';
          g.fill();
        }
      }
    }
  }

  private drawKerbPreview(doc: EditorDoc, stats: DocStats, drag: Extract<Drag, { kind: 'kerb' }>): void {
    const g = this.g;
    const N = stats.samples.length;
    const hw = doc.width / 2;
    let a = Math.floor((wrapDist(drag.startDist, stats.length) / stats.length) * N) % N;
    let b = Math.floor((wrapDist(drag.endDist, stats.length) / stats.length) * N) % N;
    const span = (b - a + N) % N;
    g.beginPath();
    for (let k = 0; k <= span; k++) {
      const s = stats.samples[(a + k) % N];
      const r = { x: -s.tz, z: s.tx };
      const p = this.toScreen(s.x + r.x * (hw + 1), s.z + r.z * (hw + 1));
      if (k === 0) g.moveTo(p.x, p.y);
      else g.lineTo(p.x, p.y);
    }
    g.strokeStyle = '#f26745';
    g.lineWidth = 4;
    g.stroke();
  }

  private drawObject2D(doc: EditorDoc, stats: DocStats, obj: EditorDoc['objects'][number], active: boolean): void {
    const g = this.g;
    const color = OBJECT_COLORS[obj.type] ?? '#98a59b';
    if (obj.span) {
      const samples = stats.samples;
      if (!samples.length) return;
      const total = stats.length;
      const from = wrapDist(obj.span.from, total);
      const to = wrapDist(obj.span.to, total);
      let span = to - from;
      if (span <= 0) span += total;
      const step = Math.max(stats.spacing, span / 80);
      const pts: Pt2[] = [];
      for (let d = 0; d <= span + 1e-6; d += step) {
        const s = sampleAtDistance(samples, from + d);
        if (!s) continue;
        const rx = -s.tz;
        const rz = s.tx;
        pts.push({ x: s.x + rx * obj.span.lateral, z: s.z + rz * obj.span.lateral });
      }
      if (pts.length >= 2) {
        this.strokeRibbon(pts, obj.width / 2, active ? 'rgba(200,243,106,0.55)' : `${color}66`, active ? '#ffffff' : color);
        const s0 = sampleAtDistance(samples, from);
        const s1 = sampleAtDistance(samples, to);
        for (const s of [s0, s1]) {
          if (!s) continue;
          const rx = -s.tz;
          const rz = s.tx;
          const p = this.toScreen(s.x + rx * obj.span.lateral, s.z + rz * obj.span.lateral);
          g.beginPath();
          g.arc(p.x, p.y, active ? 7 : 5, 0, Math.PI * 2);
          g.fillStyle = active ? '#ffffff' : color;
          g.fill();
          g.lineWidth = 2;
          g.strokeStyle = '#080d0c';
          g.stroke();
        }
      }
      return;
    }
    const cos = Math.cos(obj.rotY);
    const sin = Math.sin(obj.rotY);
    const hwObj = (obj.width * obj.sx) / 2;
    const hlObj = (obj.length * obj.sz) / 2;
    const cornersLocal: Pt2[] = [
      { x: -hwObj, z: -hlObj },
      { x: hwObj, z: -hlObj },
      { x: hwObj, z: hlObj },
      { x: -hwObj, z: hlObj },
    ];
    const corners = cornersLocal.map((p) => {
      const wx = obj.x + p.x * cos + p.z * sin;
      const wz = obj.z - p.x * sin + p.z * cos;
      return this.toScreen(wx, wz);
    });
    g.beginPath();
    corners.forEach((p, i) => (i === 0 ? g.moveTo(p.x, p.y) : g.lineTo(p.x, p.y)));
    g.closePath();
    g.fillStyle = active ? 'rgba(200,243,106,0.45)' : `${color}55`;
    g.fill();
    g.lineWidth = active ? 2.5 : 1.5;
    g.strokeStyle = active ? '#ffffff' : color;
    g.stroke();
    // label
    const c = this.toScreen(obj.x, obj.z);
    g.fillStyle = '#f3f0e8';
    g.font = 'bold 9px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const label = obj.type === 'water' ? 'WATER' : obj.type.slice(0, 4).toUpperCase();
    if (active || this.scale > 0.6) g.fillText(label, c.x, c.y);
  }

  private drawNodeHandles(doc: EditorDoc, index: number): void {
    const g = this.g;
    const node = doc.nodes[index];
    const n = doc.nodes.length;
    const prev = doc.nodes[(index - 1 + n) % n];
    const next = doc.nodes[(index + 1) % n];
    const h = this.handlesFor(index, node, prev, next);
    const p = this.toScreen(node.x, node.z);
    for (const which of ['in', 'out'] as const) {
      const off = which === 'in' ? h.in : h.out;
      const q = this.toScreen(node.x + off.x, node.z + off.z);
      g.beginPath();
      g.moveTo(p.x, p.y);
      g.lineTo(q.x, q.y);
      g.strokeStyle = 'rgba(242,103,69,0.65)';
      g.lineWidth = 1.2;
      g.stroke();
      g.beginPath();
      g.arc(q.x, q.y, 4.5, 0, Math.PI * 2);
      g.fillStyle = '#f26745';
      g.fill();
      g.strokeStyle = '#0a1110';
      g.lineWidth = 1.5;
      g.stroke();
    }
  }

  private handlesFor(index: number, _node: EditorDoc['nodes'][number], _prev: EditorDoc['nodes'][number], _next: EditorDoc['nodes'][number]): { in: Pt2; out: Pt2 } {
    const h = nodeHandles(this.cb.getDoc().nodes, index);
    return { in: h.hIn, out: h.hOut };
  }

  private drawHint(doc: EditorDoc, stats: DocStats): void {
    const g = this.g;
    g.save();
    g.fillStyle = 'rgba(10,17,16,0.78)';
    g.fillRect(10, this.h - 34, 360, 24);
    g.fillStyle = '#98a59b';
    g.font = '10px monospace';
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    let hint = 'WHEEL ZOOM · MIDDLE/RIGHT DRAG PAN · CLICK SELECT · DRAG NODES';
    if (this.tool === 'freehand') hint = 'DRAG TO SKETCH A CLOSED LOOP · RELEASE TO BUILD SMOOTH CURVE';
    if (this.tool === 'pen') hint = 'CLICK TO ADD A CONTROL POINT · CLICK NEAR CURVE TO INSERT · DEL REMOVES';
    if (this.tool === 'insert') hint = 'CLICK THE CURVE TO INSERT A SMOOTH CONTROL POINT';
    if (this.tool === 'kerb') hint = 'DRAG ALONG THE TRACK TO AUTHOR A KERB SECTION';
    if (this.tool === 'start') hint = 'CLICK THE TRACK TO PLACE THE START / FINISH LINE';
    if (this.tool === 'pit') hint = this.pitStage === 0 ? 'CLICK THE TRACK TO SET PIT ENTRY' : 'CLICK THE TRACK TO SET PIT EXIT / REJOIN';
    g.fillText(hint, 18, this.h - 22);
    g.fillStyle = '#f0eee3';
    g.textAlign = 'right';
    g.fillText(`${(stats.length / 1000).toFixed(2)} KM · ${doc.nodes.length} POINTS · ${doc.objects.length} OBJECTS`, this.w - 16, this.h - 22);
    g.restore();
  }

  private drawCenteredHint(text: string): void {
    const g = this.g;
    g.fillStyle = '#98a59b';
    g.font = 'bold 14px monospace';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, this.w / 2, this.h / 2);
  }

  // -------------------------------------------------------------- hit tests
  private localPointer(ev: PointerEvent | MouseEvent): { px: number; py: number; world: Pt2 } {
    const r = this.canvas.getBoundingClientRect();
    const px = ev.clientX - r.left;
    const py = ev.clientY - r.top;
    return { px, py, world: this.toWorld(px, py) };
  }

  private hitNode(world: Pt2): number {
    const doc = this.cb.getDoc();
    let best = -1;
    let bestD = 11 * 11;
    for (let i = 0; i < doc.nodes.length; i++) {
      const p = this.toScreen(doc.nodes[i].x, doc.nodes[i].z);
      const sw = this.toScreen(world.x, world.z);
      const d = (p.x - sw.x) ** 2 + (p.y - sw.y) ** 2;
      if (d <= bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  }

  private hitHandle(world: Pt2): { index: number; which: 'in' | 'out' } | null {
    const doc = this.cb.getDoc();
    const selected = this.cb.getSelected();
    if (!selected?.startsWith('node:')) return null;
    const index = Number(selected.slice(5));
    if (!doc.nodes[index]) return null;
    const node = doc.nodes[index];
    const h = this.handlesFor(index, node, doc.nodes[0], doc.nodes[0]);
    const sw = this.toScreen(world.x, world.z);
    for (const which of ['in', 'out'] as const) {
      const off = which === 'in' ? h.in : h.out;
      const q = this.toScreen(node.x + off.x, node.z + off.z);
      if ((q.x - sw.x) ** 2 + (q.y - sw.y) ** 2 < 10 * 10) return { index, which };
    }
    return null;
  }

  private hitNearTrack(world: Pt2, maxLateral = 10): NearestHit | null {
    const stats = this.cb.getStats();
    const hit = nearestOnSamples(stats.samples, world.x, world.z);
    if (!hit) return null;
    const doc = this.cb.getDoc();
    if (Math.abs(hit.lateral) > doc.width / 2 + maxLateral) return null;
    return hit;
  }

  private hitObject(world: Pt2): EditorDoc['objects'][number] | null {
    const doc = this.cb.getDoc();
    const stats = this.cb.getStats();
    const sw = this.toScreen(world.x, world.z);
    for (let i = doc.objects.length - 1; i >= 0; i--) {
      const obj = doc.objects[i];
      if (obj.span) {
        // endpoint handles first
        const total = stats.length;
        const from = wrapDist(obj.span.from, total);
        const to = wrapDist(obj.span.to, total);
        for (const d of [from, to]) {
          const s = sampleAtDistance(stats.samples, d);
          if (!s) continue;
          const rx = -s.tz;
          const rz = s.tx;
          const p = this.toScreen(s.x + rx * obj.span.lateral, s.z + rz * obj.span.lateral);
          if ((p.x - sw.x) ** 2 + (p.y - sw.y) ** 2 <= 10 * 10) return obj;
        }
        // near the span band
        const s = nearestOnSamples(stats.samples, obj.x, obj.z);
        void s;
        // sample along span to find close point
        let best = Infinity;
        const span = (to - from + total) % total || total;
        const step = Math.max(stats.spacing, span / 60);
        for (let d = 0; d <= span; d += step) {
          const q = sampleAtDistance(stats.samples, from + d);
          if (!q) continue;
          const rx = -q.tz;
          const rz = q.tx;
          const p = this.toScreen(q.x + rx * obj.span.lateral, q.z + rz * obj.span.lateral);
          const dist = (p.x - sw.x) ** 2 + (p.y - sw.y) ** 2;
          if (dist < best) best = dist;
        }
        if (best <= (obj.width * this.scale * 0.5 + 8) ** 2) return obj;
        continue;
      }
      const cos = Math.cos(obj.rotY);
      const sin = Math.sin(obj.rotY);
      const dx = world.x - obj.x;
      const dz = world.z - obj.z;
      const lx = dx * cos - dz * sin;
      const lz = dx * sin + dz * cos;
      if (
        Math.abs(lx) <= (obj.width * obj.sx) / 2 + 2 &&
        Math.abs(lz) <= (obj.length * obj.sz) / 2 + 2
      ) {
        return obj;
      }
    }
    return null;
  }

  private hitKerb(world: Pt2): EditorDoc['kerbs'][number] | null {
    const doc = this.cb.getDoc();
    const stats = this.cb.getStats();
    const hit = this.hitNearTrack(world, 8);
    if (!hit) return null;
    const hw = doc.width / 2;
    const lat = hit.lateral;
    if (Math.abs(lat) < hw - 0.5) return null;
    const side = lat < 0 ? 'left' : 'right';
    const frac = wrapDist(hit.dist, stats.length) / Math.max(1e-6, stats.length);
    for (const sec of doc.kerbs) {
      if (Math.abs(lat) > hw + sec.width + 1.5) continue;
      if (side === 'left' && sec.sides === 'right') continue;
      if (side === 'right' && sec.sides === 'left') continue;
      const from = wrapDist(sec.from, 1);
      const to = wrapDist(sec.to, 1);
      const inRange = from <= to ? frac >= from && frac <= to : frac >= from || frac <= to;
      if (inRange) return sec;
    }
    return null;
  }

  private hitStart(world: Pt2): boolean {
    const stats = this.cb.getStats();
    const doc = this.cb.getDoc();
    const s = sampleAtDistance(stats.samples, 0);
    if (!s) return false;
    const hw = doc.width / 2;
    const p = this.toScreen(s.x, s.z);
    const sw = this.toScreen(world.x, world.z);
    const rx = -s.tz;
    const rz = s.tx;
    const lat = (world.x - s.x) * rx + (world.z - s.z) * rz;
    return Math.abs(lat) <= hw + 2 && (p.x - sw.x) ** 2 + (p.y - sw.y) ** 2 <= (Math.max(hw * this.scale, 22)) ** 2;
  }

  private hitPitMarker(world: Pt2): 'entry' | 'exit' | null {
    const stats = this.cb.getStats();
    const doc = this.cb.getDoc();
    const hw = doc.width / 2;
    const inner = doc.pit.inner ?? hw + 2.2;
    const outer = Math.max(inner + 1, doc.pit.outer);
    const mid = (inner + outer) / 2;
    const sw = this.toScreen(world.x, world.z);
    for (const which of ['entry', 'exit'] as const) {
      const d = wrapDist(which === 'entry' ? doc.pit.entry : doc.pit.exit, stats.length);
      const s = sampleAtDistance(stats.samples, d);
      if (!s) continue;
      const rx = -s.tz;
      const rz = s.tx;
      const p = this.toScreen(s.x + rx * mid, s.z + rz * mid);
      if ((p.x - sw.x) ** 2 + (p.y - sw.y) ** 2 <= 10 * 10) return which;
    }
    return null;
  }

  private hitSpanHandle(world: Pt2): { obj: EditorDoc['objects'][number]; which: 'from' | 'to' } | null {
    const doc = this.cb.getDoc();
    const stats = this.cb.getStats();
    const selected = this.cb.getSelected();
    if (!selected?.startsWith('obj:')) return null;
    const obj = doc.objects.find((o) => o.id === selected.slice(4));
    if (!obj?.span) return null;
    const sw = this.toScreen(world.x, world.z);
    for (const which of ['from', 'to'] as const) {
      const d = wrapDist(which === 'from' ? obj.span.from : obj.span.to, stats.length);
      const s = sampleAtDistance(stats.samples, d);
      if (!s) continue;
      const rx = -s.tz;
      const rz = s.tx;
      const p = this.toScreen(s.x + rx * obj.span.lateral, s.z + rz * obj.span.lateral);
      if ((p.x - sw.x) ** 2 + (p.y - sw.y) ** 2 <= 11 * 11) return { obj, which };
    }
    return null;
  }

  // -------------------------------------------------------------- pointer input
  private bind(): void {
    const c = this.canvas;
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      const { px, py } = this.localPointer(e);
      this.zoomBy(e.deltaY < 0 ? 1.12 : 1 / 1.12, px, py);
    }, { passive: false });
    c.addEventListener('pointerdown', (e) => this.onDown(e));
    c.addEventListener('pointermove', (e) => this.onMove(e));
    c.addEventListener('pointerup', (e) => this.onUp(e));
    c.addEventListener('pointercancel', (e) => this.onUp(e));
    c.addEventListener('dblclick', (e) => this.onDblClick(e));
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space') this.spaceDown = true;
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') this.spaceDown = false;
    });
  }

  private onDown(ev: PointerEvent): void {
    this.canvas.focus();
    const { px, py, world } = this.localPointer(ev);
    const panButton = ev.button === 1 || ev.button === 2 || this.spaceDown;
    if (panButton) {
      this.drag = { kind: 'pan', sx: px, sy: py, cx: this.cx, cz: this.cz };
      try { this.canvas.setPointerCapture(ev.pointerId); } catch { /* synthetic */ }
      ev.preventDefault();
      return;
    }
    if (ev.button !== 0) return;
    const doc = this.cb.getDoc();
    const stats = this.cb.getStats();
    try { this.canvas.setPointerCapture(ev.pointerId); } catch { /* synthetic */ }

    if (this.tool === 'freehand') {
      this.drag = { kind: 'freehand', stroke: [world] };
      this.cb.status('Drawing freehand loop…');
      return;
    }
    if (this.tool === 'pen') {
      const snapped = this.snap(world);
      const nearNode = this.hitNode(snapped);
      if (nearNode >= 0) {
        this.cb.select(`node:${nearNode}`);
        this.cb.requestRefresh();
        return;
      }
      const nearCurve = this.hitNearTrack(snapped, 5);
      this.cb.beginEdit();
      if (nearCurve) {
        const hit = nearestOnSamples(stats.samples, snapped.x, snapped.z);
        if (hit) {
          // insert on the actual curve, not the snapped point
          const inserted = insertNodeOnCurve(doc.nodes, hit.x, hit.z);
          const idx = Math.min(inserted.length - 1, doc.nodes.length);
          doc.nodes = inserted;
          this.cb.select(`node:${idx}`);
        }
      } else {
        doc.nodes = [...doc.nodes, { x: snapped.x, z: snapped.z }];
        this.cb.select(`node:${doc.nodes.length - 1}`);
      }
      this.cb.commitEdit();
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    if (this.tool === 'insert') {
      const hit = this.hitNearTrack(world, 8);
      if (!hit) {
        this.cb.status('Click closer to the track centreline.');
        return;
      }
      const inserted = insertNodeOnCurve(doc.nodes, hit.x, hit.z);
      this.cb.beginEdit();
      doc.nodes = inserted;
      // find the inserted node index by location
      let idx = nearestNode(doc.nodes, hit.x, hit.z);
      if (idx < 0) idx = 0;
      this.cb.commitEdit();
      this.cb.select(`node:${idx}`);
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    if (this.tool === 'start') {
      const hit = this.hitNearTrack(world, 20);
      if (!hit) {
        this.cb.status('Click on or near the track.');
        return;
      }
      this.cb.beginEdit();
      const raw = wrapDist(doc.startOffset + hit.dist, stats.length);
      setStartOffset(doc, raw);
      this.cb.commitEdit();
      this.cb.select('start');
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    if (this.tool === 'pit') {
      const hit = this.hitNearTrack(world, 20);
      if (!hit) {
        this.cb.status('Click on or near the track.');
        return;
      }
      this.cb.beginEdit();
      if (this.pitStage === 0) {
        doc.pit.entry = wrapDist(hit.dist, stats.length);
        this.pitStage = 1;
        this.cb.status('Pit entry placed. Click the track to set the exit / rejoin.');
        this.cb.select('pit-entry');
      } else {
        doc.pit.exit = wrapDist(hit.dist, stats.length);
        this.pitStage = 0;
        this.cb.status('Pit exit placed.');
        this.cb.select('pit-exit');
      }
      this.cb.commitEdit();
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    if (this.tool === 'kerb') {
      const hit = this.hitNearTrack(world, 12);
      if (!hit) {
        this.cb.status('Start a kerb section on the track.');
        return;
      }
      this.drag = { kind: 'kerb', startDist: hit.dist, endDist: hit.dist };
      this.requestRender();
      return;
    }

    // ---- select tool ----
    if (this.cb.getSelected()?.startsWith('node:')) {
      const h = this.hitHandle(world);
      if (h) {
        const node = doc.nodes[h.index];
        this.drag = { kind: 'handle', index: h.index, which: h.which, broken: ev.altKey };
        this.cb.beginEdit();
        void node;
        return;
      }
    }
    const spanHandle = this.hitSpanHandle(world);
    if (spanHandle) {
      this.drag = { kind: 'span', objId: spanHandle.obj.id, which: spanHandle.which };
      this.cb.beginEdit();
      return;
    }
    const nodeIdx = this.hitNode(world);
    if (nodeIdx >= 0) {
      this.cb.select(`node:${nodeIdx}`);
      const node = doc.nodes[nodeIdx];
      this.drag = { kind: 'node', index: nodeIdx, ox: world.x - node.x, oz: world.z - node.z };
      this.cb.beginEdit();
      return;
    }
    const pitMarker = this.hitPitMarker(world);
    if (pitMarker) {
      this.cb.select(`pit-${pitMarker}`);
      this.drag = { kind: 'pit', which: pitMarker };
      this.cb.beginEdit();
      return;
    }
    if (this.hitStart(world)) {
      this.cb.select('start');
      this.drag = { kind: 'start' };
      this.cb.beginEdit();
      return;
    }
    const kerb = this.hitKerb(world);
    if (kerb) {
      this.cb.select(`kerb:${kerb.id}`);
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    const obj = this.hitObject(world);
    if (obj) {
      this.cb.select(`obj:${obj.id}`);
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    this.cb.select(null);
    this.cb.requestRefresh();
    this.requestRender();
  }

  private onMove(ev: PointerEvent): void {
    const { px, py, world } = this.localPointer(ev);
    this.hover = world;
    const drag = this.drag;
    if (!drag) return;
    const doc = this.cb.getDoc();
    const stats = this.cb.getStats();
    if (drag.kind === 'pan') {
      this.cx = drag.cx - (px - drag.sx) / this.scale;
      this.cz = drag.cz - (py - drag.sy) / this.scale;
      this.requestRender();
      return;
    }
    if (drag.kind === 'node') {
      const p = this.snap(world, !ev.altKey);
      doc.nodes[drag.index] = {
        ...doc.nodes[drag.index],
        x: p.x - drag.ox,
        z: p.z - drag.oz,
      };
      this.afterLiveEdit();
      return;
    }
    if (drag.kind === 'handle') {
      const node = doc.nodes[drag.index];
      if (!node) return;
      const dx = world.x - node.x;
      const dz = world.z - node.z;
      doc.nodes = setNodeHandle(doc.nodes, drag.index, drag.which, dx, dz, ev.altKey || drag.broken);
      this.afterLiveEdit();
      return;
    }
    if (drag.kind === 'start') {
      const hit = this.hitNearTrack(world, 40);
      if (!hit) return;
      // temporarily move the marker without shifting features repeatedly:
      // use raw = startOffset + hit.dist where dist is relative to current start
      const raw = wrapDist(doc.startOffset + hit.dist, stats.length);
      this.moveStartLive(raw);
      this.afterLiveEdit();
      return;
    }
    if (drag.kind === 'pit') {
      const hit = this.hitNearTrack(world, 40);
      if (!hit) return;
      let d = wrapDist(hit.dist, stats.length);
      const snap = this.cb.getSnap();
      if (snap.enabled) d = Math.round(d / snap.size) * snap.size;
      doc.pit[drag.which] = d;
      this.afterLiveEdit();
      return;
    }
    if (drag.kind === 'span') {
      const obj = doc.objects.find((o) => o.id === drag.objId);
      if (!obj?.span) return;
      const hit = this.hitNearTrack(world, 50);
      if (!hit) return;
      let d = wrapDist(hit.dist, stats.length);
      const snap = this.cb.getSnap();
      if (snap.enabled) d = Math.round(d / snap.size) * snap.size;
      obj.span[drag.which] = d;
      this.afterLiveEdit();
      return;
    }
    if (drag.kind === 'kerb') {
      const hit = this.hitNearTrack(world, 25);
      if (hit) drag.endDist = hit.dist;
      this.requestRender();
      return;
    }
    if (drag.kind === 'freehand') {
      const last = drag.stroke[drag.stroke.length - 1];
      if (!last || Math.hypot(world.x - last.x, world.z - last.z) > 1.5) {
        drag.stroke.push(world);
        this.requestRender();
      }
      return;
    }
  }

  /** While dragging start, avoid shifting features on every move; commit once on release. */
  private startDragBase: {
    startOffset: number;
    kerbs: EditorDoc['kerbs'];
    objects: EditorDoc['objects'];
    pit: EditorDoc['pit'];
  } | null = null;

  private moveStartLive(raw: number): void {
    const doc = this.cb.getDoc();
    if (!this.startDragBase) {
      this.startDragBase = {
        startOffset: doc.startOffset,
        kerbs: doc.kerbs.map((k) => ({ ...k })),
        objects: cloneDoc(doc).objects,
        pit: { ...doc.pit },
      };
    }
    doc.startOffset = raw;
    // keep the features visually in place without cumulative drift
    const base = this.startDragBase;
    const total = splineLength(doc.nodes);
    let delta = raw - base.startOffset;
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    doc.kerbs = base.kerbs.map((k) => {
      const shift = delta / total;
      return { ...k, from: wrapDist(k.from - shift, 1), to: wrapDist(k.to - shift, 1) };
    });
    doc.objects = base.objects.map((o) => {
      if (!o.span) return o;
      return {
        ...o,
        span: {
          ...o.span!,
          from: wrapDist(o.span!.from - delta, total),
          to: wrapDist(o.span!.to - delta, total),
        },
      };
    });
    doc.pit = {
      ...base.pit,
      entry: wrapDist(base.pit.entry - delta, total),
      exit: wrapDist(base.pit.exit - delta, total),
    };
  }

  private afterLiveEdit(): void {
    this.cb.requestRefresh();
    this.requestRender();
  }

  private onUp(ev: PointerEvent): void {
    const drag = this.drag;
    if (!drag) return;
    this.drag = null;
    this.startDragBase = null;
    try { this.canvas.releasePointerCapture(ev.pointerId); } catch { /* synthetic */ }
    if (drag.kind === 'pan') return;
    const doc = this.cb.getDoc();
    const stats = this.cb.getStats();
    if (drag.kind === 'freehand') {
      const stroke = drag.stroke;
      if (stroke.length < 4) {
        this.cb.status('Stroke too short. Drag a longer loop.');
        this.requestRender();
        return;
      }
      const nodes = nodesFromStroke(stroke);
      if (nodes.length < 3) {
        this.cb.status('Could not make a closed loop from that stroke.');
        this.requestRender();
        return;
      }
      this.cb.beginEdit();
      doc.nodes = nodes;
      doc.startOffset = 0;
      doc.banking = [];
      doc.kerbs = [];
      // keep point objects, drop spans that referred to the old lap
      doc.objects = doc.objects.filter((o) => !o.span);
      doc.pit = defaultPitConfig(splineLength(nodes), doc.width);
      this.cb.commitEdit();
      this.cb.select('node:0');
      this.cb.status('Closed loop created with smooth control points.');
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    if (drag.kind === 'kerb') {
      const total = stats.length;
      let start = wrapDist(drag.startDist, total);
      let end = wrapDist(drag.endDist, total);
      let len = end - start;
      if (len < 0) len += total;
      if (len < Math.max(18, total * 0.02)) {
        this.cb.status('Kerb section too short. Drag a longer section.');
        this.requestRender();
        return;
      }
      this.cb.beginEdit();
      const sec = makeKerbSection(doc, start / total, end / total);
      doc.kerbs.push(sec);
      this.cb.commitEdit();
      this.cb.select(`kerb:${sec.id}`);
      this.cb.status('Kerb section added.');
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
    if (drag.kind === 'node' || drag.kind === 'handle' || drag.kind === 'start' || drag.kind === 'pit' || drag.kind === 'span') {
      this.cb.commitEdit();
      this.cb.requestRefresh();
      this.requestRender();
      return;
    }
  }

  private onDblClick(ev: MouseEvent): void {
    if (this.tool !== 'select') return;
    const { world } = this.localPointer(ev);
    const hit = this.hitNearTrack(world, 8);
    const doc = this.cb.getDoc();
    if (!hit) return;
    const inserted = insertNodeOnCurve(doc.nodes, hit.x, hit.z);
    if (inserted.length === doc.nodes.length) return;
    this.cb.beginEdit();
    doc.nodes = inserted;
    this.cb.commitEdit();
    const idx = nearestNode(doc.nodes, hit.x, hit.z);
    this.cb.select(`node:${Math.max(0, idx)}`);
    this.cb.requestRefresh();
    this.requestRender();
  }

  /** Delete the selected node, object or kerb. */
  deleteSelected(): boolean {
    const key = this.cb.getSelected();
    if (!key) return false;
    const doc = this.cb.getDoc();
    if (key.startsWith('node:')) {
      const idx = Number(key.slice(5));
      if (doc.nodes.length <= 3) {
        this.cb.status('A circuit needs at least 3 control points.');
        return false;
      }
      this.cb.beginEdit();
      doc.nodes.splice(idx, 1);
      this.cb.commitEdit();
      this.cb.select(null);
      this.cb.requestRefresh();
      this.requestRender();
      return true;
    }
    if (key.startsWith('obj:')) {
      const id = key.slice(4);
      this.cb.beginEdit();
      doc.objects = doc.objects.filter((o) => o.id !== id);
      this.cb.commitEdit();
      this.cb.select(null);
      this.cb.requestRefresh();
      this.requestRender();
      return true;
    }
    if (key.startsWith('kerb:')) {
      const id = key.slice(5);
      this.cb.beginEdit();
      doc.kerbs = doc.kerbs.filter((k) => k.id !== id);
      this.cb.commitEdit();
      this.cb.select(null);
      this.cb.requestRefresh();
      this.requestRender();
      return true;
    }
    return false;
  }

  /** Convert a world position to page coordinates (canvas + viewport pan/zoom). */
  worldToPage(x: number, z: number): { x: number; y: number } {
    const r = this.canvas.getBoundingClientRect();
    const p = this.toScreen(x, z);
    return { x: r.left + p.x, y: r.top + p.y };
  }

  /** Pointer position in screen space for the 3D view synchronisation tests. */
  debugState(): { tool: Tool2D; scale: number; cx: number; cz: number } {
    return { tool: this.tool, scale: this.scale, cx: this.cx, cz: this.cz };
  }
}
