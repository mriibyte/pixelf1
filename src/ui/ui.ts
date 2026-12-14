import type {
  Difficulty,
  GameMode,
  GraphicsSettings,
  KerbStyle,
  Keybinds,
  LiveryConfig,
  PatternId,
  ResId,
  SavedTrack,
  ThemeId,
  TrackDef,
  TrackSettings,
} from '../types';
import { DEFAULT_KEYBINDS } from '../types';
import { CONTROL_LABEL, CONTROL_ORDER, keyLabel, type ControlAction } from '../core/keybinds';
import {
  DIFFICULTY_LABEL,
  KERB_LABEL,
  PATTERN_LABEL,
  THEME_LABEL,
} from '../types';
import { buildDrawnTrack, polylineLength } from '../track/loopBuilder';
import { TrackPath, autoBankFor, type CornerInfo } from '../track/path';
import { COMPOUND_ORDER, TYRES, type TyreCompound } from '../car/tyres';
import { formatTime } from '../core/format';
import type { ChampDriver, ChampionshipState } from '../game/championship';
import { POINTS_TABLE } from '../game/championship';
import type { RaceResult } from '../game/race';

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => {
    switch (c) {
      case '&': return '&amp;';
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '"': return '&quot;';
      default: return '&#39;';
    }
  });
}

function modeLabel(mode: GameMode): string {
  return mode === 'time' ? 'TIME TRIAL' : mode === 'championship' ? 'CHAMPIONSHIP' : 'QUICK RACE';
}

const KERB_PREVIEW: Record<KerbStyle, string> = {
  redwhite: 'repeating-linear-gradient(90deg,#e02020 0 8px,#f4f4f4 8px 16px)',
  bluewhite: 'repeating-linear-gradient(90deg,#1b52e0 0 8px,#f4f4f4 8px 16px)',
  yellowblack: 'repeating-linear-gradient(90deg,#e8c11a 0 8px,#1a1a1a 8px 16px)',
};

export class UI {
  private root: HTMLElement;
  private toastEl: HTMLDivElement;
  private toastTimer: number | undefined;

  constructor(root: HTMLElement) {
    this.root = root;
    this.toastEl = document.createElement('div');
    this.toastEl.className = 'ui-toast hidden';
  }

  clear(): void {
    this.root.innerHTML = '';
    this.root.appendChild(this.toastEl);
    this.root.classList.remove('ui-active');
  }

  private mount(html: string): void {
    this.root.innerHTML = html;
    this.root.appendChild(this.toastEl);
    this.root.classList.add('ui-active');
  }

  toast(msg: string): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.remove('hidden');
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => this.toastEl.classList.add('hidden'), 1800);
  }

  // ------------------------------------------------------------------ home
  home(o: {
    livery: LiveryConfig;
    savedCount: number;
    onRace: () => void;
    onCircuits: () => void;
    onTime: () => void;
    onChamp: () => void;
    onGarage: () => void;
    onDraw: () => void;
    onSettings: () => void;
  }): void {
    this.mount(`
      <div class="ui-screen">
        <div class="home-panel">
          <div class="brand">
            <div class="brand-kicker">3D PIXEL FORMULA ONE</div>
            <h1>APEX<span>PIXELS</span></h1>
            <div class="brand-sub">LOW-POLY · LOW-RES · HIGH SPEED</div>
          </div>
          <div class="menu home-menu">
            <button class="btn primary feature" data-act="race"><span>QUICK RACE</span><small>DROP STRAIGHT ONTO THE GRID</small></button>
            <button class="btn" data-act="circuits"><span>CIRCUITS</span><small>PRESETS + YOUR TRACKS</small></button>
            <button class="btn" data-act="time"><span>TIME TRIAL</span><small>CHASE THE GHOST</small></button>
            <button class="btn" data-act="champ"><span>CHAMPIONSHIP</span><small>5 ROUNDS · POINTS</small></button>
            <button class="btn" data-act="garage"><span>GARAGE</span><small>LIVERY &amp; TEAM</small></button>
            <button class="btn" data-act="draw"><span>DRAW A TRACK</span><small>TRACE · RACE IN 3D</small></button>
            <button class="btn feature" data-act="settings"><span>SETTINGS</span><small>STEERING · GRAPHICS · CRT · RESOLUTION</small></button>
          </div>
          <div class="home-foot">
            <span class="chip static">${esc(o.livery.teamName)} · #${esc(o.livery.number)}</span>
            <span class="chip static">${o.savedCount} CUSTOM CIRCUIT${o.savedCount === 1 ? '' : 'S'}</span>
            <span class="chip static version">BUILD 0.9</span>
          </div>
        </div>
        <div class="corner-legend">WASD / ARROWS DRIVE · S REVERSE · SHIFT HANDBRAKE · SPACE ERS · C CAMERA · R RESET · ESC PAUSE · REMAP IN RACE SETUP</div>
      </div>
    `);
    const acts: Record<string, () => void> = {
      race: o.onRace,
      circuits: o.onCircuits,
      time: o.onTime,
      champ: o.onChamp,
      garage: o.onGarage,
      draw: o.onDraw,
      settings: o.onSettings,
    };
    this.root.querySelectorAll<HTMLElement>('[data-act]').forEach((el) => {
      const act = el.dataset.act;
      if (act && acts[act]) el.addEventListener('click', acts[act]);
    });
  }

  // ---------------------------------------------------------------- tracks
  tracks(o: {
    mode: GameMode;
    presets: TrackDef[];
    customs: SavedTrack[];
    onPick: (def: TrackDef) => void;
    onBack: () => void;
    onDelete: (id: string) => void;
    onDraw: () => void;
    onExport: () => void;
    onImport: (file: File) => void;
  }): void {
    const card = (def: TrackDef, saved?: SavedTrack) => {
      const best = '';
      return `
        <div class="track-card" data-pick="${esc(def.id)}">
          <canvas class="thumb" width="300" height="150" data-thumb="${esc(def.id)}"></canvas>
          <div class="card-meta">
            <div class="card-name">${esc(def.name)}</div>
            <div class="card-sub">${def.builtin ? 'OFFICIAL CIRCUIT' : 'CUSTOM CIRCUIT'}${best}</div>
          </div>
          ${saved ? `<button class="del" data-del="${esc(saved.id)}" title="Delete">×</button>` : ''}
        </div>
      `;
    };
    this.mount(`
      <div class="ui-screen">
        <div class="panel-wide">
          <div class="screen-head">
            <h2>SELECT CIRCUIT</h2>
            <span class="mode-tag">${modeLabel(o.mode)}</span>
          </div>
          <div class="track-grid">
            ${o.presets.map((t) => card(t)).join('')}
            ${o.customs.map((t) => card({ id: t.id, name: t.name, points: t.points, elevation: 0.55, builtin: false }, t)).join('')}
          </div>
          <div class="screen-actions">
            <button class="btn small" data-act="back">BACK</button>
            <button class="btn small primary" data-act="draw">DRAW NEW</button>
            <button class="btn small" data-act="export">EXPORT JSON</button>
            <label class="btn small filebtn">IMPORT JSON<input type="file" accept=".json,application/json" data-act="import" /></label>
          </div>
        </div>
      </div>
    `);

    const all = [...o.presets, ...o.customs.map((t) => ({ id: t.id, name: t.name, points: t.points, elevation: 0.55, builtin: false }))];
    for (const canvas of Array.from(this.root.querySelectorAll<HTMLCanvasElement>('[data-thumb]'))) {
      const id = canvas.dataset.thumb;
      const def = all.find((t) => t.id === id);
      if (def) this.renderThumb(canvas, def);
    }
    this.root.querySelectorAll<HTMLElement>('[data-pick]').forEach((el) => {
      el.addEventListener('click', (ev) => {
        if ((ev.target as HTMLElement).closest('[data-del]')) return;
        const def = all.find((t) => t.id === el.dataset.pick);
        if (def) o.onPick(def);
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-del]').forEach((el) => {
      el.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const id = el.dataset.del;
        if (id) o.onDelete(id);
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-act]').forEach((el) => {
      const act = el.dataset.act;
      if (act === 'back') el.addEventListener('click', o.onBack);
      if (act === 'draw') el.addEventListener('click', o.onDraw);
      if (act === 'export') el.addEventListener('click', o.onExport);
      if (act === 'import') {
        const input = el as HTMLInputElement;
        input.addEventListener('change', () => {
          const f = input.files?.[0];
          if (f) o.onImport(f);
        });
      }
    });
  }

  private renderThumb(canvas: HTMLCanvasElement, def: TrackDef): void {
    const g = canvas.getContext('2d');
    if (!g) return;
    const w = canvas.width;
    const h = canvas.height;
    g.clearRect(0, 0, w, h);
    g.fillStyle = '#0a1220';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(53,231,255,0.07)';
    g.lineWidth = 1;
    for (let x = 0; x < w; x += 24) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, h);
      g.stroke();
    }
    for (let y = 0; y < h; y += 24) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(w, y);
      g.stroke();
    }
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const p of def.points) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minZ = Math.min(minZ, p.z);
      maxZ = Math.max(maxZ, p.z);
    }
    const pad = 18;
    const scale = Math.min((w - pad * 2) / (maxX - minX || 1), (h - pad * 2) / (maxZ - minZ || 1));
    const ox = w / 2 - ((minX + maxX) / 2) * scale;
    const oy = h / 2 - ((minZ + maxZ) / 2) * scale;
    const trace = () => {
      g.beginPath();
      def.points.forEach((p, i) => {
        const x = p.x * scale + ox;
        const y = p.z * scale + oy;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      });
      g.closePath();
    };
    trace();
    g.lineJoin = 'round';
    g.strokeStyle = 'rgba(0,0,0,0.7)';
    g.lineWidth = 10;
    g.stroke();
    trace();
    g.strokeStyle = '#35e7ff';
    g.lineWidth = 5;
    g.stroke();
    trace();
    g.strokeStyle = '#0a1220';
    g.lineWidth = 2;
    g.stroke();
    const p0 = def.points[0];
    g.fillStyle = '#ff3d81';
    g.fillRect(p0.x * scale + ox - 3, p0.z * scale + oy - 3, 6, 6);
  }

  // -------------------------------------------------------------- briefing
  /** Pre-race card: circuit map, facts and the starting tyre choice. */
  briefing(o: {
    track: TrackDef;
    trackLength: number;
    mode: GameMode;
    weather: ThemeId;
    laps: number;
    difficulty: Difficulty;
    tyre: TyreCompound;
    onTyre: (c: TyreCompound) => void;
    onStart: () => void;
    onQuit: () => void;
  }): void {
    let chosen = o.tyre;
    const wet = o.weather === 'wet';
    this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${modeLabel(o.mode)}</span>
              <h2>${esc(o.track.name)}</h2>
              <div class="card-sub">${o.track.builtin ? 'OFFICIAL CIRCUIT' : 'CUSTOM CIRCUIT'} · ${DIFFICULTY_LABEL[o.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">LIGHTS OUT</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(o.trackLength / 1000).toFixed(2)} KM</b></div>
              <div class="fact"><span>LAPS</span><b>${o.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${THEME_LABEL[o.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${wet ? 'WET' : 'DRY'}</b></div>
            </div>
          </div>
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${COMPOUND_ORDER.map(
              (c) =>
                `<button class="brief-tyre${chosen === c ? ' active' : ''}" data-brief-tyre="${c}" style="--tyre:${TYRES[c].color}"><b>${TYRES[c].short}</b><span>${TYRES[c].label}</span><em>${TYRES[c].note}</em></button>`,
            ).join('')}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE</span>
            <button class="btn small" data-act="quit">BACK TO MENU</button>
          </div>
        </div>
      </div>
    `);

    const map = this.root.querySelector<HTMLCanvasElement>('#brief-map');
    if (map) this.renderThumb(map, o.track);

    const select = (c: TyreCompound): void => {
      chosen = c;
      this.root.querySelectorAll<HTMLElement>('[data-brief-tyre]').forEach((el) => {
        el.classList.toggle('active', el.dataset.briefTyre === c);
      });
      o.onTyre(c);
    };
    const onKey = (e: KeyboardEvent): void => {
      if (e.code === 'Enter') {
        e.preventDefault();
        finish();
        return;
      }
      const idx = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].indexOf(e.code);
      if (idx >= 0) select(COMPOUND_ORDER[idx]);
    };
    const cleanup = (): void => window.removeEventListener('keydown', onKey);
    const finish = (): void => {
      cleanup();
      o.onStart();
    };
    window.addEventListener('keydown', onKey);

    this.root.querySelectorAll<HTMLElement>('[data-brief-tyre]').forEach((el) => {
      el.addEventListener('click', () => select(el.dataset.briefTyre as TyreCompound));
    });
    this.root.querySelector('[data-act="go"]')?.addEventListener('click', finish);
    this.root.querySelector('[data-act="quit"]')?.addEventListener('click', () => {
      cleanup();
      o.onQuit();
    });
  }

  // ----------------------------------------------------------------- setup
  setup(o: {
    track: TrackDef;
    mode: GameMode;
    settings: TrackSettings;
    difficulty: Difficulty;
    livery: LiveryConfig;
    bestLap: number | null;
    onChange: (s: TrackSettings, d: Difficulty) => void;
    onStart: () => void;
    onBack: () => void;
    onGarage: () => void;
    onControls: () => void;
  }): void {
    const settings = { ...o.settings };
    let diff = o.difficulty;
    const themes: ThemeId[] = ['daylight', 'sunset', 'night', 'wet'];
    const kerbs: KerbStyle[] = ['redwhite', 'bluewhite', 'yellowblack'];
    this.mount(`
      <div class="ui-screen">
        <div class="panel-wide setup-panel">
          <div class="screen-head">
            <h2>RACE SETUP</h2>
            <span class="mode-tag">${modeLabel(o.mode)}</span>
          </div>
          <div class="setup-grid">
            <div class="setup-col">
              <div class="track-summary">
                <canvas class="thumb small-thumb" width="240" height="120" id="setup-thumb"></canvas>
                <div>
                  <div class="card-name">${esc(o.track.name)}</div>
                  <div class="card-sub">${o.track.builtin ? 'OFFICIAL CIRCUIT' : 'CUSTOM CIRCUIT'}</div>
                  <div class="card-sub">BEST LAP ${formatTime(o.bestLap == null ? null : o.bestLap / 1000)}</div>
                  <div class="card-sub teamline">${esc(o.livery.teamName)} · ${esc(o.livery.driverName)} · #${esc(o.livery.number)}</div>
                </div>
              </div>

              <div class="field-label">ENVIRONMENT / WEATHER</div>
              <div class="theme-grid">
                ${themes.map((t) => `<button class="theme-card theme-${t}${t === settings.theme ? ' active' : ''}" data-theme="${t}"><span>${THEME_LABEL[t]}</span></button>`).join('')}
              </div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${kerbs.map((k) => `<button class="segbtn${k === settings.kerb ? ' active' : ''}" data-kerb="${k}"><i style="background:${KERB_PREVIEW[k]}"></i>${KERB_LABEL[k]}</button>`).join('')}
              </div>
            </div>

            <div class="setup-col">
              <label class="field">
                <span class="field-label">TRACK WIDTH <b id="val-width">${settings.width} M</b></span>
                <input class="range" type="range" min="14" max="24" step="1" value="${settings.width}" data-range="width" />
              </label>
              <label class="field">
                <span class="field-label">RACE DISTANCE <b id="val-laps">${settings.laps} LAPS</b></span>
                <input class="range" type="range" min="1" max="10" step="1" value="${settings.laps}" data-range="laps" />
              </label>

              <div class="field-label">START TYRES</div>
              <div class="seg">
                ${COMPOUND_ORDER.map(
                  (c) => `<button class="segbtn${settings.tyre === c ? ' active' : ''}" data-tyre="${c}"><i class="tyredot" style="background:${TYRES[c].color}"></i>${TYRES[c].label}</button>`,
                ).join('')}
              </div>
              <div class="card-sub" id="tyre-note">${TYRES[settings.tyre].note} · 1-5 IN RACE PICKS THE NEXT SET</div>

              <div class="field-label">DIFFICULTY</div>
              <div class="diff-row">
                ${(['rookie', 'pro', 'ace'] as Difficulty[]).map((d) => `<button class="diffbtn${d === diff ? ' active' : ''}" data-diff="${d}">${DIFFICULTY_LABEL[d]}</button>`).join('')}
              </div>
              <div class="diff-note" id="diff-note">${this.diffNote(diff)}</div>

              <div class="setup-actions">
                <button class="btn primary big-start" data-act="start">START RACE</button>
                <button class="btn small" data-act="garage">GARAGE / LIVERY</button>
                <button class="btn small" data-act="controls">CONTROLS</button>
                <button class="btn small" data-act="back">BACK</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `);

    const thumb = this.root.querySelector<HTMLCanvasElement>('#setup-thumb');
    if (thumb) this.renderThumb(thumb, o.track);

    const push = () => o.onChange({ ...settings }, diff);
    this.root.querySelectorAll<HTMLElement>('[data-theme]').forEach((el) => {
      el.addEventListener('click', () => {
        settings.theme = el.dataset.theme as ThemeId;
        this.root.querySelectorAll('[data-theme]').forEach((n) => n.classList.toggle('active', n === el));
        push();
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-kerb]').forEach((el) => {
      el.addEventListener('click', () => {
        settings.kerb = el.dataset.kerb as KerbStyle;
        this.root.querySelectorAll('[data-kerb]').forEach((n) => n.classList.toggle('active', n === el));
        push();
      });
    });
    this.root.querySelectorAll<HTMLInputElement>('[data-range]').forEach((el) => {
      el.addEventListener('input', () => {
        if (el.dataset.range === 'width') {
          settings.width = Number(el.value);
          const label = this.root.querySelector('#val-width');
          if (label) label.textContent = `${settings.width} M`;
        } else {
          settings.laps = Number(el.value);
          const label = this.root.querySelector('#val-laps');
          if (label) label.textContent = `${settings.laps} LAPS`;
        }
        push();
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-tyre]').forEach((el) => {
      el.addEventListener('click', () => {
        settings.tyre = el.dataset.tyre as TyreCompound;
        this.root.querySelectorAll('[data-tyre]').forEach((n) => n.classList.toggle('active', n === el));
        const note = this.root.querySelector('#tyre-note');
        if (note) {
          note.textContent = `${TYRES[settings.tyre].note} \u00b7 1\u00b72\u00b73 IN RACE PICKS THE NEXT SET`;
        }
        push();
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-diff]').forEach((el) => {
      el.addEventListener('click', () => {
        diff = el.dataset.diff as Difficulty;
        this.root.querySelectorAll('[data-diff]').forEach((n) => n.classList.toggle('active', n === el));
        const note = this.root.querySelector('#diff-note');
        if (note) note.textContent = this.diffNote(diff);
        push();
      });
    });
    const acts: Record<string, () => void> = {
      start: o.onStart,
      garage: o.onGarage,
      controls: o.onControls,
      back: o.onBack,
    };
    this.root.querySelectorAll<HTMLElement>('[data-act]').forEach((el) => {
      const act = el.dataset.act;
      if (act && acts[act]) el.addEventListener('click', acts[act]);
    });
  }

  private diffNote(d: Difficulty): string {
    if (d === 'rookie') return 'AI eases off. Corner brake + grip assist enabled for you.';
    if (d === 'ace') return 'Maximum AI pace, sharper braking, no assist.';
    return 'Balanced AI pace with no driving assists.';
  }

  // ---------------------------------------------------------------- garage
  garage(o: {
    livery: LiveryConfig;
    onChange: (l: LiveryConfig) => void;
    onBack: () => void;
  }): void {
    const l = o.livery;
    this.mount(`
      <div class="ui-screen garage-screen">
        <div class="garage-panel">
          <div class="screen-head">
            <h2>GARAGE</h2>
            <span class="mode-tag">CONSTRUCTOR</span>
          </div>
          <div class="garage-fields">
            <label class="field"><span class="field-label">TEAM NAME</span>
              <input class="textin" id="g-team" maxlength="22" value="${esc(l.teamName)}" /></label>
            <label class="field"><span class="field-label">DRIVER NAME</span>
              <input class="textin" id="g-driver" maxlength="16" value="${esc(l.driverName)}" /></label>
            <label class="field"><span class="field-label">CAR NUMBER</span>
              <input class="textin" id="g-number" maxlength="2" value="${esc(l.number)}" /></label>
            <div class="field">
              <span class="field-label">LIVERY COLOURS</span>
              <div class="color-row">
                <label class="color-pick">PRIMARY<input type="color" id="g-primary" value="${l.primary}" /></label>
                <label class="color-pick">SECONDARY<input type="color" id="g-secondary" value="${l.secondary}" /></label>
                <label class="color-pick">ACCENT<input type="color" id="g-accent" value="${l.accent}" /></label>
              </div>
            </div>
            <div class="field">
              <span class="field-label">LIVERY PATTERN</span>
              <div class="pattern-grid">
                ${(['stripes', 'swoop', 'twotone', 'block'] as PatternId[]).map((p) => `<button class="patternbtn${p === l.pattern ? ' active' : ''}" data-pattern="${p}">${PATTERN_LABEL[p]}</button>`).join('')}
              </div>
            </div>
          </div>
          <div class="garage-actions">
            <button class="btn primary" data-act="back">SAVE &amp; BACK</button>
          </div>
        </div>
        <div class="corner-legend">DRAG THE TURNTABLE? NO — IT SPINS ON ITS OWN. PICK COLOURS AND WATCH IT UPDATE.</div>
      </div>
    `);

    const team = this.root.querySelector<HTMLInputElement>('#g-team')!;
    const driver = this.root.querySelector<HTMLInputElement>('#g-driver')!;
    const number = this.root.querySelector<HTMLInputElement>('#g-number')!;
    const primary = this.root.querySelector<HTMLInputElement>('#g-primary')!;
    const secondary = this.root.querySelector<HTMLInputElement>('#g-secondary')!;
    const accent = this.root.querySelector<HTMLInputElement>('#g-accent')!;
    let pattern = l.pattern;

    const push = () => {
      const num = number.value.replace(/[^0-9]/g, '').slice(0, 2) || '7';
      number.value = num;
      o.onChange({
        teamName: team.value.trim() || 'Pixel Racing',
        driverName: (driver.value.trim() || 'YOU').toUpperCase(),
        number: num,
        primary: primary.value,
        secondary: secondary.value,
        accent: accent.value,
        pattern,
      });
    };
    [team, driver, number, primary, secondary, accent].forEach((el) => {
      el.addEventListener('input', push);
    });
    this.root.querySelectorAll<HTMLElement>('[data-pattern]').forEach((el) => {
      el.addEventListener('click', () => {
        pattern = el.dataset.pattern as PatternId;
        this.root.querySelectorAll('[data-pattern]').forEach((n) => n.classList.toggle('active', n === el));
        push();
      });
    });
    this.root.querySelectorAll<HTMLElement>('[data-act="back"]').forEach((el) => {
      el.addEventListener('click', o.onBack);
    });
  }

  // ------------------------------------------------------------------ draw
  draw(o: {
    onSave: (def: TrackDef) => void;
    onCancel: () => void;
  }): void {
    this.mount(`
      <div class="ui-screen">
        <div class="panel-wide draw-panel">
          <div class="screen-head">
            <h2>DRAW A CIRCUIT</h2>
            <span class="mode-tag">FREEHAND</span>
          </div>
          <div class="draw-wrap">
            <canvas id="draw-canvas" class="draw-canvas" width="800" height="460"></canvas>
            <div class="draw-hint" id="draw-hint">CLICK AND DRAG A LOOP · THE END JOINS THE PINK START MARKER · OVERLAPS BUILD AS BRIDGES</div>
            <div class="draw-error hidden" id="draw-error"></div>
          </div>
          <label class="field draw-length">
            <span class="field-label">TRACK LENGTH <b id="draw-len-val">3.00 KM</b></span>
            <input class="range" type="range" min="1" max="6" step="0.05" value="3" id="draw-len" />
            <span class="card-sub" id="draw-len-note">1–6 KM · DEFAULT 3 KM · DRAG TO STRETCH OR SHRINK IT</span>
          </label>
          <div class="draw-layout hidden" id="draw-layout">
            <div class="layout-head">
              <span class="field-label">CORNERS & DRS · LAID OUT AUTOMATICALLY</span>
              <b id="layout-len">0.00 KM</b>
            </div>
            <div class="corner-bank hidden" id="corner-bank-panel">
              <span class="field-label" id="corner-name">PICK A CORNER</span>
              <input class="range" type="range" min="0" max="12" step="1" value="0" id="corner-bank" />
              <b id="corner-bank-val">0°</b>
            </div>
            <div class="drs-list" id="drs-list"></div>
          </div>
          <div class="draw-bar">
            <label class="field inline"><span class="field-label">CIRCUIT NAME</span>
              <input class="textin" id="draw-name" maxlength="26" value="MY CIRCUIT" /></label>
            <button class="btn small" data-act="clear">CLEAR</button>
            <button class="btn small" data-act="cancel">BACK</button>
            <button class="btn small primary" data-act="build">BUILD 3D CIRCUIT</button>
            <button class="btn small primary hidden" data-act="save">SAVE CIRCUIT</button>
          </div>
        </div>
      </div>
    `);
    const canvas = this.root.querySelector<HTMLCanvasElement>('#draw-canvas')!;
    const g = canvas.getContext('2d')!;
    const hint = this.root.querySelector<HTMLElement>('#draw-hint')!;
    const errEl = this.root.querySelector<HTMLElement>('#draw-error')!;
    let pts: Array<{ x: number; z: number }> = [];
    let drawing = false;
    let lengthM = 3000;
    let built: TrackDef | null = null;
    let banking: number[] = [];
    let corners: CornerInfo[] = [];
    let cornerMarkerPoints: Array<{ x: number; z: number }> = [];
    let selectedCorner = -1;
    let activePath: TrackPath | null = null;
    let selectingCorner = false;

    // TrackPath works in metres (roughly a 400 m drawing extent), while the
    // editor canvas uses the original pointer coordinates in [-1, 1].
    // Convert the apexes back into the drawing's coordinate space.
    const updateCornerMarkers = (path: TrackPath): void => {
      if (!pts.length || !corners.length) {
        cornerMarkerPoints = [];
        return;
      }
      const drawMinX = Math.min(...pts.map((p) => p.x));
      const drawMaxX = Math.max(...pts.map((p) => p.x));
      const drawMinZ = Math.min(...pts.map((p) => p.z));
      const drawMaxZ = Math.max(...pts.map((p) => p.z));
      const bounds = path.bounds();
      const worldWidth = Math.max(1e-6, bounds.maxX - bounds.minX);
      const worldDepth = Math.max(1e-6, bounds.maxZ - bounds.minZ);
      cornerMarkerPoints = corners.map((corner) => {
        const apex = path.samples[corner.apex].pos;
        return {
          x: drawMinX + ((apex.x - bounds.minX) / worldWidth) * (drawMaxX - drawMinX),
          z: drawMinZ + ((apex.z - bounds.minZ) / worldDepth) * (drawMaxZ - drawMinZ),
        };
      });
    };

    const layoutEl = this.root.querySelector<HTMLElement>('#draw-layout')!;
    const cornerPanelEl = this.root.querySelector<HTMLElement>('#corner-bank-panel')!;
    const cornerNameEl = this.root.querySelector<HTMLElement>('#corner-name')!;
    const bankEl = this.root.querySelector<HTMLInputElement>('#corner-bank')!;
    const bankValEl = this.root.querySelector<HTMLElement>('#corner-bank-val')!;
    const drsEl = this.root.querySelector<HTMLElement>('#drs-list')!;
    const lenEl = this.root.querySelector<HTMLElement>('#layout-len')!;
    const buildBtn = this.root.querySelector<HTMLElement>('[data-act="build"]')!;
    const saveBtn = this.root.querySelector<HTMLElement>('[data-act="save"]')!;
    const lenInput = this.root.querySelector<HTMLInputElement>('#draw-len')!;
    const lenVal = this.root.querySelector<HTMLElement>('#draw-len-val')!;
    const lenNote = this.root.querySelector<HTMLElement>('#draw-len-note')!;

        const clampP = (p: { x: number; z: number }): { x: number; z: number } => ({ x: Math.max(-0.98, Math.min(0.98, p.x)), z: Math.max(-0.98, Math.min(0.98, p.z)) });


    const showLength = (metres: number, note: string): void => {
      const lo = 1000;
      const hi = 6000;
      lengthM = Math.max(lo, Math.min(hi, metres));
      lenInput.value = (lengthM / 1000).toFixed(2);
      lenVal.textContent = `${(lengthM / 1000).toFixed(2)} KM`;
      lenNote.textContent = note;
    };

    // a new stroke or a new length invalidates the corner layout below
    const invalidate = (): void => {
      built = null;
      banking = [];
      corners = [];
      cornerMarkerPoints = [];
      activePath = null;
      selectedCorner = -1;
      cornerPanelEl.classList.add('hidden');
      layoutEl.classList.add('hidden');
      saveBtn.classList.add('hidden');
      buildBtn.classList.remove('hidden');
    };

    const paint = () => {
      const w = canvas.width;
      const h = canvas.height;
      g.fillStyle = '#080d16';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(53,231,255,0.08)';
      g.lineWidth = 1;
      for (let x = 0; x <= w; x += 40) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
      for (let y = 0; y <= h; y += 40) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(w, y);
        g.stroke();
      }
      g.strokeStyle = 'rgba(255,61,129,0.18)';
      g.setLineDash([4, 6]);
      g.strokeRect(10, 10, w - 20, h - 20);
      g.setLineDash([]);
      if (pts.length > 1) {
        g.lineJoin = 'round';
        g.lineCap = 'round';
        const toPx = (p: { x: number; z: number }) => ({
          x: ((p.x + 1) / 2) * w,
          y: ((p.z + 1) / 2) * h,
        });
        g.beginPath();
        pts.forEach((p, i) => {
          const q = toPx(p);
          if (i === 0) g.moveTo(q.x, q.y);
          else g.lineTo(q.x, q.y);
        });
        g.strokeStyle = 'rgba(53,231,255,0.35)';
        g.lineWidth = 9;
        g.stroke();
        g.strokeStyle = '#35e7ff';
        g.lineWidth = 4;
        g.stroke();
        const first = toPx(pts[0]);
        const last = toPx(pts[pts.length - 1]);
        if (!drawing) {
          g.setLineDash([6, 6]);
          g.strokeStyle = 'rgba(255,61,129,0.9)';
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(last.x, last.y);
          g.lineTo(first.x, first.y);
          g.stroke();
          g.setLineDash([]);
        }
        g.fillStyle = '#ff3d81';
        g.fillRect(first.x - 4, first.y - 4, 8, 8);
      }

      // Number each detected corner directly on the drawing. These markers
      // use the same apex samples and order as the selectable T1/T2/T3 chips.
      if (!drawing && cornerMarkerPoints.length) {
        cornerMarkerPoints.forEach((corner, i) => {
          const x = ((corner.x + 1) / 2) * w;
          const y = ((corner.z + 1) / 2) * h;
          g.beginPath();
          g.arc(x, y, 14, 0, Math.PI * 2);
          g.fillStyle = i === selectedCorner ? '#ff3d81' : '#101a2c';
          g.fill();
          g.lineWidth = 2;
          g.strokeStyle = '#ffffff';
          g.stroke();
          g.fillStyle = '#ffffff';
          g.font = 'bold 13px monospace';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(String(i + 1), x, y + 0.5);
        });
      }
    };

    // handlers (merged from the broken draw-screen rewrite)
    let previous: number[] = [];
    let lastPreview = 0;

    const renderDrsZones = (path: TrackPath): void => {
      const n = path.count;
      drsEl.innerHTML = '';
      if (!path.drsZones.length) {
        drsEl.innerHTML = '<div class="drs-item"><span>NO DRS · LENGTHEN A STRAIGHT</span></div>';
        return;
      }
      for (const [i, zone] of path.drsZones.entries()) {
        const span = (zone.end - zone.start + n) % n;
        const metres = Math.round((span * path.spacing) / 10) * 10;
        drsEl.insertAdjacentHTML(
          'beforeend',
          `<div class="drs-item"><b>DRS ${i + 1}</b> <span>T${zone.from} → T${zone.to}</span> <em>${metres} M</em></div>`,
        );
      }
    };

    const renderLayoutImpl = (path: TrackPath): void => {
      activePath = path;
      lenEl.textContent = `${UI.fmtKm(path.length)} · ${corners.length} CORNERS`;
      renderDrsZones(path);
      if (corners[selectedCorner]) {
        cornerPanelEl.classList.remove('hidden');
        cornerNameEl.textContent = `T${selectedCorner + 1}  R ${Math.round(corners[selectedCorner].radius)}M  ${UI.bankDeg(banking[selectedCorner] ?? 0)}° BANK`;
        bankEl.value = String(banking[selectedCorner] ?? 0);
        bankValEl.textContent = `${UI.bankDeg(banking[selectedCorner] ?? 0)}°`;
      } else {
        cornerPanelEl.classList.add('hidden');
        cornerNameEl.textContent = corners.length ? 'TAP A NUMBERED CORNER ON THE MAP' : 'NO CORNERS DETECTED';
        bankEl.value = '';
        bankValEl.textContent = '—';
      }
      paint();
    };

    const renderLayout = (path: TrackPath): void => {
      layoutEl.classList.remove('hidden');
      renderLayoutImpl(path);
    };

    const previewLength = (force = false): void => {
      const now = performance.now();
      if (!force && now - lastPreview < 120) return;
      lastPreview = now;
      const res = buildDrawnTrack(pts, 'PREVIEW', 0);
      if (!res.def) return;
      const natural = polylineLength(res.def.points, true);
      const metres = Math.round(natural / 50) * 50;
      if (force) {
        const path = new TrackPath(res.def.points, 7, 0.55);
        corners = path.corners;
        updateCornerMarkers(path);
        if (banking.length !== corners.length) banking = corners.map((c) => autoBankFor(c.radius));
        renderLayoutImpl(path);
      }
      lenInput.min = '1';
      lenInput.max = '6';
      showLength(metres, 'NATURAL LENGTH OF YOUR LOOP · DRAG TO STRETCH OR SHRINK IT');
    };

    const addPoint = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = ((ev.clientX - r.left) / r.width) * 2 - 1;
      const nz = ((ev.clientY - r.top) / r.height) * 2 - 1;
      const p = clampP({ x: nx, z: nz });
      const last = pts[pts.length - 1];
      if (last && Math.hypot(last.x - p.x, last.z - p.z) < 0.005) return;
      pts.push(p);
      paint();
      if (drawing) previewLength();
    };

    canvas.addEventListener('pointerdown', (ev) => {
      if (!drawing && activePath && cornerMarkerPoints.length) {
        const rect = canvas.getBoundingClientRect();
        const x = ((ev.clientX - rect.left) / rect.width) * canvas.width;
        const y = ((ev.clientY - rect.top) / rect.height) * canvas.height;
        let hit = -1;
        let bestDistance = 20 * 20;
        cornerMarkerPoints.forEach((corner, i) => {
          const dx = ((corner.x + 1) / 2) * canvas.width - x;
          const dy = ((corner.z + 1) / 2) * canvas.height - y;
          const distance = dx * dx + dy * dy;
          if (distance <= bestDistance) {
            bestDistance = distance;
            hit = i;
          }
        });
        if (hit >= 0) {
          selectingCorner = true;
          selectedCorner = hit;
          renderLayoutImpl(activePath);
          ev.preventDefault();
          return;
        }
      }
      drawing = true;
      pts = [];
      invalidate();
      errEl.classList.add('hidden');
      try { canvas.setPointerCapture(ev.pointerId); } catch { /* synthetic/test pointers */ }
      addPoint(ev);
    });
    canvas.addEventListener('pointermove', (ev) => {
      if (drawing) addPoint(ev);
    });

    const stop = () => {
      if (selectingCorner) {
        selectingCorner = false;
        return;
      }
      drawing = false;
      if (pts.length) {
        paint();
        previewLength(true);
        layoutEl.classList.remove('hidden');
        hint.textContent = 'TAP A NUMBERED CORNER ON THE TRACK MAP TO ADJUST ITS BANKING';
      }
    };

    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    this.root.querySelector<HTMLElement>('[data-act="clear"]')?.addEventListener('click', () => {
      pts = [];
      errEl.classList.add('hidden');
      invalidate();
      layoutEl.classList.add('hidden');
      paint();
    });
    this.root.querySelector<HTMLElement>('[data-act="cancel"]')?.addEventListener('click', o.onCancel);

    const buildCurrent = (): boolean => {
      const name = this.root.querySelector<HTMLInputElement>('#draw-name')?.value ?? 'My Circuit';
      const res = buildDrawnTrack(pts, name, lengthM);
      if (res.error || !res.def) {
        errEl.textContent = res.error ?? 'Could not build that loop.';
        errEl.classList.remove('hidden');
        return false;
      }
      errEl.classList.add('hidden');
      const def = res.def;
      previous = banking;
      const path = new TrackPath(def.points, 7, def.elevation);
      corners = path.corners;
      updateCornerMarkers(path);
      banking = corners.map((c, i) => previous[i] ?? autoBankFor(c.radius));
      def.banking = banking.slice();
      built = def;
      if (selectedCorner >= corners.length) selectedCorner = -1;
      renderLayout(path);
      return true;
    };

    buildBtn.addEventListener('click', () => {
      if (!buildCurrent()) return;
      buildBtn.classList.add('hidden');
      saveBtn.classList.remove('hidden');
    });
    saveBtn.addEventListener('click', () => {
      if (!built) return;
      const name = this.root.querySelector<HTMLInputElement>('#draw-name')?.value ?? '';
      built.name = name.trim().slice(0, 28) || built.name;
      o.onSave(built);
    });

    lenInput.addEventListener('input', () => {
      lengthM = Math.max(1000, Math.min(6000, Number(lenInput.value) * 1000));
      lenVal.textContent = `${(lengthM / 1000).toFixed(2)} KM`;
    });
    bankEl.addEventListener('input', () => {
      if (!corners[selectedCorner]) return;
      banking[selectedCorner] = Number(bankEl.value);
      bankValEl.textContent = `${UI.bankDeg(banking[selectedCorner])}°`;
      if (built) {
        built.banking = banking.slice();
      }
    });

    paint();
  }

  // --------------------------------------------------------------- results
  results(o: {
    result: RaceResult;
    championship: boolean;
    roundInfo?: { round: number; total: number };
    drivers?: ChampDriver[];
    onRestart: () => void;
    onContinue: () => void;
    onMenu: () => void;
  }): void {
    const r = o.result;
    const player = r.standings.find((s) => s.isPlayer);
    const rows = r.standings
      .map(
        (s) => `
        <tr class="${s.isPlayer ? 'me' : ''}">
          <td class="pos">P${s.position}${s.penalty > 0 && s.positionBeforePenalty !== undefined && s.positionBeforePenalty !== s.position ? `<small class="pos-change">WAS P${s.positionBeforePenalty}</small>` : ''}</td>
          <td><span class="dot" style="background:${this.teamColor(r, s)}"></span>${esc(s.name)}</td>
          <td class="team">${esc(s.team)}</td>
          <td>${s.laps}</td>
          <td class="total">${s.totalTime ? `${s.finished ? '' : '~'}${formatTime(s.totalTime)}` : 'DNF'}${s.penalty > 0 ? `<em class="pen">+${s.penalty}S</em>` : ''}</td>
          <td>${s.bestLap ? formatTime(s.bestLap) : '—'}</td>
          ${o.championship ? `<td class="pts">+${POINTS_TABLE[s.position - 1] ?? 0}</td>` : ''}
        </tr>`,
      )
      .join('');
    this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>RACE RESULT</h2>
            <span class="mode-tag">${modeLabel(r.mode)} · ${r.laps} LAPS</span>
          </div>
          <div class="result-hero">
            <div class="hero-pos">P${player?.position ?? 1}</div>
            <div class="hero-meta">
              <div class="hero-title">${esc(r.trackName).toUpperCase()}</div>
              <div class="hero-sub">${esc(player?.team ?? '')} · FASTEST LAP ${r.fastestLap ? `${esc(r.fastestLap.name)} ${formatTime(r.fastestLap.time)}` : '—'}</div>
              ${player && player.penalty > 0 ? `<div class="hero-sub pen">TRACK LIMIT PENALTY +${player.penalty}S · ${player.positionBeforePenalty !== undefined && player.positionBeforePenalty !== player.position ? `POSITION REVISED P${player.positionBeforePenalty} → P${player.position}` : `FINAL POSITION P${player.position}`}</div>` : ''}
              ${o.roundInfo ? `<div class="hero-sub">ROUND ${o.roundInfo.round + 1} / ${o.roundInfo.total}</div>` : ''}
            </div>
          </div>
          <div class="table-wrap">
            <table class="standings">
              <thead>
                <tr><th>POS</th><th>DRIVER</th><th>TEAM</th><th>LAPS</th><th>TOTAL</th><th>BEST</th>${o.championship ? '<th>PTS</th>' : ''}</tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          ${r.standings.some((s) => !s.finished && !s.retired) ? '<div class="hero-sub">~ STILL RUNNING · TIME PROJECTED</div>' : ''}
          ${o.championship && o.drivers ? `<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${o.drivers.slice(0, 5).map((d, i) => `<b>${i + 1}. ${esc(d.name)} ${d.points}</b>`).join('')}</div>` : ''}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            <button class="btn small" data-act="restart">RESTART</button>
            <button class="btn primary" data-act="continue">${o.championship ? 'STANDINGS / NEXT ROUND' : 'CONTINUE'}</button>
          </div>
        </div>
      </div>
    `);
    this.root.querySelector<HTMLElement>('[data-act="menu"]')?.addEventListener('click', o.onMenu);
    this.root.querySelector<HTMLElement>('[data-act="restart"]')?.addEventListener('click', o.onRestart);
    this.root.querySelector<HTMLElement>('[data-act="continue"]')?.addEventListener('click', o.onContinue);
  }

  /**
   * The choice shown two seconds after the player takes the flag: watch the
   * rest of the field, or go to the results. The race keeps running behind
   * the card, so the live running count can be updated on it.
   */
  finishChoice(o: {
    position: number;
    total: number;
    running: number;
    retired: boolean;
    onSpectate: () => void;
    onResults: () => void;
    onMenu: () => void;
  }): void {
    this.mount(`
      <div class="ui-screen no-dim">
        <div class="panel finish-card">
          <div class="finish-head">${o.retired ? 'RETIRED · DNF' : `CHEQUERED FLAG · P${o.position}`}</div>
          <div class="finish-sub">${o.retired ? 'THE RACE CONTINUES WITHOUT YOU' : `OF ${o.total} DRIVERS`}</div>
          <div class="finish-live" id="finish-live">${o.running} STILL RUNNING</div>
          <div class="finish-actions">
            <button class="btn small" data-act="menu">MENU</button>
            <button class="btn small" data-act="results">RESULTS</button>
            <button class="btn primary" data-act="spectate">SPECTATE REMAINING</button>
          </div>
        </div>
      </div>
    `);
    this.root.querySelector<HTMLElement>('[data-act="spectate"]')?.addEventListener('click', o.onSpectate);
    this.root.querySelector<HTMLElement>('[data-act="results"]')?.addEventListener('click', o.onResults);
    this.root.querySelector<HTMLElement>('[data-act="menu"]')?.addEventListener('click', o.onMenu);
  }

  /** Small bar that stays out of the way while the player watches the field. */
  spectateBar(o: { running: number; onResults: () => void }): void {
    this.mount(`
      <div class="spectate-bar">
        <span class="spectate-tag">SPECTATING</span>
        <span class="spectate-live" id="finish-live">${o.running} STILL RUNNING</span>
        <button class="btn small" data-act="results">RESULTS (ESC)</button>
      </div>
    `);
    this.root.querySelector<HTMLElement>('[data-act="results"]')?.addEventListener('click', o.onResults);
  }

  /** Live running count, on the finish card or the spectate bar. */
  setFinishLive(text: string): void {
    const el = this.root.querySelector<HTMLElement>('#finish-live');
    if (el && el.textContent !== text) el.textContent = text;
  }

  private teamColor(r: RaceResult, s: { isPlayer: boolean; name: string }): string {
    if (s.isPlayer) return '#ff3d81';
    const idx = r.standings.findIndex((x) => x.name === s.name);
    const palette = ['#ff5a3c', '#f0f0f5', '#2158e0', '#2f7dff', '#1fa564', '#b7e86b', '#ffc02e', '#f2762c', '#7a4ddb', '#35e7ff'];
    return palette[idx % palette.length];
  }

  // ---------------------------------------------------------- championship
  championship(o: {
    state: ChampionshipState;
    drivers: ChampDriver[];
    constructors: Array<{ team: string; points: number }>;
    nextTrack: TrackDef | null;
    complete: boolean;
    onStart: () => void;
    onReset: () => void;
    onBack: () => void;
  }): void {
    const driverRows = o.drivers
      .map(
        (d, i) => `<tr class="${d.isPlayer ? 'me' : ''}"><td class="pos">${i + 1}</td><td>${esc(d.name)}</td><td class="team">${esc(d.team)}</td><td class="pts">${d.points}</td></tr>`,
      )
      .join('');
    const teamRows = o.constructors
      .map((c, i) => `<tr><td class="pos">${i + 1}</td><td>${esc(c.team)}</td><td class="pts">${c.points}</td></tr>`)
      .join('');
    this.mount(`
      <div class="ui-screen">
        <div class="panel-wide champ-panel">
          <div class="screen-head">
            <h2>CHAMPIONSHIP</h2>
            <span class="mode-tag">${o.complete ? 'SEASON COMPLETE' : `ROUND ${o.state.round + 1} / ${o.state.season.length}`}</span>
          </div>
          <div class="champ-next">
            <div>
              <div class="field-label">${o.complete ? 'FINAL CLASSIFICATION' : 'NEXT ROUND'}</div>
              <div class="hero-title">${o.nextTrack ? esc(o.nextTrack.name).toUpperCase() : 'SEASON OVER'}</div>
              <div class="card-sub">${o.state.season.length} ROUNDS · POINTS 25-18-15-12-10-8-6-4-2-1</div>
            </div>
            <div class="champ-actions">
              <button class="btn primary" data-act="start" ${o.complete ? 'disabled' : ''}>${o.complete ? 'SEASON COMPLETE' : 'START ROUND'}</button>
              <button class="btn small" data-act="reset">NEW SEASON</button>
              <button class="btn small" data-act="back">MENU</button>
            </div>
          </div>
          <div class="champ-tables">
            <div class="table-wrap">
              <div class="table-title">DRIVERS</div>
              <table class="standings"><thead><tr><th>POS</th><th>DRIVER</th><th>TEAM</th><th>PTS</th></tr></thead><tbody>${driverRows}</tbody></table>
            </div>
            <div class="table-wrap">
              <div class="table-title">CONSTRUCTORS</div>
              <table class="standings"><thead><tr><th>POS</th><th>TEAM</th><th>PTS</th></tr></thead><tbody>${teamRows}</tbody></table>
            </div>
          </div>
        </div>
      </div>
    `);
    this.root.querySelector<HTMLElement>('[data-act="start"]')?.addEventListener('click', o.onStart);
    this.root.querySelector<HTMLElement>('[data-act="reset"]')?.addEventListener('click', o.onReset);
    this.root.querySelector<HTMLElement>('[data-act="back"]')?.addEventListener('click', o.onBack);
  }

  // -------------------------------------------------------------- settings
  settings(o: {
    graphics: GraphicsSettings;
    onChange: (g: GraphicsSettings) => void;
    onSteer: (value: number) => void;
    onBack: () => void;
  }): void {
    const g: GraphicsSettings = { ...o.graphics };
    const resolutions: ResId[] = ['320x180', '426x240', '640x360'];
    const steerPct = Math.round(g.steer * 100);
    this.mount(`
      <div class="ui-screen">
        <div class="panel-narrow settings-panel">
          <div class="screen-head">
            <h2>SETTINGS</h2>
            <span class="mode-tag">GAMEPLAY &amp; DISPLAY</span>
          </div>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">DRIVING</span><span class="set-value" id="val-steer">${steerPct}%</span></div>
            <span class="field-label">STEERING SENSITIVITY</span>
            <input class="range" type="range" min="30" max="200" step="5" value="${steerPct}" data-steer />
            <div class="set-scale"><span>SOFT</span><span>BALANCED</span><span>SHARP</span></div>
            <div class="card-sub">HIGHER TURNS THE WHEELS FASTER · APPLIES IN RACE INSTANTLY</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">PICTURE</span></div>
            <span class="field-label">RENDER RESOLUTION</span>
            <div class="seg settings-res">
              ${resolutions.map((r) => `<button class="segbtn${g.res === r ? ' active' : ''}" data-res="${r}">${r.replace('x', ' × ')}</button>`).join('')}
            </div>
            <div class="card-sub">LOWER IS CHUNKIER · HIGHER IS SHARPER</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">FILTER</span></div>
            <button class="optbtn${g.crt ? ' active' : ''}" data-crt>
              <b>CRT SCANLINES</b><span>${g.crt ? 'ON' : 'OFF'}</span>
            </button>
            <div class="card-sub">RETRO SCANLINES ACROSS THE WHOLE SCREEN</div>
          </section>

          <div class="screen-actions">
            <button class="btn small primary" data-act="back">BACK</button>
          </div>
        </div>
      </div>
    `);
    const steer = this.root.querySelector<HTMLInputElement>('[data-steer]');
    const steerValue = this.root.querySelector<HTMLElement>('#val-steer');
    steer?.addEventListener('input', () => {
      const value = Number(steer.value) / 100;
      g.steer = value;
      if (steerValue) steerValue.textContent = `${Math.round(value * 100)}%`;
      o.onSteer(value);
      o.onChange({ ...g });
    });
    // update the controls in place: re-mounting the whole screen just to flip
    // a highlight was pointless work on every click
    this.root.querySelectorAll<HTMLElement>('[data-res]').forEach((el) => {
      el.addEventListener('click', () => {
        g.res = el.dataset.res as ResId;
        this.root.querySelectorAll<HTMLElement>('[data-res]').forEach((n) => {
          n.classList.toggle('active', n === el);
        });
        o.onChange({ ...g });
      });
    });
    this.bindOpt('crt', (_, on) => {
      g.crt = on;
      o.onChange({ ...g });
    });
    this.root.querySelector<HTMLElement>('[data-act="back"]')?.addEventListener('click', o.onBack);
  }

  /** Wire an ON/OFF button and keep its label and highlight in sync. */
  private bindOpt(attr: string, onChange: (key: string, on: boolean) => void): void {
    this.root.querySelectorAll<HTMLElement>(`[data-${attr}]`).forEach((el) => {
      el.addEventListener('click', () => {
        const on = !el.classList.contains('active');
        el.classList.toggle('active', on);
        const value = el.querySelector('span');
        if (value) value.textContent = on ? 'ON' : 'OFF';
        onChange(el.dataset[attr] ?? '', on);
      });
    });
  }

  // ----------------------------------------------------------------- pause
  pause(o: {
    penalties: boolean;
    collisions: boolean;
    steer: number;
    onPenalties: (on: boolean) => void;
    onCollisions: (on: boolean) => void;
    onSteer: (value: number) => void;
    onResume: () => void;
    onControls: () => void;
    onRestart: () => void;
    onQuit: () => void;
  }): void {
    const steerPct = Math.round(o.steer * 100);
    this.mount(`
      <div class="ui-screen">
        <div class="panel-narrow pause-panel">
          <div class="screen-head">
            <h2>PAUSED</h2>
            <span class="mode-tag">RACE CONTROL</span>
          </div>
          <section class="set-section">
            <div class="set-head"><span class="set-kicker">STEERING</span><span class="set-value" id="val-steer">${steerPct}%</span></div>
            <input class="range" type="range" min="30" max="200" step="5" value="${steerPct}" data-steer />
            <div class="set-scale"><span>SOFT</span><span>BALANCED</span><span>SHARP</span></div>
          </section>
          <div class="field-label">RACE OPTIONS</div>
          <div class="pause-opts">
            <button class="optbtn${o.penalties ? ' active' : ''}" data-opt="penalties">
              <b>TRACK LIMIT PENALTIES</b><span>${o.penalties ? 'ON' : 'OFF'}</span>
            </button>
            <button class="optbtn${o.collisions ? ' active' : ''}" data-opt="collisions">
              <b>CAR COLLISIONS</b><span>${o.collisions ? 'ON' : 'OFF'}</span>
            </button>
          </div>
          <div class="field-label">RACE</div>
          <div class="menu pause-menu">
            <button class="btn primary" data-act="resume"><span>RESUME</span><small>BACK TO THE COCKPIT</small></button>
            <button class="btn" data-act="controls"><span>CONTROLS</span><small>KEYBINDS</small></button>
            <button class="btn" data-act="restart"><span>RESTART RACE</span><small>NEW GRID</small></button>
            <button class="btn" data-act="quit"><span>QUIT TO MENU</span><small>LEAVE THE SESSION</small></button>
          </div>
        </div>
      </div>
    `);
    const steer = this.root.querySelector<HTMLInputElement>('[data-steer]');
    const steerValue = this.root.querySelector<HTMLElement>('#val-steer');
    steer?.addEventListener('input', () => {
      const value = Number(steer.value) / 100;
      if (steerValue) steerValue.textContent = `${Math.round(value * 100)}%`;
      o.onSteer(value);
    });
    this.bindOpt('opt', (key, on) => {
      if (key === 'penalties') o.onPenalties(on);
      else if (key === 'collisions') o.onCollisions(on);
    });
    this.root.querySelector<HTMLElement>('[data-act="resume"]')?.addEventListener('click', o.onResume);
    this.root.querySelector<HTMLElement>('[data-act="controls"]')?.addEventListener('click', o.onControls);
    this.root.querySelector<HTMLElement>('[data-act="restart"]')?.addEventListener('click', o.onRestart);
    this.root.querySelector<HTMLElement>('[data-act="quit"]')?.addEventListener('click', o.onQuit);
  }

  // --------------------------------------------------------------- controls
  controls(o: { keybinds: Keybinds; onChange: (k: Keybinds) => void; onBack: () => void }): void {
    const binds: Keybinds = { ...o.keybinds };
    let listening: ControlAction | null = null;

    const draw = () => {
      this.mount(`
        <div class="ui-screen">
          <div class="panel-narrow controls-panel">
            <div class="screen-head">
              <h2>CONTROLS</h2>
              <span class="mode-tag">KEYBOARD</span>
            </div>
            <div class="ctrl-grid">
              ${CONTROL_ORDER.map(
                (a) => `
                <div class="ctrl-row">
                  <span class="ctrl-name">${CONTROL_LABEL[a]}</span>
                  <button class="keybtn${listening === a ? ' listening' : ''}" data-bind="${a}">
                    ${listening === a ? 'PRESS A KEY' : keyLabel(binds[a])}
                  </button>
                </div>`,
              ).join('')}
            </div>
            <div class="ctrl-note">CLICK A KEY TO REBIND · ARROW KEYS ALWAYS STEER · ESC CLOSES A REBIND</div>
            <div class="screen-actions">
              <button class="btn small" data-act="reset">RESET DEFAULTS</button>
              <button class="btn primary" data-act="back">DONE</button>
            </div>
          </div>
        </div>
      `);
      this.root.querySelectorAll<HTMLElement>('[data-bind]').forEach((el) => {
        el.addEventListener('click', () => {
          listening = el.dataset.bind as ControlAction;
          draw();
        });
      });
      this.root.querySelector<HTMLElement>('[data-act="reset"]')?.addEventListener('click', () => {
        Object.assign(binds, DEFAULT_KEYBINDS);
        listening = null;
        o.onChange({ ...binds });
        draw();
      });
      this.root.querySelector<HTMLElement>('[data-act="back"]')?.addEventListener('click', () => {
        window.removeEventListener('keydown', onKey, true);
        o.onBack();
      });
    };

    const onKey = (ev: KeyboardEvent) => {
      if (!listening) return;
      ev.preventDefault();
      ev.stopPropagation();
      if (ev.code !== 'Escape') {
        binds[listening] = ev.code;
        o.onChange({ ...binds });
      }
      listening = null;
      draw();
    };
    window.addEventListener('keydown', onKey, true);
    draw();
  }

  // Top-level helpers used by the draw screen must live on the class body so
  // renderLayout/previewLength can call them without touching the draw scope.
  static fmtKm(m: number): string {
    return `${m / 1000}`.padStart(4, '0').slice(0, 4) + ' KM';
  }
  static meterTag(m: number): string {
    // This helper is also used in textContent labels, so it must return text,
    // never an HTML fragment.
    return `${Math.round(m)} M`;
  }
  static bankDeg(v: number): string {
    return v.toFixed(v % 1 ? 1 : 0);
  }
  static zoneTag(from: number, to: number): string {
    return `<span>T${from} → T${to}</span>`;
  }

}
