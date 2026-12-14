import './style.css';
import type {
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
import { DIFFICULTY_LABEL, THEME_LABEL } from './types';
import { PixelRenderer } from './core/renderer';
import { getAudio } from './core/audio';
import { Input } from './core/input';
import { UI } from './ui/ui';
import { Hud } from './ui/hud';
import { GarageScene } from './game/garage';
import { Race, type RaceResult } from './game/race';
import { PRESETS } from './track/presets';
import {
  loadBest,
  loadDifficulty,
  loadGhost,
  loadGraphics,
  loadKeybinds,
  loadLivery,
  loadRaceRules,
  loadSavedTracks,
  loadSettings,
  saveDifficulty,
  saveGraphics,
  saveKeybinds,
  saveLivery,
  saveRaceRules,
  saveSavedTracks,
  saveSettings,
} from './core/storage';
import {
  applyRaceResult,
  createSeason,
  loadChampionship,
  saveChampionship,
  sortedConstructors,
  sortedDrivers,
  type ChampionshipState,
} from './game/championship';

function modeLabel(mode: GameMode): string {
  return mode === 'time' ? 'TIME TRIAL' : mode === 'championship' ? 'CHAMPIONSHIP' : 'QUICK RACE';
}

class App {
  private renderer: PixelRenderer;
  private input = new Input();
  private ui: UI;
  private hud: Hud;
  private garage: GarageScene;
  private race: Race | null = null;
  private livery: LiveryConfig;
  private settings: TrackSettings;
  private graphics: GraphicsSettings;
  private raceRules: RaceRules;
  private difficulty: Difficulty;
  private keybinds: Keybinds;
  private controlsOpen = false;
  private savedTracks: SavedTrack[];
  private selectedTrack: TrackDef = PRESETS[0];
  private setupTrack: TrackDef = PRESETS[0];
  private setupMode: GameMode = 'quick';
  private champ: ChampionshipState | null = null;
  private paused = false;
  private resultsOpen = false;
  private briefingOpen = false;
  /** the end-of-race choice is up: the field keeps running behind it */
  private finishOpen = false;
  private spectating = false;
  private liveClock = 0;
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
    this.input.attach();

    this.livery = loadLivery();
    this.settings = loadSettings();
    this.raceRules = loadRaceRules();
    this.difficulty = loadDifficulty();
    this.keybinds = loadKeybinds();
    this.input.setKeybinds(this.keybinds);
    this.hud.setControls(this.keybinds);
    this.savedTracks = loadSavedTracks();
    this.champ = loadChampionship();
    this.garage = new GarageScene(this.livery);
    this.updateAspect();

    window.addEventListener('resize', () => {
      this.renderer.resize();
      this.updateAspect();
    });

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
      if (this.finishOpen || this.spectating) this.endRace();
      else this.togglePause();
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

  private applyCrt(): void {
    document.querySelector('#scanlines')?.classList.toggle('hidden', !this.graphics.crt);
  }

  private showSettings(): void {
    this.disposeRace();
    this.ui.settings({
      graphics: this.graphics,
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
      },
      onSteer: (value) => {
        this.graphics = { ...this.graphics, steer: value };
        saveGraphics(this.graphics);
        this.race?.setSteerSensitivity(value);
      },
      onBack: () => this.showHome(),
    });
  }

  private cycleResolution(): void {
    const name = this.renderer.cycleResolution();
    this.graphics = { ...this.graphics, res: name };
    saveGraphics(this.graphics);
    this.updateAspect();
    const msg = `RENDER ${name} PX`;
    if (this.race) this.hud.toast(msg);
    else this.ui.toast(msg);
  }

  // ------------------------------------------------------------- lifecycle
  private disposeRace(): void {
    if (this.race) {
      this.race.dispose();
      this.race = null;
    }
    this.hud.hide();
    this.paused = false;
    this.resultsOpen = false;
    this.controlsOpen = false;
    this.briefingOpen = false;
    this.finishOpen = false;
    this.spectating = false;
  }

  private customDefs(): TrackDef[] {
    return this.savedTracks.map((t) => ({
      id: t.id,
      name: t.name,
      points: t.points,
      elevation: 0.55,
      builtin: false,
      banking: t.banking,
    }));
  }

  private showHome(): void {
    this.disposeRace();
    this.ui.clear();
    this.garage.setLivery(this.livery);
    this.ui.home({
      livery: this.livery,
      savedCount: this.savedTracks.length,
      onRace: () => this.startRace(this.selectedTrack, 'quick'),
      onCircuits: () => this.showTracks('quick'),
      onTime: () => this.showTracks('time'),
      onChamp: () => this.openChampionship(),
      onGarage: () => this.showGarage('home'),
      onDraw: () => this.showDraw(),
      onSettings: () => this.showSettings(),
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
      onDraw: () => this.showDraw(),
      onExport: () => this.exportTracks(),
      onImport: (file) => this.importTracks(file, mode),
    });
  }

  private showSetup(track: TrackDef, mode: GameMode): void {
    this.disposeRace();
    this.setupTrack = track;
    this.setupMode = mode;
    this.ui.setup({
      track,
      mode,
      settings: this.settings,
      difficulty: this.difficulty,
      livery: this.livery,
      bestLap: loadBest(track.name),
      onChange: (s, d) => {
        this.settings = s;
        this.difficulty = d;
        saveSettings(s);
        saveDifficulty(d);
      },
      onStart: () => this.startRace(track, mode),
      onBack: () => {
        if (mode === 'championship' && this.champ) this.showChampionship();
        else this.showTracks(mode);
      },
      onGarage: () => this.showGarage('setup'),
      onControls: () => this.showControls('setup'),
    });
  }

  private startRace(track: TrackDef, mode: GameMode): void {
    this.ui.clear();
    this.race?.dispose();
    this.race = null;
    this.hud.hide();
    this.paused = false;
    this.resultsOpen = false;
    this.finishOpen = false;
    this.spectating = false;
    this.liveClock = 0;
    this.setupTrack = track;
    this.setupMode = mode;
    this.selectedTrack = track;

    const ghost = mode === 'time' ? loadGhost(track.name) : null;
    this.race = new Race({
      trackDef: track,
      settings: this.settings,
      livery: this.livery,
      mode,
      difficulty: this.difficulty,
      ghostFrames: ghost,
      ghostTimeMs: loadBest(track.name),
      penalties: this.raceRules.penalties,
      collisions: this.raceRules.collisions,
      onPlayerFinished: (result) => this.showFinishChoice(result),
    });
    this.race.setAspect(this.renderer.width / this.renderer.height);
    this.race.setSteerSensitivity(this.graphics.steer);
    this.race.setPaused(false);
    this.hud.setTrack(
      this.race.path,
      track.name,
      modeLabel(mode),
      `${DIFFICULTY_LABEL[this.difficulty]} · ${THEME_LABEL[this.settings.theme]}`,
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
      weather: this.settings.theme,
      laps: this.settings.laps,
      difficulty: this.difficulty,
      tyre: race.player.tyre,
      onTyre: (compound) => {
        this.settings = { ...this.settings, tyre: compound };
        saveSettings(this.settings);
        race.setStartTyre(compound);
      },
      onStart: () => {
        this.briefingOpen = false;
        race.setBriefing(false);
        this.ui.clear();
        this.hud.show();
      },
      onQuit: () => {
        this.briefingOpen = false;
        this.showHome();
      },
    });
  }

  /** Two seconds after the flag: watch the field, or go to the results. */
  private showFinishChoice(result: RaceResult): void {
    if (this.resultsOpen || this.finishOpen) return;
    const player = result.standings.find((s) => s.isPlayer);
    const running = result.standings.filter((s) => !s.finished && !s.retired).length;
    this.finishOpen = true;
    this.liveClock = 0;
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
          onResults: () => this.endRace(),
        });
      },
      onResults: () => this.endRace(),
      onMenu: () => this.showHome(),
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
    this.ui.setFinishLive(running > 0 ? `${running} STILL RUNNING` : 'ALL CARS FINISHED');
    if (this.spectating && this.race.fieldDone) this.endRace();
  }

  /** Stop the race and show the final classification. */
  private endRace(): void {
    if (!this.race || this.resultsOpen) return;
    this.finishOpen = false;
    this.spectating = false;
    this.liveClock = 0;
    this.onRaceFinish(this.race.takeResult());
  }

  private onRaceFinish(result: RaceResult): void {
    this.paused = true;
    this.finishOpen = false;
    this.spectating = false;
    this.race?.setPaused(true);
    this.resultsOpen = true;
    if (result.mode === 'championship') {
      if (!this.champ) {
        this.champ = createSeason(this.customDefs(), this.livery);
      }
      this.champ = applyRaceResult(
        this.champ,
        result.standings.map((s) => ({
          name: s.name,
          team: s.team,
          position: s.position,
          isPlayer: s.isPlayer,
        })),
      );
      saveChampionship(this.champ);
    }
    const champ = this.champ;
    this.ui.results({
      result,
      championship: result.mode === 'championship',
      roundInfo:
        result.mode === 'championship' && champ
          ? { round: Math.max(0, champ.round - 1), total: champ.season.length }
          : undefined,
      drivers: result.mode === 'championship' && champ ? sortedDrivers(champ) : undefined,
      onRestart: () => this.startRace(this.setupTrack, this.setupMode),
      onMenu: () => this.showHome(),
      onContinue: () => {
        if (result.mode === 'championship') this.showChampionship();
        else this.showHome();
      },
    });
  }

  private togglePause(): void {
    if (!this.race || this.resultsOpen || this.briefingOpen) return;
    this.paused = !this.paused;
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
      onResume: () => this.togglePause(),
      onControls: () => this.showControls('pause'),
      onRestart: () => this.startRace(this.setupTrack, this.setupMode),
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
        if (from === 'setup') this.showSetup(this.setupTrack, this.setupMode);
        else if (this.paused) this.showPause();
        else this.showHome();
      },
    });
  }

  // --------------------------------------------------------------- garage
  private showGarage(from: 'home' | 'setup'): void {
    this.ui.garage({
      livery: this.livery,
      onChange: (l) => {
        this.livery = l;
        saveLivery(l);
        this.garage.setLivery(l);
      },
      onBack: () => {
        if (from === 'setup') this.showSetup(this.setupTrack, this.setupMode);
        else this.showHome();
      },
    });
  }

  // ----------------------------------------------------------------- draw
  private showDraw(): void {
    this.disposeRace();
    this.ui.draw({
      onSave: (def) => {
        const saved: SavedTrack = {
          id: def.id,
          name: def.name,
          points: def.points,
          width: this.settings.width,
          kerb: this.settings.kerb,
          updated: Date.now(),
          banking: def.banking,
        };
        this.savedTracks = [...this.savedTracks.filter((t) => t.id !== saved.id), saved];
        saveSavedTracks(this.savedTracks);
        this.ui.toast(`Saved "${saved.name}"`);
        this.showSetup(def, 'quick');
      },
      onCancel: () => this.showTracks('quick'),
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
        for (const raw of list as Array<Record<string, unknown>>) {
          const points = Array.isArray(raw.points) ? raw.points : null;
          if (!points) continue;
          const pts = points
            .filter(
              (p): p is { x: number; z: number } =>
                !!p &&
                typeof (p as { x?: unknown }).x === 'number' &&
                typeof (p as { z?: unknown }).z === 'number',
            )
            .map((p) => ({ x: p.x, z: p.z }));
          if (pts.length < 12) continue;
          additions.push({
            id: `import-${Date.now().toString(36)}-${additions.length}`,
            name: String(raw.name ?? 'Imported Circuit').slice(0, 28),
            points: pts,
            width: Number(raw.width) || this.settings.width,
            kerb: (raw.kerb as SavedTrack['kerb']) || this.settings.kerb,
            updated: Date.now(),
            banking: Array.isArray(raw.banking)
              ? (raw.banking as unknown[]).map((v) => Number(v) || 0)
              : undefined,
          });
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
      this.champ = createSeason(this.customDefs(), this.livery);
      saveChampionship(this.champ);
    }
    this.showChampionship();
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
        this.champ = createSeason(this.customDefs(), this.livery);
        saveChampionship(this.champ);
        this.showChampionship();
      },
      onBack: () => this.showHome(),
    });
  }
}

new App();
