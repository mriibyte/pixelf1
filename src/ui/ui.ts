import type {
  AudioSettings,
  ControllerSettings,
  Difficulty,
  GameMode,
  GraphicsSettings,
  KerbStyle,
  Keybinds,
  LiveryConfig,
  PatternId,
  RaceRules,
  ResId,
  SavedTrack,
  ThemeId,
  TrackDef,
  TrackSettings,
  WeatherMode,
  BarrierStyle,
  SceneryKind,
} from '../types';
import { DEFAULT_KEYBINDS } from '../types';
import {
  CONTROL_LABEL,
  CONTROL_ORDER,
  keyLabel,
  validateBinding,
  type ControlAction,
} from '../core/keybinds';
import { savedToTrackDef } from '../track/custom';
import {
  DIFFICULTY_LABEL,
  KERB_LABEL,
  PATTERN_LABEL,
  THEME_LABEL,
} from '../types';
import { buildDrawnTrack, polylineLength, validateDrawnOverlapCount } from '../track/loopBuilder';
import { createStarterShape } from '../track/starterShapes';
import { TrackPath, autoBankFor, type CornerInfo } from '../track/path';
import { validatePitLaneGeometry } from '../track/geometry';
import { COMPOUND_ORDER, TYRES, type TyreCompound } from '../car/tyres';
import { formatTime } from '../core/format';
import { RES_ORDER } from '../core/resolutions';
import type { ChampDriver, ChampionshipState } from '../game/championship';
import { POINTS_TABLE } from '../game/championship';

import type { RaceResult } from '../game/race';
import { RULE_PRESETS, rulePresetId, strategyPlan, type RulePresetId } from '../game/rules';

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
  switch (mode) {
    case 'time': return 'TIME TRIAL';
    case 'championship': return 'CHAMPIONSHIP';
    case 'practice': return 'PRACTICE';
    case 'qualifying': return 'QUALIFYING';
    default: return 'QUICK RACE';
  }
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
  private finishRunning = 0;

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
    onPractice: () => void;
    onQualify: () => void;
    onGarage: () => void;
    onDraw: () => void;
    onSettings: () => void;
  }): void {
    this.mount(`
      <div class="ui-screen home-screen">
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
            <button class="btn" data-act="practice"><span>PRACTICE</span><small>FULL GRID · NO POINTS</small></button>
            <button class="btn" data-act="qualify"><span>QUALIFY</span><small>SET THE GRID · ONE FLYING LAP</small></button>
            <button class="btn" data-act="champ"><span>CHAMPIONSHIP</span><small>SEASON CALENDAR · POINTS</small></button>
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
      practice: o.onPractice,
      qualify: o.onQualify,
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
    const customDefs = o.customs.map((t) => savedToTrackDef(t));
    const card = (def: TrackDef, saved?: SavedTrack) => {
      const extra = saved ? ` · ${saved.width}M · ${KERB_LABEL[saved.kerb]}` : '';
      return `
        <div class="track-card" data-pick="${esc(def.id)}">
          <canvas class="thumb" width="300" height="150" data-thumb="${esc(def.id)}"></canvas>
          <div class="card-meta">
            <div class="card-name">${esc(def.name)}</div>
            <div class="card-sub">${def.builtin ? 'OFFICIAL CIRCUIT' : 'CUSTOM CIRCUIT'}${extra}</div>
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
            ${o.customs.map((t) => card(savedToTrackDef(t), t)).join('')}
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

    const all = [...o.presets, ...customDefs];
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
    onStart: (startFromPit: boolean) => void;
    onQuit: () => void;
  }): void {
    let chosen = o.tyre;
    let startFromPit = false;
    const wet = o.weather === 'wet';
    const strategy = (c: TyreCompound): string =>
      strategyPlan(o.laps, o.trackLength, c, wet, TYRES[c].wearRate).text;
    this.mount(`
      <div class="ui-screen briefing-screen">
        <div class="panel-wide briefing-panel">
          <div class="briefing-head">
            <div>
              <span class="mode-tag">${modeLabel(o.mode)}</span>
              <h2>${esc(o.track.name)}</h2>
              <div class="card-sub">${o.track.builtin ? 'OFFICIAL CIRCUIT' : 'CUSTOM CIRCUIT'} · ${DIFFICULTY_LABEL[o.difficulty]}</div>
            </div>
            <button class="btn primary brief-go" data-act="go">${o.mode === 'qualifying' ? 'START QUALIFYING' : o.mode === 'practice' ? 'START PRACTICE' : 'LIGHTS OUT'}</button>
          </div>
          <div class="briefing-body">
            <canvas class="briefing-map" width="420" height="250" id="brief-map"></canvas>
            <div class="briefing-facts">
              <div class="fact"><span>LENGTH</span><b>${(o.trackLength / 1000).toFixed(2)} KM</b></div>
              <div class="fact"><span>${o.mode === 'qualifying' ? 'SESSION' : 'LAPS'}</span><b>${o.mode === 'qualifying' ? '5 MIN' : o.laps}</b></div>
              <div class="fact"><span>WEATHER</span><b>${THEME_LABEL[o.weather]}</b></div>
              <div class="fact"><span>TRACK</span><b>${wet ? 'WET' : 'DRY'}</b></div>
              <div class="fact"><span>STRATEGY</span><b id="brief-strategy">${strategy(chosen)}</b></div>
            </div>
          </div>
          ${o.mode === 'qualifying' ? `<div class="quali-start-picker">
            <div class="field-label">QUALIFYING START</div>
            <div class="seg">
              <button class="segbtn active" data-quali-start="grid">GRID START</button>
              <button class="segbtn" data-quali-start="pit">PIT LANE · OUT LAP</button>
            </div>
            <div class="card-sub">PIT LANE START GIVES YOU AN UNTIMED OUT LAP BEFORE YOUR FIRST FLYING LAP.</div>
          </div>` : ''}
          <div class="field-label">AVAILABLE TYRES · PICK YOUR STARTING SET</div>
          <div class="brief-tyres">
            ${COMPOUND_ORDER.map(
              (c) =>
                `<button class="brief-tyre${chosen === c ? ' active' : ''}" data-brief-tyre="${c}" style="--tyre:${TYRES[c].color}"><b>${TYRES[c].short}</b><span>${TYRES[c].label}</span><em>${TYRES[c].note}</em></button>`,
            ).join('')}
          </div>
          <div class="briefing-foot">
            <span class="card-sub">${o.mode === 'qualifying' ? '5 MIN SESSION · BEST LAP SETS THE STARTING GRID' : 'ENTER / LIGHTS OUT TO START · 1-5 CHANGES PIT TYRES DURING THE RACE'}</span>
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
      const line = this.root.querySelector<HTMLElement>('#brief-strategy');
      if (line) line.textContent = strategy(c);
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
      o.onStart(startFromPit);
    };
    window.addEventListener('keydown', onKey);

    this.root.querySelectorAll<HTMLElement>('[data-brief-tyre]').forEach((el) => {
      el.addEventListener('click', () => select(el.dataset.briefTyre as TyreCompound));
    });
    this.root.querySelectorAll<HTMLElement>('[data-quali-start]').forEach((el) => {
      el.addEventListener('click', () => {
        startFromPit = el.dataset.qualiStart === 'pit';
        this.root.querySelectorAll<HTMLElement>('[data-quali-start]').forEach((button) => {
          button.classList.toggle('active', button === el);
        });
      });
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
    onQualify?: () => void;
  }): void {
    const settings = { ...o.settings };
    let diff = o.difficulty;
    const solo = o.mode === 'time' || o.mode === 'qualifying';
    const startLabel =
      o.mode === 'qualifying'
        ? 'START QUALIFYING'
        : o.mode === 'practice'
          ? 'START PRACTICE'
          : 'START RACE';
    const themes: ThemeId[] = ['daylight', 'sunset', 'night'];
    const weatherModes: WeatherMode[] = ['dry', 'dynamic', 'wet'];
    const barriers: BarrierStyle[] = ['concrete', 'armco', 'tecpro', 'street'];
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

              <div class="field-label">TIME OF DAY</div>
              <div class="theme-grid">
                ${themes.map((t) => `<button class="theme-card theme-${t}${t === settings.theme ? ' active' : ''}" data-theme="${t}"><span>${THEME_LABEL[t]}</span></button>`).join('')}
              </div>
              <div class="field-label">WEATHER SYSTEM</div>
              <div class="seg weather-mode-options">
                ${weatherModes.map((mode) => `<button class="segbtn${(settings.weatherMode ?? 'dynamic') === mode ? ' active' : ''}" data-weather="${mode}">${mode === 'dynamic' ? 'DYNAMIC FORECAST' : mode === 'dry' ? 'DRY' : 'WET START'}</button>`).join('')}
              </div>
              <div class="card-sub">DYNAMIC WEATHER CAN CHANGE MID-SESSION. THE FORECAST SHOWS RAIN PROBABILITY AND ETA.</div>

              <div class="field-label">KERB STYLE</div>
              <div class="seg">
                ${kerbs.map((k) => `<button class="segbtn${k === settings.kerb ? ' active' : ''}" data-kerb="${k}"><i style="background:${KERB_PREVIEW[k]}"></i>${KERB_LABEL[k]}</button>`).join('')}
              </div>
              <div class="field-label">BARRIER SYSTEM</div>
              <div class="seg barrier-options">
                ${barriers.map((barrier) => `<button class="segbtn${(settings.barrierStyle ?? 'armco') === barrier ? ' active' : ''}" data-barrier="${barrier}">${barrier.toUpperCase()}</button>`).join('')}
              </div>
              <label class="field">
                <span class="field-label">RUNOFF BEFORE BARRIER <b id="val-runoff">${settings.runoffWidth ?? 6} M</b></span>
                <input class="range" type="range" min="2" max="22" step="1" value="${settings.runoffWidth ?? 6}" data-runoff />
              </label>
            </div>

            <div class="setup-col">
              <label class="field">
                <span class="field-label">TRACK WIDTH <b id="val-width">${settings.width} M</b></span>
                <input class="range" type="range" min="14" max="24" step="1" value="${settings.width}" data-range="width" />
              </label>
              ${o.mode === 'qualifying' ? `<div class="field qualifying-session-length">
                <span class="field-label">SESSION LENGTH <b>5 MINUTES</b></span>
                <div class="card-sub">TIMED SESSION · COMPLETE YOUR CURRENT FLYING LAP AFTER THE FLAG</div>
              </div>` : `<label class="field">
                <span class="field-label">RACE DISTANCE <b id="val-laps">${settings.laps} LAPS</b></span>
                <input class="range" type="range" min="1" max="10" step="1" value="${settings.laps}" data-range="laps" />
              </label>`}
              ${solo ? '' : `<label class="field">
                <span class="field-label">STARTING GRID <b id="val-grid">P${settings.grid ?? 10} OF 10</b></span>
                <input class="range" type="range" min="1" max="10" step="1" value="${settings.grid ?? 10}" data-range="grid" />
              </label>`}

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
                <button class="btn primary big-start" data-act="start">${startLabel}</button>
                ${o.onQualify ? '<button class="btn small" data-act="qualify">QUALIFY FOR THE GRID</button>' : ''}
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
        } else if (el.dataset.range === 'grid') {
          settings.grid = Number(el.value);
          const label = this.root.querySelector('#val-grid');
          if (label) label.textContent = `P${settings.grid} OF 10`;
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
      qualify: () => o.onQualify?.(),
    };
    this.root.querySelectorAll<HTMLElement>('[data-act]').forEach((el) => {
      const act = el.dataset.act;
      if (act && acts[act]) el.addEventListener('click', acts[act]);
    });
  }

  private diffNote(d: Difficulty): string {
    if (d === 'rookie') return 'More forgiving AI pace. Steering assist is controlled separately in Settings.';
    if (d === 'ace') return 'Maximum AI pace. Steering assist remains your choice in Settings.';
    return 'Balanced AI pace. Choose steering assist separately in Settings.';
  }

  // ---------------------------------------------------------------- garage
  garage(o: {
    livery: LiveryConfig;
    autoRotate: boolean;
    onChange: (l: LiveryConfig) => void;
    onZoom: (delta: number) => void;
    onAutoRotate: (on: boolean) => void;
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
            <button class="btn small" data-act="zoom-out">ZOOM −</button>
            <button class="btn small" data-act="zoom-in">ZOOM +</button>
            <button class="btn small${o.autoRotate ? ' active' : ''}" data-act="auto">TURNTABLE ${o.autoRotate ? 'ON' : 'OFF'}</button>
            <button class="btn primary" data-act="back">SAVE &amp; BACK</button>
          </div>
        </div>
        <div class="corner-legend">DRAG TO ROTATE THE CAR · MOUSE WHEEL OR ZOOM BUTTONS · PICK COLOURS AND WATCH IT UPDATE</div>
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
    let autoOn = o.autoRotate;
    this.root.querySelector<HTMLElement>('[data-act="zoom-in"]')?.addEventListener('click', () => o.onZoom(-0.15));
    this.root.querySelector<HTMLElement>('[data-act="zoom-out"]')?.addEventListener('click', () => o.onZoom(0.15));
    this.root.querySelector<HTMLElement>('[data-act="auto"]')?.addEventListener('click', (ev) => {
      autoOn = !autoOn;
      const btn = ev.currentTarget as HTMLElement;
      btn.classList.toggle('active', autoOn);
      btn.textContent = `TURNTABLE ${autoOn ? 'ON' : 'OFF'}`;
      o.onAutoRotate(autoOn);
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
    this.mount(
      '<div class="ui-screen">' +
        '<div class="panel-wide draw-panel">' +
          '<div class="screen-head"><h2>DRAW A CIRCUIT</h2><span class="mode-tag">TRACK DESIGNER</span></div>' +
          '<div class="draw-toolbar">' +
            '<div class="draw-toolset" aria-label="Drawing mode">' +
              '<button class="btn small active" type="button" data-draw-mode="freehand">FREEHAND</button>' +
              '<button class="btn small" type="button" data-draw-mode="points">PLACE POINTS</button>' +
            '</div>' +
            '<div class="draw-toolset" aria-label="Edit track">' +
              '<button class="btn small" type="button" data-draw-edit="undo" disabled>UNDO</button>' +
              '<button class="btn small" type="button" data-draw-edit="redo" disabled>REDO</button>' +
              '<button class="btn small" type="button" data-draw-edit="reverse" disabled>REVERSE</button>' +
            '</div>' +
            '<div class="draw-toolset draw-zoom" aria-label="Canvas zoom">' +
              '<button class="btn small" type="button" data-draw-zoom="out" aria-label="Zoom out">−</button>' +
              '<span id="draw-zoom-value">100%</span>' +
              '<button class="btn small" type="button" data-draw-zoom="in" aria-label="Zoom in">+</button>' +
              '<button class="btn small" type="button" data-draw-zoom="reset">FIT</button>' +
            '</div>' +
            '<div class="draw-presets"><span class="field-label">STARTER SHAPES</span>' +
              '<button class="btn small" type="button" data-draw-template="grand-prix">GRAND PRIX</button>' +
              '<button class="btn small" type="button" data-draw-template="flowing">FLOWING</button>' +
              '<button class="btn small" type="button" data-draw-template="technical">TECHNICAL</button>' +
              '<button class="btn small" type="button" data-draw-template="street">STREET</button>' +
              '<button class="btn small" type="button" data-draw-template="oval">OVAL</button>' +
              '<button class="btn small" type="button" data-draw-template="kart">KART</button>' +
            '</div>' +
          '</div>' +
          '<div class="draw-wrap">' +
            '<canvas id="draw-canvas" class="draw-canvas" width="900" height="520"></canvas>' +
            '<div class="draw-hint" id="draw-hint">DRAW A CLOSED LOOP · BRING THE END NEAR THE PINK START MARKER</div>' +
            '<div class="draw-error hidden" id="draw-error"></div>' +
          '</div>' +
          '<div class="draw-controls">' +
            '<div class="draw-metric"><span class="field-label">AUTO LAP PREDICTION</span><b id="draw-len-val">— KM</b><small id="draw-len-note">ESTIMATED FROM THE DRAWN LINE</small></div>' +
            '<label class="field draw-control"><span class="field-label">TARGET LENGTH <b id="draw-length-val">AUTO</b></span><input class="range" type="range" min="1" max="8" step="0.05" value="3" id="draw-length" /><small id="draw-length-note">AUTO TARGET · MOVE THE SLIDER TO OVERRIDE</small></label>' +
            '<label class="field draw-control"><span class="field-label">SMOOTHNESS <b id="draw-smooth-val">58%</b></span><input class="range" type="range" min="0" max="100" step="1" value="58" id="draw-smooth" /><small>LOW PRESERVES SHARP TURNS · HIGH CLEANS POINTER WOBBLE</small></label>' +
            '<label class="field draw-control"><span class="field-label">TRACK WIDTH <b id="draw-width-val">14 M</b></span><input class="range" type="range" min="8" max="24" step="1" value="14" id="draw-width" /><small>SET THE TARMAC WIDTH BEFORE BUILDING</small></label>' +
          '</div>' +
          '<div class="draw-env-controls">' +
            '<div class="field-label">CIRCUIT ENVIRONMENT BUILDER</div>' +
            '<div class="env-placement-row">' +
              '<select class="textin" id="env-object-kind">' +
                '<option value="grandstand">GRANDSTAND</option><option value="billboard">TRACKSIDE BOARD</option>' +
                '<option value="building">BUILDING</option><option value="hotel">HOTEL</option><option value="tree">TREE</option>' +
                '<option value="tunnel">TUNNEL</option><option value="water">WATER / HARBOUR</option>' +
              '</select>' +
              '<button class="btn small" id="env-place-object" type="button">PLACE OBJECT ON MAP</button>' +
              '<button class="btn small" id="env-remove-object" type="button">REMOVE LAST</button>' +
              '<span class="card-sub" id="env-placement-note">BUILD THE TRACK, THEN PLACE OBJECTS BY CLICKING THE MAP.</span>' +
            '</div>' +
            '<div class="env-tuning-grid">' +
              '<label class="field"><span class="field-label">START / FINISH POSITION <b id="env-start-value">0%</b></span><input class="range" type="range" id="env-start-offset" min="0" max="98" step="1" value="0" /></label>' +
              '<label class="field"><span class="field-label">PIT ENTRY POSITION <b id="env-pit-value">86%</b></span><input class="range" type="range" id="env-pit-entry" min="72" max="96" step="1" value="86" /></label>' +
              '<label class="field"><span class="field-label">ELEVATION SCALE <b id="env-elevation-value">1.0×</b></span><input class="range" type="range" id="env-elevation" min="35" max="250" step="5" value="100" /></label>' +
              '<label class="field"><span class="field-label">RUNOFF WIDTH <b id="env-runoff-value">6 M</b></span><input class="range" type="range" id="env-runoff" min="2" max="22" step="1" value="6" /></label>' +
              '<label class="field"><span class="field-label">BARRIER STYLE</span><select class="textin" id="env-barrier"><option value="armco">ARMCO / RAIL</option><option value="concrete">CONCRETE WALL</option><option value="tecpro">TECPRO BLOCKS</option><option value="street">STREET WALL</option></select></label>' +
            '</div>' +
          '</div>' +
          '<div class="draw-layout hidden" id="draw-layout">' +
            '<div class="layout-head"><span class="field-label">CORNERS & DRS · DETECTED FROM THE BUILT LINE</span><b id="layout-len">0.00 KM</b></div>' +
            '<div class="corner-bank hidden" id="corner-bank-panel">' +
              '<span class="field-label" id="corner-name">PICK A CORNER</span>' +
              '<input class="range" type="range" min="0" max="12" step="1" value="0" id="corner-bank" />' +
              '<b id="corner-bank-val">0°</b>' +
            '</div>' +
            '<div class="drs-list" id="drs-list"></div>' +
          '</div>' +
          '<div class="draw-bar">' +
            '<label class="field inline"><span class="field-label">CIRCUIT NAME</span><input class="textin" id="draw-name" maxlength="26" value="MY CIRCUIT" /></label>' +
            '<button class="btn small" data-act="clear">CLEAR</button>' +
            '<button class="btn small" data-act="cancel">BACK</button>' +
            '<button class="btn small primary" data-act="build">BUILD 3D CIRCUIT</button>' +
            '<button class="btn small primary hidden" data-act="save">SAVE CIRCUIT</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    const canvas = this.root.querySelector<HTMLCanvasElement>('#draw-canvas')!;
    const g = canvas.getContext('2d')!;
    const hint = this.root.querySelector<HTMLElement>('#draw-hint')!;
    const errEl = this.root.querySelector<HTMLElement>('#draw-error')!;
    const lenVal = this.root.querySelector<HTMLElement>('#draw-len-val')!;
    const lenNote = this.root.querySelector<HTMLElement>('#draw-len-note')!;
    const lengthInput = this.root.querySelector<HTMLInputElement>('#draw-length')!;
    const lengthVal = this.root.querySelector<HTMLElement>('#draw-length-val')!;
    const lengthNote = this.root.querySelector<HTMLElement>('#draw-length-note')!;
    const smoothInput = this.root.querySelector<HTMLInputElement>('#draw-smooth')!;
    const smoothVal = this.root.querySelector<HTMLElement>('#draw-smooth-val')!;
    const widthInput = this.root.querySelector<HTMLInputElement>('#draw-width')!;
    const widthVal = this.root.querySelector<HTMLElement>('#draw-width-val')!;
    const layoutEl = this.root.querySelector<HTMLElement>('#draw-layout')!;
    const cornerPanelEl = this.root.querySelector<HTMLElement>('#corner-bank-panel')!;
    const cornerNameEl = this.root.querySelector<HTMLElement>('#corner-name')!;
    const bankEl = this.root.querySelector<HTMLInputElement>('#corner-bank')!;
    const bankValEl = this.root.querySelector<HTMLElement>('#corner-bank-val')!;
    const drsEl = this.root.querySelector<HTMLElement>('#drs-list')!;
    const lenEl = this.root.querySelector<HTMLElement>('#layout-len')!;
    const buildBtn = this.root.querySelector<HTMLElement>('[data-act="build"]')!;
    const saveBtn = this.root.querySelector<HTMLElement>('[data-act="save"]')!;
    const envObjectKind = this.root.querySelector<HTMLSelectElement>('#env-object-kind')!;
    const envPlaceButton = this.root.querySelector<HTMLButtonElement>('#env-place-object')!;
    const envRemoveButton = this.root.querySelector<HTMLButtonElement>('#env-remove-object')!;
    const envPlacementNote = this.root.querySelector<HTMLElement>('#env-placement-note')!;
    const envStart = this.root.querySelector<HTMLInputElement>('#env-start-offset')!;
    const envPit = this.root.querySelector<HTMLInputElement>('#env-pit-entry')!;
    const envElevation = this.root.querySelector<HTMLInputElement>('#env-elevation')!;
    const envRunoff = this.root.querySelector<HTMLInputElement>('#env-runoff')!;
    const envBarrier = this.root.querySelector<HTMLSelectElement>('#env-barrier')!;
    const envStartValue = this.root.querySelector<HTMLElement>('#env-start-value')!;
    const envPitValue = this.root.querySelector<HTMLElement>('#env-pit-value')!;
    const envElevationValue = this.root.querySelector<HTMLElement>('#env-elevation-value')!;
    const envRunoffValue = this.root.querySelector<HTMLElement>('#env-runoff-value')!;

    let pts: Array<{ x: number; z: number }> = [];
    let previewPts: Array<{ x: number; z: number }> = [];
    let drawing = false;
    let smoothness = 0.58;
    let widthM = 14;
    let autoLengthM = 0;
    let targetLengthM = 3000;
    let lengthOverridden = false;
    let built: TrackDef | null = null;
    let banking: number[] = [];
    let corners: CornerInfo[] = [];
    let cornerMarkerPoints: Array<{ x: number; z: number }> = [];
    let selectedCorner = -1;
    let activePath: TrackPath | null = null;
    let selectingCorner = false;
    let placingObject = false;
    let drawMode: 'freehand' | 'points' = 'freehand';
    let zoom = 1;
    let movingPoint = -1;
    const undoStack: Array<Array<{ x: number; z: number }>> = [];
    const redoStack: Array<Array<{ x: number; z: number }>> = [];
    const undoButton = this.root.querySelector<HTMLButtonElement>('[data-draw-edit="undo"]')!;
    const redoButton = this.root.querySelector<HTMLButtonElement>('[data-draw-edit="redo"]')!;
    const reverseButton = this.root.querySelector<HTMLButtonElement>('[data-draw-edit="reverse"]')!;
    const copyPoints = (source: Array<{ x: number; z: number }>) => source.map((point) => ({ ...point }));
    const updateHistoryButtons = (): void => {
      undoButton.disabled = undoStack.length === 0;
      redoButton.disabled = redoStack.length === 0;
      reverseButton.disabled = pts.length < 3;
    };
    const pushHistory = (): void => {
      undoStack.push(copyPoints(pts));
      if (undoStack.length > 60) undoStack.shift();
      redoStack.length = 0;
      updateHistoryButtons();
    };
    const sessionId = 'custom-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e6).toString(36);

    const applyEnvironmentSettings = (def: TrackDef): void => {
      const old = def.environment ?? {};
      def.environment = {
        ...old,
        startOffset: Number(envStart.value) / 100,
        pitEntryPosition: Number(envPit.value) / 100,
        elevationScale: Number(envElevation.value) / 100,
        runoffWidth: Number(envRunoff.value),
        barrierStyle: envBarrier.value as 'concrete' | 'armco' | 'tecpro' | 'street',
      };
      if (!def.environment.objects) def.environment.objects = [];
    };
    const updateEnvironmentLabels = (): void => {
      envStartValue.textContent = envStart.value + '%';
      envPitValue.textContent = envPit.value + '%';
      envElevationValue.textContent = (Number(envElevation.value) / 100).toFixed(2) + '×';
      envRunoffValue.textContent = envRunoff.value + ' M';
      envPlacementNote.textContent = built
        ? 'OBJECTS: ' + (built.environment?.objects?.length ?? 0) + ' · CLICK MAP TO PLACE THE SELECTED OBJECT.'
        : 'BUILD THE TRACK, THEN PLACE OBJECTS BY CLICKING THE MAP.';
    };
    [envStart, envPit, envElevation, envRunoff, envBarrier].forEach((el) => {
      el.addEventListener('input', () => {
        if (built) applyEnvironmentSettings(built);
        updateEnvironmentLabels();
      });
      el.addEventListener('change', () => {
        if (built) applyEnvironmentSettings(built);
        updateEnvironmentLabels();
      });
    });
    updateEnvironmentLabels();

    const boundsOf = (points: Array<{ x: number; z: number }>) => {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (const point of points) {
        minX = Math.min(minX, point.x);
        maxX = Math.max(maxX, point.x);
        minZ = Math.min(minZ, point.z);
        maxZ = Math.max(maxZ, point.z);
      }
      return { minX, maxX, minZ, maxZ };
    };

    let previewLineWidth = 14;
    const worldToCanvas = (
      point: { x: number; z: number },
      world: { minX: number; maxX: number; minZ: number; maxZ: number },
      source: { minX: number; maxX: number; minZ: number; maxZ: number },
    ) => {
      const worldWidth = Math.max(1e-6, world.maxX - world.minX);
      const worldDepth = Math.max(1e-6, world.maxZ - world.minZ);
      const sourceWidth = Math.max(1e-6, source.maxX - source.minX);
      const sourceDepth = Math.max(1e-6, source.maxZ - source.minZ);
      const scale = Math.min(sourceWidth / worldWidth, sourceDepth / worldDepth);
      const worldCenterX = (world.minX + world.maxX) * 0.5;
      const worldCenterZ = (world.minZ + world.maxZ) * 0.5;
      const sourceCenterX = (source.minX + source.maxX) * 0.5;
      const sourceCenterZ = (source.minZ + source.maxZ) * 0.5;
      return {
        x: sourceCenterX + (point.x - worldCenterX) * scale,
        z: sourceCenterZ + (point.z - worldCenterZ) * scale,
      };
    };

    const updatePreviewPoints = (worldPoints: Array<{ x: number; z: number }>): void => {
      if (!pts.length || !worldPoints.length) {
        previewPts = [];
        return;
      }
      const source = boundsOf(pts);
      const world = boundsOf(worldPoints);
      const width = Math.max(1e-6, world.maxX - world.minX);
      const depth = Math.max(1e-6, world.maxZ - world.minZ);
      const scale = Math.min(
        (source.maxX - source.minX) / width,
        (source.maxZ - source.minZ) / depth,
      );
      previewLineWidth = Math.max(6, Math.min(40, widthM * scale));
      previewPts = worldPoints.map((point) => worldToCanvas(point, world, source));
    };

    const updateCornerMarkers = (path: TrackPath): void => {
      if (!pts.length || !corners.length) {
        cornerMarkerPoints = [];
        return;
      }
      const source = boundsOf(pts);
      const bounds = path.bounds();
      cornerMarkerPoints = corners.map((corner) =>
        worldToCanvas(path.samples[corner.apex].pos, bounds, source),
      );
    };

    const invalidate = (keepBanking = false): void => {
      built = null;
      if (!keepBanking) {
        banking = [];
        selectedCorner = -1;
      }
      corners = [];
      cornerMarkerPoints = [];
      activePath = null;
      cornerPanelEl.classList.add('hidden');
      layoutEl.classList.add('hidden');
      saveBtn.classList.add('hidden');
      buildBtn.classList.remove('hidden');
      buildBtn.textContent = keepBanking ? 'REBUILD 3D CIRCUIT' : 'BUILD 3D CIRCUIT';
      saveBtn.textContent = 'SAVE CIRCUIT';
    };

    const drawLine = (
      points: Array<{ x: number; z: number }>,
      color: string,
      width: number,
      closed = false,
      dash: number[] = [],
    ): void => {
      if (points.length < 2) return;
      g.beginPath();
      points.forEach((point, index) => {
        if (index === 0) g.moveTo(point.x, point.z);
        else g.lineTo(point.x, point.z);
      });
      if (closed) g.closePath();
      g.strokeStyle = color;
      g.lineWidth = width;
      g.lineJoin = 'round';
      g.lineCap = 'round';
      g.setLineDash(dash);
      g.stroke();
      g.setLineDash([]);
    };

    const paint = (): void => {
      const w = canvas.width;
      const h = canvas.height;
      g.fillStyle = '#080d16';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = 'rgba(53,231,255,0.075)';
      g.lineWidth = 1;
      for (let x = 0; x <= w; x += 40) {
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      for (let y = 0; y <= h; y += 40) {
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
      g.strokeStyle = 'rgba(255,61,129,0.18)';
      g.setLineDash([5, 7]);
      g.strokeRect(10, 10, w - 20, h - 20);
      g.setLineDash([]);

      g.save();
      g.translate(w * 0.5, h * 0.5);
      g.scale(zoom, zoom);
      g.translate(-w * 0.5, -h * 0.5);

      const loopClosed = !drawing && pts.length >= 8 && previewPts.length > 2;
      canvas.dataset.loopClosed = String(loopClosed);
      if (pts.length > 1) drawLine(pts, 'rgba(155,184,206,0.42)', 2.2, false);
      if (loopClosed) {
        drawLine(previewPts, 'rgba(53,231,255,0.12)', previewLineWidth + 18, true);
        drawLine(previewPts, '#152b3b', previewLineWidth + 8, true);
        drawLine(previewPts, 'rgba(73,172,204,0.9)', previewLineWidth, true);
        drawLine(previewPts, 'rgba(230,251,255,0.92)', 2, true, [9, 12]);
      } else if (pts.length > 1) {
        // Keep the in-progress stroke open. The closure and road preview appear
        // only after pointerup, so the player can draw without a live rubber band.
        drawLine(pts, '#35e7ff', 4, false);
      }

      if (pts.length) {
        const first = pts[0];
        g.fillStyle = '#ff3d81';
        g.beginPath(); g.arc(first.x, first.z, 7, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#fff';
        g.lineWidth = 2;
        g.stroke();
        if (pts.length > 1 && !drawing) {
          const last = pts[pts.length - 1];
          g.setLineDash([6, 6]);
          g.strokeStyle = 'rgba(255,61,129,0.9)';
          g.lineWidth = 2;
          g.beginPath(); g.moveTo(last.x, last.z); g.lineTo(first.x, first.z); g.stroke();
          g.setLineDash([]);
        }
      }

      if (drawMode === 'points' && !drawing && pts.length) {
        pts.forEach((point, index) => {
          g.beginPath();
          g.arc(point.x, point.z, index === 0 ? 6 : 4, 0, Math.PI * 2);
          g.fillStyle = index === 0 ? '#c8f36a' : '#f5c451';
          g.fill();
          g.strokeStyle = '#101820';
          g.lineWidth = 1.5;
          g.stroke();
        });
      }

      if (built?.environment?.objects?.length && pts.length && built.points.length) {
        const source = boundsOf(pts);
        const world = boundsOf(built.points);
        built.environment.objects.forEach((object, index) => {
          const marker = worldToCanvas({ x: object.x, z: object.z }, world, source);
          g.beginPath();
          g.arc(marker.x, marker.z, 7, 0, Math.PI * 2);
          g.fillStyle = '#c8f36a';
          g.fill();
          g.lineWidth = 2;
          g.strokeStyle = '#101820';
          g.stroke();
          g.fillStyle = '#08110d';
          g.font = 'bold 9px monospace';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(String(index + 1), marker.x, marker.z + 0.5);
        });
      }

      if (!drawing && cornerMarkerPoints.length) {
        cornerMarkerPoints.forEach((corner, index) => {
          g.beginPath();
          g.arc(corner.x, corner.z, 14, 0, Math.PI * 2);
          g.fillStyle = index === selectedCorner ? '#ff3d81' : '#101a2c';
          g.fill();
          g.lineWidth = 2;
          g.strokeStyle = '#ffffff';
          g.stroke();
          g.fillStyle = '#ffffff';
          g.font = 'bold 13px monospace';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText(String(index + 1), corner.x, corner.z + 0.5);
        });
      }
    };

    const renderDrsZones = (path: TrackPath): void => {
      const n = path.count;
      drsEl.innerHTML = '';
      if (!path.drsZones.length) {
        drsEl.innerHTML = '<div class="drs-item"><span>NO DRS · LENGTHEN A STRAIGHT</span></div>';
        return;
      }
      for (const [index, zone] of path.drsZones.entries()) {
        const span = (zone.end - zone.start + n) % n;
        const metres = Math.round((span * path.spacing) / 10) * 10;
        drsEl.insertAdjacentHTML(
          'beforeend',
          '<div class="drs-item"><b>DRS ' + (index + 1) + '</b> <span>T' + zone.from + ' → T' + zone.to + '</span> <em>' + metres + ' M</em></div>',
        );
      }
    };

    const renderLayoutImpl = (path: TrackPath): void => {
      activePath = path;
      lenEl.textContent = (path.length / 1000).toFixed(2) + ' KM · ' + corners.length + ' CORNERS';
      renderDrsZones(path);
      if (corners[selectedCorner]) {
        cornerPanelEl.classList.remove('hidden');
        cornerNameEl.textContent = 'T' + (selectedCorner + 1) + '  R ' +
          Math.round(corners[selectedCorner].radius) + 'M  ' +
          UI.bankDeg(banking[selectedCorner] ?? 0) + '° BANK';
        bankEl.value = String(banking[selectedCorner] ?? 0);
        bankValEl.textContent = UI.bankDeg(banking[selectedCorner] ?? 0) + '°';
      } else {
        cornerPanelEl.classList.add('hidden');
        cornerNameEl.textContent = corners.length ? 'TAP A NUMBERED CORNER ON THE MAP' : 'NO CORNERS DETECTED';
        bankEl.value = '';
        bankValEl.textContent = '—';
      }
      paint();
    };

    const updateTargetDisplay = (): void => {
      const km = targetLengthM / 1000;
      lengthInput.value = String(km);
      lengthVal.textContent = km.toFixed(2) + ' KM';
      lengthNote.textContent = lengthOverridden
        ? 'MANUAL TARGET · AUTO PREDICTION REMAINS ABOVE'
        : 'AUTO TARGET · MOVE THE SLIDER TO OVERRIDE';
    };

    const updateLengthDisplay = (metres: number): void => {
      autoLengthM = metres;
      lenVal.textContent = (metres / 1000).toFixed(2) + ' KM';
      lenNote.textContent = 'ESTIMATED FROM YOUR SKETCH · ASPECT RATIO PRESERVED';
      if (!lengthOverridden) targetLengthM = metres;
      updateTargetDisplay();
    };

    let lastPreview = 0;
    const previewLength = (force = false): void => {
      const now = performance.now();
      if (!force && now - lastPreview < 120) {
        paint();
        return;
      }
      lastPreview = now;
      const options = { smoothness, width: widthM };
      const automatic = buildDrawnTrack(pts, 'PREVIEW', 0, sessionId, options);
      if (!automatic.def) {
        previewPts = [];
        autoLengthM = 0;
        lenVal.textContent = '— KM';
        lenNote.textContent = automatic.error ?? 'KEEP DRAWING TO ESTIMATE THE LAP';
        if (!lengthOverridden) {
          targetLengthM = 3000;
          updateTargetDisplay();
        }
        if (force) paint();
        return;
      }
      const naturalLength = polylineLength(automatic.def.points, true);
      updateLengthDisplay(naturalLength);
      const result = lengthOverridden
        ? buildDrawnTrack(pts, 'PREVIEW', targetLengthM, sessionId, options)
        : automatic;
      if (!result.def) {
        previewPts = [];
        if (force) paint();
        return;
      }
      updatePreviewPoints(result.def.points);
      if (force) {
        const path = new TrackPath(result.def.points, widthM / 2, result.def.elevation, 2, [], result.def.elevationProfile);
        corners = path.corners;
        updateCornerMarkers(path);
        if (banking.length !== corners.length) {
          banking = corners.map((corner) => autoBankFor(corner.radius));
        }
        renderLayoutImpl(path);
      } else {
        paint();
      }
      g.restore();
      updateHistoryButtons();
    };

    const readCanvasPoint = (event: PointerEvent): { x: number; z: number } => {
      const rect = canvas.getBoundingClientRect();
      const centerX = canvas.width * 0.5;
      const centerZ = canvas.height * 0.5;
      const screenX = ((event.clientX - rect.left) / rect.width) * canvas.width;
      const screenZ = ((event.clientY - rect.top) / rect.height) * canvas.height;
      return {
        x: Math.max(12, Math.min(canvas.width - 12, centerX + (screenX - centerX) / zoom)),
        z: Math.max(12, Math.min(canvas.height - 12, centerZ + (screenZ - centerZ) / zoom)),
      };
    };

    const addPoint = (event: PointerEvent): void => {
      const point = readCanvasPoint(event);
      const last = pts[pts.length - 1];
      if (last && Math.hypot(last.x - point.x, last.z - point.z) < 1.25) return;
      pts.push(point);
      previewLength();
    };

    const refreshFromPoints = (message: string): void => {
      drawing = false;
      selectingCorner = false;
      invalidate();
      errEl.classList.add('hidden');
      if (pts.length >= 8) {
        previewLength(true);
        layoutEl.classList.remove('hidden');
      } else {
        previewPts = [];
        autoLengthM = 0;
        lenVal.textContent = '— KM';
        lenNote.textContent = 'ADD A FEW MORE POINTS TO PREVIEW THE LAP';
        paint();
      }
      hint.textContent = message;
      updateHistoryButtons();
    };

    canvas.addEventListener('pointerdown', (event) => {
      if (placingObject && built) {
        const canvasPoint = readCanvasPoint(event);
        const canvasX = canvasPoint.x;
        const canvasZ = canvasPoint.z;
        const source = boundsOf(pts);
        const world = boundsOf(built.points);
        const sourceWidth = Math.max(1e-6, source.maxX - source.minX);
        const sourceDepth = Math.max(1e-6, source.maxZ - source.minZ);
        const worldWidth = Math.max(1e-6, world.maxX - world.minX);
        const worldDepth = Math.max(1e-6, world.maxZ - world.minZ);
        const scale = Math.min(sourceWidth / worldWidth, sourceDepth / worldDepth);
        const sourceCenterX = (source.minX + source.maxX) * 0.5;
        const sourceCenterZ = (source.minZ + source.maxZ) * 0.5;
        const worldCenterX = (world.minX + world.maxX) * 0.5;
        const worldCenterZ = (world.minZ + world.maxZ) * 0.5;
        const x = worldCenterX + (canvasX - sourceCenterX) / scale;
        const z = worldCenterZ + (canvasZ - sourceCenterZ) / scale;
        const kind = envObjectKind.value as SceneryKind;
        const nearest = built.points.reduce((best, point, index) => {
          const distance = (point.x - x) ** 2 + (point.z - z) ** 2;
          return distance < best.distance ? { index, distance } : best;
        }, { index: 0, distance: Infinity });
        const next = built.points[(nearest.index + 1) % built.points.length];
        const current = built.points[nearest.index];
        const rotation = kind === 'tunnel' ? Math.atan2(next.x - current.x, next.z - current.z) : 0;
        built.environment ??= {};
        built.environment.objects ??= [];
        built.environment.objects.push({
          id: 'placed-' + Date.now().toString(36) + '-' + built.environment.objects.length,
          kind, x, z, rotation, scale: 1,
        });
        applyEnvironmentSettings(built);
        updateEnvironmentLabels();
        paint();
        event.preventDefault();
        return;
      }
      const pointForPlacement = drawMode === 'points' ? readCanvasPoint(event) : null;
      if (pointForPlacement) {
        let nearestIndex = -1;
        let nearestDistance = 12 * 12;
        pts.forEach((existing, index) => {
          const distance = (existing.x - pointForPlacement.x) ** 2 + (existing.z - pointForPlacement.z) ** 2;
          if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestIndex = index;
          }
        });
        if (nearestIndex >= 0) {
          pushHistory();
          movingPoint = nearestIndex;
          try { canvas.setPointerCapture(event.pointerId); } catch { /* test/synthetic pointer */ }
          hint.textContent = 'MOVING CONTROL POINT · RELEASE TO UPDATE THE TRACK';
          event.preventDefault();
          return;
        }
      }
      if (!drawing && activePath && cornerMarkerPoints.length) {
        const canvasPoint = readCanvasPoint(event);
        const x = canvasPoint.x;
        const y = canvasPoint.z;
        let hit = -1;
        let bestDistance = 22 * 22;
        cornerMarkerPoints.forEach((corner, index) => {
          const dx = corner.x - x;
          const dy = corner.z - y;
          const distance = dx * dx + dy * dy;
          if (distance <= bestDistance) {
            bestDistance = distance;
            hit = index;
          }
        });
        if (hit >= 0) {
          selectingCorner = true;
          selectedCorner = hit;
          renderLayoutImpl(activePath);
          event.preventDefault();
          return;
        }
      }
      if (pointForPlacement) {
        const last = pts[pts.length - 1];
        if (last && Math.hypot(last.x - pointForPlacement.x, last.z - pointForPlacement.z) < 14) {
          hint.textContent = 'POINT TOO CLOSE TO THE LAST ONE · SPACE THE CORNERS OUT';
          return;
        }
        pushHistory();
        pts.push(pointForPlacement);
        refreshFromPoints('POINT ADDED · DRAG ANY DOT TO ADJUST ITS POSITION');
        event.preventDefault();
        return;
      }
      pushHistory();
      drawing = true;
      canvas.dataset.loopClosed = 'false';
      pts = [];
      previewPts = [];
      invalidate();
      errEl.classList.add('hidden');
      try { canvas.setPointerCapture(event.pointerId); } catch { /* test/synthetic pointer */ }
      addPoint(event);
    });

    canvas.addEventListener('pointermove', (event) => {
      if (drawing) addPoint(event);
      else if (movingPoint >= 0) {
        pts[movingPoint] = readCanvasPoint(event);
        paint();
      }
    });

    const stop = (): void => {
      if (movingPoint >= 0) {
        movingPoint = -1;
        refreshFromPoints('CONTROL POINT MOVED · THE TRACK PREVIEW HAS BEEN UPDATED');
        return;
      }
      if (selectingCorner) {
        selectingCorner = false;
        return;
      }
      if (!drawing) return;
      drawing = false;
      if (pts.length) {
        previewLength(true);
        layoutEl.classList.remove('hidden');
        hint.textContent = 'SMOOTH THE LINE OR CHANGE WIDTH · TAP A NUMBERED CORNER TO BANK IT';
      }
    };

    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
    canvas.addEventListener('lostpointercapture', stop);

    const refreshGeometry = (keepBanking = true): void => {
      if (built || corners.length) invalidate(keepBanking);
      if (pts.length >= 8) previewLength(true);
      else paint();
    };

    smoothInput.addEventListener('input', () => {
      smoothness = Number(smoothInput.value) / 100;
      smoothVal.textContent = smoothInput.value + '%';
      refreshGeometry(true);
    });

    lengthInput.addEventListener('input', () => {
      lengthOverridden = true;
      targetLengthM = Math.max(1000, Math.min(8000, Number(lengthInput.value) * 1000));
      updateTargetDisplay();
      refreshGeometry(true);
    });

    widthInput.addEventListener('input', () => {
      widthM = Number(widthInput.value);
      widthVal.textContent = widthM + ' M';
      refreshGeometry(true);
    });

    const zoomValue = this.root.querySelector<HTMLElement>('#draw-zoom-value')!;
    const setZoom = (next: number): void => {
      zoom = Math.max(0.75, Math.min(2.5, next));
      zoomValue.textContent = Math.round(zoom * 100) + '%';
      paint();
    };
    this.root.querySelectorAll<HTMLButtonElement>('[data-draw-zoom]').forEach((button) => {
      button.addEventListener('click', () => {
        const action = button.dataset.drawZoom;
        setZoom(action === 'in' ? zoom * 1.2 : action === 'out' ? zoom / 1.2 : 1);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-draw-mode]').forEach((button) => {
      button.addEventListener('click', () => {
        drawMode = button.dataset.drawMode === 'points' ? 'points' : 'freehand';
        this.root.querySelectorAll('[data-draw-mode]').forEach((item) => item.classList.toggle('active', item === button));
        hint.textContent = drawMode === 'points'
          ? 'PLACE POINTS MODE · CLICK EACH CORNER IN ORDER. THE LOOP CLOSES WHEN YOU BUILD.'
          : 'FREEHAND MODE · DRAW ONE CONTINUOUS CLOSED LOOP.';
      });
    });

    undoButton.addEventListener('click', () => {
      if (!undoStack.length) return;
      redoStack.push(copyPoints(pts));
      pts = undoStack.pop()!;
      refreshFromPoints('UNDO · YOUR PREVIOUS TRACK SHAPE HAS BEEN RESTORED.');
    });
    redoButton.addEventListener('click', () => {
      if (!redoStack.length) return;
      undoStack.push(copyPoints(pts));
      pts = redoStack.pop()!;
      refreshFromPoints('REDO · YOUR TRACK SHAPE HAS BEEN RESTORED.');
    });
    reverseButton.addEventListener('click', () => {
      if (pts.length < 3) return;
      pushHistory();
      pts.reverse();
      refreshFromPoints('DIRECTION REVERSED · THE START / FINISH AND LAP DIRECTION HAVE CHANGED.');
    });
    this.root.querySelectorAll<HTMLButtonElement>('[data-draw-template]').forEach((button) => {
      button.addEventListener('click', () => {
        pushHistory();
        const kind = button.dataset.drawTemplate ?? 'flowing';
        pts = createStarterShape(kind as 'grand-prix' | 'flowing' | 'technical' | 'street' | 'oval' | 'kart', canvas.width, canvas.height);
        drawMode = 'freehand';
        this.root.querySelectorAll('[data-draw-mode]').forEach((item) => item.classList.toggle('active', item.getAttribute('data-draw-mode') === drawMode));
        refreshFromPoints(kind.toUpperCase().replace('-', ' ') + ' STARTER LOADED · EDIT THE SHAPE OR BUILD IT.');
      });
    });

    this.root.querySelector<HTMLElement>('[data-act="clear"]')?.addEventListener('click', () => {
      pushHistory();
      pts = [];
      previewPts = [];
      banking = [];
      errEl.classList.add('hidden');
      invalidate();
      layoutEl.classList.add('hidden');
      autoLengthM = 0;
      targetLengthM = 3000;
      lengthOverridden = false;
      lenVal.textContent = '— KM';
      lenNote.textContent = 'ESTIMATED FROM THE DRAWN LINE';
      updateTargetDisplay();
      canvas.dataset.loopClosed = 'false';
      hint.textContent = drawMode === 'points'
        ? 'PLACE POINTS MODE · CLICK EACH CORNER IN ORDER. THE LOOP CLOSES WHEN YOU BUILD.'
        : 'DRAW A CLOSED LOOP · BRING THE END NEAR THE PINK START MARKER';
      updateHistoryButtons();
      paint();
    });

    this.root.querySelector<HTMLElement>('[data-act="cancel"]')?.addEventListener('click', o.onCancel);

    const buildCurrent = (): boolean => {
      const name = this.root.querySelector<HTMLInputElement>('#draw-name')?.value ?? 'My Circuit';
      const result = buildDrawnTrack(pts, name, lengthOverridden ? targetLengthM : 0, sessionId, {
        smoothness,
        width: widthM,
      });
      if (result.error || !result.def) {
        errEl.textContent = result.error ?? 'Could not build that loop.';
        errEl.classList.remove('hidden');
        return false;
      }
      errEl.classList.add('hidden');
      const def = result.def;
      // Keep settings selected before BUILD; controls are live after the first build.
      applyEnvironmentSettings(def);
      const path = new TrackPath(def.points, widthM / 2, def.elevation, 2, [], def.elevationProfile);
      const pitValidation = validatePitLaneGeometry(path);
      if (!pitValidation.ok) {
        built = null;
        errEl.textContent = pitValidation.reason ?? 'Not enough room for a pit lane.';
        errEl.classList.remove('hidden');
        return false;
      }
      const overlapValidation = validateDrawnOverlapCount(path.bridges.length);
      if (!overlapValidation.ok) {
        built = null;
        errEl.textContent = overlapValidation.reason ?? 'A maximum of 2 overlaps is allowed.';
        errEl.classList.remove('hidden');
        hint.textContent = 'SIMPLIFY THE SKETCH · MAXIMUM 2 BRIDGE CROSSINGS';
        return false;
      }
      corners = path.corners;
      updateCornerMarkers(path);
      banking = corners.map((corner, index) => banking[index] ?? autoBankFor(corner.radius));
      def.banking = banking.slice();
      built = def;
      if (selectedCorner >= corners.length) selectedCorner = -1;
      // Keep the automatic estimate visible even when the player chose a
      // different target length with the manual slider.
      if (autoLengthM <= 0) updateLengthDisplay(path.length);
      else updateTargetDisplay();
      updatePreviewPoints(def.points);
      renderLayoutImpl(path);
      hint.textContent = 'CIRCUIT BUILT · REVIEW THE SHAPE AND SAVE WHEN READY';
      return true;
    };

    buildBtn.addEventListener('click', () => {
      if (!buildCurrent()) return;
      buildBtn.classList.add('hidden');
      saveBtn.classList.remove('hidden');
      saveBtn.textContent = 'SAVE CIRCUIT';
    });

    envPlaceButton.addEventListener('click', () => {
      if (!built) {
        envPlacementNote.textContent = 'BUILD THE CIRCUIT FIRST, THEN PLACE OBJECTS.';
        return;
      }
      placingObject = !placingObject;
      envPlaceButton.classList.toggle('active', placingObject);
      envPlaceButton.textContent = placingObject ? 'CLICK MAP TO PLACE · DONE' : 'PLACE OBJECT ON MAP';
      envPlacementNote.textContent = placingObject
        ? 'CLICK A POSITION ON THE MAP. OBJECTS ARE SAVED WITH THE CIRCUIT.'
        : 'OBJECT PLACEMENT PAUSED.';
    });
    envRemoveButton.addEventListener('click', () => {
      if (!built?.environment?.objects?.length) return;
      built.environment.objects.pop();
      updateEnvironmentLabels();
      paint();
    });

    saveBtn.addEventListener('click', () => {
      if (!built) return;
      const name = this.root.querySelector<HTMLInputElement>('#draw-name')?.value ?? '';
      built.name = name.trim().slice(0, 28) || built.name;
      built.banking = banking.slice();
      o.onSave(built);
    });

    bankEl.addEventListener('input', () => {
      if (!corners[selectedCorner]) return;
      banking[selectedCorner] = Number(bankEl.value);
      bankValEl.textContent = UI.bankDeg(banking[selectedCorner]) + '°';
      cornerNameEl.textContent = 'T' + (selectedCorner + 1) + '  R ' +
        Math.round(corners[selectedCorner].radius) + 'M  ' +
        UI.bankDeg(banking[selectedCorner]) + '° BANK';
      if (built) built.banking = banking.slice();
    });

    updateHistoryButtons();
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
    const qual = r.mode === 'qualifying';
    const statusLabel = qual
      ? 'QUALIFYING CLASSIFICATION · BEST LAP SETS THE GRID'
      : r.earlyFinalized
        ? 'EARLY FINALIZED · PROJECTED CLASSIFICATION · NO POINTS'
        : r.provisional
          ? 'PROVISIONAL CLASSIFICATION · NO POINTS AWARDED'
          : 'FINAL CLASSIFICATION';
    const pole = r.standings[0]?.bestLap ?? null;
    const rows = r.standings
      .map(
        (s) => `
        <tr class="${s.isPlayer ? 'me' : ''}">
          <td class="pos">P${s.position}${!qual && s.penalty > 0 && s.positionBeforePenalty !== undefined && s.positionBeforePenalty !== s.position ? `<small class="pos-change">WAS P${s.positionBeforePenalty}</small>` : ''}</td>
          <td><span class="dot" style="background:${this.teamColor(r, s)}"></span>${esc(s.name)}</td>
          <td class="team">${esc(s.team)}</td>
          ${qual
            ? `<td class="total">${s.bestLap != null ? formatTime(s.bestLap) : 'NO TIME'}</td>
          <td>${s.bestLap == null ? '—' : pole != null && s.bestLap > pole ? `+${(s.bestLap - pole).toFixed(3)}` : 'POLE'}</td>`
            : `<td>${s.laps}</td>
          <td class="total">${s.totalTime != null ? `${s.finished ? '' : '~'}${formatTime(s.totalTime)}` : 'DNF'}${s.penalty > 0 ? `<em class="pen">+${s.penalty}S</em>` : ''}</td>
          <td>${s.bestLap ? formatTime(s.bestLap) : '—'}</td>`}
          ${o.championship ? `<td class="pts">${r.provisional ? '—' : `+${POINTS_TABLE[s.position - 1] ?? 0}`}</td>` : ''}
        </tr>`,
      )
      .join('');
    this.mount(`
      <div class="ui-screen">
        <div class="panel-wide results-panel">
          <div class="screen-head">
            <h2>${qual ? 'QUALIFYING RESULT' : r.mode === 'practice' ? 'PRACTICE RESULT' : 'RACE RESULT'}</h2>
            <span class="mode-tag${r.provisional ? ' provisional' : ''}">${statusLabel} · ${modeLabel(r.mode)} · ${qual ? "5 MINUTES" : `${r.laps} LAPS`}</span>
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
                <tr><th>POS</th><th>DRIVER</th><th>TEAM</th>${qual ? '<th>BEST LAP</th><th>GAP</th>' : '<th>LAPS</th><th>TOTAL</th><th>BEST</th>'}${o.championship ? '<th>PTS</th>' : ''}</tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          ${!qual && r.standings.some((s) => !s.finished && !s.retired) ? '<div class="hero-sub">~ STILL RUNNING · TIME PROJECTED · PROVISIONAL</div>' : ''}
          ${qual ? '' : `<div class="race-stats hidden" id="race-stats">
            <div class="stats-head">
              <span class="field-label">RACE STATISTICS</span>
              <select class="textin stats-select" id="stats-driver">
                ${r.standings.map((s) => `<option value="${s.position}">${s.isPlayer ? 'YOU · ' : ''}${esc(s.name)}</option>`).join('')}
              </select>
            </div>
            <div id="stats-body"></div>
          </div>`}
          ${o.championship && o.drivers && !r.provisional ? `<div class="champ-mini"><span>DRIVERS' STANDINGS</span>${o.drivers.slice(0, 5).map((d, i) => `<b>${i + 1}. ${esc(d.name)} ${d.points}</b>`).join('')}</div>` : ''}
          <div class="screen-actions">
            <button class="btn small" data-act="menu">MENU</button>
            ${qual ? '' : '<button class="btn small" data-act="stats">RACE STATS</button>'}
            <button class="btn small" data-act="restart">${qual ? 'RETRY QUALIFYING' : 'RESTART'}</button>
            <button class="btn primary" data-act="continue">${qual ? 'START RACE' : o.championship ? 'STANDINGS / NEXT ROUND' : 'CONTINUE'}</button>
          </div>
        </div>
      </div>
    `);
    const statsPanel = this.root.querySelector<HTMLElement>('#race-stats');
    const statsBody = this.root.querySelector<HTMLElement>('#stats-body');
    const statsSelect = this.root.querySelector<HTMLSelectElement>('#stats-driver');
    const renderStats = () => {
      const pos = Number(statsSelect?.value ?? (player?.position ?? 1));
      const s = r.standings.find((x) => x.position === pos) ?? player ?? r.standings[0];
      if (!statsBody || !s) return;
      const laps = s.lapTimes.length
        ? s.lapTimes.map((t, i) => `<div class="stat-lap"><span>LAP ${i + 1}</span><b>${formatTime(t)}</b></div>`).join('')
        : '<div class="card-sub">NO COMPLETED LAPS</div>';
      const sec = (arr: Array<number | null>) =>
        arr.map((v, i) => `<span>S${i + 1} ${v == null ? '—' : v.toFixed(3)}</span>`).join('');
      const pits = s.pitStops.length
        ? s.pitStops.map((p) => `<span>L${p.lap} ${TYRES[p.from].short}→${TYRES[p.to].short}</span>`).join('')
        : '<span>NO STOPS</span>';
      const stints = s.stints
        .map((st) => `<span>${TYRES[st.tyre].label} L${st.fromLap}–${st.toLap}</span>`)
        .join('');
      const pens = s.penalties.length
        ? s.penalties.map((p) => `<span>+${p.seconds}S ${esc(p.reason)}</span>`).join('')
        : '<span>NONE</span>';
      const move = s.positionsGained > 0 ? `+${s.positionsGained}` : String(s.positionsGained);
      statsBody.innerHTML = `
        <div class="stats-grid">
          <div class="stat-block"><h4>${esc(s.name)} · P${s.position}</h4>
            <div class="stat-line"><span>GRID</span><b>P${s.gridPosition}</b></div>
            <div class="stat-line"><span>POSITIONS GAINED</span><b>${move}</b></div>
            <div class="stat-line"><span>BEST LAP</span><b>${s.bestLap ? formatTime(s.bestLap) : '—'}</b></div>
            <div class="stat-line"><span>FASTEST LAP OF RACE</span><b>${r.fastestLap ? `${esc(r.fastestLap.name)} ${formatTime(r.fastestLap.time)}` : '—'}</b></div>
            <div class="stat-line"><span>BEST SECTORS</span><b class="stat-sectors">${sec(s.bestSectors)}</b></div>
            <div class="stat-line"><span>WORST SECTORS</span><b class="stat-sectors">${sec(s.worstSectors)}</b></div>
          </div>
          <div class="stat-block"><h4>PIT STOPS</h4><div class="stat-tags">${pits}</div>
            <h4>TYRE USAGE</h4><div class="stat-tags">${stints}</div>
            <h4>PENALTIES</h4><div class="stat-tags">${pens}</div>
          </div>
          <div class="stat-block"><h4>LAP BY LAP</h4><div class="stat-laps">${laps}</div></div>
        </div>`;
    };
    statsSelect?.addEventListener('change', renderStats);
    this.root.querySelector<HTMLElement>('[data-act="stats"]')?.addEventListener('click', () => {
      const show = statsPanel?.classList.toggle('hidden') === false;
      const btn = this.root.querySelector<HTMLElement>('[data-act="stats"]');
      if (btn) btn.textContent = show ? 'HIDE STATS' : 'RACE STATS';
      if (show) renderStats();
    });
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
    onFinalizeEarly: () => void;
    onMenu: () => void;
  }): void {
    this.finishRunning = o.running;
    this.mount(`
      <div class="ui-screen no-dim">
        <div class="panel finish-card">
          <div class="finish-head">${o.retired ? 'RETIRED · DNF' : `CHEQUERED FLAG · P${o.position}`}</div>
          <div class="finish-sub">${o.retired ? 'THE RACE CONTINUES WITHOUT YOU' : `OF ${o.total} DRIVERS`} · PROVISIONAL UNTIL THE FIELD FINISHES</div>
          <div class="finish-live" id="finish-live">${o.running} STILL RUNNING</div>
          <div class="finish-confirm hidden" id="finish-confirm">
            <div>FINALIZE EARLY? RUNNING CARS WILL USE PROJECTED FINISH TIMES. CLASSIFICATION IS PROVISIONAL; NO CHAMPIONSHIP POINTS ARE AWARDED.</div>
            <div class="finish-actions">
              <button class="btn small" data-act="wait">KEEP WAITING</button>
              <button class="btn small primary" data-act="confirm-early">FINALIZE EARLY</button>
            </div>
          </div>
          <div class="finish-actions" id="finish-actions">
            <button class="btn small" data-act="menu">MENU</button>
            <button class="btn small" data-act="results">RESULTS</button>
            <button class="btn primary" data-act="spectate">SPECTATE REMAINING</button>
          </div>
        </div>
      </div>
    `);
    const confirmEl = this.root.querySelector<HTMLElement>('#finish-confirm');
    const actionsEl = this.root.querySelector<HTMLElement>('#finish-actions');
    this.root.querySelector<HTMLElement>('[data-act="spectate"]')?.addEventListener('click', o.onSpectate);
    this.root.querySelector<HTMLElement>('[data-act="results"]')?.addEventListener('click', () => {
      if (this.finishRunning > 0) {
        confirmEl?.classList.remove('hidden');
        actionsEl?.classList.add('hidden');
      } else {
        o.onResults();
      }
    });
    this.root.querySelector<HTMLElement>('[data-act="wait"]')?.addEventListener('click', () => {
      confirmEl?.classList.add('hidden');
      actionsEl?.classList.remove('hidden');
    });
    this.root.querySelector<HTMLElement>('[data-act="confirm-early"]')?.addEventListener('click', o.onFinalizeEarly);
    this.root.querySelector<HTMLElement>('[data-act="menu"]')?.addEventListener('click', o.onMenu);
  }

  /** Small bar that stays out of the way while the player watches the field. */
  spectateBar(o: {
    running: number;
    drivers: Array<{ id: number; name: string; position: number; isPlayer: boolean; finished: boolean }>;
    selectedDriverId: number | null;
    onSelectDriver: (id: number) => void;
    onPreviousDriver: () => void;
    onNextDriver: () => void;
    onResults: () => void;
    onFinalizeEarly: () => void;
  }): void {
    this.finishRunning = o.running;
    this.mount(`
      <div class="spectate-bar">
        <span class="spectate-tag">SPECTATING</span>
        <div class="spectate-driver-control">
          <button class="btn small" data-act="driver-prev" aria-label="Previous driver">◀</button>
          <select class="textin spectate-driver-select" id="spectate-driver" aria-label="Choose spectated driver">
            ${o.drivers.map((driver) => `<option value="${driver.id}" ${driver.id === o.selectedDriverId ? 'selected' : ''}>P${driver.position} · ${driver.isPlayer ? 'YOU · ' : ''}${esc(driver.name)}${driver.finished ? ' · FINISHED' : ''}</option>`).join('')}
          </select>
          <button class="btn small" data-act="driver-next" aria-label="Next driver">▶</button>
        </div>
        <span class="spectate-live" id="finish-live">${o.running} STILL RUNNING</span>
        <button class="btn small" data-act="results">RESULTS (ESC)</button>
        <span class="spectate-confirm hidden" id="spectate-confirm">
          <span>FINALIZE EARLY? RUNNING CARS GET PROJECTED TIMES · NO POINTS</span>
          <button class="btn small" data-act="wait">WAIT</button>
          <button class="btn small primary" data-act="confirm-early">FINALIZE</button>
        </span>
      </div>
    `);
    const confirmEl = this.root.querySelector<HTMLElement>('#spectate-confirm');
    const resultsBtn = this.root.querySelector<HTMLElement>('[data-act="results"]');
    const driverSelect = this.root.querySelector<HTMLSelectElement>('#spectate-driver');
    driverSelect?.addEventListener('change', () => {
      const id = Number(driverSelect.value);
      if (Number.isFinite(id)) o.onSelectDriver(id);
    });
    this.root.querySelector<HTMLElement>('[data-act="driver-prev"]')?.addEventListener('click', o.onPreviousDriver);
    this.root.querySelector<HTMLElement>('[data-act="driver-next"]')?.addEventListener('click', o.onNextDriver);
    resultsBtn?.addEventListener('click', () => {
      if (this.finishRunning > 0) {
        confirmEl?.classList.remove('hidden');
        resultsBtn.classList.add('hidden');
      } else {
        o.onResults();
      }
    });
    this.root.querySelector<HTMLElement>('[data-act="wait"]')?.addEventListener('click', () => {
      confirmEl?.classList.add('hidden');
      resultsBtn?.classList.remove('hidden');
    });
    this.root.querySelector<HTMLElement>('[data-act="confirm-early"]')?.addEventListener('click', o.onFinalizeEarly);
  }

  setSpectateDrivers(
    drivers: Array<{ id: number; name: string; position: number; isPlayer: boolean; finished: boolean }>,
    selectedId: number | null,
  ): void {
    const select = this.root.querySelector<HTMLSelectElement>('#spectate-driver');
    if (!select || document.activeElement === select) return;
    const signature = drivers
      .map((driver) => [driver.id, driver.position, driver.finished ? 1 : 0].join(':'))
      .join('|');
    if (select.dataset.signature !== signature) {
      select.innerHTML = drivers.map((driver) =>
        `<option value="${driver.id}">P${driver.position} · ${driver.isPlayer ? 'YOU · ' : ''}${esc(driver.name)}${driver.finished ? ' · FINISHED' : ''}</option>`,
      ).join('');
      select.dataset.signature = signature;
    }
    if (selectedId !== null && select.value !== String(selectedId)) {
      select.value = String(selectedId);
    }
  }

  /** Live running count, on the finish card or the spectate bar. */
  setFinishLive(text: string, running?: number): void {
    if (typeof running === 'number') this.finishRunning = running;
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
        (d, i) => `<tr class="${d.isPlayer ? 'me' : ''}"><td class="pos">${i + 1}</td><td>${esc(d.name)}</td><td class="team">${esc(d.team)}</td><td class="pts">${d.points}</td><td>${d.wins ?? 0}</td></tr>`,
      )
      .join('');
    const teamRows = o.constructors
      .map((c, i) => `<tr><td class="pos">${i + 1}</td><td>${esc(c.team)}</td><td class="pts">${c.points}</td></tr>`)
      .join('');
    const calendarRows = o.state.season
      .map((t, i) => {
        const state = i < o.state.round ? 'done' : i === o.state.round ? 'next' : 'upcoming';
        return `<div class="cal-row ${state}">
          <span class="cal-round">R${i + 1}</span>
          <span class="cal-name">${esc(t.name)}</span>
          <span class="cal-tag">${state === 'done' ? 'COMPLETED' : state === 'next' ? 'NEXT' : 'UPCOMING'}</span>
        </div>`;
      })
      .join('');
    this.mount(`
      <div class="ui-screen">
        <div class="panel-wide champ-panel">
          <div class="screen-head">
            <h2>CHAMPIONSHIP</h2>
            <span class="mode-tag">${o.complete ? 'SEASON COMPLETE' : `ROUND ${o.state.round + 1} / ${o.state.season.length}`} · ${o.state.season.length} ROUNDS</span>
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
          <div class="cal-wrap">
            <div class="table-title">SEASON CALENDAR</div>
            <div class="cal-list">${calendarRows}</div>
          </div>
          <div class="champ-tables">
            <div class="table-wrap">
              <div class="table-title">DRIVERS</div>
              <table class="standings"><thead><tr><th>POS</th><th>DRIVER</th><th>TEAM</th><th>PTS</th><th>WINS</th></tr></thead><tbody>${driverRows}</tbody></table>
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

  /** Pick circuits and round order before a new championship begins. */
  seasonBuilder(o: {
    presets: TrackDef[];
    customs: TrackDef[];
    initial: TrackDef[];
    onConfirm: (calendar: TrackDef[]) => void;
    onCancel: () => void;
  }): void {
    const all = [...o.presets, ...o.customs];
    const byId = new Map(all.map((t) => [t.id, t]));
    let order: string[] = o.initial.map((t) => t.id).filter((id) => byId.has(id));
    if (!order.length) order = all.map((t) => t.id);

    const draw = () => {
      const rows = all
        .map((t) => {
          const idx = order.indexOf(t.id);
          const on = idx >= 0;
          return `<div class="cal-pick${on ? ' on' : ''}">
            <button class="btn small${on ? ' primary' : ''}" data-toggle="${esc(t.id)}">${on ? `R${idx + 1}` : '+'}</button>
            <span class="cal-name">${esc(t.name)}</span>
            <span class="cal-tag">${t.builtin ? 'OFFICIAL' : 'CUSTOM'}</span>
            <button class="btn small" data-up="${esc(t.id)}" ${!on || idx === 0 ? 'disabled' : ''}>↑</button>
            <button class="btn small" data-down="${esc(t.id)}" ${!on || idx === order.length - 1 ? 'disabled' : ''}>↓</button>
          </div>`;
        })
        .join('');
      this.mount(`
        <div class="ui-screen">
          <div class="panel-wide season-builder">
            <div class="screen-head">
              <h2>NEW SEASON CALENDAR</h2>
              <span class="mode-tag">${order.length} ROUND${order.length === 1 ? '' : 'S'}</span>
            </div>
            <div class="card-sub">CHOOSE CIRCUITS AND SET THE ROUND ORDER · CUSTOM CIRCUITS ARE INCLUDED</div>
            <div class="cal-picks">${rows}</div>
            <div class="screen-actions">
              <button class="btn small" data-act="cancel">CANCEL</button>
              <button class="btn primary" data-act="confirm" ${order.length ? '' : 'disabled'}>START SEASON</button>
            </div>
          </div>
        </div>
      `);
      this.root.querySelectorAll<HTMLElement>('[data-toggle]').forEach((el) => {
        el.addEventListener('click', () => {
          const id = el.dataset.toggle!;
          const i = order.indexOf(id);
          if (i >= 0) order.splice(i, 1);
          else order.push(id);
          draw();
        });
      });
      this.root.querySelectorAll<HTMLElement>('[data-up]').forEach((el) => {
        el.addEventListener('click', () => {
          const i = order.indexOf(el.dataset.up!);
          if (i > 0) [order[i - 1], order[i]] = [order[i], order[i - 1]];
          draw();
        });
      });
      this.root.querySelectorAll<HTMLElement>('[data-down]').forEach((el) => {
        el.addEventListener('click', () => {
          const i = order.indexOf(el.dataset.down!);
          if (i >= 0 && i < order.length - 1) [order[i + 1], order[i]] = [order[i], order[i + 1]];
          draw();
        });
      });
      this.root.querySelector<HTMLElement>('[data-act="cancel"]')?.addEventListener('click', o.onCancel);
      this.root.querySelector<HTMLElement>('[data-act="confirm"]')?.addEventListener('click', () => {
        o.onConfirm(order.map((id) => byId.get(id)!).filter(Boolean));
      });
    };
    draw();
  }

  // -------------------------------------------------------------- settings
  settings(o: {
    graphics: GraphicsSettings;
    audio: AudioSettings;
    controller: ControllerSettings;
    onChange: (g: GraphicsSettings) => void;
    onSteer: (value: number) => void;
    onAudio: (patch: Partial<AudioSettings>) => void;
    onController: (c: ControllerSettings) => void;
    onBack: () => void;
  }): void {
    const g: GraphicsSettings = { ...o.graphics };
    const a: AudioSettings = { ...o.audio };
    const c: ControllerSettings = { ...o.controller };
    const resolutions: ResId[] = RES_ORDER;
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
            <div class="set-head"><span class="set-kicker">STEERING ASSIST</span></div>
            <div class="seg steering-assist-options">
              ${(['off', 'light', 'high'] as const).map((level) => `<button class="segbtn${g.steerAssist === level ? ' active' : ''}" data-assist="${level}">${level.toUpperCase()}</button>`).join('')}
            </div>
            <div class="card-sub">GENTLE HEADING / CENTRE-LINE CORRECTION · NEVER BRAKES OR CUTS THROTTLE</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">AUDIO</span></div>
            <label class="field"><span class="field-label">MASTER VOLUME <b id="val-audio-master">${Math.round(a.master * 100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(a.master * 100)}" data-audio="master" /></label>
            <label class="field"><span class="field-label">ENGINE VOLUME <b id="val-audio-engine">${Math.round(a.engine * 100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(a.engine * 100)}" data-audio="engine" /></label>
            <label class="field"><span class="field-label">ENVIRONMENT VOLUME <b id="val-audio-environment">${Math.round(a.environment * 100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(a.environment * 100)}" data-audio="environment" /></label>
            <label class="field"><span class="field-label">EFFECTS VOLUME <b id="val-audio-effects">${Math.round(a.effects * 100)}%</b></span>
              <input class="range" type="range" min="0" max="100" step="1" value="${Math.round(a.effects * 100)}" data-audio="effects" /></label>
            <button class="optbtn${a.muted ? '' : ' active'}" data-mute>
              <b>MUTE ALL SOUND</b><span>${a.muted ? 'ON' : 'OFF'}</span>
            </button>
            <div class="card-sub">APPLIES IMMEDIATELY · SAVED BETWEEN SESSIONS</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">CONTROLLER / GAMEPAD</span></div>
            <button class="optbtn${c.enabled ? ' active' : ''}" data-pad>
              <b>GAMEPAD INPUT</b><span>${c.enabled ? 'ON' : 'OFF'}</span>
            </button>
            <label class="field"><span class="field-label">STICK DEADZONE <b id="val-pad-dead">${Math.round(c.deadzone * 100)}%</b></span>
              <input class="range" type="range" min="0" max="50" step="1" value="${Math.round(c.deadzone * 100)}" data-pad-dead /></label>
            <label class="field"><span class="field-label">ANALOG STEERING SENSITIVITY <b id="val-pad-sens">${Math.round(c.sensitivity * 100)}%</b></span>
              <input class="range" type="range" min="30" max="200" step="5" value="${Math.round(c.sensitivity * 100)}" data-pad-sens /></label>
            <div class="card-sub">STANDARD GAMEPAD MAPPING · KEYBOARD STILL WORKS WHEN A PAD IS CONNECTED</div>
          </section>

          <section class="set-section">
            <div class="set-head"><span class="set-kicker">PICTURE</span></div>
            <span class="field-label">RENDER RESOLUTION</span>
            <div class="seg settings-res">
              ${resolutions.map((r) => `<button class="segbtn${g.res === r ? ' active' : ''}" data-res="${r}">${r.replace('x', ' × ')}</button>`).join('')}
            </div>
            <div class="card-sub">NEAREST-NEIGHBOUR PIXEL RENDERING · MORE DETAIL AT HIGHER SIZES</div>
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
    this.root.querySelectorAll<HTMLElement>('[data-assist]').forEach((el) => {
      el.addEventListener('click', () => {
        g.steerAssist = el.dataset.assist as GraphicsSettings['steerAssist'];
        this.root.querySelectorAll<HTMLElement>('[data-assist]').forEach((button) => {
          button.classList.toggle('active', button === el);
        });
        o.onChange({ ...g });
      });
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
    this.root.querySelectorAll<HTMLInputElement>('[data-audio]').forEach((el) => {
      el.addEventListener('input', () => {
        const key = el.dataset.audio as 'master' | 'engine' | 'environment' | 'effects';
        const value = Number(el.value) / 100;
        a[key] = value;
        const label = this.root.querySelector<HTMLElement>(`#val-audio-${key}`);
        if (label) label.textContent = `${Math.round(value * 100)}%`;
        o.onAudio({ [key]: value });
      });
    });
    const muteBtn = this.root.querySelector<HTMLElement>('[data-mute]');
    muteBtn?.addEventListener('click', () => {
      a.muted = !a.muted;
      muteBtn.classList.toggle('active', !a.muted);
      const span = muteBtn.querySelector('span');
      if (span) span.textContent = a.muted ? 'ON' : 'OFF';
      o.onAudio({ muted: a.muted });
    });
    const padBtn = this.root.querySelector<HTMLElement>('[data-pad]');
    padBtn?.addEventListener('click', () => {
      c.enabled = !c.enabled;
      padBtn.classList.toggle('active', c.enabled);
      const span = padBtn.querySelector('span');
      if (span) span.textContent = c.enabled ? 'ON' : 'OFF';
      o.onController({ ...c });
    });
    const dead = this.root.querySelector<HTMLInputElement>('[data-pad-dead]');
    dead?.addEventListener('input', () => {
      c.deadzone = Number(dead.value) / 100;
      const label = this.root.querySelector<HTMLElement>('#val-pad-dead');
      if (label) label.textContent = `${Math.round(c.deadzone * 100)}%`;
      o.onController({ ...c });
    });
    const sens = this.root.querySelector<HTMLInputElement>('[data-pad-sens]');
    sens?.addEventListener('input', () => {
      c.sensitivity = Number(sens.value) / 100;
      const label = this.root.querySelector<HTMLElement>('#val-pad-sens');
      if (label) label.textContent = `${Math.round(c.sensitivity * 100)}%`;
      o.onController({ ...c });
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
    onRules: (rules: RaceRules) => void;
    onSteer: (value: number) => void;
    onResume: () => void;
    onControls: () => void;
    onRestart: () => void;
    onQuit: () => void;
  }): void {
    const steerPct = Math.round(o.steer * 100);
    const preset = rulePresetId({ penalties: o.penalties, collisions: o.collisions });
    const presetIds = Object.keys(RULE_PRESETS) as RulePresetId[];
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
          <div class="field-label">RULE PRESET</div>
          <div class="seg rule-presets">
            ${presetIds.map((id) => `<button class="segbtn${preset === id ? ' active' : ''}" data-rule-preset="${id}">${RULE_PRESETS[id].label}</button>`).join('')}
          </div>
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
    this.root.querySelectorAll<HTMLElement>('[data-rule-preset]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.dataset.rulePreset as RulePresetId;
        const chosen = RULE_PRESETS[id];
        if (chosen) o.onRules({ ...chosen.rules });
      });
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
    let status = '';
    let statusIsError = false;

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
            <div class="ctrl-status${statusIsError ? ' error' : ''}" id="ctrl-status">${esc(status)}</div>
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
          status = '';
          statusIsError = false;
          draw();
        });
      });
      this.root.querySelector<HTMLElement>('[data-act="reset"]')?.addEventListener('click', () => {
        Object.assign(binds, DEFAULT_KEYBINDS);
        listening = null;
        status = 'DEFAULTS RESTORED';
        statusIsError = false;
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
      if (ev.code === 'Escape') {
        listening = null;
        status = 'REBIND CANCELLED';
        statusIsError = false;
        draw();
        return;
      }
      const action = listening;
      const check = validateBinding(action, ev.code, binds);
      if (!check.ok) {
        // keep listening so the player can press a different key
        status = check.reason ?? 'KEY UNAVAILABLE';
        statusIsError = true;
        draw();
        return;
      }
      binds[action] = ev.code;
      o.onChange({ ...binds });
      listening = null;
      status = `${CONTROL_LABEL[action]} → ${keyLabel(ev.code)}`;
      statusIsError = false;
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
