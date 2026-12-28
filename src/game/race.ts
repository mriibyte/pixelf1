import * as THREE from 'three';
import { DEFAULT_LIVERY, type Difficulty, type GameMode, type LiveryConfig, type TrackDef, type TrackSettings, type WeatherMode } from '../types';
import type { GhostFrame } from '../core/storage';
import { saveBestForTrack, saveGhostForTrack, trackRecordKey, type RecordTrack } from '../core/storage';
import { createReferenceGhostFrames } from './ghost';
import { THEMES, createRain, skyGradient, type RainSystem, type ThemeConfig } from '../core/environment';
import { WeatherDirector, type WeatherSnapshot } from './weather';
import { buildCircuit, type BuiltCircuit } from '../track/geometry';
import { gridSlots, type GridSlot } from '../track/grid';
import {
  boxDistance,
  inPitWall,
  inPitWindow,
  PIT_BOX_RADIUS,
  PIT_LIMIT,
  PIT_SERVICE_TIME,
  pitBay,
} from '../track/pit';
import { pitGuidance, type PitGuidance, type PitPhase } from './pitStop';
import { wrapAngle, type TrackPath } from '../track/path';
import { CarPhysics, type DriveInput, type PhysicsEvents } from '../car/physics';
import { applySteerAssist, type SteerAssistLevel } from './steerAssist';
import { createCarVisual, type CarVisual } from '../car/model';
import { makeSurfaceResolver, type SurfaceInfo, type SurfaceResolver } from '../car/surface';
import {
  TYRES,
  advanceTyreTemperature,
  advanceTyreWear,
  tyreGrip,
  tyreTemperatureTarget,
  tyreTopSpeed,
  tyreWeatherGrip,
  type TyreCompound,
  type TyreWearInputs,
} from '../car/tyres';
import { getAudio } from '../core/audio';
import { CameraRig } from './camera';
import { AIDriver, aiRaceMaxSpeed, aiSkill, type AIPitTarget } from './ai';
import { prepareTrackPlan, type DriverPersonality } from './racingLine';
import { ROSTER } from './roster';
import { RaceControl } from './raceControl';
import { gridAssignment, isFinishComplete, lapAdvance, orderGrid, stepTrackLimits } from './rules';
import { sortQualifyingEntries } from './qualifying';
import { driverKey, PLAYER_KEY } from './championship';
import type { Input } from '../core/input';
import type { HudState, TimingRow } from '../ui/hud';
import { formatTime } from '../core/format';
import { resolveVehicleCollision } from '../car/collision';
import { classifyFinishOrder } from './finish';
import { cycleSpectateDriver, pickRunningSpectateDriver } from './spectate';

interface Car {
  id: number;
  isPlayer: boolean;
  name: string;
  team: string;
  number: string;
  color: string;
  visual: CarVisual;
  phys: CarPhysics;
  ai: AIDriver | null;
  lastThrottle: number;
  lastBrake: number;
  hint: number;
  index: number;
  lateral: number;
  crossings: number;
  lapStart: number;
  lastLap: number | null;
  bestLap: number | null;
  sectors: Array<number | null>;
  finished: boolean;
  finishTime: number;
  position: number;
  progress: number;
  /** recent (race time, lap progress) pairs, used for true timing intervals */
  history: Array<{ t: number; progress: number }>;
  offTrack: boolean;
  wrongWay: number;
  shake: number;
  stuck: number;
  visX: number;
  visY: number;
  visZ: number;
  startDelay: number;
  lapTrace: GhostFrame[];
  traceClock: number;
  /** completed lap times, in seconds */
  lapTimes: number[];
  /** personal best / worst sector split for each sector */
  sectorBest: Array<number | null>;
  sectorWorst: Array<number | null>;
  /** grid position at the start of the race */
  gridPosition: number;
  pitHistory: PitStopRecord[];
  stints: TyreStint[];
  penaltyLog: PenaltyRecord[];
  tyre: TyreCompound;
  nextTyre: TyreCompound;
  tyreWear: number;
  /** normalised tyre temperature (working window around 0.75-0.88) */
  tyreTemp: number;
  stops: number;
  pitService: number;
  /** where this car is in its pit-stop sequence */
  pitPhase: PitPhase;
  /** true while the car still wants to stop in its own bay */
  pitRequest: boolean;
  /** true from a completed stop until the car rejoins the circuit */
  pitExit: boolean;
  /** lap on which this driver plans to stop (Infinity = no stop) */
  pitLap: number;
  /** sample index of this car's own pit box */
  pitBox: number;
  /** bay number (0 = player), used for the garage label */
  pitSlot: number;
  /** track-limit time penalty, in seconds */
  penalty: number;
  /** time spent continuously off the circuit this visit */
  offTimer: number;
  /** cooldown so one excursion cannot stack penalties */
  limitsCooldown: number;
  /** how long this car has been an incident for, used by race control */
  incident: number;
  /** recovery attempts after being stranded; too many retires the car */
  recoveries: number;
  /** retired: classified as a DNF rather than a projected finish */
  retired: boolean;
  /** accumulated crash damage, 0..1; heavy damage retires the car */
  damage: number;
  /** the next line crossing only restarts timing, it does not complete a lap */
  restartPending: boolean;
  /** solo time trial / qualifying lap invalidated by off-track or reset */
  lapInvalid: boolean;
  /** progress and position when the car left the circuit, for track limits */
  offProgress: { progress: number; place: number } | null;
  /** seconds spent speeding inside a yellow zone (player enforcement) */
  yellowTime: number;
  yellowPenalised: boolean;
  /** position gained under a no-overtaking flag that must be handed back */
  giveBack: { place: number; timer: number } | null;
  lastPlace: number;
}

export interface PitStopRecord {
  lap: number;
  from: TyreCompound;
  to: TyreCompound;
  serviceTime: number;
  raceTime: number;
}

export interface TyreStint {
  tyre: TyreCompound;
  fromLap: number;
  toLap: number | null;
}

export interface PenaltyRecord {
  reason: string;
  seconds: number;
}

export interface RaceStanding {
  name: string;
  team: string;
  number: string;
  isPlayer: boolean;
  position: number;
  /** Position the driver would have held before time penalties were applied. */
  positionBeforePenalty?: number;
  laps: number;
  bestLap: number | null;
  totalTime: number | null;
  finished: boolean;
  /** track-limit time penalty added to the total, in seconds */
  penalty: number;
  /** retired cars are classified last and shown as DNF */
  retired: boolean;
  /** true when the car was classified outside the race (DNF / disqualified) */
  disqualified?: boolean;
  /** post-race statistics */
  lapTimes: number[];
  bestSectors: Array<number | null>;
  worstSectors: Array<number | null>;
  gridPosition: number;
  positionsGained: number;
  pitStops: PitStopRecord[];
  stints: Array<{ tyre: TyreCompound; fromLap: number; toLap: number }>;
  penalties: PenaltyRecord[];
}

export interface RaceResult {
  trackId: string;
  trackName: string;
  mode: GameMode;
  difficulty: Difficulty;
  laps: number;
  standings: RaceStanding[];
  bestLap: number | null;
  fastestLap: { name: string; time: number } | null;
  playerFinished: boolean;
  /** true while positions are estimated because cars are still running */
  provisional: boolean;
  /** true when the player chose to end the race with cars still running */
  earlyFinalized: boolean;
}

export interface RaceOptions {
  trackDef: TrackDef;
  settings: TrackSettings;
  livery: LiveryConfig;
  mode: GameMode;
  difficulty: Difficulty;
  ghostFrames: GhostFrame[] | null;
  ghostTimeMs: number | null;
  penalties?: boolean;
  collisions?: boolean;
  /** optional grid order from a qualifying session (driver keys, pole first) */
  gridOrder?: string[] | null;
  /** fired two seconds after the player takes the flag (or retires) */
  onPlayerFinished: (result: RaceResult) => void;
}

const PLAYER_MAX_SPEED = 95;
/** Car half-width used against the barriers and the pit wall, in metres. */
const CAR_HALF = 0.95;
const DRAFT_RANGE = 24;
const DRAFT_MIN_SPEED = 18;
/** seconds the field sits stopped under a red flag before the restart grid */
const RED_STOPPAGE = 8;
/** seconds between the player's flag and the end-of-race choice */
const PLAYER_FINISH_GRACE = 2;
/** longest wait for the last car before the results open on their own */
const FIELD_WAIT_LIMIT = 120;
/** hard stop for a qualifying lap already in progress after the clock expires */
const QUALIFYING_HARD_LIMIT = 120;

export class Race {
  readonly scene = new THREE.Scene();
  readonly cameraRig: CameraRig;
  readonly path: TrackPath;
  readonly circuit: BuiltCircuit;
  readonly theme: ThemeConfig;
  readonly trackId: string;
  readonly trackName: string;
  readonly mode: GameMode;
  readonly difficulty: Difficulty;
  readonly totalLaps: number;
  readonly cars: Car[] = [];
  readonly player: Car;
  phase: 'countdown' | 'racing' | 'suspended' | 'finished' = 'countdown';
  countdown = 4.2;
  lightsOn = 0;
  time = 0;
  finishTimer = 0;
  /** the player's race is over and the field is being watched, not driven */
  spectating = false;
  private resultSent = false;
  private finishNoticeSent = false;
  private spectateTarget: Car | null = null;
  private lastViewCar: Car | null = null;
  private acc = 0;
  private resolver: SurfaceResolver;
  private rain: RainSystem | null = null;
  private sky: THREE.Mesh;
  private ghostVisual: CarVisual | null = null;
  private ghostTimeMs: number | null;
  private storedGhostFrames: GhostFrame[] | null = null;
  private referenceGhost = false;
  private onPlayerFinished: (r: RaceResult) => void;
  private camPos = new THREE.Vector3();
  private playerInPit = false;
  private playerAtBox = false;
  private lastGear = 1;
  private wasInPit = false;
  /** lights held until the pre-race briefing is dismissed */
  private briefing = true;
  private showTiming = true;
  private timing: TimingRow[] = [];
  private sessionSectorBest: Array<number | null> = [null, null, null];
  private timingClock = 0;
  private historyClock = 0;
  private penaltiesEnabled = true;
  private collisionsEnabled = true;
  private steerSensitivity = 1;
  private autopilotControls: { steer: number; throttle: number; brake: number } | null = null;
  private readonly weatherDirector: WeatherDirector;
  private weatherSnapshot: WeatherSnapshot;
  private lastWetnessApplied = -1;
  private steerAssist: SteerAssistLevel = 'light';
  private readonly recordTrack: RecordTrack;
  private readonly recordKey: string;
  private qualifyingTimeLeft = 300;
  private qualifyingExpired = false;
  /** seconds left to complete an in-progress lap after qualifying expires */
  private qualifyingHardLeft = 0;
  private originalPlayerSlot: GridSlot | null = null;
  /** race control owns flags, the safety car decision and suspensions */
  private control = new RaceControl();
  /** physical safety-car entity, driven along the circuit */
  private scVisual: CarVisual | null = null;
  private scIndex = 0;
  private scIndexF = 0;
  private scSpeed = 0;
  private scActive = false;
  private scLaneTimer = 0;
  private message = '';
  private messageTimer = 0;
  private suspendedFor = 0;
  /** true while the countdown after a red flag is running */
  private resuming = false;
  /** leader index last step while the safety car is coming in */
  private endingPrev = -1;
  private restartLeader: Car | null = null;
  /** cars waiting in the safety-car queue: how fast their stuck timer runs (0 behind a moving car) */
  private queueHeld = new Map<number, number>();

  constructor(opts: RaceOptions) {
    this.trackId = opts.trackDef.id;
    this.trackName = opts.trackDef.name;
    this.recordTrack = opts.trackDef;
    this.recordKey = trackRecordKey(opts.trackDef);
    this.mode = opts.mode;
    this.difficulty = opts.difficulty;
    this.totalLaps = Math.max(1, Math.min(10, opts.settings.laps));
    const timeTheme = opts.settings.theme === 'wet' ? 'daylight' : opts.settings.theme;
    this.theme = { ...THEMES[timeTheme], wet: false, rain: false, grip: 1 };
    const weatherMode: WeatherMode = opts.settings.weatherMode ?? (opts.settings.theme === 'wet' ? 'wet' : 'dynamic');
    this.weatherDirector = new WeatherDirector(weatherMode, (Math.random() * 0xffffffff) >>> 0);
    this.weatherSnapshot = this.weatherDirector.snapshot();
    this.syncWeatherTheme();
    this.onPlayerFinished = opts.onPlayerFinished;
    this.penaltiesEnabled = opts.penalties ?? true;
    this.collisionsEnabled = opts.collisions ?? true;
    getAudio().setActive(true);
    this.ghostTimeMs = opts.ghostTimeMs;
    // on a wet track a dry compound is a liability, so the default grid set is
    // the rain tyre even if the setup screen still holds a dry choice
    const wantsRain = this.theme.wet;
    const picked = opts.settings.tyre ?? 'medium';
    const startTyre: TyreCompound = wantsRain
      ? this.weatherSnapshot.wetness > 0.62 ? 'wet' : 'inter'
      : picked;

    const theme = this.theme;
    this.scene.background = new THREE.Color(theme.sky);
    this.scene.fog = new THREE.FogExp2(theme.fog, theme.fogDensity);
    this.sky = skyGradient(theme);
    this.scene.add(this.sky);

    this.scene.add(new THREE.HemisphereLight(theme.hemiSky, theme.hemiGround, theme.hemiIntensity));
    this.scene.add(new THREE.AmbientLight(theme.ambient, theme.ambientIntensity));
    const sun = new THREE.DirectionalLight(theme.sunColor, theme.sunIntensity);
    sun.position.set(...theme.sunPos);
    this.scene.add(sun);

    const circuitSettings = { ...opts.settings, theme: timeTheme };
    this.circuit = buildCircuit(opts.trackDef, circuitSettings, theme);
    this.path = this.circuit.path;
    // Pre-race planning: build the racing line and speed profile once for
    // every driver before the lights go out.
    prepareTrackPlan(this.path);
    this.scene.add(this.circuit.group);
    this.resolver = makeSurfaceResolver(this.path, timeTheme, this.circuit.pitLane);
    this.syncWeatherVisuals(true);

    // ---- cars ----------------------------------------------------------
    const slots = gridSlots(this.path, 10);
    const solo = opts.mode === 'time';
    let playerSlotIndex = 0;
    let playerGrid = 1;
    let aiSlots: Array<{ slot: number; grid: number }> = [];
    if (!solo && opts.gridOrder && opts.gridOrder.length) {
      // a qualifying session sets the grid: pole first, everyone else behind
      const keys = [PLAYER_KEY, ...ROSTER.map((r) => driverKey(r.name, r.team))];
      const ordered = orderGrid(keys, opts.gridOrder);
      const slotOf = new Map(ordered.map((key, i) => [key, i]));
      playerSlotIndex = slotOf.get(PLAYER_KEY) ?? 0;
      playerGrid = playerSlotIndex + 1;
      aiSlots = ROSTER.map((r, i) => {
        const slot = slotOf.get(driverKey(r.name, r.team)) ?? i;
        return { slot, grid: slot + 1 };
      });
    } else {
      const grid = gridAssignment(solo ? 1 : opts.settings.grid ?? 10, solo);
      playerSlotIndex = grid.playerSlot;
      playerGrid = grid.playerGrid;
      aiSlots = grid.aiSlots;
    }
    const playerSlot = slots[playerSlotIndex];
    this.originalPlayerSlot = playerSlot;
    this.player = this.makeCar({
      isPlayer: true,
      name: opts.livery.driverName.toUpperCase() || 'YOU',
      team: opts.livery.teamName,
      number: opts.livery.number,
      livery: opts.livery,
      maxSpeed: PLAYER_MAX_SPEED,
      power: 38,
      skill: 1,
      slot: playerSlot,
      tyre: startTyre,
      pitLap: Infinity,
      pitBox: this.circuit.pitLane.boxIndex,
      pitSlot: 0,
      gridPosition: playerGrid,
    });
    this.cars.push(this.player);

    if (!solo) {
      ROSTER.forEach((entry, i) => {
        const baseSkill = aiSkill(opts.difficulty);
        const skill = Math.min(1.05, baseSkill * (0.93 + ((i * 13) % 9) * 0.018));
        const aiGrid = aiSlots[i] ?? { slot: i, grid: i + 1 };
        this.cars.push(
          this.makeCar({
            isPlayer: false,
            name: entry.name,
            team: entry.team,
            number: entry.number,
            livery: entry.livery,
            // a little machinery spread on top of driver skill, so the pack
            // does not travel as one identical block
            maxSpeed: aiRaceMaxSpeed(opts.difficulty) * (0.994 + ((i * 7) % 10) * 0.0009),
            power: 33,
            skill,
            slot: slots[aiGrid.slot],
            // the field runs the rain tyre when it is wet
            tyre: this.weatherSnapshot.wetness > 0.62 ? 'wet' : this.weatherSnapshot.wetness > 0.24 ? 'inter' : i % 3 === 0 ? 'soft' : i % 3 === 1 ? 'medium' : 'hard',
            // No fixed stop lap: the team reacts to the tyres. Soft runners
            // wear out and come in, the harder compounds stay out unless
            // their rubber goes off, which is what a stop is actually for.
            pitLap: Infinity,
            // the player takes bay 0, the teams follow in grid order
            pitBox: pitBay(this.circuit.pitLane, i + 1, this.path.count),
            pitSlot: i + 1,
            gridPosition: aiGrid.grid,
            personality: entry.personality,
          }),
        );
      });
    }

    if (opts.mode === 'time') {
      const savedFrames =
        opts.ghostFrames && opts.ghostFrames.length > 1 ? opts.ghostFrames : null;
      // A saved personal-best lap wins. On a fresh circuit, generate a
      // beatable reference ghost so "CHASE THE GHOST" always has a car.
      this.referenceGhost = !savedFrames;
      this.storedGhostFrames =
        savedFrames ??
        createReferenceGhostFrames(
          this.path,
          this.ghostTimeMs == null ? null : this.ghostTimeMs / 1000,
        );
      if (this.ghostTimeMs == null) {
        const lastFrame = this.storedGhostFrames[this.storedGhostFrames.length - 1];
        this.ghostTimeMs = lastFrame ? lastFrame.t * 1000 : null;
      }
      if (this.storedGhostFrames.length > 1) {
        this.ghostVisual = createCarVisual(opts.livery);
        this.ghostVisual.setGhost(true);
        this.ghostVisual.group.visible = false;
        this.scene.add(this.ghostVisual.group);
      }
    }

    // the safety car is a real car on the circuit, not a banner
    this.scVisual = createCarVisual({
      ...DEFAULT_LIVERY,
      teamName: 'RACE CONTROL',
      driverName: 'SAFETY CAR',
      number: 'SC',
      primary: '#e8ebf1',
      secondary: '#161a22',
      accent: '#ff8a00',
      pattern: 'twotone',
    });
    this.scVisual.group.visible = false;
    this.scene.add(this.scVisual.group);

    this.cameraRig = new CameraRig(16 / 9);
    this.cameraRig.snap(this.camPosOf(this.player), this.player.phys.yaw);
    this.updatePositions();
    this.refreshTiming();
    this.applyStartLights();
    this.refreshCamPos();
    this.cameraRig.snap(this.camPos, this.player.phys.yaw);
  }

  private camPosOf(car: Car): THREE.Vector3 {
    return new THREE.Vector3(car.phys.pos.x, car.visY, car.phys.pos.z);
  }

  private refreshCamPos(): void {
    const car = this.viewCar;
    this.camPos.set(car.phys.pos.x, car.visY, car.phys.pos.z);
    // a new car on screen is a camera cut, like a broadcast feed
    if (this.spectating && car !== this.lastViewCar) {
      this.lastViewCar = car;
      this.cameraRig.snap(this.camPos, car.phys.yaw);
    }
  }

  /**
   * The car the camera follows: the player's car, or in spectate mode the
   * best-placed car that is still running. When that car finishes the camera
   * moves to the next one, so the race is always being watched.
   */
  private get viewCar(): Car {
    if (!this.spectating) return this.player;
    if (!this.spectateTarget || this.spectateTarget.retired) {
      this.spectateTarget = this.pickSpectate();
    }
    return this.spectateTarget ?? this.player;
  }

  /** Drivers available in the broadcast selector, ordered by current position. */
  getSpectateOptions(): Array<{ id: number; name: string; position: number; isPlayer: boolean; finished: boolean }> {
    return this.cars
      .filter((car) => !car.retired)
      .slice()
      .sort((a, b) => a.position - b.position)
      .map((car) => ({
        id: car.id,
        name: car.name,
        position: car.position,
        isPlayer: car.isPlayer,
        finished: car.finished,
      }));
  }

  get spectateDriverId(): number | null {
    return this.spectateTarget?.id ?? null;
  }

  /** Cycle the chase/broadcast camera (touch control mirror of C). */
  cycleCamera(): void {
    this.cameraRig.cycle();
  }

  /** Recover the player's car to the track (touch control mirror of R). */
  resetPlayerCar(): void {
    if (this.phase === 'racing') this.resetPlayer();
  }

  /** Cycle the next pit tyre compound (touch control mirror of 1-5). */
  cyclePitTyre(): TyreCompound {
    const order: TyreCompound[] = ['soft', 'medium', 'hard', 'inter', 'wet'];
    const i = order.indexOf(this.player.nextTyre);
    const next = order[(i + 1) % order.length];
    this.player.nextTyre = next;
    return next;
  }

  /** Change the broadcast camera to a specific non-retired driver. */
  selectSpectateDriver(id: number): boolean {
    if (!this.spectating) return false;
    const car = this.cars.find((candidate) => candidate.id === id && !candidate.retired);
    if (!car) return false;
    this.spectateTarget = car;
    this.refreshCamPos();
    this.cameraRig.snap(this.camPosOf(car), car.phys.yaw);
    return true;
  }

  /** Cycle through the field in position order, skipping retired cars. */
  cycleSpectateDriver(direction: number): boolean {
    if (!this.spectating) return false;
    const next = cycleSpectateDriver(
      this.cars,
      this.spectateTarget?.id ?? null,
      direction,
    );
    return next ? this.selectSpectateDriver(next.id) : false;
  }

  /** Start watching the rest of the field after the player's flag. */
  startSpectate(): void {
    this.spectating = true;
    this.spectateTarget = this.pickSpectate();
    // A broadcast-style follow shot is steadier than the player's chase cam.
    this.cameraRig.mode = 3;
    this.lastViewCar = null;
    const car = this.spectateTarget ?? this.player;
    this.refreshCamPos();
    this.cameraRig.snap(this.camPosOf(car), car.phys.yaw);
  }

  /** Best-placed car still racing, or null when the field has finished. */
  private pickSpectate(): Car | null {
    return pickRunningSpectateDriver(this.cars);
  }

  /** True when every car has taken the flag (or the wait has run out). */
  get fieldDone(): boolean {
    if (this.finishTimer > FIELD_WAIT_LIMIT) return true;
    return this.cars.every((c) => c.finished || c.retired);
  }

  /** Live field state, for the end-of-race card and the spectate bar. */
  liveSummary(): { running: number; total: number } {
    return {
      running: this.cars.filter((c) => !c.finished && !c.retired).length,
      total: this.cars.length,
    };
  }

  /**
   * Final classification. Also ends the simulation. When the race is ended
   * before the field has finished, every car still running is classified as
   * a DNF (no championship points) unless the caller waits for the field.
   */
  takeResult(finalizeEarly = false): RaceResult {
    this.resultSent = true;
    this.spectating = false;
    const hadRunning = this.cars.some((c) => !c.finished && !c.retired);
    // Early finalisation freezes the live order and projects finish times for
    // the cars still running. A confirmed early finalize and the automatic
    // 120 s field window are official classifications; only retired cars are
    // DNFs and score nothing.
    const timedOut = hadRunning && this.finishTimer > FIELD_WAIT_LIMIT;
    const final = !hadRunning || finalizeEarly || timedOut;
    return this.buildResult(final, finalizeEarly && hadRunning);
  }

  /**
   * Cool-down for a finished car: it keeps rolling slowly along the circuit
   * instead of freezing on the start line while the race goes on.
   */
  private cruiseFinished(car: Car, dt: number): void {
    if (car.retired) return;
    const surface = this.resolver.resolve(car.phys.pos, car.hint);
    car.hint = surface.index;
    car.lateral = surface.lateral;
    const look = Math.round((8 + car.phys.speed * 0.4) / this.path.spacing);
    const target = this.path.offsetPoint(this.path.wrap(surface.index + look), 0);
    const desired = Math.atan2(target.x - car.phys.pos.x, target.z - car.phys.pos.z);
    const err = wrapAngle(desired - car.phys.yaw);
    const steer = THREE.MathUtils.clamp(err * 2 - car.phys.yawRate * 0.6, -1, 1);
    // keep rolling at a slow lap, well under racing pace
    const cruise = 13;
    const drive: DriveInput = {
      throttle: car.phys.speed < cruise - 1 ? 0.45 : 0,
      brake: car.phys.speed > cruise + 3 ? 0.4 : 0,
      steer,
      ers: false,
      handbrake: false,
    };
    car.phys.step(drive, surface, dt);
    car.phys.limitSpeed(cruise + 4);
    this.handleWalls(car, dt);
    car.index = surface.index;
    car.visX = car.phys.pos.x;
    car.visZ = car.phys.pos.z;
    const near = this.path.nearest(car.phys.pos, surface.index);
    const roadY =
      this.path.sample(near.index).pos.y +
      this.path.bankHeight(near.index, near.lateral);
    car.visY += (roadY - car.visY) * Math.min(1, dt * 12);
    car.visual.group.position.set(car.visX, car.visY, car.visZ);
    car.visual.group.rotation.order = 'YXZ';
    car.visual.group.rotation.set(
      -this.roadPitch(near.index, car.phys.yaw),
      car.phys.yaw,
      -this.path.bankAngleAt(near.index),
    );
    const spin = car.phys.wheelDistance / 0.37;
    for (const w of car.visual.wheelSpins) w.rotation.x = spin;
    for (const f of car.visual.frontSteer) f.rotation.y = car.phys.steerSmooth * 0.42;
  }

  private makeCar(o: {
    isPlayer: boolean;
    name: string;
    team: string;
    number: string;
    livery: LiveryConfig;
    maxSpeed: number;
    power: number;
    skill: number;
    slot: GridSlot;
    tyre: TyreCompound;
    pitLap: number;
    pitBox: number;
    pitSlot: number;
    gridPosition: number;
    personality?: DriverPersonality;
  }): Car {
    const visual = createCarVisual(o.livery);
    visual.setTyre(o.tyre);
    visual.group.position.set(o.slot.pos.x, o.slot.pos.y, o.slot.pos.z);
    visual.group.rotation.order = 'YXZ';
    visual.group.rotation.set(-this.roadPitch(o.slot.index, o.slot.yaw), o.slot.yaw, 0);
    this.scene.add(visual.group);
    const phys = new CarPhysics(o.maxSpeed, o.power);
    phys.allowReverse = o.isPlayer;
    phys.reset(o.slot.pos, o.slot.yaw);
    const startLateral = this.path.nearest(o.slot.pos, o.slot.index).lateral;
    const car: Car = {
      id: this.cars.length,
      isPlayer: o.isPlayer,
      name: o.name,
      team: o.team,
      number: o.number,
      color: o.livery.primary,
      visual,
      phys,
      lastThrottle: 0,
      lastBrake: 0,
      ai: o.isPlayer
        ? null
        : new AIDriver(o.skill, this.cars.length, startLateral, o.personality),
      hint: o.slot.index,
      index: o.slot.index,
      lateral: 0,
      crossings: 0,
      lapStart: 0,
      lastLap: null,
      bestLap: null,
      sectors: [null, null, null],
      finished: false,
      finishTime: 0,
      position: this.cars.length + 1,
      progress: -1 + o.slot.index / this.path.count,
      history: [{ t: 0, progress: -1 + o.slot.index / this.path.count }],
      offTrack: false,
      wrongWay: 0,
      shake: 0,
      stuck: 0,
      startDelay: 0,
      visX: o.slot.pos.x,
      visY: o.slot.pos.y,
      visZ: o.slot.pos.z,
      lapTrace: [],
      traceClock: 0,
      lapTimes: [],
      sectorBest: [null, null, null],
      sectorWorst: [null, null, null],
      gridPosition: o.gridPosition,
      pitHistory: [],
      stints: [{ tyre: o.tyre, fromLap: 1, toLap: null }],
      penaltyLog: [],
      tyre: o.tyre,
      nextTyre: this.weatherSnapshot.wetness > 0.62 ? 'wet' : this.weatherSnapshot.wetness > 0.24 ? 'inter' : o.tyre === 'medium' ? 'soft' : 'medium',
      pitBox: o.pitBox,
      pitSlot: o.pitSlot,
      tyreWear: 0,
      tyreTemp: 0.64,
      stops: 0,
      pitService: 0,
      pitPhase: 'none',
      pitRequest: false,
      pitExit: false,
      pitLap: o.pitLap,
      penalty: 0,
      offTimer: 0,
      limitsCooldown: 0,
      incident: 0,
      recoveries: 0,
      retired: false,
      damage: 0,
      restartPending: false,
      lapInvalid: false,
      offProgress: null,
      yellowTime: 0,
      yellowPenalised: false,
      giveBack: null,
      lastPlace: 0,
    };
    return car;
  }

  private syncWeatherTheme(): void {
    const wetness = this.weatherSnapshot.wetness;
    this.theme.wet = wetness > 0.32;
    this.theme.grip = 1 - wetness * 0.22;
    this.theme.rain = this.weatherSnapshot.rainIntensity > 0.02;
  }

  private syncWeatherVisuals(force = false): void {
    const wetness = this.weatherSnapshot.wetness;
    if (this.weatherSnapshot.rainIntensity > 0.02) {
      if (!this.rain) {
        this.rain = createRain();
        this.scene.add(this.rain.object);
      }
      this.rain.setIntensity(this.weatherSnapshot.rainIntensity);
    } else if (this.rain) {
      this.rain.setIntensity(0);
    }
    if (!force && Math.abs(wetness - this.lastWetnessApplied) < 0.025) return;
    this.lastWetnessApplied = wetness;
    this.circuit.group.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if (material instanceof THREE.MeshPhongMaterial &&
            (material.name === 'road-asphalt' || material.name === 'road-kerb')) {
          // Keep the wet road readable: a high Phong highlight turned into a
          // white sheet under the car. A dark, low specular gives a slight
          // sheen without hiding the asphalt.
          material.shininess = material.name === 'road-asphalt' ? 10 + wetness * 6 : 18 + wetness * 8;
          material.specular.setHex(wetness > 0.2 ? 0x2a2c35 : 0x2a2a30);
          material.needsUpdate = true;
        }
      }
    });
  }

  private applyStartLights(): void {
    this.circuit.startLights.forEach((l, i) => {
      l.mat.color.setHex(i < this.lightsOn ? 0xff2430 : 0x3a0d12);
    });
  }

  // ---------------------------------------------------------------- update
  update(frameDt: number, input: Input): void {
    if (this.briefing) {
      // the briefing is up: keep the camera alive but hold the lights
      this.refreshCamPos();
      this.cameraRig.update(
        Math.min(frameDt, 0.05),
        this.camPos,
        this.player.phys.yaw,
        0,
        0,
        null,
      );
      return;
    }
    if (input.consume('KeyC')) {
      this.cameraRig.cycle();
    }
    if (this.phase === 'racing' && input.consume('KeyR')) {
      this.resetPlayer();
    }
    if (input.consume('KeyT')) this.showTiming = !this.showTiming;
    if (this.phase === 'racing' || this.phase === 'suspended') {
      // the compound can be changed any time, including while the crew is
      // working, so a stop always fits the tyres picked in the pit lane
      if (input.consume('Digit1')) this.player.nextTyre = 'soft';
      else if (input.consume('Digit2')) this.player.nextTyre = 'medium';
      else if (input.consume('Digit3')) this.player.nextTyre = 'hard';
      else if (input.consume('Digit4')) this.player.nextTyre = 'inter';
      else if (input.consume('Digit5')) this.player.nextTyre = 'wet';
    }
    const dt = Math.min(frameDt, 0.05);
    this.acc += dt;
    const step = 1 / 120;
    let guard = 0;
    while (this.acc >= step && guard < 8) {
      this.step(step, input);
      this.acc -= step;
      guard++;
    }
    this.refreshCamPos();
    const view = this.viewCar;
    this.cameraRig.update(
      dt,
      this.camPos,
      view.phys.yaw,
      view.phys.speed,
      this.spectating ? 0 : view.shake,
      null,
    );
    this.updateGhost();
    this.updatePitMarker();
    this.updateAudio(input);
    if (this.rain) this.rain.update(dt, this.cameraRig.camera);
  }

  /** Animate the floating pit-box marker and reveal it on the approach. */
  private updatePitMarker(): void {
    const marker = this.circuit.pitMarker;
    const metresToBox =
      Math.abs(boxDistance(this.player.index, this.path.count, this.player.pitBox)) *
      this.path.spacing;
    const show =
      this.phase === 'racing' &&
      !this.player.pitExit &&
      this.player.pitService <= 0 &&
      (this.playerInPit || metresToBox <= 220);
    marker.visible = show;
    if (!show) return;
    const spinner = marker.userData.spinner as THREE.Group | undefined;
    if (spinner) spinner.rotation.y = this.time * 0.85;
    const baseY = Number(marker.userData.baseY ?? -0.75);
    marker.position.y = baseY + Math.sin(this.time * 3.2) * 0.22;
    marker.scale.setScalar(1 + 0.045 * Math.sin(this.time * 5.5));
  }

  private updateAudio(input: Input): void {
    const audio = getAudio();
    // In broadcast mode audio follows the selected driver, not the player's parked car.
    const p = this.spectating ? this.viewCar : this.player;
    if (p.phys.gear !== this.lastGear) {
      audio.shift(p.phys.gear > this.lastGear);
      this.lastGear = p.phys.gear;
    }
    const speedRatio = Math.min(1, p.phys.speed / p.phys.maxSpeed);
    const handbrakeSlip = !this.spectating && input.handbrake && p.phys.speed > 4 ? 0.65 : 0;
    audio.update({
      speed: p.phys.speed,
      maxSpeed: p.phys.maxSpeed,
      gear: p.phys.gear,
      throttle: this.spectating ? p.lastThrottle : this.phase === 'racing' ? input.throttle : 0,
      brake: this.spectating ? p.lastBrake : input.brake,
      boost: p.phys.boostActive,
      slip: Math.min(1, Math.abs(p.phys.steerSmooth) * speedRatio * 1.7 + handbrakeSlip),
      offTrack: p.offTrack,
    });
    if (!this.spectating && this.playerInPit !== this.wasInPit) {
      audio.limiter(this.playerInPit);
      this.wasInPit = this.playerInPit;
    }
  }

  private step(dt: number, input: Input): void {
    this.weatherSnapshot = this.weatherDirector.advance(dt);
    this.syncWeatherTheme();
    this.syncWeatherVisuals();
    if (this.phase === 'countdown') {
      this.countdown = Math.max(0, this.countdown - dt);
      const elapsed = 4.2 - this.countdown;
      const previousLights = this.lightsOn;
      this.lightsOn = Math.min(5, Math.floor(elapsed / 0.7));
      this.applyStartLights();
      if (this.lightsOn > previousLights) getAudio().countdown(false);
      if (this.countdown <= 0) {
        const resumed = this.resuming;
        this.resuming = false;
        this.phase = 'racing';
        this.lightsOn = 0;
        this.applyStartLights();
        getAudio().countdown(true);
        for (const c of this.cars) {
          // the whole field launches together: a random delay let the cars
          // ahead sit still while the ones behind piled into them
          c.startDelay = 0;
          c.stuck = 0;
          c.lapStart = resumed ? this.time : 0;
        }
        if (resumed) {
          this.control.onRestarted();
          this.message = 'GREEN FLAG · RACE RESUMED';
          this.messageTimer = 4;
        } else {
          this.time = 0;
        }
      }
      return;
    }
    if (this.phase === 'finished') {
      this.finishTimer += dt;
      // two seconds after the flag the app asks what to do next: watch the
      // rest of the field or go straight to the results. The race keeps
      // running in the background so the timing board stays live.
      if (!this.finishNoticeSent && this.finishTimer >= PLAYER_FINISH_GRACE &&
          (this.mode !== 'qualifying' || this.fieldDone)) {
        this.finishNoticeSent = true;
        this.onPlayerFinished(this.buildResult(false));
      }
    }
    if (this.resultSent) return;

    if (this.phase === 'suspended') {
      this.tickSuspension(dt);
      return;
    }

    this.time += dt;
    if (this.mode === 'qualifying' && this.phase === 'racing') {
      this.qualifyingTimeLeft = Math.max(0, this.qualifyingTimeLeft - dt);
      if (this.qualifyingTimeLeft <= 0 && !this.qualifyingExpired) {
        // End the session clock, but let drivers already on a flying lap finish it.
        this.qualifyingExpired = true;
        this.qualifyingHardLeft = QUALIFYING_HARD_LIMIT;
        this.message = 'CHEQUERED FLAG · COMPLETE CURRENT LAP';
        this.messageTimer = 8;
      }
    }
    if (this.mode === 'qualifying' && this.qualifyingExpired) {
      // Stopped cars, cars in the pit lane and cars that never started a
      // timed lap cannot improve: finish them at the flag. A car already on
      // a flying lap may complete it, but only up to the hard limit.
      this.finishExpiredQualifyingCars(false);
      this.qualifyingHardLeft = Math.max(0, this.qualifyingHardLeft - dt);
      if (this.qualifyingHardLeft <= 0) this.finishExpiredQualifyingCars(true);
    }
    this.messageTimer = Math.max(0, this.messageTimer - dt);
    if (this.messageTimer <= 0) this.message = '';
    this.updateSafetyCar(dt);
    this.updateProgresses();
    this.historyClock += dt;
    if (this.historyClock >= 0.4) {
      this.historyClock = 0;
      for (const car of this.cars) {
        car.history.push({ t: this.time, progress: car.progress });
        if (car.history.length > 900) car.history.shift();
      }
    }

    let leaderProgress = -Infinity;
    for (const c of this.cars) {
      if (!c.retired) leaderProgress = Math.max(leaderProgress, c.progress);
    }
    if (!Number.isFinite(leaderProgress)) leaderProgress = 0;

    for (const car of this.cars) {
      car.shake = Math.max(0, car.shake - dt * 2.2);
      if (car.startDelay > 0) {
        car.startDelay = Math.max(0, car.startDelay - dt);
        continue;
      }
      if (car.finished) {
        // once the player's race is over the finished cars roll on slowly,
        // so the circuit is not frozen while the rest of the field races
        if (this.phase === 'finished' && !car.retired) this.cruiseFinished(car, dt);
        continue;
      }
      const surface = this.resolver.resolve(car.phys.pos, car.hint);
      car.hint = surface.index;
      car.lateral = surface.lateral;
      // Physics integrates cars in X/Z only. Keep their world height locked to
      // the selected road sample so a car stays on the upper or lower deck as
      // it traverses an overpass instead of retaining its spawn height.
      car.phys.pos.y = this.path.sample(surface.index).pos.y;
      const air = this.airFor(car);
      car.phys.draft = air.tow;
      car.phys.dirtyAir = air.dirty;
      // DRS: extra top speed on the straights when running within a second
      // of a car ahead, as in the F1 rules. Disabled in the wet and under any
      // neutralisation.
      if (
        !this.theme.wet &&
        !this.control.neutralised &&
        this.inDrsZone(surface.index)
      ) {
        const closeAhead = this.cars.some((o) => {
          if (o === car || o.finished) return false;
          const gap = this.path.distTo(car.index, o.index);
          return gap > 0 && gap < Math.max(8, car.phys.speed * 1.1);
        });
        if (closeAhead) car.phys.draft = Math.max(car.phys.draft, 1);
      }
      const controlCap = this.controlCapFor(car, surface.index);

      if (car.pitService > 0) {
        this.tickPitService(car, dt);
      } else {
        // ---- pit sequence: one controller for the player and the AI ----
        // a car asks for a stop when its strategy says so (the player asks by
        // driving into the pit lane), and the controller then takes it in
        if (!car.isPlayer && car.pitRequest === false && car.stops === 0 && this.aiWantsPit(car)) {
          car.pitRequest = true;
          car.nextTyre = this.aiNextTyre(car);
        }
        if (
          car.isPlayer &&
          !car.pitRequest &&
          car.pitPhase === 'none' &&
          !car.pitExit &&
          surface.onPitLane &&
          // properly in the lane, not just a wheel over the white line, and
          // not already past the own bay
          surface.lateral > this.circuit.pitLane.inner + 0.6 &&
          -boxDistance(surface.index, this.path.count, car.pitBox) *
            this.path.spacing >
            -PIT_BOX_RADIUS
        ) {
          car.pitRequest = true;
        }
        const pit = pitGuidance({
          pit: this.circuit.pitLane,
          count: this.path.count,
          spacing: this.path.spacing,
          index: surface.index,
          speed: car.phys.speed,
          onLane: surface.onPitLane,
          box: car.pitBox,
          bayMetres: this.bayHalf * this.path.spacing,
          state: car,
        });
        let drive: DriveInput;
        if (car.isPlayer) {
          drive = this.autopilotControls
            ? {
                throttle: this.autopilotControls.throttle,
                brake: this.autopilotControls.brake,
                steer: this.autopilotControls.steer,
                ers: false,
                handbrake: false,
              }
            : {
                throttle: input.throttle,
                brake: input.brake,
                steer: Math.max(-1, Math.min(1, input.steer * this.steerSensitivity)),
                ers: input.ers,
                handbrake: input.handbrake,
              };
          if (!this.autopilotControls && this.steerAssist !== 'off') {
            // Aim at the same prepared, offset racing line used by the AI.
            // A tangent-only correction can reverse sign around tight corners;
            // a forward target point gives the assist an unambiguous bearing.
            const lookAhead = Math.round(Math.max(7, car.phys.speed * 0.2) / this.path.spacing);
            const targetIndex = this.path.wrap(surface.index + lookAhead);
            const line = prepareTrackPlan(this.path);
            const target = this.path.offsetPoint(targetIndex, line.offset[targetIndex]);
            const desiredYaw = Math.atan2(target.x - car.phys.pos.x, target.z - car.phys.pos.z);
            const headingError = wrapAngle(desiredYaw - car.phys.yaw);
            drive.steer = applySteerAssist(drive.steer, headingError, car.phys.yawRate, this.steerAssist);
          }
          if (this.difficulty === 'rookie' && car.offTrack) drive.throttle = Math.min(drive.throttle, 0.75);
          if (pit.offset !== null) this.pitSteerAssist(car, surface, pit.offset, drive);
        } else {
          drive = car.ai!.update(
            {
              path: this.path,
              phys: car.phys,
              index: car.index,
              lateral: surface.lateral,
              progress: car.progress,
              playerProgress: this.player.progress,
              // the AI plans its corner speeds on the grip it actually has:
              // rain and worn tyres both shorten the braking zone
              grip: surface.grip * this.tyreGripOf(car) * (1 - this.weatherSnapshot.wetness * 0.18),
              pit: this.aiPitTarget(pit),
              // race control also talks to the AI: local yellows, the safety
              // car and no-overtaking zones arrive as a speed cap
              speedLimit: controlCap,
              noOvertake: !this.control.overtakingAllowed(
                surface.index,
                this.path.count,
              ),
              launch: this.time < 3.0,
              leaderProgress,
              cars: this.cars
                .filter((c) => c.id !== car.id)
                .map((c) => ({
                  progress: c.progress,
                  lateral: c.lateral,
                  speed: c.phys.speed,
                })),
            },
            this.difficulty,
            dt,
          );
        }

        // launch ramp: a standing start is traction limited, so the throttle
        // builds over the first second instead of snapping the tyres loose
        if (this.time < 1.2) {
          drive.throttle *= Math.min(1, 0.42 + this.time * 0.55);
        }
        // Race control caps the whole field, the player included: a yellow
        // zone, a double yellow or the safety car is not advisory.
        const overCap = this.control.busy && car.phys.speed > controlCap;
        // Under a local yellow the player keeps the pedals and is policed
        // (a time penalty for speeding through it); the safety car, VSC and
        // red flag are a hard delta for everyone, and with penalties off the
        // yellow limit is enforced for the player too.
        const policed =
          car.isPlayer && this.penaltiesEnabled && !this.control.neutralised;
        if (overCap && !policed) {
          drive.throttle = 0;
          drive.brake = Math.max(
            drive.brake,
            Math.min(1, (car.phys.speed - controlCap) / 7 + 0.2),
          );
        }
        if (car.isPlayer) this.policeYellow(car, overCap && policed, dt);
        // blue flag: a car about to be lapped lifts and holds its line
        if (this.control.isBlue(car.id) && car.phys.speed > 14) {
          drive.throttle = Math.min(drive.throttle, 0.7);
        }
        // queue behind the safety car, no overtaking
        const scPhase = this.control.scPhase;
        if (
          (this.scActive && scPhase !== 'in-lap') ||
          (scPhase === 'ending' && car !== this.restartLeader)
        ) {
          this.holdBehindSafetyCar(car, drive);
        }

        car.lastThrottle = drive.throttle;
        car.lastBrake = drive.brake;
        const gripBoost = car.isPlayer && this.difficulty === 'rookie' ? 1.06 : 1;
        const tyreMul = this.tyreGripOf(car);
        const ev = car.phys.step(
          drive,
          { ...surface, grip: Math.min(1.12, surface.grip * gripBoost * tyreMul) },
          dt,
        );

        const cap =
          car.phys.topSpeed * tyreTopSpeed(TYRES[car.tyre], car.tyreWear);
        if (car.phys.speed > cap) car.phys.limitSpeed(cap);
        this.applyPitLimit(car, surface);
        // the stop profile caps the speed, so the car arrives on its marks
        // whatever the driver does with the pedals
        if (pit.cap !== null) car.phys.limitSpeed(pit.cap);
        this.wearTyres(car, surface, dt);
        if (pit.hold) this.beginPitService(car, surface);
        if (car.isPlayer) {
          this.playerInPit = surface.onPitLane;
          this.playerAtBox = surface.onPitLane && car.pitRequest && this.atPitBox(car, surface.index);
          // back on the circuit: a finished stop is forgotten, so a later
          // visit gets the assist and a fresh stop
          if (
            car.pitExit &&
            !inPitWindow(this.circuit.pitLane, surface.index, this.path.count)
          ) {
            car.pitExit = false;
          }
        }

        this.handleWalls(car, dt);
        this.trackCar(car, surface.index, ev);
        car.offTrack = ev.offTrack;
        if (
          (this.mode === 'time' || this.mode === 'qualifying') &&
          ev.offTrack &&
          !surface.onPitLane &&
          !this.carInPit(car)
        ) {
          this.invalidateSoloLap(car);
        }
        if (car.isPlayer) this.applyTrackLimits(car, dt);
        car.shake = Math.max(
          car.shake,
          ev.wall ? 1 : 0,
          ev.offTrack ? 0.5 : ev.kerb ? 0.28 : 0,
        );

        // a destroyed car retires, whoever is driving it
        if (car.phys.damage >= 1) this.retire(car);

        if (!car.isPlayer) {
          this.tickReliability(car, dt);
          if (
            car.phys.speed < 1.2 &&
            !car.finished &&
            !surface.onPitLane &&
            this.time > 4
          ) {
            car.stuck += dt * (this.queueHeld.get(car.id) ?? 1);
          }
          else car.stuck = 0;
          if (car.stuck > 4) {
            // A car that never gets going again eventually retires: one
            // recovery, then a DNF rather than teleporting forever.
            car.recoveries++;
            car.stuck = 0;
            if (car.recoveries >= 3 || car.phys.damage > 0.85) this.retire(car);
            else this.recoverCar(car);
          }
        }
      }

    }
    this.resolveCarCollisions();
    this.updateControl(dt);
    for (const car of this.cars) {
      if (car.retired) continue;
      const s = this.path.sample(car.index);
      const dot = car.phys.vel.x * s.tangent.x + car.phys.vel.z * s.tangent.z;
      if (dot < -2 && car.phys.speed > 3) car.wrongWay += dt;
      else car.wrongWay = Math.max(0, car.wrongWay - dt * 3);
      car.visX = car.phys.pos.x;
      car.visZ = car.phys.pos.z;
      // Place the car on the same banked cross-section used by the asphalt.
      // Resolve its current lateral position after movement so it cannot sink
      // through the raised edge or hover when crossing the cambered surface.
      const visualNear = this.path.nearest(car.phys.pos, car.index);
      const visualSample = this.path.sample(visualNear.index);
      const roadY = visualSample.pos.y + this.path.bankHeight(visualNear.index, visualNear.lateral);
      car.visY += (roadY - car.visY) * Math.min(1, dt * 20);
      car.visual.group.position.set(car.visX, car.visY, car.visZ);
      car.visual.group.rotation.order = 'YXZ';
      car.visual.group.rotation.set(
        -this.roadPitch(visualNear.index, car.phys.yaw),
        car.phys.yaw,
        -this.path.bankAngleAt(visualNear.index),
      );
      const spin = car.phys.wheelDistance / 0.37;
      for (const w of car.visual.wheelSpins) w.rotation.x = spin;
      for (const f of car.visual.frontSteer) f.rotation.y = car.phys.steerSmooth * 0.42;
      car.visual.setTyre(car.tyre);
      car.visual.setBrake(car.lastBrake > 0.05 && !car.finished && car.phys.speed > 0.5);
    }
    this.timingClock += dt;
    if (this.timingClock >= (this.mode === 'qualifying' ? 0.5 : 2)) {
      this.timingClock = 0;
      this.refreshTiming();
    }
    this.recordGhostTrace(dt);
  }

  /** Road gradient along the car's heading, so the body follows climbs/dips. */
  private roadPitch(index: number, yaw: number): number {
    return this.path.roadPitch(index, yaw);
  }

  // ------------------------------------------------------------- tyres/pit
  /**
   * Wake model. A car running close behind another in the same lateral window
   * gets a slipstream (less drag, a little more top speed), while a car tucked
   * right up behind it loses front downforce to the dirty air. Both are 0..1,
   * so a car can be in the tow and the dirty air at the same time.
   */
  private inDrsZone(index: number): boolean {
    const n = this.path.count;
    for (const z of this.path.drsZones) {
      const span = (z.end - z.start + n) % n;
      let d = (index - z.start + n) % n;
      if (d <= span) return true;
    }
    return false;
  }

  private airFor(car: Car): { tow: number; dirty: number } {
    if (car.phys.speed < DRAFT_MIN_SPEED) return { tow: 0, dirty: 0 };
    let tow = 0;
    let dirty = 0;
    for (const other of this.cars) {
      if (other === car || other.finished) continue;
      if (other.phys.speed < DRAFT_MIN_SPEED) continue;
      const gap = this.path.distTo(car.index, other.index);
      if (gap < 1 || gap > DRAFT_RANGE) continue;
      const latDiff = Math.abs(other.lateral - car.lateral);
      if (latDiff > 5) continue;
      // slipstream builds further back and survives a wider offset
      if (gap >= 2.5) {
        const strength =
          (1 - (gap - 2.5) / (DRAFT_RANGE - 2.5)) *
          Math.max(0.25, 1 - latDiff / 5);
        tow = Math.max(tow, strength);
      }
      // right in the wake the wing cannot find clean air
      if (gap < 9 && latDiff < 3.4) {
        const strength = (1 - gap / 9) * (1 - latDiff / 3.4) * 1.15;
        dirty = Math.max(dirty, strength);
      }
    }
    return { tow: Math.min(1, tow), dirty: Math.min(1, dirty) };
  }

  private wearTyres(car: Car, surface: SurfaceInfo, dt: number): void {
    const spec = TYRES[car.tyre];
    const speedRatio = Math.min(1, car.phys.speed / Math.max(10, car.phys.maxSpeed));
    const lateralLoad = Math.min(1.4, car.phys.lateralLoad);
    const targetTemp = tyreTemperatureTarget({
      lateralLoad,
      wheelspin: car.phys.wheelspin,
      locking: car.phys.locking,
      wet: this.theme.wet,
      speedRatio,
    });
    car.tyreTemp = advanceTyreTemperature(car.tyreTemp, targetTemp, dt, 5);
    const style = car.ai
      ? car.ai.tyreWearFactor
      : 0.94 + 0.18 * Math.min(1, lateralLoad);
    const inputs: TyreWearInputs = {
      speedRatio,
      lateralLoad,
      wheelspin: car.phys.wheelspin,
      locking: car.phys.locking,
      temperature: car.tyreTemp,
      offTrack: !surface.onTrack,
      kerb: surface.onKerb,
      wet: this.theme.wet,
      damage: car.phys.damage,
      style,
    };
    car.tyreWear = advanceTyreWear(car.tyreWear, spec, inputs, dt);
  }

  /**
   * Does this AI want a stop? One stop per race. The request is made a whole
   * lap early on purpose: the lap counter turns over on the start line, which
   * sits inside the pit lane, so asking then would be asking after the bay.
   */
  private aiWantsPit(car: Car): boolean {
    if (car.isPlayer || car.stops >= 2) return false;
    if (inPitWindow(this.circuit.pitLane, car.index, this.path.count)) return false;
    const lapsDone = Math.max(0, car.crossings - 1);
    if (lapsDone >= this.totalLaps - 1) return false;
    const lapsLeft = this.totalLaps - lapsDone;
    const wetness = this.weatherSnapshot.wetness;
    const needsFullWet = wetness > 0.62 && car.tyre !== 'wet';
    const needsInter = wetness > 0.24 && wetness <= 0.62 && car.tyre !== 'inter' && car.tyre !== 'wet';
    const needsDry = wetness < 0.12 && (car.tyre === 'inter' || car.tyre === 'wet');
    return needsFullWet || needsInter || needsDry ||
      lapsDone + 1 >= car.pitLap || (car.tyreWear > 0.82 && lapsLeft >= 3);
  }

  /**
   * What the AI sees of the pit controller: the line to follow and the speed
   * cap. The cap does the braking, so a bot never overshoots its bay.
   */
  private aiPitTarget(pit: PitGuidance): AIPitTarget | null {
    if (pit.cap === null && pit.offset === null) return null;
    return { offset: pit.offset ?? undefined, targetSpeed: pit.cap ?? PIT_LIMIT };
  }

  /** "PIT ENTRY IN…" banner on the straight before the lane opens. */
  private pitApproach(): string {
    const p = this.player;
    if (p.finished || p.retired) return '';
    const count = this.path.count;
    const pit = this.circuit.pitLane;
    const toEntry =
      ((pit.entry - p.index) % count + count) % count;
    const metres = toEntry * this.path.spacing;
    const worn = p.tyreWear > 0.72;
    if (metres > 150) {
      // tyres are going off: remind the player how to call for a stop
      if (worn && !p.pitExit && this.totalLaps > 1) {
        return `PIT WINDOW OPEN · TYRES ${Math.round(p.tyreWear * 100)}% WORN · 1-5 SELECTS TYRE`;
      }
      return '';
    }
    return worn
      ? `PIT ENTRY IN ${Math.round(metres)} M · KEEP RIGHT · PIT WINDOW OPEN`
      : `PIT ENTRY IN ${Math.round(metres)} M · KEEP RIGHT`;
  }

  private applyPitLimit(car: Car, surface: SurfaceInfo): void {
    if (!surface.onPitLane) return;
    // The limiter starts at the pit line, not on the wide apron that joins the
    // lane to the circuit, so running wide there does not cost a car its speed.
    if (surface.lateral < this.circuit.pitLane.inner - 0.1) return;
    if (car.phys.speed > PIT_LIMIT) car.phys.limitSpeed(PIT_LIMIT);
  }

  /** Half-length of a bay, in samples: within this a car is stopped in it. */
  private get bayHalf(): number {
    return Math.max(3, Math.round(PIT_BOX_RADIUS / this.path.spacing));
  }

  private atPitBox(car: Car, index: number): boolean {
    return (
      Math.abs(boxDistance(index, this.path.count, car.pitBox)) <=
      this.bayHalf
    );
  }

  /**
   * Pit-lane steering assist for the player: the car follows the lane's line
   * into its own bay. The player keeps some authority, so the car does not
   * feel like it is on rails.
   */
  private pitSteerAssist(
    car: Car,
    surface: SurfaceInfo & { index: number },
    offset: number,
    drive: DriveInput,
  ): void {
    const look = Math.round((6 + car.phys.speed * 0.3) / this.path.spacing);
    const target = this.path.offsetPoint(
      this.path.wrap(surface.index + look),
      offset,
    );
    const desired = Math.atan2(target.x - car.phys.pos.x, target.z - car.phys.pos.z);
    const err = wrapAngle(desired - car.phys.yaw);
    const assist = THREE.MathUtils.clamp(err * 2.2 - car.phys.yawRate * 0.5, -1, 1);
    drive.steer = THREE.MathUtils.clamp(drive.steer * 0.28 + assist * 0.72, -1, 1);
  }

  /** The car is on its marks: stop it and let the crew change the tyres. */
  private beginPitService(car: Car, surface: SurfaceInfo & { index: number }): void {
    if (car.pitService > 0) return;
    if (!this.atPitBox(car, surface.index) || car.phys.speed > 2.2) return;
    car.phys.halt();
    car.pitService = PIT_SERVICE_TIME;
    car.pitPhase = 'service';
    car.pitRequest = false;
    if (car.isPlayer) getAudio().pitStop();
  }

  private tickPitService(car: Car, dt: number): void {
    car.phys.halt();
    car.pitService = Math.max(0, car.pitService - dt);
    if (car.pitService > 0) return;
    const from = car.tyre;
    const to = car.nextTyre;
    const lap = Math.min(this.totalLaps, Math.max(1, car.crossings));
    car.tyre = to;
    car.visual.setTyre(to);
    car.tyreWear = 0;
    car.tyreTemp = 0.64;
    car.stops++;
    car.pitHistory.push({ lap, from, to, serviceTime: PIT_SERVICE_TIME, raceTime: this.time });
    const current = car.stints[car.stints.length - 1];
    if (current) current.toLap = lap;
    car.stints.push({ tyre: to, fromLap: lap, toLap: null });
    car.pitExit = true;
    car.pitPhase = 'out';
    if (car.isPlayer) getAudio().pitDone();
    else car.nextTyre = this.aiNextTyre(car);
  }

  /** Compound for the rest of the race: the less distance left, the softer. */
  private aiNextTyre(car: Car): TyreCompound {
    if (this.weatherSnapshot.wetness > 0.62) return 'wet';
    if (this.weatherSnapshot.wetness > 0.24) return 'inter';
    if (car.tyre === 'inter' || car.tyre === 'wet') return 'medium';
    const left = this.totalLaps - Math.max(0, car.crossings - 1);
    return left >= 4 ? 'hard' : left >= 2 ? 'medium' : 'soft';
  }

  /** Compound grip including the weather: rain rubber only works in the wet. */
  private tyreGripOf(car: Car): number {
    const spec = TYRES[car.tyre];
    return tyreGrip(spec, car.tyreWear) * tyreWeatherGrip(spec, this.weatherSnapshot.wetness > 0.32);
  }

  private handleWalls(car: Car, dt: number): void {
    const near = this.path.nearest(car.phys.pos, car.hint);
    const s = this.path.sample(near.index);
    const sign = Math.sign(near.lateral) || 1;
    const limit = this.resolver.barrierOffsetAt(near.index, sign) - CAR_HALF;
    const lat = Math.abs(near.lateral);
    const excess = lat - limit;
    if (excess > 0) {
      car.phys.pos.x -= s.right.x * sign * excess;
      car.phys.pos.z -= s.right.z * sign * excess;
      const vn = car.phys.vel.x * s.right.x + car.phys.vel.z * s.right.z;
      if (vn * sign > 0) {
        // scrape along the barrier: kill the sideways part, keep the momentum
        // along the wall. The scrub is per second, so a light brush costs a
        // little and a hard hit costs a lot, instead of the car crawling after
        // a second of contact at 120 physics steps per second.
        car.phys.vel.x -= s.right.x * vn * 1.25;
        car.phys.vel.z -= s.right.z * vn * 1.25;
        const loss = Math.max(0.45, 1 - (0.3 + Math.abs(vn) * 1.2) * dt);
        car.phys.vel.multiplyScalar(loss);
        // a hard barrier hit bends the car and kicks it off line, not just
        // scrubs its speed
        const hit = Math.abs(vn);
        if (hit > 6) {
          car.phys.addDamage(Math.max(0, hit - 6) / 240);
          // Turn the nose away from the wall: use the wall side (+1 right,
          // -1 left) and the direction the car is travelling along the lap.
          const side = sign;
          const travel =
            Math.sign(car.phys.vel.x * s.tangent.x + car.phys.vel.z * s.tangent.z) || 1;
          const kick = side * travel * Math.min(0.5, hit * 0.02);
          car.phys.yawRate = THREE.MathUtils.clamp(
            car.phys.yawRate + kick,
            -2.4,
            2.4,
          );
        }
        car.shake = Math.min(1, car.shake + (car.isPlayer ? Math.min(1, 0.35 + Math.abs(vn) * 0.14) : 0.35));
        if (car.isPlayer) getAudio().impact(0.35 + Math.abs(vn) * 0.14);
        if (hit > 9) this.control.notifyCollision(hit, near.index);
      }
    }
    this.handlePitWall(car, near, dt);
  }

  /**
   * The pit wall separates the lane from the circuit. The only way across it
   * is the open entry and exit, so a car cannot cut into the pits anywhere
   * along the straight.
   */
  private handlePitWall(
    car: Car,
    near: { index: number; lateral: number },
    dt: number,
  ): void {
    const pit = this.circuit.pitLane;
    if (!inPitWall(pit, near.index, this.path.count)) return;
    const gap = near.lateral - pit.inner;
    if (Math.abs(gap) >= CAR_HALF) return;
    const s = this.path.sample(near.index);
    const side = gap >= 0 ? 1 : -1;
    const shift = pit.inner + side * CAR_HALF - near.lateral;
    car.phys.pos.x += s.right.x * shift;
    car.phys.pos.z += s.right.z * shift;
    const vn = car.phys.vel.x * s.right.x + car.phys.vel.z * s.right.z;
    if (vn * side < 0) {
      car.phys.vel.x -= s.right.x * vn * 1.15;
      car.phys.vel.z -= s.right.z * vn * 1.15;
      const loss = Math.max(0.5, 1 - (0.25 + Math.abs(vn) * 1.1) * dt);
      car.phys.vel.multiplyScalar(loss);
      car.shake = Math.min(1, car.shake + (car.isPlayer ? 0.35 : 0.25));
      if (car.isPlayer) getAudio().impact(0.3 + Math.abs(vn) * 0.12);
    }
  }

  /**
   * Track-limits rule: running all four wheels off the circuit for more than
   * half a second costs a second, with a short cooldown so one long excursion
   * cannot stack itself into a drive-through.
   */
  /**
   * Track limits no longer cost a second for every second off the road. A
   * penalty is only applied when a car leaves the circuit and rejoins having
   * gained a place it did not hold when it went off.
   */
  private applyTrackLimits(car: Car, dt: number): void {
    const penalised = stepTrackLimits(
      car,
      this.penaltiesEnabled,
      this.phase === 'racing',
      car.offTrack,
      car.phys.speed,
      car.progress,
      car.position,
      dt,
    );
    if (penalised) {
      car.penalty += 5;
      car.penaltyLog.push({ reason: 'TRACK LIMITS · GAINED ADVANTAGE', seconds: 5 });
      car.limitsCooldown = 3;
      this.message = `${car.name} · 5s PENALTY · GAINED ADVANTAGE`;
      this.messageTimer = 4;
    }
  }

  // ------------------------------------------------------------ race control
  /** Signed metres from one sample to another, shortest way round the lap. */
  private gapAhead(from: number, to: number): number {
    const N = this.path.count;
    let d = (to - from + N) % N;
    if (d > N / 2) d -= N;
    return d * this.path.spacing;
  }

  private leader(): Car {
    let best = this.player;
    for (const c of this.cars) {
      if (c.finished) continue;
      if (c.progress > best.progress) best = c;
    }
    return best;
  }

  private updateControl(dt: number): void {
    // blue flag: a car at least a lap down is shown blue when a faster car
    // is closing on it from behind
    for (const car of this.cars) {
      if (car.finished) {
        this.control.setBlue(car.id, false);
        continue;
      }
      let blue = false;
      for (const other of this.cars) {
        if (other === car || other.finished) continue;
        if (other.progress - car.progress < 0.9) continue;
        const gap = this.gapAhead(car.index, other.index);
        if (gap > -320 && gap < -2) {
          blue = true;
          break;
        }
      }
      this.control.setBlue(car.id, blue);
    }

    // Time trial and qualifying are solo sessions: no safety car, VSC or
    // red-flag neutralisation should interrupt a stationary or slow lap.
    if (this.mode !== 'time' && this.mode !== 'qualifying') this.control.update(
      dt,
      this.cars.map((c) => ({
        id: c.id,
        index: c.index,
        speed: c.phys.speed,
        progress: c.progress,
        offTrack: c.offTrack,
        onTrack: !c.offTrack,
        inPit: c.isPlayer
          ? this.playerInPit
          : inPitWindow(this.circuit.pitLane, c.index, this.path.count),
        retired: c.retired,
        finished: c.finished,
        damage: c.phys.damage,
      })),
      {
        count: this.path.count,
        lapsLeft: this.totalLaps - Math.max(0, this.player.crossings - 1),
        racing: this.phase === 'racing',
        raceTime: this.time,
        spacing: this.path.spacing,
        queueFormed: this.queueFormed(),
      },
    );
    for (const ev of this.control.takeEvents()) {
      if (ev === 'green' || ev === 'sc-ended') continue;
      if (ev.kind === 'red-flag') {
        // the field is slowed first and stopped a few seconds later
        this.message = 'RED FLAG · SLOW DOWN · RETURN TO PIT LANE';
        this.messageTimer = 6;
        getAudio().impact(0.4);
      } else if (ev.kind === 'vsc') {
        this.message = ev.on ? 'VIRTUAL SAFETY CAR · STAY UNDER THE LIMIT' : 'VSC ENDED · GREEN';
        this.messageTimer = 4;
      }
    }
    if (this.control.redSlowDone) this.suspendRace();
    if (!this.control.neutralised && this.queueHeld.size) this.queueHeld.clear();
    this.policeOvertake(dt);
  }

  /**
   * Cap race control puts on a car at a sample. Under a safety-car restart
   * the leader sets the pace until the last stretch before the line.
   */
  private controlCapFor(car: Car, index: number): number {
    const max = car.phys.maxSpeed;
    if (this.control.scPhase === 'ending' && car === this.restartLeader) {
      const toLine = (this.path.count - index) * this.path.spacing;
      return toLine > 260 ? max * 0.5 : max;
    }
    return this.control.speedFactorAt(index, this.path.count) * max;
  }

  /** Every running car sits close behind the one in front: the pack is bunched. */
  private queueFormed(): boolean {
    if (!this.scActive) return false;
    const lead = this.leader();
    const running = this.cars
      .filter(
        (c) =>
          !c.retired &&
          !c.finished &&
          c.progress > lead.progress - 0.9 &&
          !inPitWindow(this.circuit.pitLane, c.index, this.path.count),
      )
      .sort((x, y) => y.progress - x.progress);
    let prev = this.scIndex;
    let maxGap = 95;
    let stragglers = 0;
    for (const c of running) {
      // a car crawling out of the gravel must not hold the whole field out
      if (c.offTrack || c.phys.speed < 2) continue;
      const g = this.gapAhead(c.index, prev);
      if (g > maxGap || g < -12) {
        stragglers++;
        continue;
      }
      prev = c.index;
      maxGap = 70;
    }
    return stragglers <= 1;
  }

  /** The player is policed, not limited, for speeding under a local yellow. */
  private policeYellow(car: Car, speeding: boolean, dt: number): void {
    if (!speeding || this.phase !== 'racing') {
      car.yellowTime = 0;
      if (!this.control.zoneAt(car.index, this.path.count)) car.yellowPenalised = false;
      return;
    }
    car.yellowTime += dt;
    if (car.yellowTime > 0.4 && this.messageTimer < 1) {
      this.message = 'YELLOW FLAG · LIFT';
      this.messageTimer = 1.2;
    }
    if (car.yellowTime > 1.6 && !car.yellowPenalised) {
      car.yellowPenalised = true;
      car.penalty += 5;
      car.penaltyLog.push({ reason: 'YELLOW FLAG · SPEEDING', seconds: 5 });
      this.message = `${car.name} · 5s PENALTY · IGNORED YELLOW FLAG`;
      this.messageTimer = 4;
    }
  }

  /**
   * Passing is banned under yellow, VSC and the safety car. If the player
   * gains a place in a no-overtaking zone from a car that is actually racing,
   * they get a few seconds to give it back before it costs time.
   */
  private policeOvertake(dt: number): void {
    const p = this.player;
    if (!this.penaltiesEnabled || this.phase !== 'racing' || p.finished) {
      p.giveBack = null;
      p.lastPlace = p.position;
      return;
    }
    if (p.giveBack) {
      p.giveBack.timer -= dt;
      if (p.position >= p.giveBack.place) {
        p.giveBack = null;
        this.message = 'POSITION RETURNED';
        this.messageTimer = 2.5;
      } else if (p.giveBack.timer <= 0) {
        p.giveBack = null;
        p.penalty += 5;
        p.penaltyLog.push({ reason: 'OVERTAKING UNDER FLAG', seconds: 5 });
        this.message = `${p.name} · 5s PENALTY · OVERTAKING UNDER FLAG`;
        this.messageTimer = 4;
      }
    } else if (
      p.lastPlace > 0 &&
      p.position < p.lastPlace &&
      !this.control.overtakingAllowed(p.index, this.path.count)
    ) {
      const passed = this.cars.find((c) => c.position === p.position + 1);
      const legal =
        !passed ||
        passed.retired ||
        passed.finished ||
        passed.phys.speed < 6 ||
        inPitWindow(this.circuit.pitLane, passed.index, this.path.count) ||
        this.playerInPit;
      if (!legal) {
        p.giveBack = { place: p.lastPlace, timer: 8 };
        this.message = 'NO OVERTAKING · GIVE THE POSITION BACK';
        this.messageTimer = 5;
      }
    }
    p.lastPlace = p.position;
  }

  /** The safety car leads the field at a controlled pace. */
  private updateSafetyCar(dt: number): void {
    const control = this.control;
    if (!this.scActive && control.scPhase === 'deploying') {
      const leader = this.leader();
      this.scIndexF = leader.index + Math.round(55 / this.path.spacing);
      this.scIndex = this.path.wrap(Math.round(this.scIndexF));
      this.scSpeed = Math.max(10, leader.phys.speed * 0.45);
      this.scActive = true;
      this.scLaneTimer = 0;
      if (this.scVisual) this.scVisual.group.visible = true;
      this.message = 'SAFETY CAR DEPLOYED · NO OVERTAKING';
      this.messageTimer = 5;
    }

    // Safety car is in: the leader sets the pace and green waves at the line.
    if (control.scPhase === 'ending') {
      const lead = this.leader();
      this.restartLeader = lead;
      const N = this.path.count;
      const crossed = this.endingPrev >= 0 && this.endingPrev - lead.index > N / 2;
      this.endingPrev = lead.index;
      if (crossed || control.scTimer > 45) {
        this.endSafetyCar();
        this.message = 'GREEN FLAG · RACING';
        this.messageTimer = 3;
      }
      return;
    }
    if (!this.scActive) return;

    // pace: the car brakes for corners so the queue behind it can follow
    let maxCurv = 0;
    for (let k = 1; k <= 12; k++) {
      const smp = this.path.sample(this.scIndex + Math.round((k * 8) / this.path.spacing));
      maxCurv = Math.max(maxCurv, Math.abs(smp.curvature));
    }
    const cornerCap = maxCurv > 0.002 ? Math.sqrt(15 / maxCurv) : 99;
    // lights out: the car picks up the pace so the field is not crawling for a
    // full lap before it can turn in; the queue still follows through corners
    const top =
      control.scPhase === 'in-lap'
        ? THREE.MathUtils.clamp(cornerCap, 14, 42)
        : THREE.MathUtils.clamp(cornerCap, 12, 28);
    this.scSpeed = Math.max(
      0,
      this.scSpeed + Math.max(-7 * dt, Math.min(3 * dt, top - this.scSpeed)),
    );
    this.scIndexF += (this.scSpeed * dt) / this.path.spacing;
    const N = this.path.count;
    this.scIndexF = ((this.scIndexF % N) + N) % N;
    this.scIndex = this.path.wrap(Math.round(this.scIndexF));
    const s = this.path.sample(this.scIndex);
    if (this.scVisual) {
      const g = this.scVisual.group;
      g.position.set(s.pos.x, s.pos.y + 0.02, s.pos.z);
      g.rotation.order = 'YXZ';
      g.rotation.set(
        -this.roadPitch(this.scIndex, Math.atan2(s.tangent.x, s.tangent.z)),
        Math.atan2(s.tangent.x, s.tangent.z),
        -this.path.bankAngleAt(this.scIndex),
      );
      for (const w of this.scVisual.wheelSpins) w.rotation.x += (this.scSpeed * dt) / 0.37;
    }
    if (control.scPhase === 'deploying' && control.scTimer > 2.5) {
      control.markLeading();
    }
    if (control.scPhase === 'in-lap') {
      this.scLaneTimer += dt;
      // peel off into the pit lane once the entry is reached
      const toEntry = this.gapAhead(this.scIndex, this.circuit.pitLane.entry);
      if ((this.scLaneTimer > 0.5 && toEntry <= 0 && toEntry > -90) || this.scLaneTimer > 70) {
        this.scActive = false;
        if (this.scVisual) this.scVisual.group.visible = false;
        this.endingPrev = -1;
        control.scPulledIn();
        this.message = 'SAFETY CAR IN · GREEN AT THE LINE';
        this.messageTimer = 5;
      }
    }
  }

  private endSafetyCar(): void {
    this.scActive = false;
    this.scIndexF = 0;
    this.endingPrev = -1;
    this.restartLeader = null;
    if (this.scVisual) this.scVisual.group.visible = false;
    this.control.scEnded();
  }

  /**
   * Queue discipline behind the safety car (and behind the restart leader):
   * every car keeps a gap to the car directly ahead and cannot close up and
   * pass. The player is held too, so the queue stays orderly.
   */
  private holdBehindSafetyCar(car: Car, drive: DriveInput): void {
    const ending = this.control.scPhase === 'ending';
    // a car that is off the road is trying to rejoin, not queueing
    if (car.offTrack) {
      this.queueHeld.delete(car.id);
      return;
    }
    let gap = Infinity;
    // speed of whatever this car is queued behind (the SC counts as moving)
    let aheadSpeed = 99;
    if (this.scActive) {
      const scGap = this.gapAhead(car.index, this.scIndex);
      if (scGap > -8 && scGap < 160) gap = scGap;
    }
    for (const other of this.cars) {
      if (other === car || other.finished || other.retired) continue;
      // cars beached in the gravel or parked beside the road are not in the queue
      if (other.offTrack || Math.abs(other.lateral - car.lateral) > 5.5) continue;
      const g = this.gapAhead(car.index, other.index);
      // only cars genuinely ahead count; neighbours alongside or stacked on
      // the same spot after a pile-up would otherwise pin each other forever
      if (g > 1.5 && g < gap) {
        gap = g;
        aheadSpeed = other.phys.speed;
      }
    }
    if (!Number.isFinite(gap)) return;
    const speed = car.phys.speed;
    // Waiting behind a moving car is not a breakdown. Behind a car that has
    // itself stopped, the timer runs slower, so the blocker at the head of
    // the queue is still cleared first and the cars behind are not retired
    // for waiting.
    if (gap < 22 && speed < 4) this.queueHeld.set(car.id, aheadSpeed > 1.5 ? 0 : 0.35);
    else this.queueHeld.delete(car.id);
    // tighter once the safety car is in and cars are racing for the line
    const target = ending ? 7 + speed * 0.28 : 10 + speed * 0.5;
    if (gap < target) {
      const close = 1 - Math.max(0, gap) / target;
      if (gap < target * 0.55 && speed > 3) {
        drive.throttle = 0;
        drive.brake = Math.max(drive.brake, Math.min(1, 0.1 + close * 0.95));
      } else {
        // caught up to the queue: hold station rather than stopping dead
        drive.throttle = Math.min(drive.throttle, 0.5);
      }
    }
    // bumper to bumper: shed speed through the physics, not around it
    if (gap < 3 && speed > this.scSpeed + 2 && !ending) {
      car.phys.limitSpeed(Math.max(this.scSpeed, speed - 0.07));
    }
  }

  /**
   * Red flag: the field has been slowed for a few seconds; now the clock stops.
   * Cars that cannot continue are retired, the rest are repaired.
   */
  private suspendRace(): void {
    if (this.phase !== 'racing') return;
    this.phase = 'suspended';
    this.suspendedFor = 0;
    this.resuming = false;
    this.scActive = false;
    this.restartLeader = null;
    if (this.scVisual) this.scVisual.group.visible = false;
    this.control.scPhase = 'none';
    this.control.onRedStopped();
    for (const car of this.cars) {
      if (car.finished) continue;
      if (!car.isPlayer && car.phys.damage > 0.7) {
        this.retire(car);
        continue;
      }
      car.phys.halt();
      car.phys.steerSmooth = 0;
      car.stuck = 0;
      car.incident = 0;
      car.pitService = 0;
      car.pitPhase = 'none';
      car.pitRequest = false;
      car.giveBack = null;
      // the crews get to work on the grid: repairs and fresh tyres
      car.phys.damage *= 0.25;
    }
    this.playerInPit = false;
    this.playerAtBox = false;
    this.message = 'RED FLAG · RACE SUSPENDED · PICK YOUR TYRES (1-5)';
    this.messageTimer = 8;
    getAudio().impact(0.6);
  }

  /** The clock and the field are held until the restart grid is set. */
  private tickSuspension(dt: number): void {
    this.suspendedFor += dt;
    for (const car of this.cars) {
      if (car.finished) continue;
      car.phys.halt();
    }
    if (this.suspendedFor > RED_STOPPAGE && !this.resuming) this.gridRestart();
  }

  /**
   * Red-flag restart: the field lines up in current classification order on
   * fresh tyres and restarts from the grid with the race clock and lap count
   * preserved.
   */
  private gridRestart(): void {
    const order = this.cars
      .filter((c) => !c.retired && !c.finished)
      .sort((a, b) => b.progress - a.progress);
    const slots = gridSlots(this.path, 10);
    order.forEach((car, i) => {
      const slot = slots[Math.min(i, slots.length - 1)];
      car.phys.reset(slot.pos, slot.yaw);
      car.hint = slot.index;
      car.index = slot.index;
      car.lateral = 0;
      car.crossings = Math.max(1, car.crossings);
      car.restartPending = true;
      car.lapStart = this.time;
      car.sectors = [null, null, null];
      car.lapTrace = [];
      // Rebase progress onto the new grid slot: completed laps keep lapped
      // cars a lap down, while the slot index restores the captured order.
      // The first crossing after a restart skips crossings++, so start one
      // lap lower: trackCar then lands on crossings - 1 + index / count.
      car.progress = car.crossings - 2 + slot.index / this.path.count;
      car.history = [{ t: this.time, progress: car.progress }];
      car.pitService = 0;
      car.pitExit = false;
      car.pitPhase = 'none';
      car.pitRequest = false;
      car.stuck = 0;
      car.incident = 0;
      car.offTimer = 0;
      car.offProgress = null;
      car.giveBack = null;
      car.lastPlace = 0;
      car.yellowTime = 0;
      car.yellowPenalised = false;
      // free tyre change under the red flag: the player's pick, the team's
      // call for everyone else; a fresh set also cancels any planned stop
      car.tyre = car.isPlayer ? car.nextTyre : this.aiNextTyre(car);
      car.visual.setTyre(car.tyre);
      car.tyreWear = 0;
      car.tyreTemp = 0.64;
      if (!car.isPlayer) {
        car.nextTyre = this.aiNextTyre(car);
        car.pitLap = Infinity;
      }
      car.visual.group.position.copy(slot.pos);
      car.visual.group.rotation.order = 'YXZ';
      car.visual.group.rotation.set(-this.roadPitch(slot.index, slot.yaw), slot.yaw, 0);
    });
    this.playerInPit = false;
    this.playerAtBox = false;
    this.updatePositions();
    this.refreshTiming();
    this.refreshCamPos();
    this.cameraRig.snap(this.camPosOf(this.player), this.player.phys.yaw);
    this.phase = 'countdown';
    this.resuming = true;
    this.suspendedFor = 0;
    this.countdown = 4.2;
    this.lightsOn = 0;
    this.applyStartLights();
    this.message = 'RESTART · GRID FORMATION';
    this.messageTimer = 4;
  }

  private tickReliability(car: Car, dt: number): void {
    if (this.phase !== 'racing' || car.retired || !car.ai) return;
    // per-second chance of a mechanical failure, worse on a damaged car
    const p = (1 - car.ai.reliability) * 0.02 * (1 + car.phys.damage * 6) * dt;
    if (Math.random() < p) {
      car.phys.addDamage(1);
      this.message = `${car.name} · MECHANICAL FAILURE`;
      this.messageTimer = 4;
      this.control.forget(car.id);
    }
  }

  private retire(car: Car): void {
    if (car.retired) return;
    car.retired = true;
    car.finished = true;
    car.finishTime = Number.POSITIVE_INFINITY;
    car.phys.vel.set(0, 0, 0);
    car.phys.speed = 0;
    car.phys.yawRate = 0;
    // park a retired car off the racing line so it is not left in the road
    const near = this.path.nearest(car.phys.pos, car.hint);
    const s = this.path.sample(near.index);
    const side = near.lateral >= 0 ? 1 : -1;
    const off = this.path.halfWidth + 3.4;
    car.phys.pos.set(
      s.pos.x + s.right.x * side * off,
      s.pos.y,
      s.pos.z + s.right.z * side * off,
    );
    car.visual.group.position.set(car.phys.pos.x, car.visY, car.phys.pos.z);
    this.control.forget(car.id);
    this.message = car.isPlayer ? 'RETIRED · DNF' : `${car.name} · RETIRED`;
    this.messageTimer = 4;
    if (car.isPlayer) {
      this.phase = 'finished';
      this.finishTimer = 0;
      this.resultSent = false;
      this.control.finish();
      this.scActive = false;
      if (this.scVisual) this.scVisual.group.visible = false;
      if (this.mode === 'qualifying') {
        // A retired player ends the session: other cars cannot improve and
        // the classification is ready without waiting for the clock.
        this.qualifyingExpired = true;
        this.qualifyingHardLeft = 0;
        this.finishExpiredQualifyingCars(true);
      }
    }
  }

  setPenalties(on: boolean): void {
    this.penaltiesEnabled = on;
    if (!on) this.player.offTimer = 0;
  }

  setCollisions(on: boolean): void {
    this.collisionsEnabled = on;
  }

  /** Test-only analogue input; main exposes it only with ?test=1. */
  setAutopilotControls(controls: { steer: number; throttle: number; brake: number } | null): void {
    this.autopilotControls = controls ? {
      steer: Math.max(-1, Math.min(1, controls.steer)),
      throttle: Math.max(0, Math.min(1, controls.throttle)),
      brake: Math.max(0, Math.min(1, controls.brake)),
    } : null;
  }

  /** Exact racing-line telemetry exposed only to the opt-in browser smoke harness. */
  /** Test-only session clock override; the browser harness is exposed only with ?test=1. */
  setTestQualifyingDuration(seconds: number): void {
    if (this.mode !== 'qualifying' || this.phase !== 'racing') return;
    this.qualifyingTimeLeft = Math.max(1, Math.min(60, seconds));
    this.qualifyingExpired = false;
    this.qualifyingHardLeft = 0;
  }

  /** True when a car is on a timed flying lap (not stopped, in the pits or yet to start one). */
  private qualifyingOnFlyingLap(car: Car): boolean {
    if (car.phys.speed < 0.5) return false;
    if (car.crossings < 1) return false;
    if (this.carInPit(car)) return false;
    return true;
  }

  /** True only on the pit concrete, not on the circuit inside the pit window. */
  private carInPit(car: Car): boolean {
    if (car.isPlayer && this.playerInPit) return true;
    const pit = this.circuit.pitLane;
    if (!inPitWindow(pit, car.index, this.path.count)) return false;
    const laneInner = inPitWall(pit, car.index, this.path.count)
      ? pit.inner
      : this.path.halfWidth + 0.3;
    const near = this.path.nearest(car.phys.pos, car.hint);
    return near.lateral > laneInner;
  }

  private finishQualifyingAtFlag(car: Car): void {
    if (car.finished || car.retired) return;
    car.finished = true;
    car.finishTime = this.time + car.penalty;
    if (!car.isPlayer) return;
    this.phase = 'finished';
    this.finishTimer = 0;
    car.visual.group.visible = true;
    this.control.finish();
    this.scActive = false;
    if (this.scVisual) this.scVisual.group.visible = false;
    this.message = 'CHEQUERED FLAG · SESSION COMPLETE';
    this.messageTimer = 6;
  }

  private finishExpiredQualifyingCars(force: boolean): void {
    for (const car of this.cars) {
      if (car.finished || car.retired) continue;
      if (force || !this.qualifyingOnFlyingLap(car)) this.finishQualifyingAtFlag(car);
    }
  }

  getAutopilotTelemetry(): {
    headingError: number; yawRate: number; speedKmh: number;
    targetSpeedKmh: number; lap: number; offTrack: boolean; racing: boolean;
  } {
    const car = this.player;
    const index = this.path.wrap(car.index);
    const lookAhead = Math.max(8, Math.round((7 + car.phys.speed * 0.2) / this.path.spacing));
    const targetIndex = this.path.wrap(index + lookAhead);
    const plan = prepareTrackPlan(this.path);
    const target = this.path.offsetPoint(targetIndex, plan.offset[targetIndex]);
    const bearing = Math.atan2(target.x - car.phys.pos.x, target.z - car.phys.pos.z);
    const referenceSpeed = plan.speed[index] ?? 0;
    return {
      headingError: wrapAngle(bearing - car.phys.yaw),
      yawRate: car.phys.yawRate,
      speedKmh: car.phys.speed * 3.6,
      targetSpeedKmh: Math.max(45, Math.min(310, referenceSpeed * 3.6 * 0.84)),
      lap: car.crossings,
      offTrack: car.offTrack,
      racing: this.phase === 'racing',
    };
  }

  setSteerSensitivity(value: number): void {
    this.steerSensitivity = Math.max(0.3, Math.min(2, value));
  }

  setSteerAssist(level: SteerAssistLevel): void {
    this.steerAssist = level;
  }

  /** Select a pit-exit roll-out for qualifying, or restore the normal grid box. */
  setQualifyingPitStart(enabled: boolean): void {
    if (this.mode !== 'qualifying' || this.phase !== 'countdown' || !this.originalPlayerSlot) return;
    const slot = enabled
      ? (() => {
          const pit = this.circuit.pitLane;
          const index = this.path.wrap(pit.entry + pit.span - 8);
          const sample = this.path.sample(index);
          return {
            index,
            yaw: Math.atan2(sample.tangent.x, sample.tangent.z),
            pos: new THREE.Vector3(
              sample.pos.x + sample.right.x * pit.fastLane,
              sample.pos.y,
              sample.pos.z + sample.right.z * pit.fastLane,
            ),
          };
        })()
      : this.originalPlayerSlot;
    const car = this.player;
    car.phys.reset(slot.pos, slot.yaw);
    car.hint = slot.index;
    car.index = slot.index;
    car.progress = -1 + slot.index / this.path.count;
    car.history = [{ t: 0, progress: car.progress }];
    car.visX = slot.pos.x;
    car.visY = slot.pos.y;
    car.visZ = slot.pos.z;
    car.visual.group.position.copy(slot.pos);
    car.visual.group.rotation.set(-this.roadPitch(slot.index, slot.yaw), slot.yaw, 0);
    car.crossings = 0;
    car.lapStart = 0;
    car.lastLap = null;
    car.bestLap = null;
    car.lapTimes = [];
    car.sectors = [null, null, null];
    car.sectorBest = [null, null, null];
    car.sectorWorst = [null, null, null];
    car.lapInvalid = false;
    this.updatePositions();
    this.refreshTiming();
    this.refreshCamPos();
    this.cameraRig.snap(this.camPosOf(car), car.phys.yaw);
  }

  private resolveCarCollisions(): void {
    if (!this.collisionsEnabled) return;
    for (let i = 0; i < this.cars.length; i++) {
      const a = this.cars[i];
      if (a.finished) continue;
      const aInPit = inPitWindow(this.circuit.pitLane, a.index, this.path.count);
      for (let j = i + 1; j < this.cars.length; j++) {
        const b = this.cars[j];
        if (b.finished) continue;
        if (this.mode === 'qualifying') {
          // Parked cars and cars in the pit lane are not physical obstacles
          // in solo qualifying, so an idle player is never wrecked by AI traffic.
          const aParked = a.phys.speed < 0.5 || this.carInPit(a);
          const bParked = b.phys.speed < 0.5 || this.carInPit(b);
          if (aParked || bParked) continue;
        }
        const bInPit = inPitWindow(this.circuit.pitLane, b.index, this.path.count);
        if (aInPit || bInPit) {
          const apart = Math.abs(a.lateral - b.lateral) > 2.2;
          if (apart || a.pitService > 0 || b.pitService > 0) continue;
        }
        // Cars on different bridge decks share the same X/Z footprint but
        // are on separate roads: only collide when the road heights agree.
        if (Math.abs(a.phys.pos.y - b.phys.pos.y) > 2) continue;
        const dx = b.phys.pos.x - a.phys.pos.x;
        const dz = b.phys.pos.z - a.phys.pos.z;
        if (dx * dx + dz * dz > 7.2 * 7.2) continue;

        const contact = resolveVehicleCollision(a.phys, b.phys);
        if (!contact.collided) continue;
        if (contact.closingSpeed > 6) {
          const severity = contact.closingSpeed;
          const shake = Math.min(1, severity / 22);
          a.shake = Math.max(a.shake, shake);
          b.shake = Math.max(b.shake, shake);
          if (a.isPlayer || b.isPlayer) {
            this.player.shake = Math.max(this.player.shake, Math.min(1, 0.3 + severity / 18));
            getAudio().impact(Math.min(1, 0.2 + severity / 20));
          }
          this.control.notifyCollision(severity, a.index);
        }
      }
    }
  }

  private trackCar(car: Car, newIndex: number, _ev: PhysicsEvents): void {
    const N = this.path.count;
    const prev = car.index;
    const cur = newIndex;
    const advance = lapAdvance(prev, cur, N);
    // signed distance moved this step, in laps: continuous through restarts
    car.progress += (advance.signed * this.path.spacing) / this.path.length;
    const crossedLine = advance.crossedLine;

    if (crossedLine) {
      if (car.restartPending) {
        // the first crossing after a red-flag restart merely begins the lap
        car.restartPending = false;
        car.lapStart = this.time;
      } else {
        car.crossings++;
        if (car.crossings > 1) {
          const lapTime = this.time - car.lapStart;
          if (!car.lapInvalid) {
            car.lastLap = lapTime;
            car.lapTimes.push(lapTime);
            if (!car.bestLap || lapTime < car.bestLap) car.bestLap = lapTime;
            const s3 = car.sectors[1] != null ? Math.max(0, lapTime - car.sectors[1]) : lapTime;
            this.recordSector(car, 2, s3);
            if (car.isPlayer) this.onPlayerLap(lapTime, car);
          } else if (car.isPlayer) {
            this.message = 'LAP INVALID';
            this.messageTimer = 4;
          }
        }
        car.lapStart = this.time;
        const raceDistanceComplete = this.mode !== 'qualifying' && isFinishComplete(car.crossings, this.totalLaps);
        const qualifyingLapComplete = this.mode === 'qualifying' && this.qualifyingExpired;
        if (qualifyingLapComplete) {
          this.finishQualifyingAtFlag(car);
        } else if (raceDistanceComplete) {
          car.finished = true;
          car.finishTime = this.time + car.penalty;
          if (car.isPlayer) {
            this.phase = 'finished';
            this.finishTimer = 0;
            car.visual.group.visible = true;
            this.control.finish();
            this.scActive = false;
            if (this.scVisual) this.scVisual.group.visible = false;
            this.message = 'CHEQUERED FLAG';
            this.messageTimer = 6;
          }
        }
      }
      car.lapInvalid = false;
      car.sectors = [null, null, null];
      car.lapTrace = [];
      car.traceClock = 0;
    }

    for (let k = 0; k < 2; k++) {
      if (advance.crossedSectors[k]) {
        const cumulative = this.time - car.lapStart;
        const split = cumulative - (k > 0 ? car.sectors[k - 1] ?? 0 : 0);
        car.sectors[k] = cumulative;
        if (split > 0) this.recordSector(car, k, split);
      }
    }

    car.index = cur;
    this.updatePositions();
  }

  /** Track personal and session best/worst sector splits. */
  private recordSector(car: Car, k: number, split: number): void {
    if (!Number.isFinite(split) || split <= 0) return;
    const prevBest = car.sectorBest[k];
    if (prevBest == null || split < prevBest) car.sectorBest[k] = split;
    const prevWorst = car.sectorWorst[k];
    if (prevWorst == null || split > prevWorst) car.sectorWorst[k] = split;
    const session = this.sessionSectorBest[k];
    if (session == null || split < session) this.sessionSectorBest[k] = split;
    if (this.mode === 'qualifying') this.refreshTiming();
  }

  private onPlayerLap(lapTime: number, car: Car): void {
    if (this.mode === 'time') {
      // The generated reference ghost is a target, not a personal best.
      const storedMs = this.referenceGhost ? null : this.ghostTimeMs;
      if (!storedMs || lapTime * 1000 < storedMs) {
        if (car.lapTrace.length > 8) {
          saveGhostForTrack(this.recordTrack, car.lapTrace);
          saveBestForTrack(this.recordTrack, lapTime * 1000);
          this.ghostTimeMs = lapTime * 1000;
          this.storedGhostFrames = car.lapTrace;
          this.referenceGhost = false;
        }
      }
    }
    car.sectors[2] = lapTime;
  }

  private recordGhostTrace(dt: number): void {
    if (this.mode !== 'time' || this.phase !== 'racing') return;
    const car = this.player;
    if (car.finished) return;
    car.traceClock += dt;
    if (car.traceClock < 0.04) return;
    car.traceClock = 0;
    const s = this.path.sample(car.index);
    car.lapTrace.push({
      t: this.time - car.lapStart,
      x: car.phys.pos.x,
      y: s.pos.y,
      z: car.phys.pos.z,
      yaw: car.phys.yaw,
    });
    if (car.lapTrace.length > 4000) car.lapTrace.shift();
  }

  private updateGhost(): void {
    if (!this.ghostVisual) return;
    const frames = this.storedGhostFrames;
    if (!frames || frames.length < 2 || this.phase !== 'racing') {
      this.ghostVisual.group.visible = false;
      return;
    }
    const lapT = this.time - this.player.lapStart;
    if (lapT > frames[frames.length - 1].t + 0.1) {
      this.ghostVisual.group.visible = false;
      return;
    }
    let lo = 0;
    let hi = frames.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (frames[mid].t <= lapT) lo = mid;
      else hi = mid;
    }
    const a = frames[lo];
    const b = frames[hi];
    const k = Math.max(0, Math.min(1, (lapT - a.t) / Math.max(0.001, b.t - a.t)));
    let dyaw = b.yaw - a.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    this.ghostVisual.group.position.set(
      a.x + (b.x - a.x) * k,
      a.y + (b.y - a.y) * k,
      a.z + (b.z - a.z) * k,
    );
    this.ghostVisual.group.rotation.y = a.yaw + dyaw * k;
    this.ghostVisual.group.visible = true;
  }

  private updateProgresses(): void {
    // Progress is integrated from distance travelled, not rebuilt from the lap
    // counter, so a red-flag re-grid can never reorder the classification.
    this.updatePositions();
  }

  private updatePositions(): void {
    const order = [...this.cars].sort((a, b) => {
      if (this.mode === 'qualifying' && !a.retired && !b.retired) {
        if (a.bestLap == null && b.bestLap != null) return 1;
        if (b.bestLap == null && a.bestLap != null) return -1;
        if (a.bestLap != null && b.bestLap != null && a.bestLap !== b.bestLap) return a.bestLap - b.bestLap;
      }
      if (a.retired && b.retired) return b.progress - a.progress;
      if (a.retired) return 1;
      if (b.retired) return -1;
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.progress - a.progress;
    });
    order.forEach((c, i) => {
      c.position = i + 1;
    });
  }

  private invalidateSoloLap(car: Car): void {
    if (car.lapInvalid) return;
    car.lapInvalid = true;
    if (car.isPlayer) {
      this.message = 'LAP INVALID';
      this.messageTimer = 4;
    }
  }

  private resetPlayer(): void {
    const car = this.player;
    if ((this.mode === 'time' || this.mode === 'qualifying') && !this.carInPit(car) && !this.playerInPit) {
      this.invalidateSoloLap(car);
    }
    const near = this.path.nearest(car.phys.pos, car.hint);
    const s = this.path.sample(near.index);
    const lat = THREE.MathUtils.clamp(
      near.lateral,
      -this.path.halfWidth * 0.6,
      this.path.halfWidth * 0.6,
    );
    const pos = new THREE.Vector3(
      s.pos.x + s.right.x * lat,
      s.pos.y,
      s.pos.z + s.right.z * lat,
    );
    car.phys.reset(pos, Math.atan2(s.tangent.x, s.tangent.z));
    car.hint = near.index;
    car.index = near.index;
    car.shake = 0;
    this.cameraRig.snap(this.camPosOf(car), car.phys.yaw);
  }

  private recoverCar(car: Car): void {
    const near = this.path.nearest(car.phys.pos, car.hint);
    const s = this.path.sample(near.index);
    const lat = THREE.MathUtils.clamp(
      near.lateral,
      -this.path.halfWidth * 0.5,
      this.path.halfWidth * 0.5,
    );
    car.phys.reset(
      new THREE.Vector3(s.pos.x + s.right.x * lat, s.pos.y, s.pos.z + s.right.z * lat),
      Math.atan2(s.tangent.x, s.tangent.z),
    );
    car.hint = near.index;
    car.index = near.index;
  }

  /**
   * Local yellows only show on the player's dash when they are in or close
   * to the flagged stretch; the safety car, VSC and red flag show everywhere.
   */
  private hudFlagState(): { flag: HudState['flag']; sector: number } {
    const c = this.control;
    const p = this.spectating ? this.viewCar : this.player;
    if (c.flag !== 'yellow' && c.flag !== 'double-yellow') return { flag: c.flag, sector: 1 };
    if (c.neutralised) return { flag: c.flag, sector: c.zones[0]?.sector ?? 1 };
    const lookahead = Math.round(300 / this.path.spacing);
    const z =
      c.zoneAt(p.index, this.path.count) ??
      c.zoneAt(p.index + lookahead, this.path.count);
    if (!z) return { flag: 'green', sector: 1 };
    return { flag: z.level, sector: z.sector };
  }

  getHudState(): HudState {
    const p = this.player;
    // in spectate mode the dash follows the car on screen, not the parked one
    const v = this.spectating ? this.viewCar : p;
    const hudFlag = this.hudFlagState();
    const best = v.bestLap ?? (this.ghostTimeMs ? this.ghostTimeMs / 1000 : null);
    return {
      weather: this.weatherSnapshot,
      mode: this.mode,
      sessionTimeRemaining: this.mode === 'qualifying' ? this.qualifyingTimeLeft : 0,
      position: v.position,
      total: this.cars.length,
      lap: this.mode === 'qualifying' ? v.crossings : Math.min(this.totalLaps, Math.max(1, v.crossings)),
      totalLaps: this.totalLaps,
      lapTime: this.phase === 'countdown' ? 0 : this.time - v.lapStart,
      bestLap: best,
      lastLap: v.lastLap,
      speed: v.phys.speed * 3.6,
      gear: v.phys.gear,
      ers: v.phys.boost,
      boostActive: v.phys.boostActive,
      countdown: this.countdown,
      lightsOn: this.lightsOn,
      phase: this.phase,
      offTrack: v.offTrack,
      penalty: v.penalty,
      flag: hudFlag.flag,
      flagSector: hudFlag.sector,
      redCountdown:
        this.phase === 'suspended' ? Math.max(0, RED_STOPPAGE - this.suspendedFor) : 0,
      scActive: this.scActive,
      scPhase: this.control.scPhase,
      blueFlag: this.control.isBlue(v.id),
      raceMessage: this.message,
      limitsWarning:
        this.phase === 'racing' && v.offTrack && v.offTimer > 0.9,
      tow: v.phys.draft,
      dirtyAir: v.phys.dirtyAir,
      wrongWay: v.wrongWay > 0.55,
      sectors: v.sectors,
      sectorSplits: [0, 1, 2].map((i) => {
        const cur = v.sectors[i];
        if (cur == null) return null;
        const prev = i > 0 ? v.sectors[i - 1] : 0;
        if (prev == null) return null;
        return Math.max(0, cur - prev);
      }),
      sectorBest: v.sectorBest.slice(),
      sessionSectorBest: this.sessionSectorBest.slice(),
      tyre: TYRES[v.tyre],
      nextTyre: TYRES[v.nextTyre],
      timing: this.timing,
      showTiming: this.showTiming,
      tyreWear: v.tyreWear,
      stops: v.stops,
      pitMessage:
        p.pitService > 0
          ? `FITTING ${TYRES[p.nextTyre].label} · ${p.pitService.toFixed(1)}`
          : this.playerAtBox
            ? 'STOP IN BOX'
            : this.playerInPit
              ? `PIT LANE · LIMITER ${Math.round(PIT_LIMIT * 3.6)}`
              : this.pitApproach(),
      pit: {
        inLane: this.playerInPit,
        atBox: this.playerAtBox,
        serving: p.pitService > 0,
        box: p.pitSlot + 1,
        toBox: this.playerInPit
          ? Math.max(
              0,
              -boxDistance(p.index, this.path.count, p.pitBox) *
                this.path.spacing,
            )
          : 0,
      },
      cars: this.cars.map((c) => ({
        x: c.visX,
        z: c.visZ,
        yaw: c.phys.yaw,
        color: c.color,
        // the watched car is marked on the minimap like the player's own car
        isPlayer: c.isPlayer || (this.spectating && c === v),
      })),
      message:
        this.phase === 'finished'
          ? this.player.retired
            ? 'RETIRED · DNF'
            : this.spectating
              ? 'SPECTATING · FIELD STILL RUNNING'
              : 'CHEQUERED FLAG'
          : this.message ||
            (this.mode === 'time'
              ? best
                ? `${this.referenceGhost ? 'PACE GHOST' : 'GHOST'} ${formatTime(best)}`
                : 'NO GHOST YET'
              : this.mode === 'qualifying'
                ? 'QUALIFYING · BEST LAP SETS THE GRID'
                : ''),
    };
  }

  /** Final qualifying order from the real laps completed by every car. */
  private buildQualifyingResult(): RaceResult {
    const order = sortQualifyingEntries(this.cars.map((car) => ({ car, name: car.name, bestLap: car.bestLap })));
    const standings: RaceStanding[] = order.map(({ car }, i) => ({
      name: car.name,
      team: car.team,
      number: car.number,
      isPlayer: car.isPlayer,
      position: i + 1,
      laps: car.lapTimes.length,
      bestLap: car.bestLap,
      totalTime: car.bestLap,
      finished: car.finished || car.bestLap != null,
      penalty: car.penalty,
      retired: car.retired,
      disqualified: false,
      lapTimes: car.lapTimes.slice(),
      bestSectors: car.sectorBest.slice(),
      worstSectors: car.sectorWorst.slice(),
      gridPosition: car.gridPosition,
      positionsGained: 0,
      pitStops: car.pitHistory.map((x) => ({ ...x })),
      stints: car.stints.map((st) => ({ tyre: st.tyre, fromLap: st.fromLap, toLap: st.toLap ?? Math.max(1, car.lapTimes.length) })),
      penalties: car.penaltyLog.map((x) => ({ ...x })),
    }));
    const pole = order.find((row) => row.bestLap != null);
    return {
      trackId: this.trackId,
      trackName: this.trackName,
      mode: this.mode,
      difficulty: this.difficulty,
      laps: this.totalLaps,
      standings,
      bestLap: this.player.bestLap,
      fastestLap: pole?.bestLap != null ? { name: pole.name, time: pole.bestLap } : null,
      playerFinished: this.player.bestLap != null,
      provisional: false,
      earlyFinalized: false,
    };
  }

  private buildResult(final = true, earlyFinalized = false): RaceResult {
    if (this.mode === 'qualifying') return this.buildQualifyingResult();
    // Final classification is based on penalty-adjusted elapsed time, not the
    // live on-track order. This matters when a time penalty drops a driver
    // behind another car, including cars that are still completing the race.
    const classification = classifyFinishOrder(
      this.cars,
      (car) => this.projectFinish(car),
    );

    const prePenaltyPositions = new Map(
      [...classification]
        .sort((a, b) => {
          if (a.car.retired !== b.car.retired) return a.car.retired ? 1 : -1;
          const aTime = a.totalTime === null ? Number.POSITIVE_INFINITY : a.totalTime - a.car.penalty;
          const bTime = b.totalTime === null ? Number.POSITIVE_INFINITY : b.totalTime - b.car.penalty;
          if (aTime !== bTime) return aTime - bTime;
          return b.car.progress - a.car.progress;
        })
        .map(({ car }, index) => [car, index + 1] as const),
    );
    const standings: RaceStanding[] = classification.map(({ car, totalTime }, index) => ({
      name: car.name,
      team: car.team,
      number: car.number,
      isPlayer: car.isPlayer,
      position: index + 1,
      positionBeforePenalty: prePenaltyPositions.get(car) ?? index + 1,
      laps: Math.max(0, car.crossings - 1),
      bestLap: car.bestLap,
      totalTime: car.retired ? null : totalTime,
      finished: car.finished && !car.retired,
      penalty: car.penalty,
      retired: car.retired,
      disqualified: false,
      lapTimes: car.lapTimes.slice(),
      bestSectors: car.sectorBest.slice(),
      worstSectors: car.sectorWorst.slice(),
      gridPosition: car.gridPosition,
      positionsGained: car.gridPosition - (index + 1),
      pitStops: car.pitHistory.map((p) => ({ ...p })),
      stints: car.stints.map((s) => ({
        tyre: s.tyre,
        fromLap: s.fromLap,
        toLap: s.toLap ?? Math.max(1, car.lapTimes.length),
      })),
      penalties: car.penaltyLog.map((p) => ({ ...p })),
    }));
    let fastest: { name: string; time: number } | null = null;
    for (const c of this.cars) {
      if (c.bestLap && (!fastest || c.bestLap < fastest.time)) {
        fastest = { name: c.name, time: c.bestLap };
      }
    }
    const p = this.player;
    if (final && p.bestLap) saveBestForTrack(this.recordTrack, p.bestLap * 1000);
    return {
      trackId: this.trackId,
      trackName: this.trackName,
      mode: this.mode,
      difficulty: this.difficulty,
      laps: this.totalLaps,
      standings,
      bestLap: p.bestLap,
      fastestLap: fastest,
      playerFinished: p.finished && !p.retired,
      provisional: !final,
      earlyFinalized,
    };
  }

  /** Silence the engine while the pause or results screen is up. */
  setPaused(paused: boolean): void {
    getAudio().setPaused(paused);
  }

  /** Hold the start lights until the pre-race briefing is dismissed. */
  setBriefing(open: boolean): void {
    this.briefing = open;
    this.acc = 0;
    getAudio().setPaused(open);
  }

  /** Compound chosen on the briefing screen, before the lights go out. */
  setStartTyre(compound: TyreCompound): void {
    if (this.phase !== 'countdown') return;
    this.player.tyre = compound;
    this.player.visual.setTyre(compound);
    this.player.tyreWear = 0;
    this.player.tyreTemp = 0.64;
    if (this.player.stints.length) this.player.stints[0].tyre = compound;
  }

  /** Estimated total time for a car still running when the flag drops. */
  private projectFinish(car: Car): number {
    const left = Math.max(0, this.totalLaps - car.progress) * this.path.length;
    const pace = car.lastLap
      ? this.path.length / car.lastLap
      : Math.max(20, car.phys.speed);
    return this.time + left / Math.max(15, pace);
  }

  /**
   * The real interval to the car ahead: the time that car spent covering the
   * distance between the two. Using its lap history keeps the gap honest for
   * a stopped car, instead of dividing its own zero speed into the distance.
   */
  private gapTo(ahead: Car, car: Car): number | null {
    const metres = (ahead.progress - car.progress) * this.path.length;
    if (metres <= 0.5) return 0;
    const history = ahead.history;
    for (let i = history.length - 1; i > 0; i--) {
      const a = history[i - 1];
      const b = history[i];
      if (a.progress <= car.progress && car.progress <= b.progress) {
        const k =
          (car.progress - a.progress) / Math.max(1e-9, b.progress - a.progress);
        return Math.max(0, this.time - (a.t + (b.t - a.t) * k));
      }
    }
    // the opening lap has no history at that point yet
    const pace = ahead.lastLap
      ? this.path.length / ahead.lastLap
      : Math.max(15, ahead.phys.speed);
    return metres / Math.max(15, pace);
  }

  /** Broadcast timing, refreshed every two seconds. */
  /** Broadcast timing, refreshed twice a second (and on qualifying sector changes). */
  private refreshTiming(): void {
    const order = [...this.cars].sort((a, b) => a.position - b.position);
    const pole = order.find((car) => car.bestLap != null)?.bestLap ?? null;
    this.timing = order.map((car, i) => {
      const ahead = i > 0 ? order[i - 1] : null;
      let gap: number | null = null;
      let lapped = 0;
      if (this.mode === 'qualifying') {
        gap = car.bestLap != null && pole != null && car.bestLap !== pole ? car.bestLap - pole : null;
      } else if (ahead) {
        const metres = (ahead.progress - car.progress) * this.path.length;
        lapped = Math.max(0, Math.floor(metres / this.path.length));
        if (!lapped) gap = this.gapTo(ahead, car);
      }
      return {
        position: car.position, name: car.name, number: car.number, isPlayer: car.isPlayer, gap, lapped,
        lastLap: car.lastLap, bestLap: car.bestLap, sectorBest: car.sectorBest.slice(),
        tyre: car.tyre, stops: car.stops, penalty: car.penalty,
        finishTime: car.finished && !car.retired ? car.finishTime : null,
      };
    });
  }

  dispose(): void {
    getAudio().setActive(false);
    this.circuit.dispose();
    for (const c of this.cars) c.visual.dispose();
    this.ghostVisual?.dispose();
    this.rain?.dispose();
    this.sky.geometry.dispose();
    (this.sky.material as THREE.Material).dispose();
    this.scene.clear();
  }

  setAspect(a: number): void {
    this.cameraRig.setAspect(a);
  }
}
