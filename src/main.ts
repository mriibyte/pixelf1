import './style.css';
// Load APEX visual overrides after the base stylesheet so they control the layout.
import './ui/apex-overhaul';
import './editor/editor.css';
import './ui/hud-apex.css';
import './ui/mobile.css';
import {
  isTouchUi,
  requestImmersive,
  syncOrientationOverlay,
  toggleFullscreen,
} from './ui/mobile';
import type {
  AudioSettings,
  ControllerSettings,
  Difficulty,
  GameMode,
  GraphicsSettings,
  Keybinds,
  LiveryConfig,
  RaceRules,
  SavedTrack,
  TrackDef,
  TrackSettings,
} from './types';
import { DEFAULT_SETTINGS, DIFFICULTY_LABEL, THEME_LABEL } from './types';
import { PixelRenderer } from './core/renderer';
import { getAudio } from './core/audio';
import { Input } from './core/input';
import { isTestMode } from './core/testMode';
import { UI } from './ui/ui';
import { Hud } from './ui/hud';
import { GarageScene } from './game/garage';
import { Race, type RaceResult } from './game/race';
import { restartOptions } from './game/restart';
import { autopilotGuidance } from './game/autopilotGuidance';
import { PRESETS } from './track/presets';
import {
  TrackEditor,
  loadEditorDraft,
  NEW_TRACK_DRAFT_KEY,
  trackDraftKey,
} from './editor/editor';
import {
  blankDoc,
  docFromTrack,
  docToSavedTrack,
  savedToDef,
  type EditorDoc,
} from './editor/document';
import {
  applyCustomSetup,
  effectiveSettings,
  savedToTrackDef,
} from './track/custom';
import {
  loadAudioSettings,
  loadBestForTrack,
  loadControllerSettings,
  loadDifficulty,
  loadGhostForTrack,
  loadGraphics,
  loadKeybinds,
  loadLivery,
  loadRaceRules,
  loadSavedTracks,
  loadSettings,
  migrateLegacyRecords,
  migrateTrackRecordKeys,
  saveControllerSettings,
  saveDifficulty,
  saveGraphics,
  saveKeybinds,
  saveLivery,
  saveRaceRules,
  saveSavedTracks,
  saveSettings,
  setStorageErrorHandler,
  validateSavedTrack,
} from './core/storage';
import {
  applyRaceResult,
  createSeason,
  defaultCalendar,
  driverKey,
  loadChampionship,
  PLAYER_KEY,
  saveChampionship,
  shouldScoreChampionship,
  sortedConstructors,
  sortedDrivers,
  syncPlayerIdentity,
  type ChampionshipState,
} from './game/championship';

function modeLabel(mode: GameMode): string {
  switch (mode) {
    case 'time': return 'TIME TRIAL';
    case 'championship': return 'CHAMPIONSHIP';
    case 'practice': return 'PRACTICE';
    case 'qualifying': return 'QUALIFYING';
    default: return 'QUICK RACE';
  }
}

class App {
  private renderer: PixelRenderer;
  private input = new Input();
  private ui: UI;
  private hud: Hud;
  private garage: GarageScene;
  private race: Race | null = null;
  private editor: TrackEditor | null = null;
  private livery: LiveryConfig;
  private settings: TrackSettings;
  private graphics: GraphicsSettings;
  private raceRules: RaceRules;
  private difficulty: Difficulty;
  private keybinds: Keybinds;
  private audioSettings: AudioSettings;
  private controllerSettings: ControllerSettings;
  private controlsOpen = false;
  private savedTracks: SavedTrack[];
  private selectedTrack: TrackDef = PRESETS[0];
  private setupTrack: TrackDef = PRESETS[0];
  private setupMode: GameMode = 'quick';
  private champ: ChampionshipState | null = null;
  /** round index this race will score for, or null for a non-scoring replay */
  private raceChampRound: number | null = null;
  private paused = false;
  private resultsOpen = false;
  private briefingOpen = false;
  /** the end-of-race choice is up: the field keeps running behind it */
  private finishOpen = false;
  private spectating = false;
  private liveClock = 0;
  /** grid order left by the last qualifying session, reused on a race restart */
  private lastGridOrder: string[] | null = null;
  /** mode that follows a qualifying session (quick race or championship round) */
  private qualiTargetMode: GameMode = 'quick';
  private last = performance.now();

  constructor() {
    const canvas = document.querySelector<HTMLCanvasElement>('#game');
    const uiRoot = document.querySelector<HTMLElement>('#ui');
    const hudRoot = document.querySelector<HTMLElement>('#hud');
    if (!canvas || !uiRoot || !hudRoot) throw new Error('Missing DOM roots');

    this.graphics = loadGraphics();
    this.renderer = new PixelRenderer(canvas, this.graphics.res);
    this.applyCrt();
    this.ui = new UI(uiRoot);
    this.hud = new Hud(hudRoot);
    setStorageErrorHandler((msg) => {
      if (this.race) this.hud.toast(msg);
      else this.ui.toast(msg);
    });
    this.input.attach();

    this.livery = loadLivery();
    this.settings = loadSettings();
    this.raceRules = loadRaceRules();
    this.difficulty = loadDifficulty();
    this.keybinds = loadKeybinds();
    this.audioSettings = loadAudioSettings();
    this.controllerSettings = loadControllerSettings();
    this.input.setKeybinds(this.keybinds);
    this.input.setControllerSettings(this.controllerSettings);
    this.hud.setControls(this.keybinds);
    this.savedTracks = loadSavedTracks();
    migrateLegacyRecords(this.savedTracks);
    migrateTrackRecordKeys([...PRESETS, ...this.customDefs()]);
    this.champ = loadChampionship();
    if (this.champ) {
      const synced = syncPlayerIdentity(this.champ, this.livery);
      if (synced !== this.champ) {
        this.champ = synced;
        saveChampionship(this.champ);
      }
    }
    this.garage = new GarageScene(this.livery);
    this.garage.attachControls(canvas, () => !this.race);
    this.setupTouchControls(hudRoot);
    this.updateAspect();
    document.documentElement.dataset.res = this.graphics.res;

    const onViewportChange = () => {
      this.renderer.resize();
      this.updateAspect();
      this.syncMobileOrientation();
    };
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', onViewportChange);
    window.visualViewport?.addEventListener('resize', onViewportChange);
    this.syncMobileOrientation();

    if (new URLSearchParams(window.location.search).get('test') === '1') {
      (window as Window & { __apexTest?: {
        telemetry: () => ReturnType<Race['getAutopilotTelemetry']> | null;
        guidance: typeof autopilotGuidance;
        setControls: (controls: { steer: number; throttle: number; brake: number } | null) => void;
        setQualifyingDuration: (seconds: number) => void;
      } }).__apexTest = {
        telemetry: () => this.race?.getAutopilotTelemetry() ?? null,
        guidance: autopilotGuidance,
        setControls: (controls) => this.race?.setAutopilotControls(controls),
        setQualifyingDuration: (seconds) => this.race?.setTestQualifyingDuration(seconds),
      };
    }
    this.showHome();
    requestAnimationFrame(this.tick);
  }

  private tick = (now: number): void => {
    const dt = Math.min(0.06, Math.max(0.0001, (now - this.last) / 1000));
    this.last = now;

    if (this.input.consume('KeyP')) {
      this.cycleResolution();
    }
    if (this.input.consume('KeyM')) {
      const msg = getAudio().toggleMute() ? 'SOUND OFF' : 'SOUND ON';
      if (this.race) this.hud.toast(msg);
      else this.ui.toast(msg);
    }
    if (this.input.consume('Escape') && !this.controlsOpen) {
      if (this.finishOpen || this.spectating) {
        if (this.race && this.race.fieldDone) this.endRace(false);
        else {
          if (this.race) this.hud.toast('FIELD STILL RUNNING · USE RESULTS TO CONFIRM EARLY FINALIZE');
        }
      } else this.togglePause();
    }

    if (this.race) {
      if (!this.paused) this.race.update(dt, this.input);
      this.hud.update(this.race.getHudState());
      this.hud.tickToast(dt);
      this.updateRaceEnd(dt);
      this.renderer.render(this.race.scene, this.race.cameraRig.camera);
    } else {
      this.garage.update(dt);
      this.renderer.render(this.garage.scene, this.garage.camera);
    }

    this.input.endFrame();
    requestAnimationFrame(this.tick);
  };

  private updateAspect(): void {
    const a = this.renderer.width / this.renderer.height;
    this.garage.setAspect(a);
    this.race?.setAspect(a);
  }

  /** Enter fullscreen + landscape on the first tap that starts play (phone only). */
  private enterImmersive(): void {
    if (isTouchUi()) void requestImmersive();
  }

  /** True while a race is running (not on the briefing or results screen). */
  private raceInProgress(): boolean {
    return !!this.race && !this.resultsOpen && !this.briefingOpen;
  }

  private syncMobileOrientation(): void {
    const rotate = syncOrientationOverlay(this.raceInProgress());
    // Rotating to portrait mid-race pauses it. Returning to landscape only
    // hides the overlay; the player must resume explicitly.
    if (rotate && !this.paused) this.togglePause();
  }

  private setPausedUi(paused: boolean): void {
    document.documentElement.classList.toggle('race-paused', paused);
  }

  private applyCrt(): void {
    document.querySelector('#scanlines')?.classList.toggle('hidden', !this.graphics.crt);
  }

  private showSettings(): void {
    this.disposeRace();
    this.ui.settings({
      graphics: this.graphics,
      audio: this.audioSettings,
      controller: this.controllerSettings,
      onChange: (g) => {
        const resChanged = g.res !== this.graphics.res;
        this.graphics = g;
        saveGraphics(g);
        if (resChanged) {
          this.renderer.setResolution(g.res);
          this.updateAspect();
        }
        this.applyCrt();
        this.race?.setSteerSensitivity(g.steer);
        this.race?.setSteerAssist(g.steerAssist);
      },
      onSteer: (value) => {
        this.graphics = { ...this.graphics, steer: value };
        saveGraphics(this.graphics);
        this.race?.setSteerSensitivity(value);
      },
      onAudio: (patch) => {
        this.audioSettings = { ...this.audioSettings, ...patch };
        getAudio().setVolumes(patch);
      },
      onController: (c) => {
        this.controllerSettings = { ...c };
        this.input.setControllerSettings(c);
        saveControllerSettings(c);
      },
      onBack: () => this.showHome(),
    });
  }

  /** On-screen driving buttons for touch devices only; desktop is untouched. */
  private setupTouchControls(hudRoot: HTMLElement): void {
    const coarse = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
    if (!coarse) return;
    document.documentElement.classList.add('touch-ui');
    const wrap = document.createElement('div');
    wrap.className = 'touch-controls';
    wrap.innerHTML = `
      <div class="touch-left">
        <button data-touch="left" aria-label="Steer left">◀</button>
        <button data-touch="right" aria-label="Steer right">▶</button>
      </div>
      <div class="touch-actions">
        <button data-touch-act="pause" aria-label="Pause">II</button>
      </div>
      <div class="touch-right">
        <button class="touch-pit-btn" data-touch-act="tyre" aria-label="Next pit tyre">TYRE</button>
        <button class="touch-hb" data-touch="handbrake" aria-label="Handbrake">HB</button>
        <button data-touch="ers" aria-label="ERS">ERS</button>
        <button data-touch="brake" aria-label="Brake">BRAKE</button>
        <button class="touch-go" data-touch="throttle" aria-label="Throttle">GO</button>
      </div>
    `;
    hudRoot.appendChild(wrap);
    wrap.querySelectorAll<HTMLButtonElement>('[data-touch-act]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        btn.blur();
        const act = btn.dataset.touchAct;
        if (act === 'pause') this.togglePause();
        else if (act === 'tyre') this.race?.cyclePitTyre();
      });
    });
    wrap.querySelectorAll<HTMLButtonElement>('[data-touch]').forEach((btn) => {
      const key = btn.dataset.touch as
        | 'left'
        | 'right'
        | 'throttle'
        | 'brake'
        | 'handbrake'
        | 'ers';
      const set = (on: boolean) => (ev: Event) => {
        ev.preventDefault();
        this.input.setTouch({ [key]: on });
        btn.classList.toggle('active', on);
      };
      btn.addEventListener('pointerdown', set(true));
      btn.addEventListener('pointerup', set(false));
      btn.addEventListener('pointercancel', set(false));
      btn.addEventListener('pointerleave', set(false));
    });
  }

  private cycleResolution(): void {
    const name = this.renderer.cycleResolution();
    this.graphics = { ...this.graphics, res: name };
    document.documentElement.dataset.res = name;
    saveGraphics(this.graphics);
    this.updateAspect();
    const msg = `RENDER ${name} PX`;
    if (this.race) this.hud.toast(msg);
    else this.ui.toast(msg);
  }

  // ------------------------------------------------------------- lifecycle
  private disposeEditor(): void {
    this.editor?.dispose();
    this.editor = null;
  }

  private disposeRace(): void {
    // Leaving a screen always closes Track Studio as well.
    this.disposeEditor();
    if (this.race) {
      this.race.dispose();
      this.race = null;
    }
    this.hud.hide();
    this.paused = false;
    this.setPausedUi(false);
    this.resultsOpen = false;
    this.controlsOpen = false;
    this.briefingOpen = false;
    this.finishOpen = false;
    this.spectating = false;
    this.syncMobileOrientation();
  }

  private customDefs(): TrackDef[] {
    return this.savedTracks.map((t) => savedToTrackDef(t));
  }

  private showHome(): void {
    this.disposeRace();
    this.ui.clear();
    this.garage.setLivery(this.livery);
    this.ui.home({
      livery: this.livery,
      savedCount: this.savedTracks.length,
      onRace: () => {
        this.enterImmersive();
        this.startRace(this.selectedTrack, 'quick');
      },
      onCircuits: () => this.showTracks('quick'),
      onTime: () => this.showTracks('time'),
      onChamp: () => this.openChampionship(),
      onPractice: () => this.showTracks('practice'),
      onQualify: () => this.showTracks('qualifying'),
      onGarage: () => this.showGarage('home'),
      onDraw: () => this.openEditor(null),
      onSettings: () => this.showSettings(),
      onFullscreen: () => { void toggleFullscreen(); },
    });
  }

  private showTracks(mode: GameMode): void {
    this.disposeRace();
    this.ui.tracks({
      mode,
      presets: PRESETS,
      customs: this.savedTracks,
      onPick: (def) => {
        this.selectedTrack = def;
        this.showSetup(def, mode);
      },
      onBack: () => this.showHome(),
      onDelete: (id) => {
        const t = this.savedTracks.find((x) => x.id === id);
        if (!t) return;
        if (!window.confirm(`Delete "${t.name}"?`)) return;
        this.savedTracks = this.savedTracks.filter((x) => x.id !== id);
        saveSavedTracks(this.savedTracks);
        this.showTracks(mode);
      },
      onEdit: (saved) => this.openEditor(saved),
      onDraw: () => this.openEditor(null),
      onExport: () => this.exportTracks(),
      onImport: (file) => this.importTracks(file, mode),
    });
  }

  private showSetup(track: TrackDef, mode: GameMode, preserveGrid = false): void {
    this.disposeRace();
    this.setupTrack = track;
    this.setupMode = mode;
    // A fresh setup starts from the default grid slot; only returning from
    // garage/controls keeps the slot the player just chose for this session.
    if (!preserveGrid) this.settings = { ...this.settings, grid: DEFAULT_SETTINGS.grid ?? 10 };
    this.ui.setup({
      track,
      mode,
      settings: effectiveSettings(track, this.settings),
      difficulty: this.difficulty,
      livery: this.livery,
      bestLap: loadBestForTrack(track),
      onChange: (s, d) => {
        this.difficulty = d;
        if (track.builtin) {
          this.settings = { ...s };
        } else {
          // custom track width, kerb, barrier and runoff belong to that
          // circuit, not the global defaults for built-in circuits
          this.settings = {
            ...this.settings,
            grid: s.grid ?? 10,
            laps: s.laps,
            theme: s.theme,
            tyre: s.tyre,
            weatherMode: s.weatherMode,
          };
          this.savedTracks = applyCustomSetup(track, this.savedTracks, s);
          saveSavedTracks(this.savedTracks);
        }
        saveSettings(this.settings);
        saveDifficulty(d);
      },
      onStart: () => {
        this.enterImmersive();
        this.startRace(track, mode);
      },
      onBack: () => {
        if (mode === 'championship' && this.champ) this.showChampionship();
        else this.showTracks(mode);
      },
      onGarage: () => this.showGarage('setup'),
      onControls: () => this.showControls('setup'),
      onQualify:
        mode === 'quick' || mode === 'championship'
          ? () => {
              this.enterImmersive();
              this.startRace(track, 'qualifying', { targetMode: mode });
            }
          : undefined,
    });
  }

  private startRace(
    track: TrackDef,
    mode: GameMode,
    opts?: { scoring?: boolean; gridOrder?: string[]; targetMode?: GameMode },
  ): void {
    this.ui.clear();
    this.race?.dispose();
    this.race = null;
    this.hud.hide();
    this.paused = false;
    this.setPausedUi(false);
    this.resultsOpen = false;
    this.finishOpen = false;
    this.spectating = false;
    this.liveClock = 0;
    this.setupTrack = track;
    this.setupMode = mode;
    this.selectedTrack = track;
    if (mode === 'qualifying') this.qualiTargetMode = opts?.targetMode ?? 'quick';
    const gridOrder = mode === 'qualifying' ? null : opts?.gridOrder ?? null;
    this.lastGridOrder = gridOrder;
    this.raceChampRound =
      mode === 'championship' && this.champ && opts?.scoring !== false ? this.champ.round : null;
    const raceSettings = effectiveSettings(track, this.settings);

    const ghost = mode === 'time' ? loadGhostForTrack(track) : null;
    this.race = new Race({
      trackDef: track,
      settings: raceSettings,
      livery: this.livery,
      mode,
      difficulty: this.difficulty,
      ghostFrames: ghost,
      ghostTimeMs: loadBestForTrack(track),
      penalties: this.raceRules.penalties,
      collisions: this.raceRules.collisions,
      gridOrder,
      onPlayerFinished: (result) => this.showFinishChoice(result),
    });
    this.race.setAspect(this.renderer.width / this.renderer.height);
    this.race.setSteerSensitivity(this.graphics.steer);
    this.race.setSteerAssist(this.graphics.steerAssist);
    this.race.setPaused(false);
    this.hud.setTrack(
      this.race.path,
      track.name,
      modeLabel(mode),
      `${DIFFICULTY_LABEL[this.difficulty]} · ${THEME_LABEL[raceSettings.theme]}`,
    );
    this.hud.setControls(this.keybinds);
    // the briefing owns the screen: no timing tower or dash underneath it
    this.hud.hide();

    const race = this.race;
    this.briefingOpen = true;
    race.setBriefing(true);
    this.ui.briefing({
      track,
      trackLength: race.path.length,
      mode,
      weather: raceSettings.theme,
      laps: raceSettings.laps,
      difficulty: this.difficulty,
      tyre: race.player.tyre,
      onTyre: (compound) => {
        this.settings = { ...this.settings, tyre: compound };
        saveSettings(this.settings);
        race.setStartTyre(compound);
      },
      onStart: (startFromPit) => {
        this.enterImmersive();
        if (mode === 'qualifying') race.setQualifyingPitStart(startFromPit);
        this.briefingOpen = false;
        race.setBriefing(false);
        this.ui.clear();
        this.hud.show();
        this.syncMobileOrientation();
      },
      onQuit: () => {
        this.briefingOpen = false;
        this.showHome();
      },
    });
    this.syncMobileOrientation();
  }

  /** Two seconds after the flag: watch the field, or go to the results. */
  private showFinishChoice(result: RaceResult): void {
    if (this.resultsOpen || this.finishOpen) return;
    // qualifying has no field to wait for: the classification is ready at once
    if (result.mode === 'qualifying') {
      this.endRace(false);
      return;
    }
    const player = result.standings.find((s) => s.isPlayer);
    const running = result.standings.filter((s) => !s.finished && !s.retired).length;
    this.finishOpen = true;
    this.liveClock = 0;
    const leaveBeforeScore = () => {
      if (this.raceChampRound !== null && !window.confirm('Leave this championship race before it is scored? This round will not count.')) return;
      this.showHome();
    };
    this.ui.finishChoice({
      position: player?.position ?? 1,
      total: result.standings.length,
      running,
      retired: !!player?.retired,
      onSpectate: () => {
        if (!this.race) return;
        this.finishOpen = false;
        this.spectating = true;
        this.liveClock = 0;
        this.race.startSpectate();
        this.ui.spectateBar({
          running: this.race.liveSummary().running,
          drivers: this.race.getSpectateOptions(),
          selectedDriverId: this.race.spectateDriverId,
          onSelectDriver: (id) => this.race?.selectSpectateDriver(id),
          onPreviousDriver: () => this.race?.cycleSpectateDriver(-1),
          onNextDriver: () => this.race?.cycleSpectateDriver(1),
          onResults: () => this.endRace(false),
          onFinalizeEarly: () => this.endRace(true),
          onMenu: leaveBeforeScore,
        });
      },
      onResults: () => this.endRace(false),
      onFinalizeEarly: () => this.endRace(true),
      onMenu: leaveBeforeScore,
    });
  }

  /** Keep the running count live, and close the race when the field is in. */
  private updateRaceEnd(dt: number): void {
    if (!this.race || this.resultsOpen) return;
    if (!this.finishOpen && !this.spectating) return;
    this.liveClock += dt;
    if (this.liveClock < 0.4) return;
    this.liveClock = 0;
    const running = this.race.liveSummary().running;
    this.ui.setFinishLive(running > 0 ? `${running} STILL RUNNING` : 'ALL CARS FINISHED', running);
    if (this.spectating) this.ui.setSpectateDrivers(this.race.getSpectateOptions(), this.race.spectateDriverId);
    if (this.spectating && this.race.fieldDone) this.endRace(false);
  }

  /**
   * Stop the race and show the final classification. Early finalisation
   * only happens after the player confirms it in the UI: remaining cars
   * are classified as DNF and score no championship points.
   */
  private endRace(early = false): void {
    if (!this.race || this.resultsOpen) return;
    this.finishOpen = false;
    this.spectating = false;
    this.liveClock = 0;
    this.onRaceFinish(this.race.takeResult(early));
  }

  private onRaceFinish(result: RaceResult): void {
    this.paused = true;
    this.setPausedUi(true);
    this.finishOpen = false;
    this.spectating = false;
    this.race?.setPaused(true);
    this.resultsOpen = true;
    this.syncMobileOrientation();
    // Championship points apply to every official classification, including
    // projected early-finalize / field-timeout results, and only once for the
    // scheduled round. Retired cars and DSQ score nothing.
    let saveFailed = false;
    let applied = false;
    if (shouldScoreChampionship(result, this.raceChampRound, this.champ) && this.champ) {
      this.champ = syncPlayerIdentity(this.champ, this.livery);
      this.champ = applyRaceResult(
        this.champ,
        result.standings.map((s) => ({
          name: s.name,
          team: s.team,
          position: s.position,
          isPlayer: s.isPlayer,
          finished: s.finished,
          retired: s.retired,
          disqualified: s.disqualified,
        })),
      );
      applied = true;
      if (!saveChampionship(this.champ)) saveFailed = true;
    }
    this.raceChampRound = null;
    const champ = this.champ;
    const qualiOrder =
      result.mode === 'qualifying'
        ? result.standings.map((s) => (s.isPlayer ? PLAYER_KEY : driverKey(s.name, s.team)))
        : null;
    this.ui.results({
      result,
      championship: result.mode === 'championship' && applied,
      roundInfo:
        applied && champ
          ? { round: Math.max(0, champ.round - 1), total: champ.season.length }
          : undefined,
      drivers: applied && champ ? sortedDrivers(champ) : undefined,
      onRestart: () => {
        this.enterImmersive();
        if (result.mode === 'qualifying') {
          this.startRace(this.setupTrack, 'qualifying', { targetMode: this.qualiTargetMode });
        } else {
          this.startRace(this.setupTrack, this.setupMode, {
            scoring: result.mode === 'championship' ? false : undefined,
            gridOrder: this.lastGridOrder ?? undefined,
          });
        }
      },
      onMenu: () => this.showHome(),
      onContinue: () => {
        this.enterImmersive();
        if (result.mode === 'qualifying') {
          if (qualiOrder) {
            this.startRace(this.setupTrack, this.qualiTargetMode, { gridOrder: qualiOrder });
          } else {
            this.showSetup(this.setupTrack, this.qualiTargetMode);
          }
        } else if (result.mode === 'championship') {
          this.showChampionship();
        } else {
          this.showHome();
        }
      },
    });
    if (saveFailed) this.ui.toast('SAVE FAILED · CHAMPIONSHIP NOT STORED');
  }

  private togglePause(): void {
    if (!this.race || this.resultsOpen || this.briefingOpen) return;
    this.paused = !this.paused;
    this.setPausedUi(this.paused);
    this.controlsOpen = false;
    this.race.setPaused(this.paused);
    if (this.paused) this.showPause();
    else this.ui.clear();
  }

  private showPause(): void {
    if (!this.race) return;
    this.ui.pause({
      penalties: this.raceRules.penalties,
      collisions: this.raceRules.collisions,
      steer: this.graphics.steer,
      onSteer: (value) => {
        this.graphics = { ...this.graphics, steer: value };
        saveGraphics(this.graphics);
        this.race?.setSteerSensitivity(value);
      },
      onPenalties: (on) => {
        this.raceRules = { ...this.raceRules, penalties: on };
        saveRaceRules(this.raceRules);
        this.race?.setPenalties(on);
      },
      onCollisions: (on) => {
        this.raceRules = { ...this.raceRules, collisions: on };
        saveRaceRules(this.raceRules);
        this.race?.setCollisions(on);
      },
      onRules: (rules) => {
        this.raceRules = { ...rules };
        saveRaceRules(this.raceRules);
        this.race?.setPenalties(rules.penalties);
        this.race?.setCollisions(rules.collisions);
        this.showPause();
      },
      onResume: () => this.togglePause(),
      onCamera: () => this.race?.cycleCamera(),
      onReset: () => this.race?.resetPlayerCar(),
      onControls: () => this.showControls('pause'),
      onRestart: () =>
        this.startRace(
          this.setupTrack,
          this.setupMode,
          restartOptions({
            mode: this.setupMode,
            targetMode: this.qualiTargetMode,
            gridOrder: this.lastGridOrder,
            scoringRound: this.raceChampRound,
          }),
        ),
      onQuit: () => this.showHome(),
    });
  }

  private showControls(from: 'setup' | 'pause'): void {
    this.controlsOpen = true;
    this.ui.controls({
      keybinds: this.keybinds,
      onChange: (k) => {
        this.keybinds = k;
        this.input.setKeybinds(k);
        this.hud.setControls(k);
        saveKeybinds(k);
      },
      onBack: () => {
        this.controlsOpen = false;
        if (from === 'setup') this.showSetup(this.setupTrack, this.setupMode, true);
        else if (this.paused) this.showPause();
        else this.showHome();
      },
    });
  }

  // --------------------------------------------------------------- garage
  private showGarage(from: 'home' | 'setup'): void {
    this.ui.garage({
      livery: this.livery,
      autoRotate: this.garage.isAutoRotating,
      onChange: (l) => {
        this.livery = l;
        saveLivery(l);
        this.garage.setLivery(l);
        // migrating the active season keeps championship progress when the
        // player changes display name, team or number
        if (this.champ) {
          const synced = syncPlayerIdentity(this.champ, l);
          if (synced !== this.champ) {
            this.champ = synced;
            saveChampionship(this.champ);
          }
        }
      },
      onZoom: (delta) => this.garage.zoomBy(delta),
      onAutoRotate: (on) => this.garage.setAutoRotate(on),
      onBack: () => {
        if (from === 'setup') this.showSetup(this.setupTrack, this.setupMode, true);
        else this.showHome();
      },
    });
  }

  // --------------------------------------------------------- track studio
  private openEditor(saved: SavedTrack | null): void {
    this.disposeRace();
    this.ui.clear();
    const draftKey = saved ? trackDraftKey(saved.id) : NEW_TRACK_DRAFT_KEY;
    const draft = loadEditorDraft(draftKey, this.savedTracks.map((t) => t.id));
    const initial: EditorDoc = saved
      ? docFromTrack(saved, this.settings.width)
      : blankDoc();
    let previous = saved ?? null;
    this.editor = new TrackEditor({
      root: document.body,
      initial,
      draft,
      draftKey,
      onBack: () => {
        this.disposeEditor();
        this.showTracks('quick');
      },
      onSave: (doc, thenRace) => {
        const savedTrack = docToSavedTrack(doc, this.settings.kerb);
        // Keep per-track data the editor does not own (for example the theme).
        if (previous?.theme) savedTrack.theme = previous.theme;
        this.savedTracks = [
          savedTrack,
          ...this.savedTracks.filter((t) => t.id !== savedTrack.id),
        ];
        const ok = saveSavedTracks(this.savedTracks);
        if (!ok) {
          this.editor?.notify('SAVE FAILED · CIRCUIT NOT STORED');
          return false;
        }
        // After the first save of a new track, later saves update that same track.
        previous = savedTrack;
        const def = savedToDef(savedTrack, this.settings.width);
        this.selectedTrack = def;
        if (thenRace) {
          this.showSetup(def, 'quick');
        } else {
          this.editor?.notify(`Saved "${savedTrack.name}"`);
        }
        return true;
      },
    });
  }

  private exportTracks(): void {
    const json = JSON.stringify(this.savedTracks, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'apex-pixels-circuits.json';
    a.click();
    URL.revokeObjectURL(url);
    this.ui.toast('Exported circuits JSON');
  }

  private importTracks(file: File, mode: GameMode): void {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed: unknown = JSON.parse(String(reader.result));
        const list = Array.isArray(parsed)
          ? parsed
          : (parsed as { tracks?: unknown }).tracks;
        if (!Array.isArray(list)) throw new Error('invalid');
        const additions: SavedTrack[] = [];
        for (const raw of list) {
          const valid = validateSavedTrack(raw);
          if (!valid || valid.points.length < 12) continue;
          valid.id = `import-${Date.now().toString(36)}-${additions.length}`;
          valid.name = valid.name || 'Imported Circuit';
          valid.width = valid.width || this.settings.width;
          valid.kerb = valid.kerb || this.settings.kerb;
          valid.updated = Date.now();
          additions.push(valid);
        }
        if (!additions.length) {
          this.ui.toast('No valid circuits found');
          return;
        }
        this.savedTracks = [...additions, ...this.savedTracks];
        saveSavedTracks(this.savedTracks);
        this.ui.toast(`Imported ${additions.length} circuit(s)`);
        this.showTracks(mode);
      } catch {
        this.ui.toast('Invalid JSON file');
      }
    };
    reader.readAsText(file);
  }

  // --------------------------------------------------------- championship
  private openChampionship(): void {
    if (!this.champ) {
      this.showSeasonBuilder();
      return;
    }
    this.showChampionship();
  }

  /** Choose the circuits and round order for a new championship season. */
  private showSeasonBuilder(): void {
    this.disposeRace();
    this.ui.seasonBuilder({
      presets: PRESETS,
      customs: this.customDefs(),
      initial: this.champ?.season ?? defaultCalendar(this.customDefs()),
      onConfirm: (calendar) => {
        this.champ = syncPlayerIdentity(createSeason(this.customDefs(), this.livery, calendar), this.livery);
        saveChampionship(this.champ);
        this.showChampionship();
      },
      onCancel: () => {
        if (this.champ) this.showChampionship();
        else this.showHome();
      },
    });
  }

  private showChampionship(): void {
    this.disposeRace();
    const champ = this.champ;
    if (!champ) {
      this.showHome();
      return;
    }
    this.garage.setLivery(this.livery);
    const nextTrack = champ.complete ? null : champ.season[champ.round] ?? null;
    this.ui.championship({
      state: champ,
      drivers: sortedDrivers(champ),
      constructors: sortedConstructors(champ),
      nextTrack,
      complete: champ.complete,
      onStart: () => {
        if (nextTrack) this.showSetup(nextTrack, 'championship');
      },
      onReset: () => {
        if (!window.confirm('Start a brand new season? Current standings will be erased.')) return;
        this.showSeasonBuilder();
      },
      onBack: () => this.showHome(),
    });
  }
}

const app = new App();
if (isTestMode()) (window as unknown as { __app?: unknown }).__app = app;
