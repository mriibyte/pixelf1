import type { TrackPath } from '../track/path';
import { formatTime } from '../core/format';
import { keyLabel } from '../core/keybinds';
import type { GameMode, Keybinds } from '../types';
import type { WeatherSnapshot } from '../game/weather';
import { Minimap, type MiniCar } from './minimap';
import { COMPOUND_ORDER, TYRES, type TyreCompound, type TyreSpec } from '../car/tyres';

export interface TimingRow {
  position: number;
  name: string;
  number: string;
  isPlayer: boolean;
  /** true time interval behind the car ahead, null for the leader or a lapped car */
  gap: number | null;
  lapped: number;
  lastLap: number | null;
  bestLap: number | null;
  sectorBest?: Array<number | null>;
  tyre: TyreCompound;
  stops: number;
  /** track-limit time penalty, in seconds */
  penalty: number;
  /** total time once the car has taken the flag; null while it is running */
  finishTime?: number | null;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) =>
    c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;',
  );
}

export interface HudState {
  mode: GameMode;
  weather: WeatherSnapshot;
  sessionTimeRemaining: number;
  position: number;
  total: number;
  lap: number;
  totalLaps: number;
  lapTime: number;
  bestLap: number | null;
  lastLap: number | null;
  speed: number;
  gear: number;
  ers: number;
  boostActive: boolean;
  /** 0..1 slipstream strength */
  tow: number;
  /** 0..1 dirty-air wake strength */
  dirtyAir: number;
  tyre: TyreSpec;
  nextTyre: TyreSpec;
  tyreWear: number;
  stops: number;
  pitMessage: string;
  timing: TimingRow[];
  showTiming: boolean;
  pit: {
    inLane: boolean;
    atBox: boolean;
    serving: boolean;
    /** bay number, 1-based */
    box: number;
    /** metres left to the bay */
    toBox: number;
  };
  countdown: number;
  lightsOn: number;
  phase: 'countdown' | 'racing' | 'suspended' | 'finished';
  offTrack: boolean;
  /** seconds of track-limit penalties collected so far */
  penalty: number;
  limitsWarning: boolean;
  flag: 'none' | 'green' | 'yellow' | 'double-yellow' | 'red' | 'vsc' | 'chequered';
  /** 1..3 while a yellow flag is out */
  flagSector: number;
  /** seconds left of a red-flag stoppage */
  redCountdown: number;
  /** the safety car is physically on the circuit */
  scActive: boolean;
  scPhase: 'none' | 'deploying' | 'leading' | 'in-lap' | 'ending';
  /** the player is being shown a blue flag */
  blueFlag: boolean;
  /** race-control broadcast line, if any */
  raceMessage: string;
  wrongWay: boolean;
  sectors: Array<number | null>;
  /** sector split times for the current lap */
  sectorSplits?: Array<number | null>;
  /** driver's personal best per sector */
  sectorBest?: Array<number | null>;
  /** fastest sector of the session across all cars */
  sessionSectorBest?: Array<number | null>;
  cars: MiniCar[];
  message?: string;
}

const LIGHT_COUNT = 5;

/** Broadcast style interval: 12.4 or 1:02.7 for long gaps. */
function formatGap(seconds: number): string {
  if (seconds < 60) return seconds.toFixed(1);
  const m = Math.floor(seconds / 60);
  const s = seconds - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, '0')}`;
}

export class Hud {
  private root: HTMLElement;
  private els: Record<string, HTMLElement> = {};
  private minimap: Minimap;
  private lights: HTMLElement[] = [];
  private lightsHost: HTMLElement | null = null;
  private tyreChips = new Map<TyreCompound, HTMLElement>();
  private lastTiming: TimingRow[] | null = null;
  private lastCount = '';
  private toastTimer = 0;
  private extraBase = '';

  constructor(root: HTMLElement) {
    this.root = root;
    this.root.classList.add('hud-root');
    this.root.innerHTML = `
      <div class="hud-top">
        <div class="panel hud-pos">
          <span class="lbl">POS</span>
          <span class="posbig" id="h-pos">P1</span>
          <span class="sub" id="h-total">/ 10</span>
        </div>
        <div class="panel hud-lap">
          <span class="lbl">LAP</span>
          <span class="lapbig" id="h-lap">1/3</span>
        </div>
        <div class="panel hud-times">
          <div class="trow"><span>LAP</span><b id="h-time">0:00.000</b></div>
          <div class="trow"><span>BEST</span><b id="h-best">--:--.---</b></div>
          <div class="trow sectors" id="h-sectors"><span>S1 --</span><span>S2 --</span><span>S3 --</span></div>
        </div>
        <div class="panel hud-track">
          <span class="lbl" id="h-mode">QUICK RACE</span>
          <span class="trackname" id="h-track">CIRCUIT</span>
          <span class="sub" id="h-extra"></span>
        </div>
        <div class="panel hud-weather">
          <span class="lbl">WEATHER RADAR</span>
          <span class="weather-state" id="h-weather-state">DRY</span>
          <span class="sub" id="h-weather-forecast">NO RAIN FORECAST</span>
        </div>
      </div>
      <div class="hud-mid">
        <div class="warning hidden" id="h-warning">WRONG WAY</div>
        <div class="warning limits hidden" id="h-limits">TRACK LIMITS</div>
        <div class="flag-banner hidden" id="h-flag"></div>
        <div class="race-msg hidden" id="h-race-msg"></div>
        <div class="countdown hidden" id="h-countdown"></div>
        <div class="startlights" id="h-lights"></div>
        <div class="pitbanner hidden" id="h-pit"></div>
        <div class="pitbox hidden" id="h-pitbox">
          <div class="pitbox-head">
            <span class="lbl">GARAGE</span>
            <b id="h-pit-box">BOX 1</b>
            <span class="pitbox-dist" id="h-pit-dist">-- M</span>
          </div>
          <div class="pitbox-tyres" id="h-pit-tyres"></div>
          <div class="pitbox-hint" id="h-pit-hint">AUTO STOP · 1/2/3 TYRES</div>
        </div>
      </div>
      <div class="hud-bottom">
        <div class="panel speedo gearbox">
          <span class="lbl">GEAR</span>
          <span class="gearbig" id="h-gear">1</span>
        </div>
        <div class="panel speedo">
          <span class="speedbig" id="h-speed">0</span>
          <span class="unit">KM/H</span>
        </div>
        <div class="panel hud-ers">
          <span class="lbl">ERS</span>
          <div class="ersbar" role="meter" aria-label="ERS charge" aria-valuemin="0" aria-valuemax="100"><span id="h-ers"></span></div>
          <span class="sub" id="h-boost">BOOST</span>
        </div>
        <div class="panel hud-tyre">
          <span class="lbl">TYRE</span>
          <span class="tyrebig" id="h-tyre">M</span>
          <div class="tyrebar" role="meter" aria-label="Tyre life" aria-valuemin="0" aria-valuemax="100"><span id="h-tyrewear"></span></div>
          <span class="sub" id="h-tyrenext">NEXT M</span>
        </div>
        <div class="panel minimap-panel">
          <canvas id="h-minimap" width="190" height="126"></canvas>
        </div>
      </div>
      <div class="tower hidden" id="h-tower">
        <div class="tower-head"><span>TIMING</span><span class="tower-live">LIVE · 2 S</span></div>
        <div class="tower-rows" id="h-tower-rows"></div>
      </div>
      <div class="hud-air" id="h-air">
        <span class="air-lbl" id="h-air-label">CLEAN AIR</span>
        <div class="airbar">
          <i class="air-dirty" id="h-air-dirty"></i>
          <span class="air-zero"></span>
          <i class="air-tow" id="h-air-tow"></i>
        </div>
      </div>
      <div class="hud-help" id="h-help"></div>
      <div class="toast hidden" id="h-toast"></div>
    `;

    const ids = [
      'h-pos', 'h-total', 'h-lap', 'h-time', 'h-best', 'h-sectors', 'h-mode', 'h-track',
      'h-extra', 'h-weather-state', 'h-weather-forecast', 'h-warning', 'h-limits', 'h-flag', 'h-race-msg', 'h-countdown', 'h-gear', 'h-speed', 'h-ers', 'h-boost',
      'h-tyre', 'h-tyrewear', 'h-tyrenext', 'h-pit', 'h-toast', 'h-help',
      'h-pitbox', 'h-pit-box', 'h-pit-dist', 'h-pit-tyres', 'h-pit-hint',
      'h-tower', 'h-tower-rows',
      'h-air', 'h-air-label', 'h-air-tow', 'h-air-dirty',
    ];
    for (const id of ids) {
      const el = this.root.querySelector<HTMLElement>(`#${id}`);
      if (el) this.els[id] = el;
    }
    const mm = this.root.querySelector<HTMLCanvasElement>('#h-minimap');
    if (!mm) throw new Error('minimap canvas missing');
    this.minimap = new Minimap(mm);
    const tyresHost = this.root.querySelector<HTMLElement>('#h-pit-tyres');
    if (tyresHost) {
      COMPOUND_ORDER.forEach((c, i) => {
        const chip = document.createElement('div');
        chip.className = 'pchip';
        chip.style.setProperty('--tyre', TYRES[c].color);
        chip.innerHTML =
          `<b>${i + 1}</b><span>${TYRES[c].short}</span><em>${TYRES[c].label}</em>`;
        tyresHost.appendChild(chip);
        this.tyreChips.set(c, chip);
      });
    }
    const lightsHost = this.root.querySelector<HTMLElement>('#h-lights');
    this.lightsHost = lightsHost;
    if (lightsHost) {
      for (let i = 0; i < LIGHT_COUNT; i++) {
        const dot = document.createElement('span');
        dot.className = 'startlight';
        lightsHost.appendChild(dot);
        this.lights.push(dot);
      }
    }
    this.root.classList.add('hidden');
  }

  setControls(b: Keybinds): void {
    const el = this.els['h-help'];
    if (!el) return;
    el.textContent =
      `${keyLabel(b.throttle)} / ${keyLabel(b.brake)} DRIVE · ` +
      `${keyLabel(b.left)} / ${keyLabel(b.right)} STEER · ` +
      `${keyLabel(b.handbrake)} HANDBRAKE · ${keyLabel(b.ers)} ERS · ` +
      '1-5 PIT TYRES · T TIMING · C CAMERA · M SOUND · R RESET · ESC PAUSE';
  }

  setTrack(path: TrackPath, name: string, modeLabel: string, extra: string): void {
    this.minimap.setPath(path);
    if (this.els['h-track']) this.els['h-track'].textContent = name.toUpperCase();
    if (this.els['h-mode']) this.els['h-mode'].textContent = modeLabel;
    this.extraBase = extra;
    if (this.els['h-extra']) this.els['h-extra'].textContent = extra;
  }

  show(): void {
    this.root.classList.remove('hidden');
  }

  hide(): void {
    this.root.classList.add('hidden');
  }

  toast(msg: string): void {
    const el = this.els['h-toast'];
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    this.toastTimer = 2.0;
  }

  tickToast(dt: number): void {
    if (this.toastTimer > 0) {
      this.toastTimer -= dt;
      if (this.toastTimer <= 0) this.els['h-toast']?.classList.add('hidden');
    }
  }

  update(s: HudState): void {
    const set = (id: string, text: string) => {
      const el = this.els[id];
      if (el && el.textContent !== text) el.textContent = text;
    };
    set('h-pos', `P${s.position}`);
    set('h-total', `/ ${s.total}`);
    set('h-lap', s.mode === 'qualifying' ? (s.lap === 0 ? 'OUT LAP' : `LAP ${s.lap}`) : `${Math.min(s.totalLaps, Math.max(1, s.lap))}/${s.totalLaps}`);
    const remaining = Math.max(0, Math.ceil(s.sessionTimeRemaining));
    set('h-time', s.mode === 'qualifying' ? `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}` : formatTime(s.lapTime));
    const modeName = s.mode === 'qualifying' ? 'QUALIFYING · 5 MIN'
      : s.mode === 'time' ? 'TIME TRIAL'
        : s.mode === 'championship' ? 'CHAMPIONSHIP'
          : s.mode === 'practice' ? 'PRACTICE'
            : 'QUICK RACE';
    set('h-mode', modeName);
    if (s.mode === 'qualifying') set('h-extra', s.lap === 0 ? 'OUT LAP · LINE STARTS FLYING LAP' : 'TIMED SESSION · BEST LAP SETS THE GRID');
    const weather = s.weather;
    const weatherState = weather.condition === 'rain' ? 'RAINING'
      : weather.condition === 'drizzle' ? 'DRIZZLE'
      : weather.condition === 'clearing' ? 'TRACK DRYING'
      : 'DRY';
    set('h-weather-state', weatherState);
    const weatherForecast = weather.rainIntensity > 0.02
      ? 'INTENSITY ' + Math.round(weather.rainIntensity * 100) + '% · TRACK ' + Math.round(weather.wetness * 100) + '% WET'
      : weather.etaSeconds != null
        ? 'RAIN ' + weather.rainChance + '% · ETA ' + Math.floor(weather.etaSeconds / 60) + ':' + String(weather.etaSeconds % 60).padStart(2, '0')
        : weather.rainChance > 0
          ? 'NO RAIN IMMINENT · ' + weather.rainChance + '% CHANCE'
          : 'NO RAIN FORECAST';
    set('h-weather-forecast', weatherForecast);
    const weatherPanel = this.els['h-weather-state']?.closest('.hud-weather');
    const weatherMatters =
      weather.condition !== 'dry' ||
      weather.rainIntensity > 0.02 ||
      weather.wetness > 0.02 ||
      (weather.etaSeconds != null && weather.etaSeconds <= 20);
    weatherPanel?.classList.toggle('matters', weatherMatters);
    set('h-best', formatTime(s.bestLap));
    set('h-speed', String(Math.round(s.speed)));
    set('h-gear', s.speed < 1 ? 'N' : String(s.gear));

    const ers = this.els['h-ers'];
    if (ers) {
      const charge = Number.isFinite(s.ers) ? Math.max(0, Math.min(1, s.ers)) : 0;
      const percent = Math.round(charge * 100);
      const bar = ers.parentElement;
      bar?.setAttribute('aria-valuenow', String(percent));
      ers.style.width = `${percent}%`;
      set('h-boost', `${s.boostActive ? 'DEPLOY' : 'CHARGE'} · ${percent}%`);
      ers.classList.toggle('active', s.boostActive);
      ers.classList.toggle('low', s.ers < 0.2);
    }
    const tyreEl = this.els['h-tyre'];
    if (tyreEl) {
      if (tyreEl.textContent !== s.tyre.short) tyreEl.textContent = s.tyre.short;
      tyreEl.style.color = s.tyre.color;
    }
    const wearEl = this.els['h-tyrewear'];
    if (wearEl) {
      const tyreLife = Number.isFinite(s.tyreWear) ? Math.max(0, Math.min(1, 1 - s.tyreWear)) : 1;
      const percent = Math.round(tyreLife * 100);
      const bar = wearEl.parentElement;
      bar?.setAttribute('aria-valuenow', String(percent));
      if (bar) bar.style.setProperty('--tyre-fill', s.tyre.color);
      wearEl.style.width = `${percent}%`;
      wearEl.classList.toggle('worn', s.tyreWear > 0.72);
    }
    set(
      'h-tyrenext',
      `NEXT ${s.nextTyre.short} · ${Math.round((1 - s.tyreWear) * 100)}% LIFE${s.stops ? ` · ${s.stops} STOP${s.stops > 1 ? 'S' : ''}` : ''}`,
    );
    const pit = this.els['h-pit'];
    if (pit) {
      pit.classList.toggle('hidden', !s.pitMessage);
      if (pit.textContent !== s.pitMessage) pit.textContent = s.pitMessage;
    }
    const pitbox = this.els['h-pitbox'];
    if (pitbox) {
      pitbox.classList.toggle('hidden', !s.pit.inLane);
      if (s.pit.inLane) {
        set('h-pit-box', `BOX ${s.pit.box}`);
        set(
          'h-pit-dist',
          s.pit.serving
            ? 'CREW'
            : s.pit.atBox
              ? 'STOP'
              : `${Math.round(s.pit.toBox)} M`,
        );
        for (const [compound, chip] of this.tyreChips) {
          chip.classList.toggle('sel', compound === s.nextTyre.id);
        }
        set(
          'h-pit-hint',
          s.pit.serving ? '1-5 CHANGES TYRES' : 'AUTO STOP · 1-5 TYRES',
        );
      }
    }

    const sectors = this.els['h-sectors'];
    if (sectors) {
      const spans = sectors.querySelectorAll('span');
      const splits = s.sectorSplits ?? s.sectors;
      for (let i = 0; i < 3; i++) {
        const v = splits[i];
        const span = spans[i];
        if (!span) continue;
        const text = `S${i + 1} ${v == null ? '--' : v.toFixed(2)}`;
        if (span.textContent !== text) span.textContent = text;
        const split = s.sectorSplits?.[i] ?? null;
        const pb = s.sectorBest?.[i] ?? null;
        const sb = s.sessionSectorBest?.[i] ?? null;
        const isSession = split != null && sb != null && Math.abs(split - sb) < 0.0005;
        const isPersonal = split != null && pb != null && Math.abs(split - pb) < 0.0005;
        span.classList.toggle('sb', isSession);
        span.classList.toggle('pb', isPersonal && !isSession);
        span.title = isSession
          ? 'SESSION BEST SECTOR'
          : isPersonal
            ? 'PERSONAL BEST SECTOR'
            : pb != null
              ? `PERSONAL BEST ${pb.toFixed(2)}`
              : '';
      }
    }

    const tower = this.els['h-tower'];
    if (tower) {
      tower.classList.toggle('hidden', !s.showTiming);
      const live = tower.querySelector<HTMLElement>('.tower-live');
      if (live) live.textContent = s.mode === 'qualifying' ? 'LIVE · 0.5 S' : 'LIVE · 2 S';
      if (s.timing !== this.lastTiming) {
        this.lastTiming = s.timing;
        const rows = this.els['h-tower-rows'];
        if (rows) {
          const touch = document.documentElement.classList.contains('touch-ui');
          let shownTiming = s.timing;
          if (touch) {
            const me = s.timing.findIndex((r) => r.isPlayer);
            if (me >= 0) shownTiming = s.timing.slice(Math.max(0, me - 1), me + 2);
          }
          rows.innerHTML = shownTiming
            .map((r) => {
              const spec = TYRES[r.tyre];
              const gap = s.mode === 'qualifying'
                ? r.bestLap == null ? 'NO TIME' : r.position === 1 ? 'POLE' : `+${(r.gap ?? 0).toFixed(3)}`
                : r.finishTime != null ? formatTime(r.finishTime) : r.position === 1 ? 'LEADER' : r.lapped ? `+${r.lapped}L` : r.gap != null ? `+${formatGap(r.gap)}` : '—';
              const pen = r.penalty > 0 ? `<em class="tower-pen">+${r.penalty}</em>` : '';
              const best = r.bestLap == null ? '—' : formatTime(r.bestLap);
              const sectors = (r.sectorBest ?? [null, null, null]).map((split, i) => {
                const sessionBest = s.sessionSectorBest?.[i] ?? null;
                const fastest = split != null && sessionBest != null && Math.abs(split - sessionBest) < 0.0005;
                return `<span class="tower-sector${fastest ? ' fastest' : ''}">S${i + 1} ${split == null ? '—' : split.toFixed(3)}</span>`;
              }).join('');
              return (
                `<div class="tower-row${r.isPlayer ? ' me' : ''}${s.mode === 'qualifying' ? ' quali' : ''}">` +
                `<span class="tower-pos">P${r.position}</span>` +
                `<span class="tower-num">#${escapeHtml(r.number)}</span>` +
                `<span class="tower-name">${escapeHtml(r.name)}${pen}</span>` +
                `${s.mode === 'qualifying' ? `<span class="tower-best">${best}</span>` : ''}` +
                `<span class="tower-gap">${gap}</span>` +
                `${s.mode === 'qualifying' ? '' : `<span class="tower-tyre" style="color:${spec.color}">${spec.short}</span>`}` +
                `</div>${s.mode === 'qualifying' ? `<div class="tower-sector-row">${sectors}</div>` : ''}`
              );
            })
            .join('');
        }
      }
    }

    const warn = this.els['h-warning'];
    if (warn) warn.classList.toggle('hidden', !s.wrongWay);
    const limits = this.els['h-limits'];
    if (limits) limits.classList.toggle('hidden', !s.limitsWarning);
    const raceMsg = this.els['h-race-msg'];
    if (raceMsg) {
      const text = s.raceMessage || '';
      raceMsg.classList.toggle('hidden', !text);
      if (raceMsg.textContent !== text) raceMsg.textContent = text;
    }

    const flag = this.els['h-flag'];
    if (flag) {
      const red = s.flag === 'red';
      const yellow = s.flag === 'yellow' || s.flag === 'double-yellow';
      const vsc = s.flag === 'vsc';
      const ending = s.scPhase === 'ending';
      const visible = red || yellow || vsc || ending || s.blueFlag;
      flag.classList.toggle('hidden', !visible);
      flag.classList.toggle('yellow', !red && yellow);
      flag.classList.toggle('red', red);
      flag.classList.toggle('blue', !red && !yellow && s.blueFlag);
      flag.classList.toggle('sc', !red && (s.scActive || vsc || ending) && !s.blueFlag);
      const label = red
        ? s.phase === 'suspended'
          ? 'RED FLAG · RACE SUSPENDED'
          : 'RED FLAG'
        : ending
          ? 'SAFETY CAR IN · NO OVERTAKING UNTIL THE LINE'
          : s.scActive
            ? s.scPhase === 'in-lap'
              ? 'SAFETY CAR · IN THIS LAP'
              : 'SAFETY CAR · NO OVERTAKING'
            : vsc
              ? 'VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT'
              : s.blueFlag && !yellow
            ? 'BLUE FLAG · LET LEADER THROUGH'
            : s.flag === 'double-yellow'
              ? `DOUBLE YELLOW · SECTOR ${s.flagSector}`
              : s.flag === 'yellow'
                ? `YELLOW · SECTOR ${s.flagSector}`
                : '';
      if (flag.textContent !== label) flag.textContent = label;
    }

    const air = this.els['h-air'];
    if (air) {
      const tow = Math.max(0, Math.min(1, s.tow));
      const dirty = Math.max(0, Math.min(1, s.dirtyAir));
      const towEl = this.els['h-air-tow'];
      const dirtyEl = this.els['h-air-dirty'];
      if (towEl) towEl.style.width = `${Math.round(tow * 50)}%`;
      if (dirtyEl) dirtyEl.style.width = `${Math.round(dirty * 50)}%`;
      const airMatters = Math.max(tow, dirty) > 0.06;
      air.classList.toggle('active', airMatters);
      air.classList.toggle('matters', airMatters);
      air.classList.toggle('tow', tow > dirty + 0.06);
      air.classList.toggle('dirty', dirty > tow + 0.06);
      const label = this.els['h-air-label'];
      if (label) {
        const text =
          dirty > tow + 0.06
            ? `DIRTY AIR ${Math.round(dirty * 100)}%`
            : tow > dirty + 0.06
              ? `SLIPSTREAM ${Math.round(tow * 100)}%`
              : tow > 0.06
                ? 'IN THE WAKE'
                : 'CLEAN AIR';
        if (label.textContent !== text) label.textContent = text;
      }
    }

    const cd = this.els['h-countdown'];
    if (cd) {
      const show = s.phase === 'countdown';
      cd.classList.toggle('hidden', !show);
      if (show) {
        const txt = s.countdown > 0 ? String(Math.ceil(s.countdown)) : 'GO';
        if (txt !== this.lastCount) {
          cd.textContent = txt;
          this.lastCount = txt;
          cd.classList.remove('pop');
          void cd.offsetWidth;
          cd.classList.add('pop');
        }
      } else this.lastCount = '';
    }

    // the gantry lights exist for the start only: once racing they disappear
    this.lightsHost?.classList.toggle('hidden', s.phase !== 'countdown');
    this.lights.forEach((dot, i) => {
      dot.classList.toggle('on', s.phase === 'countdown' && i < s.lightsOn);
    });

    this.root.classList.toggle(
      'pit-relevant',
      Boolean(s.pitMessage || s.pit.inLane || s.pit.atBox || s.pit.serving),
    );

    const er = this.els['h-extra'];
    if (er) {
      er.textContent = s.offTrack
        ? 'OFF TRACK'
        : s.penalty > 0
          ? `PENALTY +${s.penalty}S`
          : s.message || this.extraBase;
    }

    this.minimap.draw(s.cars);
  }
}
