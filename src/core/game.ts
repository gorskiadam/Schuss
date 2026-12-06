// Game orchestrator: state machine (Title -> Skiing <-> Boarding / Lift -> Summary / Results), modes, overlays.
import { jumpStars, trickPoints } from '../modes/judge';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import type { WorldData } from '../world/terrainGen';
import type { Route, Projection } from '../world/routes';
import { TerrainRenderer, createTerrainMaterial, buildFarTerrain, terrainUniforms } from '../world/terrainMesh';
import { DayLight } from '../world/sky';
import { Forest, type Obstacle } from '../world/trees';
import { Props, netOffset } from '../world/props';
import { SkiTracks, Particles, Snowfall, Streaks, FogBank } from '../world/fx';
import { SURF_POWDER, SURF_ROCK, SURFACE_NAMES } from '../world/heightfield';
import { SkierBody, SURFACE_PROPS, type PhysicsEnv, type CollisionResult, type SkierInput } from '../skier/physics';
import { SkierModel, DEFAULT_POSE, PLAYER_COLORS, type Pose, type SkierBuild } from '../skier/model';
import { Wildlife } from '../world/wildlife';
import type { JumpStats } from '../skier/physics';
import { GhostRecorder, ghostAt } from '../skier/ghost';
import { AISkiers } from '../skier/ai';
import { Lift } from '../lifts/lift';
import { PingTrail } from '../net/ping';
import { nextLiftSpeed, clockMinutesFor } from '../lifts/liftMath';
import { CameraRig, SKI_CAMS, LIFT_CAMS } from '../camera/rig';
import { RunTimer, formatTime, splitDelta, medalFor, type CourseTiming, type TimingEvent } from '../modes/timing';
import { dailySpec, todayKey, type DailySpec } from '../modes/daily';
import { Input, keyLabel, type Action } from './input';
import { AudioEngine } from '../audio/audio';
import { QUALITY, detectQuality, saveSettings, type Settings, type Quality } from './settings';
import { store, type LifetimeStats, type GhostFrame, type ProfileSample, type BestRecord } from './save';
import { Hud, LiftHud } from '../ui/hud';
import { ShortcutBoard, type BoardCtx } from '../ui/board';
import { Menus, type DayStats, type ResultData } from '../ui/menus';
import { t, setLang } from '../ui/i18n';
import { h } from '../ui/dom';
import { DAY, LIFTS, LANDMARKS, ROUTES, RESORT, altShift, resortKey, type WeatherId } from '../data/course';
import { Multiplayer } from '../net/mp';
import { TIME_MINUTES, MP_LIFT_SECONDS, type StartInfo, type MpKind, type RoomSettings } from '../net/room';
import { colorsFor } from '../net/remote';
import { gridSlot } from '../net/bots';

type State = 'title' | 'skiing' | 'boarding' | 'lift' | 'summary' | 'results';
type Mode = 'none' | 'free' | 'tt' | 'daily' | 'school' | 'park' | 'mp';

/** the player is drawn bigger than life so you can see them at 180 km/h */
const PLAYER_SCALE = 1.3;

const STEP = 1 / 120;
const QUALITY_ORDER: Quality[] = ['low', 'medium', 'high', 'ultra'];

interface Boarding {
  lift: Lift;
  phase: 'glide' | 'wait';
  t: number;
  from: THREE.Vector3;
  to: THREE.Vector3;
  yaw: number;
  chair: number;
  seat: number;
}

interface Ride {
  lift: Lift;
  chair: number;
  seat: number;
  lastS: number;
  lastClunk: number;
}

interface SchoolState {
  step: number;
  done: boolean[];
  left: number;
  right: number;
  tuck: number;
  wasFast: boolean;
  pushes: number;
  good: number;
}

const SCHOOL_STEPS = ['carve', 'tuck', 'jump', 'brake', 'skate', 'lift'] as const;

function emptyDay(): DayStats {
  return { runs: 0, vertical: 0, distance: 0, topSpeed: 0, skiTime: 0, liftTime: 0, crashes: 0, airTime: 0, bestOlimpia: Infinity };
}

export class Game {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly world: WorldData;
  readonly rig: CameraRig;
  readonly day: DayLight;
  terrain!: TerrainRenderer;
  forest!: Forest;
  props!: Props;
  lifts: Lift[] = [];
  tracks!: SkiTracks;
  particles!: Particles;
  snow!: Snowfall;
  streaks!: Streaks;
  fogBank!: FogBank;
  ai!: AISkiers;
  readonly input: Input;
  readonly audio = new AudioEngine();
  settings: Settings;
  hud!: Hud;
  liftHud!: LiftHud;
  board!: ShortcutBoard;
  menus!: Menus;
  private uiRoot: HTMLElement;
  private debugEl!: HTMLElement;
  private veil!: HTMLElement;
  private veilText!: HTMLElement;

  readonly body = new SkierBody();
  model!: SkierModel;
  wildlife!: Wildlife;
  /** snow park session score */
  parkScore = 0;
  private parkBest = 0;
  private gateCooldown = 0;
  /** recent arrow presses for the flip combo (down-up backflip, up-down front flip) */
  private arrowSeq: { k: 'up' | 'down'; t: number }[] = [];
  private padFlipPrev = 0;
  private lastGate: unknown = null;
  ghostModel!: SkierModel;
  pose: Pose = { ...DEFAULT_POSE };
  /** online rooms (null until the UI is built) */
  mp: Multiplayer | null = null;
  mpKind: MpKind = 'race';
  /** the online round's course timing (Wolf Pack laps start a fresh timer on it) */
  private mpTiming: CourseTiming | null = null;
  private prevPos = new THREE.Vector3();
  private curPos = new THREE.Vector3();
  private renderPos = new THREE.Vector3();
  get renderPosition() {
    return this.renderPos;
  }

  state: State = 'title';
  mode: Mode = 'none';
  paused = false;
  mapOpen = false;
  photo = false;
  debug = false;
  private menuScreen: 'none' | 'title' | 'sub' = 'none';

  clock = 12 * 60;
  weather: WeatherId = 'bluebird';
  simTime = 0;
  private acc = 0;
  private last = performance.now();
  private fps = 60;
  private fpsAcc = 0;
  private fpsFrames = 0;
  private perfWatch = 0;
  private perfSamples: number[] = [];

  // route tracking
  private hints: number[];
  private proj: Projection[];
  private prevProj: Projection[];
  curRoute = -1;
  private checkpoint = { x: 0, z: 0, yaw: 0, s: 0, route: 0 };
  private lastCheckpointS: number[];

  // timing
  private timer: RunTimer | null = null;
  private timedRoute: Route | null = null;
  private runClock = 0;
  private bestRecord: BestRecord | null = null;
  private ghostRec = new GhostRecorder();
  private ghostFrames: GhostFrame[] | null = null;
  private countdown = 0;
  private finishedAt = -1;
  private ttRouteId = 'olimpia';
  private daily: DailySpec | null = null;
  private medals = { bronze: 150, silver: 132, gold: 118, record: 108 };
  private freeTimerValid = false;

  // lifts
  private boarding: Boarding | null = null;
  private ride: Ride | null = null;
  liftMult = 1;
  private continueUp = true;
  private skipping = false;
  /** online: riding the chairlift(s) back up after a lap (instead of a teleport) */
  private mpLift: { chain: Lift[]; i: number; base: number; fast: boolean; route: Route | null; park: boolean } | null = null;
  private rightWas = false;
  /** after the finish line: when to glide into the lift (-1: not waiting) */
  private liftAt = -1;
  /** your run / lap is over: show the way to the lift */
  private liftGuide = false;
  private liftTrail: PingTrail | null = null;
  private liftTarget = new THREE.Vector3();
  private tmpSeat = new THREE.Vector3();
  private tmpSeatQ = new THREE.Quaternion();
  private rightTapAt = 0;

  // free ride / stats
  dayStats: DayStats = emptyDay();
  private lifetime: LifetimeStats;
  private vertSinceLift = 0;
  private lastRunAnnounced = false;
  private closedToastShown = false;
  private profile: ProfileSample[] = [];
  private profileDist = 0;
  private lastProfilePos = new THREE.Vector3();
  private dayEnding = false;
  private school: SchoolState | null = null;
  private schoolCard: HTMLElement | null = null;
  private pushPhase = 0;
  private airSmooth = 0;
  private crashHandled = false;
  /** recent Space taps (triple tap = super jump) */
  private jumpTaps: number[] = [];
  private lastSurfaceSpray = 0;
  // speed burst (tap E, unlimited, every mode)
  private boostSmooth = 0;

  // photo mode
  private photoCam = { pos: new THREE.Vector3(), yaw: 0, pitch: 0 };
  private photoState = { minutes: 12 * 60, focus: 20, aperture: 0, weather: 'bluebird' as string };

  // post
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private bokeh: BokehPass | null = null;
  private useBloom = false;

  private flyCurve: THREE.CatmullRomCurve3;
  private flyLook: THREE.CatmullRomCurve3;
  private env: PhysicsEnv;
  private obstacleBuf: Obstacle[] = [];

  constructor(canvas: HTMLCanvasElement, uiRoot: HTMLElement, world: WorldData, settings: Settings) {
    this.world = world;
    this.settings = settings;
    this.uiRoot = uiRoot;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.rig = new CameraRig(world.hf, window.innerWidth / window.innerHeight);
    this.scene.add(this.rig.camera);
    this.day = new DayLight(this.renderer, this.scene);
    this.input = new Input(canvas, settings.bindings);
    this.lifetime = store.stats();
    this.hints = world.routes.map(() => -1);
    this.proj = world.routes.map(() => ({ idx: 0, s: 0, d: 1e9, dist: 1e9 }));
    this.prevProj = this.proj.map((p) => ({ ...p }));
    this.lastCheckpointS = world.routes.map(() => -1);

    const hf = world.hf;
    const nTmp = { x: 0, y: 1, z: 0 };
    void nTmp;
    this.env = {
      height: (x, z) => hf.height(x, z),
      normal: (x, z, out) => hf.normal(x, z, out),
      surface: (x, z) => hf.surfaceAt(x, z),
      collide: (x, z) => this.collide(x, z),
    };

    // title flyover path (golden hour)
    const P = (x: number, y: number, z: number) => new THREE.Vector3(x * RESORT.terrain.mirror, y + altShift(), z);
    this.flyCurve = new THREE.CatmullRomCurve3(
      [P(900, 2420, 300), P(520, 2380, -380), P(150, 2400, -860), P(-260, 2430, -980), P(-330, 2480, -560), P(-120, 2240, -60), P(420, 2050, 420), P(1000, 2150, 600)],
      true, 'centripetal',
    );
    this.flyLook = new THREE.CatmullRomCurve3(
      [P(-200, 2500, -1700), P(-400, 2600, -2100), P(-80, 2200, -760), P(-60, 2140, -700), P(400, 1900, 400), P(800, 2200, 3500), P(3000, 2600, 5500), P(-800, 2700, -2200)],
      true, 'centripetal',
    );
  }

  /** build heavy world pieces with progress callbacks */
  async build(progress: (f: number, label: string) => void) {
    const y = () => new Promise<void>((r) => setTimeout(r, 0));
    const world = this.world;
    const mat = createTerrainMaterial();
    this.terrain = new TerrainRenderer(world.hf, mat);
    this.terrain.prebuild();
    this.scene.add(this.terrain.group);
    const far = buildFarTerrain(mat);
    this.scene.add(far);
    progress(0.88, 'loading.forest');
    await y();
    this.forest = new Forest(world);
    this.scene.add(this.forest.group);
    this.props = new Props(world);
    this.scene.add(this.props.group);
    progress(0.93, 'loading.lifts');
    await y();
    this.lifts = LIFTS.map((d) => new Lift(d, world.hf));
    for (const l of this.lifts) this.scene.add(l.group);
    this.tracks = new SkiTracks(world.hf);
    this.scene.add(this.tracks.mesh);
    this.particles = new Particles();
    this.particles.setViewport(window.innerHeight);
    this.scene.add(this.particles.points);
    this.snow = new Snowfall();
    this.scene.add(this.snow.points);
    this.streaks = new Streaks();
    this.rig.camera.add(this.streaks.lines);
    this.fogBank = new FogBank();
    this.scene.add(this.fogBank.group);
    this.ai = new AISkiers(world.hf, world.routes, 9);
    this.scene.add(this.ai.group);
    this.setBuild(this.settings.build ?? 'classic');
    // everything on the course is solid: lift towers, stations, rifugi, arch, grandstands; gates are soft
    for (const o of this.props.obstacles) this.forest.hash.add(o);
    for (const l of this.lifts) for (const o of l.obstacles) this.forest.hash.add(o);
    this.wildlife = new Wildlife(world.hf);
    this.scene.add(this.wildlife.group);
    terrainUniforms.uAltShift.value = altShift();
    terrainUniforms.uRockTint.value.setRGB(...RESORT.terrain.rockTint);
    this.ghostModel = new SkierModel(PLAYER_COLORS, { ghost: true });
    this.ghostModel.root.visible = false;
    this.scene.add(this.ghostModel.root);
    progress(0.97, 'loading.sky');
    await y();
    this.buildUi();
    this.applySettings(true);
    this.day.setWeather('bluebird');
    this.day.setTime(16 * 60 + 52);
    this.terrain.warm(this.flyCurve.getPoint(0));
    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.code === 'ArrowUp' || e.code === 'ArrowDown') this.pushArrow(e.code === 'ArrowUp' ? 'up' : 'down');
    });
    const startAudio = () => {
      this.audio.start();
      this.applyAudio();
    };
    window.addEventListener('pointerdown', startAudio);
    window.addEventListener('keydown', startAudio);
    window.addEventListener('gamepadconnected', () => this.hud.toast(t('toast.gamepad')));
    this.renderer.domElement.addEventListener('click', () => {
      if (this.photo && !this.input.pointerLocked) this.input.requestPointerLock();
    });
    progress(1, 'loading.done');
  }

  /** swap the player's body type (Slim / Classic / Big) */
  private lookKey = '';
  /** jacket: a team colour overrides the player's own (team modes) */
  setBuild(b: SkierBuild, wolf = false, jacket?: number) {
    const j = jacket ?? this.settings.jacket ?? 0;
    const gear = this.settings.gear === 'board' ? 'board' : 'ski';
    const key = `${b}|${j}|${wolf}|${gear}`;
    if (key === this.lookKey && this.model) return;
    this.lookKey = key;
    const old = this.model;
    const m = new SkierModel(j || wolf ? colorsFor(j, wolf) : PLAYER_COLORS, { build: b, gear });
    if (old) {
      m.root.position.copy(old.root.position);
      m.root.quaternion.copy(old.root.quaternion);
      m.root.visible = old.root.visible;
      m.root.scale.copy(old.root.scale);
      this.scene.remove(old.root);
      old.root.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      for (const mt of old.materials) mt.dispose();
    } else m.root.scale.setScalar(PLAYER_SCALE);
    this.model = m;
    this.scene.add(m.root);
  }

  private buildUi() {
    this.hud = new Hud();
    this.liftHud = new LiftHud({
      skip: () => this.skipLift(),
      speed: () => this.cycleLiftSpeed(),
      getOff: () => this.toggleGetOff(),
    });
    this.board = new ShortcutBoard(this.input);
    this.board.canGetOff = () => this.canGetOff();
    this.board.canBoost = () => this.canBoost();
    this.board.canEmote = () => this.mode === 'mp';
    this.board.onToggle = (c) => {
      this.settings.boardCollapsed = c;
      saveSettings(this.settings);
    };
    this.menus = new Menus({
      input: this.input,
      settings: this.settings,
      world: this.world,
      lifts: this.lifts,
      applySettings: () => this.applySettings(),
      startFreeRide: () => this.startFreeRide(),
      startSchool: () => this.startSchool(),
      startTimeTrial: (r) => this.startTimeTrial(r),
      startDaily: () => this.startDaily(),
      startPark: () => this.startPark(),
      startMultiplayer: () => this.mp?.open(),
      setResort: (id) => {
        this.settings.resort = id;
        saveSettings(this.settings);
        location.reload();
      },
      setBuild: (b) => {
        this.settings.build = b;
        saveSettings(this.settings);
        this.setBuild(b);
      },
      setGear: (g) => {
        this.settings.gear = g;
        saveSettings(this.settings);
        this.lookKey = '';
        this.setBuild(this.settings.build ?? 'classic');
      },
      dailySpec: () => dailySpec(todayKey()),
      click: () => this.audio.click(),
    });
    this.debugEl = h('div', { id: 'debug', class: 'glass hidden' });
    this.veilText = h('div', { class: 'whoosh' });
    this.veil = h('div', { class: 'fade-veil' }, this.veilText);
    this.uiRoot.append(this.hud.el, this.liftHud.el, this.liftHud.badge, this.board.el, this.board.chip, this.menus.root, this.debugEl, this.veil);
    this.board.setCollapsed(this.settings.boardCollapsed);
    this.board.render();
    this.mp = new Multiplayer(this, this.uiRoot);
  }

  // ======================================================== settings
  applySettings(initial = false) {
    const s = this.settings;
    if (initial && s.qualityAuto) s.quality = detectQuality();
    setLang(s.lang);
    const q = QUALITY[s.quality];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pixelRatio));
    this.day.setShadows(q.shadows, q.shadowSize, q.shadowRange);
    this.renderer.shadowMap.enabled = q.shadows;
    this.terrain.lodDistances = q.terrainLod;
    this.forest.hiDist = q.treeHiDist;
    this.forest.drawDist = q.treeDrawDist;
    this.forest.farTrees = q.farTrees;
    this.forest.forceRefresh();
    this.particles.scale = q.particles;
    this.useBloom = q.bloom;
    this.rig.baseFov = s.fov;
    this.rig.reduceMotion = s.reduceMotion;
    this.hud.imperial = s.units === 'imperial';
    this.applyAudio();
    saveSettings(s);
    this.board.render();
    this.onResize();
  }

  private applyAudio() {
    const s = this.settings;
    this.audio.setVolumes({ master: s.master, sfx: s.sfx, ambience: s.ambience, music: s.music }, s.musicOn);
  }

  private onResize() {
    const w = window.innerWidth;
    const hh = window.innerHeight;
    this.renderer.setSize(w, hh);
    this.rig.camera.aspect = w / hh;
    this.rig.camera.updateProjectionMatrix();
    this.particles?.setViewport(hh);
    this.composer?.setSize(w, hh);
    this.composer?.setPixelRatio(this.renderer.getPixelRatio());
  }

  // ======================================================== loop
  start() {
    this.goTitle();
    const loop = () => {
      requestAnimationFrame(loop);
      this.frame();
    };
    requestAnimationFrame(loop);
  }

  private frame() {
    const now = performance.now();
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (dt > 0.1) dt = 0.1;
    this.fpsAcc += dt;
    this.fpsFrames++;
    if (this.fpsAcc > 0.5) {
      this.fps = this.fpsFrames / this.fpsAcc;
      this.fpsAcc = 0;
      this.fpsFrames = 0;
      this.watchPerf();
    }
    this.input.poll();
    this.handleGlobalKeys();
    this.mp?.frame(dt);
    // online races can't be frozen: the pause menu just sits on top
    const frozen = (this.paused && this.mode !== 'mp') || this.mapOpen || this.photo || this.menuBlocks();
    if (this.photo) this.updatePhoto(dt);
    else if (!frozen) {
      this.simTime += dt;
      switch (this.state) {
        case 'title':
          this.updateTitle(dt);
          break;
        case 'skiing':
          this.updateSkiing(dt);
          break;
        case 'boarding':
          this.updateBoarding(dt);
          break;
        case 'lift':
          this.updateLift(dt);
          break;
        default:
          this.updateIdle(dt);
      }
    }
    this.updateWorldVisuals(dt, frozen);
    this.mp?.lateUpdate();
    this.render();
    this.board.syncHeld();
    this.input.endFrame();
  }

  /** in results / summary we still render, but the sim should idle */
  private menuBlocks() {
    return false;
  }

  private watchPerf() {
    if (!this.settings.qualityAuto || this.state !== 'skiing' || this.paused) return;
    this.perfWatch += 0.5;
    if (this.perfWatch < 3) return; // let things warm up
    this.perfSamples.push(this.fps);
    if (this.perfSamples.length >= 8) {
      const avg = this.perfSamples.reduce((a, b) => a + b, 0) / this.perfSamples.length;
      this.perfSamples = [];
      const i = QUALITY_ORDER.indexOf(this.settings.quality);
      if (avg < 38 && i > 0) {
        this.settings.quality = QUALITY_ORDER[i - 1];
        this.applySettings();
        this.hud.toast(`${t('settings.quality')}: ${t('settings.' + this.settings.quality)}`);
      }
    }
  }

  private boardCtx(): BoardCtx {
    if (this.photo) return 'photo';
    if (this.paused || this.mapOpen || this.state === 'title' || this.state === 'summary' || this.state === 'results') return 'menu';
    if (this.state === 'lift' || this.state === 'boarding') return 'lift';
    return 'skiing';
  }

  private handleGlobalKeys() {
    const inp = this.input;
    const ctx = this.boardCtx();
    inp.context = ctx;
    this.board.setContext(ctx);
    if (inp.pressed('board')) this.board.toggle();
    if (inp.pressed('music')) {
      this.settings.musicOn = !this.settings.musicOn;
      this.applySettings();
      this.hud.toast(t(this.settings.musicOn ? 'toast.music.on' : 'toast.music.off'));
    }
    if (inp.pressed('debug')) {
      this.debug = !this.debug;
      this.debugEl.classList.toggle('hidden', !this.debug);
    }
    if (this.photo) {
      if (inp.pressed('photo') || inp.pressed('back')) this.exitPhoto();
      else if (inp.pressed('photoSave')) this.savePhoto();
      return;
    }
    if (this.mapOpen) {
      if (inp.pressed('map') || inp.pressed('back')) this.closeMap();
      return;
    }
    if (ctx === 'menu') {
      if (inp.pressed('up')) this.menus.nav('up');
      if (inp.pressed('down')) this.menus.nav('down');
      if (inp.pressed('confirm')) {
        if (!this.menus.nav('confirm') && this.state === 'results') this.retry();
      }
      if (inp.pressed('back')) this.menus.nav('back');
      else if (inp.pressed('pause') && this.paused) this.resume();
      if (this.state === 'results' && inp.pressed('restart')) this.retry();
      return;
    }
    // gameplay contexts
    if (inp.pressed('pause')) {
      this.pause();
      return;
    }
    if (inp.pressed('map') || inp.pressed('photo')) {
      if (this.mode === 'mp') {
        // online, M is the "find me" ping (handled by the multiplayer controller)
        if (inp.pressed('photo')) this.hud.toast(t('mp.noPause'));
        return;
      }
      if (inp.pressed('map')) this.openMap();
      else this.enterPhoto();
      return;
    }
    if (inp.pressed('camera')) {
      if (ctx === 'lift') {
        this.rig.liftCam = LIFT_CAMS[(LIFT_CAMS.indexOf(this.rig.liftCam) + 1) % LIFT_CAMS.length];
        this.rig.lookYaw = 0;
        this.rig.lookPitch = 0;
        this.hud.toast(t('cam.' + this.rig.liftCam));
      } else {
        this.rig.skiCam = SKI_CAMS[(SKI_CAMS.indexOf(this.rig.skiCam) + 1) % SKI_CAMS.length];
        this.rig.reset();
        this.hud.toast(t('cam.' + this.rig.skiCam));
      }
    }
    // online lift: double-tap D (or F) for double speed
    const right = inp.held('right');
    if (ctx === 'lift' && this.mpLift && right && !this.rightWas) {
      const now = performance.now();
      if (now - this.rightTapAt < 380) {
        this.toggleMpLiftSpeed();
        this.rightTapAt = 0;
      } else this.rightTapAt = now;
    }
    this.rightWas = right;
    if (ctx === 'lift') {
      if (inp.pressed('liftSpeed')) this.cycleLiftSpeed();
      if (inp.pressed('skip')) this.skipLift();
      if (inp.pressed('getOff')) this.toggleGetOff();
    } else {
      if (inp.pressed('restart')) this.restartRun();
      else if (inp.pressed('respawn')) this.respawn();
    }
  }

  // ======================================================== title
  /** the title flyover without the title menu (multiplayer lobby backdrop) */
  showLobbyBackdrop() {
    if (this.state !== 'title' || this.mode !== 'none') this.goTitle(false);
    this.menuScreen = 'sub';
  }

  goTitle(showMenu = true) {
    if (showMenu && this.mp?.active && this.mode === 'mp') {
      // quitting from an online race leaves the room
      this.mp.leave();
      return;
    }
    this.saveLifetime();
    this.state = 'title';
    this.mode = 'none';
    this.paused = false;
    this.mapOpen = false;
    this.endSchoolUi();
    this.clearRunState();
    this.hud.clearTransient();
    this.hud.showSkiing(false);
    this.hud.setTimer(null);
    this.hud.setClock(null);
    this.hud.setRoute(null);
    this.liftHud.show(false);
    this.model.root.visible = false;
    this.ghostModel.root.visible = false;
    this.ai.setVisible(true);
    this.liftMult = 1;
    this.weather = 'bluebird';
    this.day.setWeather('bluebird');
    this.applyWeatherFx();
    this.clock = 16 * 60 + 52;
    this.day.setTime(this.clock);
    this.props.setWindowGlow(0.8);
    this.body.draft = 0;
    this.setBuild(this.settings.build ?? 'classic');
    this.model.root.visible = false;
    if (showMenu) this.showTitleMenu();
    this.audio.setPaused(false);
  }

  private showTitleMenu() {
    this.menuScreen = 'title';
    this.menus.title(
      () => this.menus.settings(() => this.showTitleMenu()),
      () => this.menus.stats(() => this.showTitleMenu()),
    );
  }

  private updateTitle(dt: number) {
    const u = (this.simTime * 0.006) % 1;
    const p = this.flyCurve.getPointAt(u);
    const l = this.flyLook.getPointAt(u);
    const g = this.world.hf.height(p.x, p.z);
    if (p.y < g + 25) p.y = g + 25;
    this.rig.set(p, l, 58);
    for (const lift of this.lifts) lift.update(dt);
    this.ai.update(dt, p);
  }

  private updateIdle(dt: number) {
    for (const lift of this.lifts) lift.update(dt);
    this.ai.update(dt, this.rig.camera.position);
    // keep the skier settled where it is (finish area etc.)
    if (this.state === 'results' || this.state === 'summary') {
      const inp: SkierInput = { steer: 0, push: false, brake: true, tuck: false, jumpHeld: false };
      this.acc += dt;
      while (this.acc >= STEP) {
        this.prevPos.copy(this.curPos);
        this.body.step(STEP, inp, this.env);
        this.curPos.set(this.body.pos.x, this.body.pos.y, this.body.pos.z);
        this.acc -= STEP;
      }
      this.body.events.length = 0;
      this.placeModel(this.acc / STEP);
      this.rig.orbit(dt, this.renderPos, this.body.yaw + Math.sin(this.simTime * 0.15) * 0.8, 15, 6);
    }
  }

  // ======================================================== modes
  /** a landmark's display name in this resort (pomedes = top, duca = mid-station, rumerlo = bottom) */
  placeName(id: 'pomedes' | 'duca' | 'rumerlo'): string {
    const lm = LANDMARKS.find((l) => l.id === id);
    return lm ? t(lm.nameKey).replace(/^Rifugio |^Schronisko /, '') : id;
  }

  private updateWildlife(dt: number) {
    // Wolf Pack has its own wolves
    this.wildlife.enabled = !(this.mode === 'mp' && (this.mpKind === 'pack' || this.mpKind === 'teamtag'));
    const b = this.body;
    const hf = this.world.hf;
    const onPiste = this.curRoute >= 0 && hf.pisteAt(b.pos.x, b.pos.z) > 0.35;
    const inForest = !onPiste && b.pos.y < RESORT.terrain.treeline + 60 && hf.surfaceAt(b.pos.x, b.pos.z) !== SURF_ROCK;
    const ev = this.wildlife.update(dt, {
      pos: this.renderPos,
      vel: new THREE.Vector3(b.vel.x, 0, b.vel.z),
      inForest,
      safe: onPiste,
      crashed: b.crashed,
      height: b.pos.y - hf.height(b.pos.x, b.pos.z),
    });
    for (const e of ev) {
      if (e.type === 'fox-greet') {
        this.hud.toast(t('fox.greet'), 3200);
        this.audio.yip();
      } else if (e.type === 'wolf-greet') {
        this.hud.toast(t('wolf.greet'), 3500);
        this.audio.howl();
      } else if (e.type === 'wolf-chase') {
        this.hud.center(t('wolf.chase'), t('wolf.chase.sub'), 3200);
        this.audio.growl();
        this.rig.addShake(0.3);
      } else if (e.type === 'wolf-escaped') {
        this.hud.toast(t('wolf.escaped'), 3000);
        this.audio.howl();
      } else if (e.type === 'wolf-caught') {
        b.crash('wolf');
        this.audio.growl();
      }
    }
    if (this.wildlife.chasing && !b.crashed) {
      this.hud.prompt(t('wolf.prompt'));
      if (Math.random() < dt * 0.4) this.audio.growl();
    }
  }

  /** Snow Park scoring: the park mode and the online park battle */
  parkish() {
    return this.mode === 'park' || (this.mode === 'mp' && this.mpKind === 'park');
  }

  private updateParkMode() {
    if (!this.parkish()) {
      this.hud.setScore(null, 0);
      return;
    }
    if (this.parkScore > this.parkBest && this.mode === 'park') {
      this.parkBest = this.parkScore;
      const all = store.bests();
      all[resortKey('park.score')] = { time: this.parkScore, splits: [], date: todayKey() };
      store.saveBests(all);
    }
    this.hud.setScore(this.parkScore, this.parkBest);
    const ri = this.world.routes.findIndex((r) => r.def.id === 'park');
    const r = this.world.routes[ri];
    const pr = this.proj[ri];
    if (pr && pr.dist < 60 && pr.s > r.length - 22 && !this.body.crashed && !this.skipping) {
      // the bottom of the park: ski over to the chairlift (arrows on the snow show the way)
      if ((this.mode === 'mp' || this.mode === 'park') && this.lifts.length) {
        if (!this.liftGuide) this.hud.toast(t('lift.goto'), 2600);
        this.liftGuide = true;
        return;
      }
      this.skipping = true;
      this.fade(t('park.again'), () => {
        this.skipping = false;
        this.spawnParkTop();
      });
    }
  }

  private beginMode(mode: Mode) {
    this.wildlife?.reset();
    this.boostSmooth = 0;
    this.body.boostTime = 0;
    this.rig.boost = 0;
    this.hud.setBoost(null, false);
    this.menus.close();
    this.menuScreen = 'none';
    this.mode = mode;
    this.paused = false;
    this.mapOpen = false;
    this.clearRunState();
    this.tracks.clear();
    this.hud.clearTransient();
    this.model.root.visible = true;
    this.liftHud.show(false);
    this.ghostModel.root.visible = false;
    this.ai.setVisible(mode === 'free' || mode === 'school');
    this.rig.reset();
    this.audio.setPaused(false);
  }

  private clearRunState() {
    this.timer = null;
    this.timedRoute = null;
    this.freeTimerValid = false;
    this.countdown = 0;
    this.finishedAt = -1;
    this.boarding = null;
    if (this.ride) this.ride.lift.playerChair = -1;
    this.ride = null;
    this.mpLift = null;
    this.liftAt = -1;
    this.liftGuide = false;
    if (this.liftTrail) this.liftTrail.mesh.visible = false;
    this.ghostFrames = null;
    this.daily = null;
    this.school = null;
    this.endSchoolUi();
  }

  private chosenWeather(): WeatherId {
    const w = this.settings.weather;
    if (w === 'random') {
      const r = Math.random();
      return r < 0.5 ? 'bluebird' : r < 0.75 ? 'fog' : 'snow';
    }
    return w;
  }

  private setConditions(weather: WeatherId, minutes: number) {
    this.weather = weather;
    this.day.setWeather(weather);
    this.clock = minutes;
    this.day.setTime(minutes);
    this.applyWeatherFx();
  }

  private applyWeatherFx() {
    const w = this.day.weather;
    this.snow.intensity = w.snowfall;
    this.fogBank.amount = w.valleyFog;
    terrainUniforms.uSparkle.value = w.snowfall ? 0.2 : 1;
    terrainUniforms.uSnowCover.value = w.snowfall ? 1 : 0;
  }

  startFreeRide(skipSchool = false) {
    const flags = store.flags();
    if (!flags.schoolDone && !skipSchool) {
      this.startSchool();
      return;
    }
    this.beginMode('free');
    this.dayStats = emptyDay();
    this.vertSinceLift = 0;
    this.lastRunAnnounced = false;
    this.closedToastShown = false;
    this.dayEnding = false;
    this.continueUp = true;
    this.setConditions(this.chosenWeather(), DAY.freeRideStart);
    this.unloadAt(this.lifts[1], true);
    this.hud.toast(t('toast.welcome', { t: this.clockText(), place: this.placeName('pomedes') }), 3200);
    this.hud.toast(t('toast.closing'), 3200);
  }

  startSchool() {
    this.beginMode('school');
    this.dayStats = emptyDay();
    this.vertSinceLift = 0;
    this.lastRunAnnounced = false;
    this.closedToastShown = false;
    this.dayEnding = false;
    this.continueUp = true;
    this.setConditions('bluebird', DAY.liftsOpen);
    const r = this.routeById('practice');
    const p = r.pointAt(6);
    this.spawn(p.x, p.z, Math.atan2(p.tx, p.tz), 0);
    this.setCheckpoint(p.x, p.z, Math.atan2(p.tx, p.tz), 3, 6);
    this.school = { step: 0, done: SCHOOL_STEPS.map(() => false), left: 0, right: 0, tuck: 0, wasFast: false, pushes: 0, good: 0 };
    this.renderSchoolCard();
  }

  startTimeTrial(routeId: string, daily: DailySpec | null = null) {
    this.beginMode(daily ? 'daily' : 'tt');
    this.ttRouteId = routeId;
    this.daily = daily;
    const r = this.routeById(routeId);
    const tm = r.def.timing!;
    if (daily) this.setConditions(daily.weather, daily.minutes);
    else this.setConditions(this.chosenWeather(), 11 * 60 + 30);
    const startS = (daily ? daily.startT : tm.start) * r.length;
    const finishS = tm.finish * r.length;
    const course: CourseTiming = {
      startS,
      finishS,
      splits: tm.splits.map((f) => f * r.length).filter((s) => s > startS + 30 && s < finishS - 20),
      gates: r.gates.filter((g) => g.s > startS + 20).map((g) => ({ s: g.s, offset: g.offset, width: g.width })),
    };
    const frac = (finishS - startS) / (finishS - tm.start * r.length);
    this.medals = {
      bronze: tm.medals.bronze * frac, silver: tm.medals.silver * frac, gold: tm.medals.gold * frac, record: tm.medals.record * frac,
    };
    this.timer = new RunTimer(course);
    this.timedRoute = r;
    const key = this.bestKey();
    this.bestRecord = store.bests()[key] ?? null;
    this.ghostFrames = store.ghost(key);
    this.ghostRec.reset();
    const p = r.pointAt(startS + 1.5);
    const yaw = Math.atan2(p.tx, p.tz);
    this.spawn(p.x, p.z, yaw, 0);
    this.setCheckpoint(p.x, p.z, yaw, this.world.routes.indexOf(r), startS + 1.5);
    this.countdown = 3.6;
    this.runClock = 0;
    this.hud.center(t('tt.countdown'), t(r.def.nameKey), 900);
  }

  startDaily() {
    const spec = dailySpec(todayKey());
    this.startTimeTrial(spec.route, spec);
  }

  /** Snow Park: kickers, spins, flips and grabs; score every landing */
  startPark() {
    this.beginMode('park');
    this.dayStats = emptyDay();
    this.setConditions(this.chosenWeather(), 13 * 60);
    this.parkScore = 0;
    this.parkBest = (store.bests()[resortKey('park.score')]?.time as number | undefined) ?? 0;
    this.spawnParkTop();
    this.hud.center(t('park.title'), t('park.hint'), 3200);
  }

  // ======================================================== multiplayer
  /** an online round starts: same conditions, same start line, one slot each */
  startMpRace(info: StartInfo, slot: number, wolf: boolean) {
    this.beginMode('mp');
    const s = info.settings;
    this.mpKind = s.kind;
    this.dayStats = emptyDay();
    this.setConditions(s.weather, TIME_MINUTES[s.time]);
    const n = Math.max(1, info.order.length);
    // start grid: rows of four, the second row a few metres back
    const grid = gridSlot(slot, n);
    const lateral = grid.lateral;
    const put = (r: Route, at: number) => {
      const p = r.pointAt(at);
      const yaw = Math.atan2(p.tx, p.tz);
      const x = p.x - p.tz * lateral, z = p.z + p.tx * lateral;
      this.spawn(x, z, yaw, 0);
      this.setCheckpoint(x, z, yaw, this.world.routes.indexOf(r), at);
    };
    this.parkScore = 0;
    if (s.kind === 'park') {
      this.parkBest = (store.bests()[resortKey('park.score')]?.time as number | undefined) ?? 0;
      put(this.routeById('park'), Math.max(2, 8 - grid.back));
      this.countdown = 1;
      return;
    }
    const course = this.mpCourse(s);
    const r = course.route;
    const tm = r.def.timing!;
    this.ttRouteId = s.route;
    const startS = course.startS;
    this.mpTiming = course.timing;
    this.timer = new RunTimer(course.timing!);
    this.medals = { ...tm.medals };
    this.timedRoute = r;
    const key = this.bestKey();
    this.bestRecord = store.bests()[key] ?? null;
    this.ghostFrames = s.ghosts ? store.ghost(key) : null;
    this.ghostRec.reset();
    put(r, Math.max(2, startS + 1.5 - grid.back - (wolf ? 9 : 0)));
    this.countdown = 1;
    this.runClock = 0;
  }

  /** Wolf Pack: the bottom of the run sends you back up to the top (the round runs on the clock) */
  private mpLoopTop() {
    const r = this.timedRoute;
    const tm = this.mpTiming;
    if (!r || !tm) return;
    const at = tm.startS + 2;
    const p = r.pointAt(at);
    const yaw = Math.atan2(p.tx, p.tz);
    const lateral = (Math.random() - 0.5) * 8;
    const x = p.x - p.tz * lateral, z = p.z + p.tx * lateral;
    this.spawn(x, z, yaw, 8);
    this.setCheckpoint(x, z, yaw, this.world.routes.indexOf(r), at);
    // after your run is over you just free-ski the run again (no clock)
    if (this.mp?.done) return;
    this.timer = new RunTimer(tm);
    this.timer.start(this.runClock);
    this.mp?.protect(3);
  }

  /** the line, start, finish, splits and gates of an online round (players and bots use the same) */
  mpCourse(s: RoomSettings): { route: Route; startS: number; timing: CourseTiming | null } {
    if (s.kind === 'park') return { route: this.routeById('park'), startS: 8, timing: null };
    const r = this.routeById(s.route);
    const tm = r.def.timing!;
    const startS = tm.start * r.length;
    const finishS = tm.finish * r.length;
    return {
      route: r,
      startS,
      timing: {
        startS,
        finishS,
        // timed team modes run laps on the clock: no split times
        splits: s.kind === 'pack' || s.kind === 'teamtag' ? [] : tm.splits.map((f) => f * r.length).filter((x) => x > startS + 30 && x < finishS - 20),
        // Wolf Pack: no gates, just get down alive
        gates: s.kind === 'pack' || s.kind === 'teamtag' ? [] : r.gates.filter((g) => g.s > startS + 20).map((g) => ({ s: g.s, offset: g.offset, width: g.width })),
      },
    };
  }

  /** the round is over: hand the screen to the results card */
  endMpRace() {
    if (this.ride) this.ride.lift.playerChair = -1;
    this.ride = null;
    this.boarding = null;
    this.mpLift = null;
    this.liftHud.show(false);
    this.liftMult = 1;
    this.state = 'results';
    this.paused = false;
    this.mapOpen = false;
    this.hud.clearTransient();
    this.hud.showSkiing(false);
    this.hud.setTimer(null);
    this.hud.setScore(null, 0);
    this.hud.setBalance(null);
    this.hud.setJumpCharge(null);
    this.ghostModel.root.visible = false;
    this.body.draft = 0;
  }

  /** metres along the race (or park) line, for gaps and standings */
  mpProgress(): number {
    const r = this.timedRoute ?? (this.mpKind === 'park' ? this.routeById('park') : null);
    if (!r) return 0;
    return this.proj[this.world.routes.indexOf(r)]?.s ?? 0;
  }

  private spawnParkTop() {
    const r = this.routeById('park');
    const p = r.pointAt(8);
    const yaw = Math.atan2(p.tx, p.tz);
    this.spawn(p.x, p.z, yaw, 2);
    this.setCheckpoint(p.x, p.z, yaw, this.world.routes.indexOf(r), 8);
  }

  private bestKey() {
    return resortKey(this.daily ? `daily.${this.daily.date}` : this.ttRouteId);
  }

  private retry() {
    if (this.mode === 'daily' && this.daily) this.startTimeTrial(this.daily.route, this.daily);
    else this.startTimeTrial(this.ttRouteId);
  }

  private routeById(id: string): Route {
    return this.world.routes.find((r) => r.def.id === id)!;
  }

  // ======================================================== skiing
  private spawn(x: number, z: number, yaw: number, speed: number) {
    this.state = 'skiing';
    this.body.place(x, z, yaw, this.env, speed);
    this.curPos.set(this.body.pos.x, this.body.pos.y, this.body.pos.z);
    this.prevPos.copy(this.curPos);
    this.renderPos.copy(this.curPos);
    this.acc = 0;
    this.crashHandled = false;
    this.tracks.break();
    this.hints.fill(-1);
    this.updateProjections(true);
    this.profile = [];
    this.profileDist = 0;
    this.lastProfilePos.copy(this.curPos);
    this.hud.showSkiing(true);
    this.rig.reset();
    this.terrain.warm(this.curPos);
    this.model.root.visible = true;
  }

  private setCheckpoint(x: number, z: number, yaw: number, route: number, s: number) {
    this.checkpoint = { x, z, yaw, route, s };
  }

  /** online: the host can switch R / Shift+R off */
  private respawnBlocked(): boolean {
    if (this.mode !== 'mp' || !this.mp || this.mp.respawnAllowed()) return false;
    this.hud.toast(t('hud.respawnOff'), 1600);
    return true;
  }

  respawn() {
    if (this.state !== 'skiing' || this.countdown > 0) return;
    if (this.respawnBlocked()) return;
    const c = this.checkpoint;
    this.body.place(c.x, c.z, c.yaw, this.env, 0);
    this.body.standUp(c.yaw);
    this.curPos.set(this.body.pos.x, this.body.pos.y, this.body.pos.z);
    this.prevPos.copy(this.curPos);
    this.tracks.break();
    this.hints.fill(-1);
    this.updateProjections(true);
    this.crashHandled = false;
    this.hud.toast(t('hud.respawn'));
    if (this.mode === 'free') this.freeTimerValid = false;
    if (this.mode === 'mp') this.mp?.protect(3);
    this.rig.reset();
  }

  restartRun() {
    if (this.state !== 'skiing') return;
    if (this.mode === 'tt' || this.mode === 'daily') {
      this.retry();
      return;
    }
    if (this.mode === 'school') {
      this.startSchool();
      return;
    }
    if (this.mode === 'mp') {
      if (this.mp?.done || this.respawnBlocked()) return;
      if (this.mpKind === 'park') {
        this.spawnParkTop();
        this.mp?.protect(3);
      } else this.respawn();
      return;
    }
    if (this.mode === 'park') {
      this.parkScore = 0;
      this.spawnParkTop();
      this.hud.toast(t('key.restart'));
      return;
    }
    // free ride: back to the Olimpia start
    const r = this.world.routes[0];
    const p = r.pointAt(4);
    const yaw = Math.atan2(p.tx, p.tz);
    this.spawn(p.x, p.z, yaw, 0);
    this.setCheckpoint(p.x, p.z, yaw, 0, 4);
    this.freeTimerValid = false;
    this.hud.toast(t('key.restart'));
  }

  private readInput(): SkierInput {
    const inp = this.input;
    if (this.countdown > 0 || this.state !== 'skiing') return { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false };
    if (this.mode === 'mp' && this.paused) return { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false };
    // in the air the arrows do their own thing: ←/→ drift sideways, ↑/↓ balance a flip; A/D spin
    const k = (c: string) => (inp.isKeyDown(c) ? 1 : 0);
    const arrowX = k('ArrowRight') - k('ArrowLeft');
    const arrowY = k('ArrowUp') - k('ArrowDown');
    const steer = inp.steer();
    return {
      steer,
      push: inp.held('push'),
      brake: inp.held('brake'),
      tuck: inp.held('tuck'),
      jumpHeld: inp.held('jump'),
      airX: arrowX,
      airBal: Math.max(-1, Math.min(1, arrowY - inp.padLookY)),
      airSpin: arrowX !== 0 ? k('KeyD') - k('KeyA') : steer,
    };
  }

  /** triple-tap Space: the super jump (online the host may limit how many) */
  private updateSuperJump() {
    if (!this.input.pressed('jump') || this.countdown > 0 || this.paused || this.state !== 'skiing') return;
    const now = performance.now();
    this.jumpTaps = this.jumpTaps.filter((t0) => now - t0 < 650);
    this.jumpTaps.push(now);
    if (this.jumpTaps.length < 3) return;
    this.jumpTaps.length = 0;
    if (this.mp && this.mode === 'mp' && !this.mp.canSuperJump()) {
      this.hud.toast(t('hud.superNone'), 1400);
      return;
    }
    if (this.body.superJump(this.env)) {
      this.mp?.usedSuperJump();
      this.audio.whoosh();
      this.rig.addShake(0.35);
      this.boostSmooth = Math.max(this.boostSmooth, 0.9);
      this.hud.center(t('hud.super'), '', 900);
    }
  }

  private pushArrow(k: 'up' | 'down') {
    const now = performance.now();
    this.arrowSeq.push({ k, t: now });
    if (this.arrowSeq.length > 3) this.arrowSeq.shift();
    if (this.state !== 'skiing' || this.countdown > 0 || this.paused) return;
    const n = this.arrowSeq.length;
    if (n < 2) return;
    const a = this.arrowSeq[n - 2];
    const b = this.arrowSeq[n - 1];
    if (b.t - a.t > 450 || a.k === b.k) return;
    // down then up = backflip, up then down = front flip
    if (this.body.startFlip(a.k === 'down' ? -1 : 1, this.env)) {
      this.audio.whoosh();
      this.arrowSeq.length = 0;
    }
  }

  /** gamepad: flick the right stick down-up / up-down for the same flips */
  private padFlip() {
    const y = this.input.padLookY;
    const dir = y > 0.7 ? 1 : y < -0.7 ? -1 : 0;
    if (dir !== 0 && dir !== this.padFlipPrev) this.pushArrow(dir > 0 ? 'down' : 'up');
    this.padFlipPrev = dir;
  }

  /** the speed burst works in every mode */
  canBoost() {
    return true;
  }

  private updateBoost(dt: number) {
    const b = this.body;
    this.updateSuperJump();
    if (this.input.pressed('boost') && this.countdown <= 0 && !this.paused && (this.mp?.canBurst() ?? true) && b.burst()) {
      this.mp?.usedBurst();
      this.audio.whoosh();
      this.rig.addShake(0.12);
      this.boostSmooth = Math.max(this.boostSmooth, 0.6);
    }
    const target = b.boosting ? 1 : 0;
    this.boostSmooth += (target - this.boostSmooth) * Math.min(1, dt * (target ? 10 : 3));
    this.rig.boost = this.settings.reduceMotion ? 0 : this.boostSmooth;
  }

  private updateSkiing(dt: number) {
    // online countdown runs on the shared clock so everyone goes at the same moment
    if (this.mode === 'mp' && this.mp && !this.mp.went) {
      if (this.mp.countdown()) {
        this.countdown = 1;
        this.placeModel(1);
        this.rig.skiing(dt, this.skierView(), this.timedRoute, this.proj[0]?.s ?? 0);
        this.hud.setSpeed(0);
        this.hud.setAlt(this.body.pos.y);
        this.hud.setTimer(this.mpKind === 'park' ? null : 0);
        for (const lift of this.lifts) lift.update(dt);
        return;
      }
      this.countdown = 0;
      if (this.timer) {
        this.timer.start(0);
        // the wolf starts late: its clock starts with everybody else's
        this.runClock = Math.max(0, this.mp.raceTime());
      }
    }
    // countdown (time trial)
    if (this.countdown > 0 && this.mode !== 'mp') {
      const before = Math.ceil(this.countdown - 0.6);
      this.countdown -= dt;
      const after = Math.ceil(this.countdown - 0.6);
      if (after !== before && after >= 1 && after <= 3) {
        this.audio.beep(false);
        this.hud.center(String(after), '', 700);
      }
      if (this.countdown <= 0.6 && before >= 1) {
        // GO
        this.audio.beep(true);
        this.hud.center(t('hud.go'), '', 700);
        this.countdown = 0;
        if (this.timer) {
          this.timer.start(0);
          this.runClock = 0;
        }
      }
      this.placeModel(1);
      this.rig.skiing(dt, this.skierView(), this.timedRoute, this.proj[0]?.s ?? 0);
      this.hud.setSpeed(0);
      this.hud.setAlt(this.body.pos.y);
      this.hud.setTimer(0);
      return;
    }

    this.updateBoost(dt);
    this.padFlip();
    // tricks are always on in the Snow Park (charged jumps unlock them everywhere); the park has a speed check
    this.body.tricksAlways = this.parkish();
    const onPark = this.curRoute >= 0 && this.world.routes[this.curRoute].def.id === 'park';
    this.body.softCap = onPark ? 16 : 0;
    const input = this.readInput();
    if (this.input.pressed('push') && this.countdown <= 0) this.body.pushImpulse = 1.6;
    const slushOn = this.clock > 14 * 60 ? 1 : 0;
    this.body.slush = slushOn && this.body.pos.y < 1720 + altShift() ? 1 : 0;
    terrainUniforms.uSlush.value = THREE.MathUtils.smoothstep(this.clock, 13.5 * 60, 15 * 60);
    this.acc += dt;
    let steps = 0;
    while (this.acc >= STEP && steps < 12) {
      this.prevPos.copy(this.curPos);
      const prevY = this.body.pos.y;
      const px = this.body.pos.x, pz = this.body.pos.z;
      this.body.step(STEP, input, this.env);
      this.curPos.set(this.body.pos.x, this.body.pos.y, this.body.pos.z);
      this.runClock += STEP;
      this.afterStep(STEP, prevY, px, pz);
      this.acc -= STEP;
      steps++;
      if (this.state !== 'skiing') break;
    }
    if (this.state !== 'skiing') return;
    const alpha = this.acc / STEP;
    this.placeModel(alpha);
    this.processEvents();
    this.handleCrash();
    this.fxSkiing(dt);
    this.rig.skiing(dt, this.skierView(), this.curRoute >= 0 ? this.world.routes[this.curRoute] : this.timedRoute, this.curRoute >= 0 ? this.proj[this.curRoute].s : 0);

    // world
    for (const lift of this.lifts) lift.update(dt);
    this.ai.update(dt, this.rig.camera.position);
    if (this.mode === 'free' || this.mode === 'school') this.advanceClock(dt);

    // HUD
    this.hud.setSpeed(this.body.speed);
    this.hud.setAlt(this.body.pos.y);
    const showRoute = this.timedRoute ?? (this.curRoute >= 0 ? this.world.routes[this.curRoute] : null);
    this.hud.setRoute(showRoute && showRoute.def.showOnMap ? showRoute : null);
    if (showRoute) {
      const ri = this.world.routes.indexOf(showRoute);
      let gs: number | null = null;
      if (this.ghostFrames && this.timer?.started && !this.timer.finished) {
        const g = ghostAt(this.ghostFrames, this.runClock);
        if (g) gs = showRoute.project(g.x, g.z, -1).s;
      }
      this.hud.setProgress(this.proj[ri].s, gs);
    }
    if (this.timer && this.timer.started && (this.mode !== 'free' || this.freeTimerValid)) this.hud.setTimer(this.timer.elapsed(this.runClock));
    else this.hud.setTimer(null);
    if (this.mode === 'free' || this.mode === 'school') {
      const closing = DAY.liftsClose - this.clock;
      this.hud.setClock(this.clockText(), closing < 30);
    } else this.hud.setClock(null);
    if (this.timer && this.timedRoute === this.world.routes[0] && this.timer.started) {
      this.props.setClock(formatTime(this.timer.elapsed(this.runClock)));
    }

    this.updateGhost();
    this.updateWildlife(dt);
    this.updateParkMode();
    this.hud.setJumpCharge(this.body.grounded && this.body.jumpHold > 0.35 ? this.body.jumpCharge : null);
    this.hud.setBalance(this.body.flipActive && !this.body.crashed ? this.body.balance : null);
    this.gateCooldown = Math.max(0, this.gateCooldown - dt);
    this.checkLiftZones();
    this.updateFreeRide();
    this.updateSchool(dt);
    this.updateTTFinish(dt);
    this.updateFinishLift();
    this.updatePrompts();
  }

  private skierView() {
    const sv = this.mode === 'mp' ? this.mp?.spectateView() : null;
    if (sv) return sv;
    const b = this.body;
    return {
      pos: this.renderPos,
      vel: new THREE.Vector3(b.vel.x, b.vel.y, b.vel.z),
      yaw: b.yaw,
      speed: b.speed,
      tuck: b.tuckAmt,
      grounded: b.grounded,
      crashed: b.crashed,
    };
  }

  private collide(x: number, z: number): CollisionResult | null {
    const hf = this.world.hf;
    // world bounds
    const m = 60;
    if (!hf.inside(x, z, m)) {
      const cx = Math.max(hf.x0 + m, Math.min(hf.x1 - m, x));
      const cz = Math.max(hf.z0 + m, Math.min(hf.z1 - m, z));
      const dx = cx - x, dz = cz - z;
      const l = Math.hypot(dx, dz) || 1;
      return { nx: dx / l, nz: dz / l, depth: l, hard: false, kind: 'bounds' };
    }
    // trees, boulders, towers, buildings, gates
    const list = this.forest.hash.query(x, z, 7, this.obstacleBuf);
    for (const o of list) {
      const dx = x - o.x, dz = z - o.z;
      const d = Math.hypot(dx, dz);
      const r = o.r + 0.35;
      if (d < r) {
        // flying over it? (high jumps clear gates and small rocks)
        const clear = this.body.pos.y - hf.height(x, z);
        if (o.kind === 'gate') {
          if (clear > 1.6 || (this.lastGate === o && this.gateCooldown > 0)) continue;
          this.lastGate = o;
          this.gateCooldown = 0.6;
          return { nx: 0, nz: 0, depth: 0, hard: false, kind: 'gate' };
        }
        if (o.kind === 'rock' && clear > o.r * 0.9) continue;
        if (o.kind === 'tree' && clear > 14) continue;
        const l = d || 1;
        return { nx: dx / l, nz: dz / l, depth: r - d, hard: true, kind: o.kind };
      }
    }
    // safety nets on the Olimpia: they bounce you back, unless you jump over them (about 2 m clearance)
    const r0 = this.world.routes[0];
    const pr = r0.project(x, z, this.hints[0] >= 0 ? this.hints[0] : -1, 40);
    const prev = this.proj[0];
    if (r0.inRanges(pr.s, r0.def.nets) && pr.dist < 80) {
      const off = netOffset(r0, pr.s);
      const ad = Math.abs(pr.d);
      const high = this.body.pos.y - hf.height(x, z) > 1.7;
      const wasInside = Math.abs(prev.d) <= off;
      // only when actually at the net line (never yank a skier from far away)
      if (!high && Math.abs(ad - off) < 3) {
        const [rx, rz] = r0.rightAt(pr.idx);
        if (wasInside && ad > off - 0.4) {
          const sgn = pr.d > 0 ? -1 : 1;
          return { nx: rx * sgn, nz: rz * sgn, depth: ad - (off - 0.4), hard: false, kind: 'net' };
        }
        if (!wasInside && Math.abs(prev.d) < off + 8 && ad < off + 0.4) {
          // coming back from the forest: the net stops you, you have to jump it
          const sgn = pr.d > 0 ? 1 : -1;
          return { nx: rx * sgn, nz: rz * sgn, depth: off + 0.4 - ad, hard: false, kind: 'net' };
        }
      }
    }
    return null;
  }

  private updateProjections(full = false) {
    const x = this.body.pos.x, z = this.body.pos.z;
    let best = -1;
    let bestScore = Infinity;
    this.world.routes.forEach((r, i) => {
      this.prevProj[i] = { ...this.proj[i] };
      const p = r.project(x, z, full ? -1 : this.hints[i], 60);
      // re-acquire with a full search if we drifted far away
      const pp = p.dist > 120 && !full ? r.project(x, z, -1) : p;
      this.proj[i] = pp;
      this.hints[i] = pp.idx;
      if (full) this.prevProj[i] = { ...pp };
      const half = r.widthAt(pp.s).width / 2;
      const score = Math.abs(pp.d) / (half + 4);
      if (score < 1.15 && pp.dist < 200 && score < bestScore) {
        bestScore = score;
        best = i;
      }
    });
    this.curRoute = best;
  }

  private afterStep(dt: number, prevY: number, px: number, pz: number) {
    this.updateProjections();
    if (this.mode === 'mp') this.mp?.contacts(dt);
    const b = this.body;
    // stats
    const dxz = Math.hypot(b.pos.x - px, b.pos.z - pz);
    if (!b.crashed) {
      this.dayStats.distance += dxz;
      this.lifetime.distance += dxz;
    }
    const drop = prevY - b.pos.y;
    if (drop > 0) {
      this.dayStats.vertical += drop;
      this.lifetime.vertical += drop;
      this.vertSinceLift += drop;
    }
    this.dayStats.skiTime += dt;
    this.lifetime.skiTime += dt;
    if (!b.grounded) {
      this.dayStats.airTime += dt;
      this.lifetime.airTime += dt;
    }
    if (b.speed > this.dayStats.topSpeed) this.dayStats.topSpeed = b.speed;
    if (b.speed > this.lifetime.topSpeed) this.lifetime.topSpeed = b.speed;

    // checkpoints every 120 m along any route
    if (this.curRoute >= 0 && b.grounded && !b.crashed) {
      const ri = this.curRoute;
      const r = this.world.routes[ri];
      const p = this.proj[ri];
      if (Math.abs(p.d) < r.widthAt(p.s).width / 2 - 2) {
        const mark = Math.floor(p.s / 120);
        if (mark !== this.lastCheckpointS[ri]) {
          this.lastCheckpointS[ri] = mark;
          const c = r.pointAt(mark * 120 + 2);
          this.setCheckpoint(c.x, c.z, Math.atan2(c.tx, c.tz), ri, mark * 120 + 2);
        }
      }
    }

    // timing
    if (this.mode !== 'free' && this.timer && this.timedRoute && this.timer.started && !this.timer.finished) {
      const ri = this.world.routes.indexOf(this.timedRoute);
      const a = this.prevProj[ri], c = this.proj[ri];
      if (c.dist < 150 && Math.abs(c.s - a.s) < 30) {
        const ev = this.timer.update(a.s, c.s, a.d, c.d, this.runClock - dt, this.runClock);
        this.onTimingEvents(ev);
      }
      this.ghostRec.sample(this.runClock, b.pos.x, b.pos.y, b.pos.z, b.yaw, b.tuckAmt, b.lean);
    }
    // free ride: auto-time a full Olimpia run
    if (this.mode === 'free') {
      const r0 = this.world.routes[0];
      const a = this.prevProj[0], c = this.proj[0];
      // riders join the course from the Pomedes station at different points, so the free-ride clock
      // starts on the traverse at 150 m, below every join point (same line every run)
      const startS = 150;
      if (a.s < startS && c.s >= startS && c.s - a.s < 10 && Math.abs(c.d) < 30 && (!this.timer || !this.freeTimerValid || this.timer.finished)) {
        const tm = r0.def.timing!;
        this.timer = new RunTimer({
          startS, finishS: tm.finish * r0.length, splits: tm.splits.map((f) => f * r0.length), gates: [],
        });
        this.timer.update(a.s, c.s, a.d, c.d, this.runClock - dt, this.runClock);
        this.timedRoute = r0;
        this.freeTimerValid = true;
      } else if (this.timer && this.freeTimerValid && !this.timer.finished) {
        if (c.dist > 90) this.freeTimerValid = false;
        else if (Math.abs(c.s - a.s) < 30) {
          const ev = this.timer.update(a.s, c.s, a.d, c.d, this.runClock - dt, this.runClock);
          this.onTimingEvents(ev);
        }
      }
    }
    // profile samples
    if (b.pos.x !== this.lastProfilePos.x || b.pos.z !== this.lastProfilePos.z) {
      const d = Math.hypot(b.pos.x - this.lastProfilePos.x, b.pos.z - this.lastProfilePos.z);
      if (d > 6) {
        this.profileDist += d;
        this.lastProfilePos.set(b.pos.x, b.pos.y, b.pos.z);
        if (this.profile.length < 2000) this.profile.push({ d: Math.round(this.profileDist), alt: Math.round(b.pos.y), speed: +b.speed.toFixed(1) });
      }
    }
  }

  private onTimingEvents(ev: TimingEvent[]) {
    const best = this.mode === 'free' ? this.freeBest() : this.bestRecord;
    for (const e of ev) {
      if (e.type === 'gate') this.audio.gateClack();
      else if (e.type === 'miss') {
        if (this.mode !== 'free') {
          this.hud.toast(t('hud.missed'));
          this.audio.splitChime(false);
        }
      } else if (e.type === 'split') {
        const bs = best?.splits?.[e.index];
        let d = splitDelta(e.time, bs);
        let label = `${t('hud.split')} ${e.index + 1}`;
        const vs = this.mode === 'mp' ? this.mp?.split(e.index, e.time) : null;
        if (vs) {
          d = vs.delta;
          label += ` · ${t('mp.vs', { name: vs.vs })}`;
        }
        this.hud.showSplit(label, e.time, d);
        this.audio.splitChime(d === null || d <= 0);
      } else if (e.type === 'finish') {
        this.onFinish(e.time, e.raw, e.penalty);
      }
    }
  }

  private freeBest(): BestRecord | null {
    return store.bests()[resortKey('free.olimpia')] ?? null;
  }

  private onFinish(time: number, raw: number, penalty: number) {
    this.audio.beep(true);
    this.props.setClock(formatTime(time));
    if (this.mode === 'free') {
      const prev = this.freeBest();
      const isBest = !prev || time < prev.time;
      if (time < this.dayStats.bestOlimpia) this.dayStats.bestOlimpia = time;
      if (isBest) {
        const all = store.bests();
        all[resortKey('free.olimpia')] = { time, splits: [...(this.timer?.splitTimes ?? [])], date: todayKey() };
        store.saveBests(all);
      }
      this.hud.center(formatTime(time), isBest ? t('hud.newbest') : t('hud.improve'), 3500);
      this.lifetime.runs++;
      this.saveProfile();
      return;
    }
    if (this.mode === 'mp' && (this.mpKind === 'pack' || this.mpKind === 'teamtag')) {
      this.mp?.packLap();
      // the lap is done: ski over to the lift and ride up (the arrows on the snow show the way)
      this.liftGuide = true;
      this.hud.toast(t('lift.goto'), 2600);
      return;
    }
    if (this.mode === 'mp') {
      const key = this.bestKey();
      const prev = store.bests()[key];
      // only a real race (with gates) counts as a best time on the run
      if (this.mpKind === 'race' && (!prev || time < prev.time)) {
        const all = store.bests();
        all[key] = { time, splits: [...(this.timer?.splitTimes ?? [])], date: todayKey() };
        store.saveBests(all);
        store.saveGhost(key, this.ghostRec.frames);
      }
      const m = medalFor(time, this.medals);
      this.hud.center(formatTime(time), m ? t('tt.medal.' + m) : t('mp.finished'), 2600);
      this.lifetime.runs++;
      this.mp?.localFinish(time, raw, penalty);
      // no results screen: keep skiing; the lift is the way back up
      this.liftGuide = true;
      return;
    }
    // time trial / daily
    this.finishedAt = this.simTime;
    const key = this.bestKey();
    const prev = this.bestRecord;
    const isBest = !prev || time < prev.time;
    const splits = [...(this.timer?.splitTimes ?? [])];
    if (isBest) {
      const all = store.bests();
      all[key] = { time, splits, date: todayKey() };
      store.saveBests(all);
      store.saveGhost(key, this.ghostRec.frames);
    }
    this.lifetime.runs++;
    this.saveProfile();
    this.saveLifetime();
    const m = medalFor(time, this.medals);
    this.hud.center(formatTime(time), isBest ? t('hud.newbest') : m ? t('tt.medal.' + m) : t('hud.improve'), 2600);
    this.pendingResult = {
      route: this.ttRouteId, time, raw, penalty, missed: this.timer?.missed.length ?? 0,
      gates: this.timer?.course.gates.length ?? 0, splits, bestBefore: prev, isBest, medals: this.medals,
    };
    if (this.daily) {
      const board = store.daily(resortKey(this.daily.date));
      const at = Date.now();
      board.push({ time, name: this.settings.playerName, at });
      board.sort((a, b) => a.time - b.time);
      store.saveDaily(resortKey(this.daily.date), board.slice(0, 20));
      this.pendingResult.daily = { date: this.daily.date, board: board.slice(0, 20), myAt: at };
    }
  }
  private pendingResult: ResultData | null = null;

  private updateTTFinish(dt: number) {
    void dt;
    if ((this.mode !== 'tt' && this.mode !== 'daily') || this.finishedAt < 0 || !this.pendingResult) return;
    if (this.simTime - this.finishedAt > 1.8) {
      // no results screen: your time was on screen; ski to the lift and ride up for another go (or Shift+R)
      this.pendingResult = null;
      this.ghostModel.root.visible = false;
      this.liftGuide = true;
      this.hud.toast(t('lift.goto'), 2600);
    }
  }

  /** after your run (or lap) is over: arrows on the snow lead you to the nearest lift station */
  private updateFinishLift() {
    if (this.mode === 'mp' && this.mp?.done) this.liftGuide = true;
    const on = this.liftGuide && this.state === 'skiing' && this.liftAllowed();
    if (!on) {
      if (this.liftTrail) this.liftTrail.mesh.visible = false;
      return;
    }
    let best: Lift | null = null;
    let bd = Infinity;
    for (const l of this.lifts) {
      const d = Math.hypot(l.loadZone.x - this.body.pos.x, l.loadZone.z - this.body.pos.z);
      if (d < bd) {
        bd = d;
        best = l;
      }
    }
    if (!best) return;
    if (!this.liftTrail) {
      this.liftTrail = new PingTrail('#1a7cff');
      this.scene.add(this.liftTrail.mesh);
    }
    this.liftTrail.mesh.visible = true;
    this.liftTarget.set(best.loadZone.x, 0, best.loadZone.z);
    this.liftTrail.update(this.renderPos, this.liftTarget, this.world.hf, this.simTime, 99);
    if (bd < 40 && this.body.speed > 12) this.hud.prompt(t('lift.slow'));
  }

  /** can you get on a lift right now? (online: not in the middle of a race; your run has to be over) */
  private liftAllowed(): boolean {
    if (this.countdown > 0) return false;
    if (this.mode === 'free' || this.mode === 'school' || this.mode === 'park' || this.mode === 'tt' || this.mode === 'daily') return true;
    if (this.mode === 'mp') return !!this.mp && (this.mp.done || this.mpKind === 'park' || this.mpKind === 'pack' || this.mpKind === 'teamtag');
    return false;
  }

  /** in the air near a lift line: land in a passing chair and ride up from there */
  private checkChairCatch() {
    const b = this.body;
    if (b.grounded || b.crashed || !this.liftAllowed()) return;
    const p = this.tmpSeat, q = this.tmpSeatQ;
    for (const l of this.lifts) {
      const [ax, az] = l.def.bottom, [bx, bz] = l.def.top;
      const dx = bx - ax, dz = bz - az;
      const tt = Math.max(0, Math.min(1, ((b.pos.x - ax) * dx + (b.pos.z - az) * dz) / (dx * dx + dz * dz)));
      if (Math.hypot(b.pos.x - (ax + dx * tt), b.pos.z - (az + dz * tt)) > 10) continue;
      for (let i = 0; i < l.chairCount; i++) {
        if (i === l.playerChair) continue;
        const s = l.chairS(i);
        // only chairs on the way up, away from the stations
        if (s < l.loadS + 12 || s > l.unloadS - 25) continue;
        l.chairTransform(i, p, q);
        if (Math.abs(p.x - b.pos.x) > 4 || Math.abs(p.z - b.pos.z) > 4) continue;
        for (let seat = 0; seat < l.def.seats; seat++) {
          l.seatTransform(i, seat, p, q);
          const dy = b.pos.y - p.y;
          if (Math.hypot(p.x - b.pos.x, p.z - b.pos.z) < 1.7 && dy > -2.3 && dy < 1.4) {
            this.catchChair(l, i, seat);
            return;
          }
        }
      }
    }
  }

  private catchChair(l: Lift, chair: number, seat: number) {
    this.hud.center(t('lift.caught'), '', 1600);
    this.audio.clunk();
    this.rig.bump = 1;
    if (this.mode === 'free' || this.mode === 'school') this.startBoarding(l);
    else this.enterLift(l);
    const bd = this.boarding;
    if (!bd) return;
    bd.chair = chair;
    bd.seat = seat;
    this.attachChair(bd);
  }

  private updateGhost() {
    const gm = this.ghostModel;
    if (!this.ghostFrames || !this.timer?.started || this.timer.finished || this.mode === 'free') {
      gm.root.visible = false;
      return;
    }
    const g = ghostAt(this.ghostFrames, this.runClock);
    if (!g) {
      gm.root.visible = false;
      return;
    }
    gm.root.visible = true;
    const n = this.world.hf.normal(g.x, g.z, new THREE.Vector3());
    gm.place(new THREE.Vector3(g.x, g.y, g.z), g.yaw, n as THREE.Vector3);
    gm.pose({ ...DEFAULT_POSE, crouch: 0.25 + g.tuck * 0.75, lean: g.lean });
  }

  private processEvents() {
    const b = this.body;
    for (const e of b.events) {
      if (e.type === 'land') {
        if (!e.wipeout) this.judgeJump(e.jump, false);
        if (e.airTime > 0.25) {
          this.audio.crunch(e.impact);
          const v = new THREE.Vector3(0, 1, 0);
          this.particles.emit(this.curPos, v, 3, 18 + e.impact * 3, 0.5, 0.9);
          if (e.hard) this.rig.addShake(0.5 + e.impact * 0.06);

        }
      } else if (e.type === 'crash') {
        this.audio.tumble();
        if (e.jump) this.judgeJump(e.jump, true);
        if (e.reason !== 'player' && !(this.mode === 'mp' && e.reason === 'wolf' && (this.mpKind === 'tag' || this.mpKind === 'pack'))) {
          this.hud.center(e.reason === 'wolf' ? t('wolf.caught') : t('hud.crash'), '', 1600);
        }
        this.dayStats.crashes++;
        this.lifetime.crashes++;
        this.rig.addShake(1);
        this.particles.emit(this.curPos, new THREE.Vector3(b.vel.x * 0.3, 2, b.vel.z * 0.3), 4, 40, 0.6, 1.2);
        this.tracks.break();
      } else if (e.type === 'bounce') {
        if (e.kind === 'gate') this.audio.gateClack();
        else {
          this.audio.bump();
          this.rig.addShake(0.15 + e.strength * 0.03);
        }
      } else if (e.type === 'getup') {
        this.hud.center(t('hud.getup'), '', 900);
      }
    }
    b.events.length = 0;
  }

  private handleCrash() {
    const b = this.body;
    if (!b.crashed) {
      this.crashHandled = false;
      return;
    }
    if (b.crashTime > 1.5 && (b.speed < 2.5 || b.crashTime > 4) && !this.crashHandled) {
      this.crashHandled = true;
      if (this.mode === 'mp') this.mp?.protect(2.5);
      const hf = this.world.hf;
      const near = this.curRoute >= 0;
      // free riding in the forest is fine: only rock faces and cliffs send you back
      const bad = hf.surfaceAt(b.pos.x, b.pos.z) === SURF_ROCK || hf.slopeDeg(b.pos.x, b.pos.z) > 38 || !hf.inside(b.pos.x, b.pos.z, 80);
      if (bad) {
        const c = this.checkpoint;
        b.place(c.x, c.z, c.yaw, this.env, 0);
        b.standUp(c.yaw);
        this.curPos.set(b.pos.x, b.pos.y, b.pos.z);
        this.prevPos.copy(this.curPos);
        this.hints.fill(-1);
        this.updateProjections(true);
        if (this.mode === 'free') this.freeTimerValid = false;
      } else if (near) {
        const r = this.world.routes[this.curRoute];
        const p = r.pointAt(this.proj[this.curRoute].s);
        b.standUp(Math.atan2(p.tx, p.tz));
      } else {
        b.standUp(b.crashYaw);
      }
    }
  }

  private placeModel(alpha: number) {
    this.renderPos.lerpVectors(this.prevPos, this.curPos, Math.min(1, alpha));
    const b = this.body;
    const n = this.world.hf.normal(this.renderPos.x, this.renderPos.z, new THREE.Vector3()) as THREE.Vector3;
    // during a wipeout keep the heading from the moment of the fall (no jitter as the slide slows)
    const yaw = b.crashed ? b.crashYaw : b.yaw;
    this.model.place(this.renderPos, yaw, n, b.crashed ? 0.9 : b.grounded ? 0.65 : 0.2);
    this.model.root.scale.setScalar(PLAYER_SCALE);
    this.airSmooth += ((b.grounded ? 0 : 1) - this.airSmooth) * 0.15;
    if (b.pushing > 0.1) this.pushPhase += 0.12;
    const p = this.pose;
    p.crouch = 0.22 + b.tuckAmt * 0.78;
    p.lean = b.lean;
    p.edge = b.edgeDeg;
    p.plow = b.braking * (1 - b.hockey);
    p.hockey = b.hockey;
    p.push = b.pushing;
    p.pushPhase = this.pushPhase;
    p.air = this.airSmooth;
    p.airPitch = b.grounded ? 0 : b.airPitch;
    p.tumble = b.crashed ? 1 : 0;
    p.tumbleT = b.crashTime;
    p.getUp = Math.max(0, b.gettingUp / 0.9);
    p.seated = 0;
    p.compress = b.compress;
    p.flip = b.grounded ? 0 : b.flipAngle + (b.flipActive ? b.balance * 0.45 : 0);
    p.grab = b.grounded ? 0 : b.grabbing;
    if (b.crashed && b.crashTime < 0.05) {
      p.tumbleSide = Math.random() < 0.5 ? -1 : 1;
      p.tumbleTurns = b.crashSpeed > 14 ? 1 : 0;
    }
    this.model.pose(p);
  }

  /** Jump judge: 0–3 stars for every real jump (red zero for a wipeout), plus trick points in the park */
  private judgeJump(j: JumpStats, wipeout: boolean) {
    if (j.airTime < 0.5 && !wipeout) return;
    if (j.airTime < 0.3) return;
    const spinDeg = Math.abs((j.spin * 180) / Math.PI);
    const spinName = spinDeg >= 150 ? `${Math.round(spinDeg / 180) * 180}` : '';
    const flipName = j.flips > 0 ? (j.flips > 1 ? `${j.flips}× ${t('trick.frontflip')}` : t('trick.frontflip'))
      : j.flips < 0 ? (j.flips < -1 ? `${-j.flips}× ${t('trick.backflip')}` : t('trick.backflip')) : '';
    const grabName = j.grab > 0.25 ? t('trick.grab') : '';
    const parts = [flipName, spinName, grabName].filter(Boolean);
    if (j.switchLanding) parts.push(t('trick.switch'));
    const trick = parts.join(' · ');
    if (wipeout) {
      this.hud.showStars(0, t('judge.wipeout'), trick);
      this.audio.splitChime(false);
      return;
    }
    const stars = jumpStars(j);
    const label = t(stars === 3 ? 'judge.3' : stars === 2 ? 'judge.2' : 'judge.1');
    let pts = 0;
    this.mp?.noteStars(stars);
    if (this.parkish() && !(this.mode === 'mp' && this.mp?.done)) {
      pts = trickPoints(j, stars);
      this.parkScore += pts;
    }
    this.hud.showStars(stars, label, trick, pts);
    this.audio.splitChime(stars >= 2);
  }

  private fxSkiing(dt: number) {
    const b = this.body;
    const pos = this.renderPos;
    if (b.grounded && !b.crashed && b.speed > 1) {
      this.tracks.add(pos, b.yaw, 0.08 + b.skid * 0.22 + b.hockey * 0.3, 0.55 + b.skid * 0.45);
    } else this.tracks.break();
    const sp = SURFACE_PROPS[b.surface];
    // spray from skids / hockey stops
    const spray = b.grounded && !b.crashed ? b.skid * Math.min(1, b.speed / 15) : 0;
    if (spray > 0.25 && b.speed > 4) {
      const side = b.lean >= 0 ? 1 : -1;
      const rx = Math.cos(b.yaw) * side;
      const rz = -Math.sin(b.yaw) * side;
      const v = new THREE.Vector3(b.vel.x * 0.35 + rx * 3, 1.6, b.vel.z * 0.35 + rz * 3);
      this.particles.emit(pos, v, 2, spray * 60 * dt * (sp.hardness < 0.3 ? 1.6 : 1), 0.35, 0.7);
    }
    // powder plume
    if (b.grounded && b.surface === SURF_POWDER && b.speed > 5 && this.simTime - this.lastSurfaceSpray > 0.03) {
      this.lastSurfaceSpray = this.simTime;
      this.particles.emit(pos, new THREE.Vector3(b.vel.x * 0.2, 1.2, b.vel.z * 0.2), 1.5, 2, 0.45, 0.9);
    }
    const kmh = b.speed * 3.6;
    this.streaks.amount = this.settings.reduceMotion
      ? 0
      : Math.max(b.tuckAmt * THREE.MathUtils.smoothstep(kmh, 55, 100), this.boostSmooth * THREE.MathUtils.smoothstep(kmh, 15, 50));
    // boost: snow rooster-tail off the ski tails
    if (this.boostSmooth > 0.3 && b.grounded && b.speed > 3) {
      const back = new THREE.Vector3(-b.vel.x * 0.12, 2.2, -b.vel.z * 0.12);
      this.particles.emit(pos, back, 1.8, 90 * dt * this.boostSmooth, 0.4, 0.8);
    }
    this.streaks.update(dt, b.speed);
  }

  private updatePrompts() {
    const b = this.body;
    if (b.crashed) return this.hud.prompt(null);
    if (!b.grounded && b.airTime > 0.45 && b.airPitch > 0.32) return this.hud.prompt(t('hud.leanfwd'), keyLabel(this.input.bindings.push[0]));
    if (this.curRoute < 0 && (this.mode === 'tt' || this.mode === 'daily' || (this.mode === 'mp' && this.mpKind !== 'park' && !this.mp?.done)) && !this.wildlife.chasing) {
      return this.hud.prompt(t('hud.offcourse'), keyLabel(this.input.bindings.respawn[0]));
    }
    // loading zone hint near the bottom stations
    if (this.mode === 'free' || this.mode === 'school') {
      for (const l of this.lifts) {
        const d = Math.hypot(b.pos.x - l.loadZone.x, b.pos.z - l.loadZone.z);
        if (d < 70) {
          if (this.mode === 'free' && this.clock >= DAY.liftsClose) return this.hud.prompt(t('lift.closed'));
          return this.hud.prompt(t('lift.zone'));
        }
      }
    }
    this.hud.prompt(null);
  }

  private checkLiftZones() {
    const b = this.body;
    this.checkChairCatch();
    if (this.state !== 'skiing') return;
    if (this.mode !== 'free' && this.mode !== 'school') {
      // every other mode: ski into the station (not too fast) and wait for your chair
      if (b.crashed || !b.grounded || !this.liftAllowed()) return;
      for (const l of this.lifts) {
        const d = Math.hypot(b.pos.x - l.loadZone.x, b.pos.z - l.loadZone.z);
        if (d < l.loadZone.r + 2 && b.speed < 12) {
          this.enterLift(l);
          return;
        }
      }
      return;
    }
    if (b.crashed || !b.grounded) return;
    for (const l of this.lifts) {
      const d = Math.hypot(b.pos.x - l.loadZone.x, b.pos.z - l.loadZone.z);
      if (d < l.loadZone.r && b.speed < 9) {
        if (this.mode === 'free' && this.clock >= DAY.liftsClose) {
          if (!this.closedToastShown) {
            this.closedToastShown = true;
            this.hud.toast(t('lift.closed'), 3500);
          }
          if (l === this.lifts[0]) this.endDay();
          return;
        }
        if (this.mode === 'school' && this.school) {
          if (l !== this.lifts[0]) continue;
          this.completeSchool();
        }
        this.startBoarding(l);
        return;
      }
    }
  }

  // ======================================================== free ride day
  private clockText(m = this.clock) {
    const hh = Math.floor(m / 60);
    const mm = Math.floor(m % 60);
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  private advanceClock(dtReal: number) {
    this.clock += (dtReal * this.settings.dayPace) / 60;
  }

  private updateFreeRide() {
    if (this.mode !== 'free' || this.dayEnding) return;
    if (this.clock >= DAY.liftsClose && !this.lastRunAnnounced) {
      this.lastRunAnnounced = true;
      this.hud.center(t('hud.lastrun'), t('lift.closed'), 3500);
      this.audio.bell();
    }
    if (this.clock >= DAY.liftsClose) {
      const b = this.body;
      const bottom = this.lifts[0].bottom;
      const nearBottom = Math.hypot(b.pos.x - bottom.x, b.pos.z - bottom.z) < 70;
      const finished = this.timer?.finished && this.freeTimerValid;
      if ((nearBottom && b.speed < 6) || finished) this.endDay();
    }
    if (this.clock >= DAY.hardEnd) this.endDay();
  }

  endDay() {
    if (this.dayEnding) return;
    this.dayEnding = true;
    this.saveProfile();
    if (this.vertSinceLift > 80) {
      this.dayStats.runs++;
      this.vertSinceLift = 0;
    }
    this.lifetime.days++;
    this.saveLifetime();
    this.paused = false;
    this.menus.close();
    setTimeout(() => {
      this.state = 'summary';
      this.hud.clearTransient();
      this.hud.showSkiing(false);
      this.hud.setClock(null);
      this.liftHud.show(false);
      this.menus.summary(this.dayStats, () => this.startFreeRide(true), () => this.goTitle());
    }, this.state === 'skiing' ? 1200 : 0);
  }

  private saveLifetime() {
    store.saveStats(this.lifetime);
  }

  private saveProfile() {
    if (this.profile.length > 15) store.saveLastProfile(this.profile);
  }

  // ======================================================== ski school
  private renderSchoolCard() {
    if (!this.school) return;
    const s = this.school;
    const step = s.done.indexOf(false);
    this.schoolCard?.remove();
    if (step < 0) return;
    const key = SCHOOL_STEPS[step];
    const b = this.input.bindings;
    const txt = t('school.' + key, {
      left: keyLabel(b.left[0]), right: keyLabel(b.right[0]), tuck: keyLabel(b.tuck[0]),
      jump: keyLabel(b.jump[0]), brake: keyLabel(b.brake[0]), push: keyLabel(b.push[0]),
    });
    this.schoolCard = h('div', { class: 'school-card glass' },
      h('div', { class: 'step' }, `${step + 1}/${SCHOOL_STEPS.length}`),
      h('div', null, h('div', { class: 'txt' }, txt),
        h('div', { class: 'school-dots' }, s.done.map((d, i) => h('i', { class: d || i === step ? 'on' : '' })))),
      h('button', { class: 'btn', onclick: () => this.skipSchool() }, t('school.skip')));
    this.hud.el.appendChild(this.schoolCard);
  }

  private endSchoolUi() {
    this.schoolCard?.remove();
    this.schoolCard = null;
  }

  private skipSchool() {
    const f = store.flags();
    f.schoolDone = true;
    store.saveFlags(f);
    this.endSchoolUi();
    this.startFreeRide(true);
  }

  private completeSchool() {
    const f = store.flags();
    f.schoolDone = true;
    store.saveFlags(f);
    this.school = null;
    this.endSchoolUi();
    this.mode = 'free';
    this.hud.center(t('school.done'), '', 2600);
  }

  private updateSchool(dt: number) {
    const s = this.school;
    if (this.mode !== 'school' || !s) return;
    const b = this.body;
    const inp = this.input;
    const step = s.done.indexOf(false);
    const mark = (i: number) => {
      if (s.done[i]) return;
      s.done[i] = true;
      this.audio.splitChime(true);
      this.hud.toast(t('school.good'));
      this.renderSchoolCard();
    };
    if (b.speed > 3 && b.grounded) {
      if (inp.steer() < -0.3) s.left += dt;
      if (inp.steer() > 0.3) s.right += dt;
      if (b.tuckAmt > 0.8) s.tuck += dt;
    }
    if (s.left > 0.5 && s.right > 0.5) mark(0);
    if (s.tuck > 1.2) mark(1);
    if (!b.grounded && b.airTime > 0.3) mark(2);
    if (b.speed > 4) s.wasFast = true;
    if (s.wasFast && inp.held('brake') && b.speed < 0.6) mark(3);
    if (inp.pressed('push') && b.speed < 7) s.pushes++;
    if (s.pushes >= 3) mark(4);
    void step;
  }

  // ======================================================== online chairlift laps
  /** the lifts from the bottom of the run back to its start: the nearest lift, then a second one if it gets us closer */
  private mpLiftChain(fromX: number, fromZ: number, toX: number, toZ: number, first?: Lift): Lift[] {
    const chain: Lift[] = first ? [first] : [];
    let x = first ? first.top.x : fromX, z = first ? first.top.z : fromZ;
    for (let k = first ? 1 : 0; k < 2; k++) {
      let best: Lift | null = null;
      let bd = k === 0 ? 420 : 260;
      for (const l of this.lifts) {
        if (chain.includes(l)) continue;
        const d = Math.hypot(l.loadZone.x - x, l.loadZone.z - z);
        if (d < bd) {
          bd = d;
          best = l;
        }
      }
      if (!best) break;
      // a second lift only if its top is nearer the start than where we already are
      if (k > 0 && Math.hypot(best.top.x - toX, best.top.z - toZ) > Math.hypot(x - toX, z - toZ) - 40) break;
      chain.push(best);
      x = best.top.x;
      z = best.top.z;
    }
    return chain;
  }

  /** where an online lap starts (the start line, or the top of the park) */
  private mpLapStart(park: boolean): { x: number; z: number } {
    if (park) {
      const p = this.routeById('park').pointAt(8);
      return { x: p.x, z: p.z };
    }
    const r = this.timedRoute!;
    const p = r.pointAt(((this.mode === 'mp' ? this.mpTiming?.startS : this.timer?.course.startS) ?? 0) + 2);
    return { x: p.x, z: p.z };
  }

  /** the lift path from the bottom of the run to its start, for bots riding up (f: 0..1) */
  mpLiftPath(park: boolean, route: Route, startS: number, endS: number): ((f: number, out: THREE.Vector3) => number) | null {
    const e = route.pointAt(endS);
    const st = park ? this.routeById('park').pointAt(8) : route.pointAt(startS + 2);
    const chain = this.mpLiftChain(e.x, e.z, st.x, st.z);
    if (!chain.length) return null;
    const lens = chain.map((l) => l.unloadS - l.loadS);
    const total = lens.reduce((a, b) => a + b, 0);
    return (f: number, out: THREE.Vector3) => {
      let d = Math.max(0, Math.min(1, f)) * total;
      for (let i = 0; i < chain.length; i++) {
        if (d <= lens[i] || i === chain.length - 1) return chain[i].seatAtS(chain[i].loadS + Math.min(d, lens[i]), 0, out);
        d -= lens[i];
      }
      return 0;
    };
  }

  /** you skied into a lift station (or jumped into a chair): ride it, and the next one if the run starts higher */
  private enterLift(first: Lift) {
    this.liftAt = -1;
    this.liftGuide = false;
    const park = this.parkish();
    const st = this.mpLapStart(park);
    const chain = this.mpLiftChain(this.body.pos.x, this.body.pos.z, st.x, st.z, first);
    let total = 0;
    for (const l of chain) total += l.rideTotal() + 4;
    // the real lifts take minutes: here they run fast enough that a ride takes about half a minute
    const base = Math.max(1, total / MP_LIFT_SECONDS);
    this.mpLift = { chain, i: 0, base, fast: false, route: this.timedRoute, park };
    this.mpBoard(first, true);
    this.hud.toast(t('mp.lift.ride'), 2600);
  }

  private mpBoard(l: Lift, glide: boolean) {
    const ml = this.mpLift!;
    if (!glide) {
      const z = l.loadZone;
      this.curPos.set(z.x, this.world.hf.height(z.x, z.z), z.z);
      this.body.yaw = l.yawUp;
    }
    const tm = this.mpTiming;
    this.startBoarding(l);
    // startBoarding forgets the run: online we keep it for the next lap
    this.timedRoute = ml.route;
    this.mpTiming = tm;
    // waiting for the chair runs in real time; the ride itself is fast
    this.liftMult = ml.fast ? 2 : 1;
    this.body.vel.x = 0;
    this.body.vel.y = 0;
    this.body.vel.z = 0;
  }

  private toggleMpLiftSpeed() {
    const ml = this.mpLift;
    if (!ml) return;
    ml.fast = !ml.fast;
    this.liftMult = (this.state === 'boarding' ? 1 : ml.base) * (ml.fast ? 2 : 1);
    this.hud.toast(ml.fast ? t('mp.lift.fast') : t('mp.lift.normal'), 1400);
  }

  /** off this lift: onto the next one, or back on the snow at the start of the run */
  private mpLiftNext() {
    const ml = this.mpLift!;
    ml.i++;
    if (ml.i < ml.chain.length) {
      this.fade(t('mp.lift.transfer'), () => {
        if (this.mpLift !== ml || this.mode !== 'mp') return;
        this.mpBoard(ml.chain[ml.i], false);
      });
      return;
    }
    this.mpLift = null;
    this.liftHud.show(false);
    this.liftMult = 1;
    this.timedRoute = ml.route;
    this.state = 'skiing';
    // solo: the next attempt starts at the gate
    if (this.mode === 'tt' || this.mode === 'daily') {
      this.retry();
      return;
    }
    if (ml.park) {
      this.spawnParkTop();
      this.mp?.protect(3);
    } else this.mpLoopTop();
    this.hud.toast(t('lift.arrive'));
  }

  /** online: on the chairlift (or getting on) right now */
  get riding() {
    return this.state === 'lift' || this.state === 'boarding';
  }

  // ======================================================== lifts
  private canGetOff() {
    return (this.state === 'lift' || this.state === 'boarding') && this.currentLift() === this.lifts[0] && this.mode === 'free';
  }

  private currentLift(): Lift | null {
    return this.ride?.lift ?? this.boarding?.lift ?? null;
  }

  private toggleGetOff() {
    if (!this.canGetOff()) return;
    this.continueUp = !this.continueUp;
    this.hud.toast(this.continueUp ? t('lift.continue', { top: this.placeName('pomedes') }) : t('lift.willgetoff', { mid: this.placeName('duca') }));
    this.board.refreshDim();
  }

  private cycleLiftSpeed() {
    if (this.state !== 'lift' && this.state !== 'boarding') return;
    if (this.mpLift) {
      this.toggleMpLiftSpeed();
      return;
    }
    this.liftMult = nextLiftSpeed(this.liftMult);
    this.hud.toast(t('toast.speed', { x: this.liftMult }));
  }

  private startBoarding(l: Lift) {
    if (this.vertSinceLift > 80) {
      this.dayStats.runs++;
      if (this.mode === 'free' && !this.freeTimerValid) this.lifetime.runs++;
      this.vertSinceLift = 0;
    }
    this.saveProfile();
    this.saveLifetime();
    this.state = 'boarding';
    this.body.boostTime = 0;
    this.boostSmooth = 0;
    this.rig.boost = 0;
    this.tracks.break();
    this.hud.clearTransient();
    this.hud.showSkiing(false);
    this.hud.setTimer(null);
    this.timer = null;
    this.freeTimerValid = false;
    this.timedRoute = null;
    this.streaks.amount = 0;
    this.streaks.update(0, 0);
    const seat = l.def.seats - 1;
    const to = new THREE.Vector3();
    const yaw = l.seatAtS(l.loadS, seat, to);
    to.y = this.world.hf.height(to.x, to.z);
    this.boarding = { lift: l, phase: 'glide', t: 0, from: this.curPos.clone(), to, yaw, chair: -1, seat };
    if (l === this.lifts[0]) this.continueUp = true;
    this.liftHud.show(true);
    this.setLiftHudStatic(l);
    this.board.refreshDim();
    if (this.settings.autoSkipLifts) this.skipLift();
  }

  private setLiftHudStatic(l: Lift) {
    this.liftHud.midName = this.placeName('duca');
    const name = (id: string) => t(LANDMARKS.find((x) => x.id === id)!.nameKey).replace(/^Rifugio |^Schronisko /, '');
    this.liftHud.setLift(t(l.def.nameKey), t(l.def.typeKey), [
      { label: name(l.def.bottomStation), f: 0 },
      { label: name(l.def.topStation), f: 1 },
    ]);
  }

  private updateBoarding(dt: number) {
    if (!this.boarding) return;
    const bd = this.boarding;
    const l = bd.lift;
    const mult = this.liftMult;
    for (const lift of this.lifts) lift.update(dt * (lift === l ? mult : 1));
    this.ai.update(dt, this.rig.camera.position);
    if (this.mode === 'free' || this.mode === 'school') this.clock += (dt * mult * this.settings.dayPace) / 60;
    bd.t += dt * mult;
    if (bd.phase === 'glide') {
      const k = Math.min(1, bd.t / 2.2);
      const e = k * k * (3 - 2 * k);
      this.curPos.lerpVectors(bd.from, bd.to, e);
      this.curPos.y = this.world.hf.height(this.curPos.x, this.curPos.z);
      let dy = bd.yaw - this.body.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      this.body.yaw += dy * Math.min(1, dt * 4);
      if (k >= 1) {
        bd.phase = 'wait';
        bd.chair = l.nextChair(1.2).index;
      }
      this.hud.prompt(t('lift.boarding'));
    } else {
      const ph = ((l.chairPhase(bd.chair) % l.period) + l.period) % l.period;
      const tl = l.timeAt(l.loadS);
      const wait = tl - ph;
      this.hud.prompt(l.def.type === 'fixed' && wait < 4 ? t('lift.boardMoving') : t('lift.boarding'));
      if (wait <= 0 && wait > -l.period / 2) {
        this.attachChair(bd);
        return;
      }
    }
    this.body.pos.x = this.curPos.x;
    this.body.pos.y = this.curPos.y;
    this.body.pos.z = this.curPos.z;
    this.prevPos.copy(this.curPos);
    this.renderPos.copy(this.curPos);
    const n = this.world.hf.normal(this.curPos.x, this.curPos.z, new THREE.Vector3()) as THREE.Vector3;
    this.model.place(this.curPos, this.body.yaw, n);
    this.model.root.scale.setScalar(1);
    this.model.pose({ ...DEFAULT_POSE, crouch: 0.15 });
    this.rig.orbit(dt, this.curPos, this.body.yaw, 7.5, 2.8);
    this.updateLiftHud(l, 0, bd.phase === 'wait' ? Math.max(0, l.timeAt(l.loadS) - (((l.chairPhase(bd.chair) % l.period) + l.period) % l.period)) + l.rideTotal() : l.rideTotal() + 3);
  }

  private attachChair(bd: Boarding) {
    const l = bd.lift;
    this.boarding = null;
    this.ride = { lift: l, chair: bd.chair, seat: bd.seat, lastS: l.chairS(bd.chair), lastClunk: 0 };
    l.playerChair = bd.chair;
    this.state = 'lift';
    if (this.mpLift) this.liftMult = this.mpLift.base * (this.mpLift.fast ? 2 : 1);
    this.hud.prompt(null);
    this.rig.liftCam = 'chair';
    this.rig.lookYaw = 0;
    this.rig.lookPitch = 0;
    if (l.def.type === 'fixed') {
      this.audio.clunk();
      this.rig.bump = 1;
    } else this.audio.bump();
  }

  private updateLift(dt: number) {
    // between two chairs (the fade to the next lift) there is nothing to ride
    if (!this.ride) {
      for (const lift of this.lifts) lift.update(dt);
      return;
    }
    const ride = this.ride;
    const l = ride.lift;
    const mult = this.liftMult;
    const dl = dt * mult;
    for (const lift of this.lifts) lift.update(dl);
    this.ai.update(dl, this.rig.camera.position);
    if (this.mode === 'free' || this.mode === 'school') this.clock += (dl * this.settings.dayPace) / 60;
    this.dayStats.liftTime += dl;
    this.lifetime.liftTime += dl;
    // seat
    const pos = new THREE.Vector3();
    const q = new THREE.Quaternion();
    l.seatTransform(ride.chair, ride.seat, pos, q);
    const e = new THREE.Euler().setFromQuaternion(q, 'YXZ');
    this.model.root.position.copy(pos);
    this.model.root.scale.setScalar(1);
    this.model.root.quaternion.copy(q);
    this.model.pose({ ...DEFAULT_POSE, seated: 1 });
    if (this.mpLift && dt > 0) {
      // online: other players see us moving up the line
      this.body.vel.x = (pos.x - this.body.pos.x) / dt;
      this.body.vel.y = (pos.y - this.body.pos.y) / dt;
      this.body.vel.z = (pos.z - this.body.pos.z) / dt;
      this.body.yaw = e.y;
    }
    this.curPos.copy(pos);
    this.renderPos.copy(pos);
    this.body.pos.x = pos.x;
    this.body.pos.y = pos.y;
    this.body.pos.z = pos.z;
    // tower bumps
    const s = l.chairS(ride.chair);
    for (const ts of l.towerS) {
      if (ride.lastS < ts && s >= ts) {
        this.rig.bump = 1;
        if (this.simTime - ride.lastClunk > 0.25) {
          ride.lastClunk = this.simTime;
          this.audio.clunk();
        }
      }
    }
    ride.lastS = s;
    this.rig.lift(dt, pos, e.y, l.u, this.input.dragX + this.input.padLookX * 12, this.input.dragY + this.input.padLookY * 12);
    const remaining = l.remaining(ride.chair);
    const total = l.rideTotal();
    const extra = l === this.lifts[0] && this.continueUp && this.mode === 'free' ? 90 + this.lifts[1].rideTotal() + this.lifts[1].interval / 2 : 0;
    this.updateLiftHud(l, 1 - remaining / total, remaining + extra);
    if (remaining <= 0.01) this.arrive();
  }

  private updateLiftHud(l: Lift, progress: number, etaLiftSeconds: number) {
    const b = this.input.bindings;
    this.hud.setClock(this.mode === 'free' || this.mode === 'school' ? this.clockText() : null, DAY.liftsClose - this.clock < 30);
    const ml = this.mpLift;
    if (ml) {
      // the rest of the chain counts too
      let more = 0;
      for (let i = ml.i + 1; i < ml.chain.length; i++) more += ml.chain[i].rideTotal() + ml.chain[i].interval / 2 + 4;
      etaLiftSeconds += more;
    }
    this.liftHud.update(progress, etaLiftSeconds / (ml && this.state === 'boarding' ? ml.base * (ml.fast ? 2 : 1) : this.liftMult), ml ? (ml.fast ? 2 : 1) : this.liftMult, this.mode === 'free' || this.mode === 'school' ? `🕒 ${this.clockText()}` : '', this.canGetOff(), !this.continueUp,
      { skip: keyLabel(b.skip[0]), speed: ml ? 'D D' : keyLabel(b.liftSpeed[0]), off: keyLabel(b.getOff[0]) }, !ml);
    void l;
  }

  private arrive() {
    const ride = this.ride!;
    const l = ride.lift;
    l.playerChair = -1;
    this.ride = null;
    this.audio.bell();
    if (this.mpLift) {
      this.mpLiftNext();
      return;
    }
    const goOn = l === this.lifts[0] && this.continueUp && (this.mode === 'free');
    if (goOn) {
      if (this.clock >= DAY.liftsClose) {
        this.hud.toast(t('lift.closed'), 3500);
        this.unloadAt(l, false);
        return;
      }
      this.transfer();
      return;
    }
    this.unloadAt(l, false);
  }

  private transfer() {
    this.fade(t('lift.transfer', { top: this.placeName('pomedes') }), () => {
      this.clock += (90 * this.settings.dayPace) / 60;
      const l2 = this.lifts[1];
      const z = l2.loadZone;
      this.curPos.set(z.x, this.world.hf.height(z.x, z.z), z.z);
      this.body.yaw = l2.yawUp;
      this.startBoarding(l2);
    });
  }

  /** place the skier at the unload ramp of a lift and hand over to skiing */
  private unloadAt(l: Lift, quiet: boolean) {
    const p = l.pointAt(l.unloadS);
    const ux = l.u.x, uz = l.u.y;
    // step off the chair to the outside of the line, just before the bullwheel
    const x = p.x - ux * 3 + l.right.x * 3.5, z = p.z - uz * 3 + l.right.y * 3.5;
    // head toward the natural next run
    let target: [number, number];
    if (l === this.lifts[1]) {
      const r = this.world.routes[0].pointAt(4);
      target = [r.x, r.z];
    } else {
      const r = this.routeById('red').pointAt(10);
      target = [r.x, r.z];
    }
    const yaw = Math.atan2(target[0] - x, target[1] - z);
    this.state = 'skiing';
    this.liftHud.show(false);
    this.liftMult = 1;
    this.spawn(x, z, yaw, 5);
    this.setCheckpoint(x, z, yaw, -1, 0);
    this.lastCheckpointS.fill(-1);
    if (!quiet) this.hud.toast(t('lift.arrive'));
    this.vertSinceLift = 0;
  }

  skipLift() {
    if ((this.state !== 'lift' && this.state !== 'boarding') || this.skipping || this.mpLift) return;
    const l = this.currentLift()!;
    let remaining: number;
    if (this.ride) remaining = l.remaining(this.ride.chair);
    else remaining = l.interval / 2 + l.rideTotal();
    const chain = l === this.lifts[0] && this.continueUp && this.mode === 'free' && this.clock < DAY.liftsClose;
    if (chain) remaining += 90 + this.lifts[1].interval / 2 + this.lifts[1].rideTotal();
    this.skipping = true;
    this.audio.whoosh();
    this.fade('', () => {
      this.skipping = false;
      if (this.mode === 'free' || this.mode === 'school') this.clock += clockMinutesFor(remaining, this.settings.dayPace);
      for (const lift of this.lifts) lift.update(remaining);
      this.dayStats.liftTime += remaining;
      this.lifetime.liftTime += remaining;
      if (this.ride) this.ride.lift.playerChair = -1;
      this.ride = null;
      this.boarding = null;
      const dest = chain ? this.lifts[1] : l;
      this.audio.bell();
      this.unloadAt(dest, false);
    });
  }

  private fade(text: string, mid: () => void) {
    this.veilText.textContent = text;
    this.veil.classList.add('on');
    setTimeout(() => {
      mid();
      setTimeout(() => this.veil.classList.remove('on'), 250);
    }, 480);
  }

  // ======================================================== overlays
  pause() {
    if (this.state === 'title' || this.state === 'summary' || this.state === 'results') return;
    if (this.mode === 'mp') {
      this.paused = true;
      this.hud.clearCenter();
      this.menus.pause({
        resume: () => this.resume(),
        restart: null,
        map: null,
        settings: () => this.menus.settings(() => this.pause()),
        endDay: null,
        giveUp: this.mp?.done ? null : () => { this.resume(); this.mp?.giveUp(); },
        quit: () => this.mp?.leave(),
        online: true,
      });
      return;
    }
    this.paused = true;
    this.audio.setPaused(true);
    this.hud.clearCenter();
    this.menus.pause({
      resume: () => this.resume(),
      restart: this.state === 'skiing' ? () => { this.resume(); this.restartRun(); } : null,
      map: () => { this.resume(); this.openMap(); },
      settings: () => this.menus.settings(() => this.pause()),
      endDay: this.mode === 'free' ? () => this.endDay() : null,
      quit: () => this.goTitle(),
    });
  }

  resume() {
    this.paused = false;
    this.menus.close();
    this.audio.setPaused(false);
    this.last = performance.now();
  }

  private openMap() {
    this.mapOpen = true;
    this.audio.setPaused(true);
    this.menus.mapOverlay(this.body.pos.x, this.body.pos.z, this.body.yaw, () => this.closeMap());
  }

  private closeMap() {
    this.mapOpen = false;
    this.menus.close();
    this.audio.setPaused(false);
    this.last = performance.now();
  }

  private enterPhoto() {
    this.photo = true;
    this.audio.setPaused(true);
    const cam = this.rig.camera;
    this.photoCam.pos.copy(cam.position);
    const e = new THREE.Euler().setFromQuaternion(cam.quaternion, 'YXZ');
    this.photoCam.yaw = e.y;
    this.photoCam.pitch = e.x;
    this.photoState.minutes = this.clock;
    this.photoState.weather = this.weather;
    this.hud.el.classList.add('hidden');
    this.liftHud.el.classList.add('hidden');
    this.liftHud.badge.classList.add('hidden');
    this.menus.photo(this.photoState, {
      time: (m) => { this.photoState.minutes = m; this.day.setTime(m); this.props.setWindowGlow(this.windowGlow(m)); },
      focus: (f) => { this.photoState.focus = f; },
      aperture: (a) => { this.photoState.aperture = a; },
      weather: (w) => { this.day.setWeather(w); this.day.setTime(this.photoState.minutes); this.applyWeatherFx(); },
      save: () => this.savePhoto(),
      exit: () => this.exitPhoto(),
    });
  }

  private exitPhoto() {
    this.photo = false;
    this.input.exitPointerLock();
    this.menus.close();
    this.audio.setPaused(false);
    this.hud.el.classList.remove('hidden');
    if (this.state === 'lift' || this.state === 'boarding') this.liftHud.el.classList.remove('hidden');
    this.day.setWeather(this.weather);
    this.day.setTime(this.clock);
    this.applyWeatherFx();
    this.last = performance.now();
  }

  private updatePhoto(dt: number) {
    const inp = this.input;
    const c = this.photoCam;
    c.yaw -= (inp.dragX + inp.padLookX * 10) * 0.003;
    c.pitch = THREE.MathUtils.clamp(c.pitch - (inp.dragY + inp.padLookY * 10) * 0.003, -1.4, 1.4);
    const speed = (inp.held('tuck') ? 60 : 12) * dt;
    const fwd = new THREE.Vector3(-Math.sin(c.yaw) * Math.cos(c.pitch), Math.sin(c.pitch), -Math.cos(c.yaw) * Math.cos(c.pitch));
    const right = new THREE.Vector3(Math.cos(c.yaw), 0, -Math.sin(c.yaw));
    const mv = new THREE.Vector3();
    if (inp.held('push')) mv.add(fwd);
    if (inp.held('brake')) mv.sub(fwd);
    if (inp.held('right')) mv.add(right);
    if (inp.held('left')) mv.sub(right);
    if (Math.abs(inp.padStickX) > 0 || Math.abs(inp.padStickY) > 0) mv.addScaledVector(right, inp.padStickX).addScaledVector(fwd, -inp.padStickY);
    if (inp.held('photoUp')) mv.y += 1;
    if (inp.held('photoDown')) mv.y -= 1;
    c.pos.addScaledVector(mv, speed);
    const g = this.world.hf.height(c.pos.x, c.pos.z);
    if (c.pos.y < g + 0.5) c.pos.y = g + 0.5;
    this.rig.set(c.pos, c.pos.clone().add(fwd));
  }

  private savePhoto() {
    this.render(true);
    this.renderer.domElement.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `schuss-cortina-${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      this.hud.toast(t('photo.saved'));
    }, 'image/png');
  }

  // ======================================================== world visuals + render
  private windowGlow(m: number) {
    return THREE.MathUtils.smoothstep(m, 15.8 * 60, 17.2 * 60);
  }

  private updateWorldVisuals(dt: number, frozen: boolean) {
    const cam = this.rig.camera.position;
    if (!this.photo && this.state !== 'title') {
      this.day.setTime(this.clock);
      this.props.setWindowGlow(this.windowGlow(this.clock));
    }
    this.day.follow(this.state === 'title' ? this.rig.camera.position.clone().add(new THREE.Vector3(0, -40, 0)) : this.renderPos);
    this.terrain.update(cam, 3);
    this.forest.update(cam);
    if (!frozen) {
      this.particles.update(dt);
      terrainUniforms.uTime.value += dt;
    }
    this.particles.setColor(this.day.hemi.groundColor.clone().lerp(new THREE.Color(1, 1, 1), 0.6));
    // unlit track ribbons follow the scene brightness
    ((this.tracks.mesh.material as THREE.ShaderMaterial).uniforms.uColor.value as THREE.Color)
      .copy(this.day.fog.color).multiplyScalar(this.day.weather.snowfall ? 0.78 : 0.62);
    this.snow.update(frozen ? 0 : dt, cam, new THREE.Vector3(2, 0, 1), this.simTime);
    // valley fog: thicker scene fog when the camera is inside the bank
    this.fogBank.update(this.simTime, this.day.sun.color);
    if (this.day.weather.valleyFog > 0) {
      const inside = 1 - THREE.MathUtils.smoothstep(cam.y - altShift(), 1640, 1780);
      this.day.fog.density = this.day.weather.fogDensity + inside * 0.012;
    }
    if (this.state !== 'skiing') this.streaks.amount = 0;
    this.streaks.update(dt, this.body.speed);

    // audio
    const b = this.body;
    let rif = 0;
    for (const lm of LANDMARKS) {
      const d = Math.hypot(cam.x - lm.pos[0], cam.z - lm.pos[1]);
      rif = Math.max(rif, 1 - THREE.MathUtils.smoothstep(d, 40, 160));
    }
    const fin = this.props.finishPos;
    const crowd = this.state === 'skiing' ? 1 - THREE.MathUtils.smoothstep(Math.hypot(cam.x - fin.x, cam.z - fin.z), 30, 220) : 0;
    const forest = this.state === 'title' ? 0.3 : 1 - THREE.MathUtils.smoothstep(cam.y, RESORT.terrain.treeline - 200, RESORT.terrain.treeline);
    this.audio.update(dt, {
      speed: b.speed,
      skid: b.skid + b.hockey,
      hardness: SURFACE_PROPS[b.surface]?.hardness ?? 0.5,
      powder: b.surface === SURF_POWDER,
      airborne: !b.grounded,
      skiing: this.state === 'skiing' && !frozen && this.countdown <= 0,
      onLift: this.state === 'lift' && !frozen,
      forest,
      rifugio: rif,
      crowd,
    });

    if (this.debug) {
      const r = this.curRoute >= 0 ? this.world.routes[this.curRoute] : null;
      this.debugEl.textContent =
        `fps        ${this.fps.toFixed(0)}\n` +
        `speed      ${(b.speed * 3.6).toFixed(1)} km/h\n` +
        `slope      ${b.slopeDeg.toFixed(1)}°\n` +
        `edge       ${b.edgeDeg.toFixed(1)}°\n` +
        `surface    ${SURFACE_NAMES[b.surface] ?? '?'}\n` +
        `grip       ${b.grip.toFixed(2)}\n` +
        `skid       ${b.skid.toFixed(2)}\n` +
        `air        ${b.grounded ? '-' : b.airTime.toFixed(2) + ' s'}\n` +
        `alt        ${b.pos.y.toFixed(0)} m\n` +
        `pos        ${b.pos.x.toFixed(0)}, ${b.pos.z.toFixed(0)}\n` +
        `route      ${r ? r.def.id + ' s=' + this.proj[this.curRoute].s.toFixed(0) + ' d=' + this.proj[this.curRoute].d.toFixed(1) : '-'}\n` +
        `state      ${this.state}/${this.mode}\n` +
        `quality    ${this.settings.quality}\n` +
        `draws      ${this.renderer.info.render.calls}  tris ${(this.renderer.info.render.triangles / 1000).toFixed(0)}k`;
    }
  }

  private ensureComposer() {
    if (this.composer) return;
    const r = this.renderer;
    const c = new EffectComposer(r);
    c.addPass(new RenderPass(this.scene, this.rig.camera));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.28, 0.45, 3.2);
    c.addPass(this.bloom);
    this.bokeh = new BokehPass(this.scene, this.rig.camera, { focus: 20, aperture: 0.0002, maxblur: 0.012 });
    c.addPass(this.bokeh);
    c.addPass(new OutputPass());
    c.setPixelRatio(r.getPixelRatio());
    c.setSize(window.innerWidth, window.innerHeight);
    this.composer = c;
  }

  private render(force = false) {
    void force;
    const dof = this.photo && this.photoState.aperture > 0;
    if (this.useBloom || dof) {
      this.ensureComposer();
      this.bloom!.enabled = this.useBloom;
      this.bokeh!.enabled = dof;
      if (dof) {
        const u = this.bokeh!.uniforms as unknown as Record<string, { value: number }>;
        u.focus.value = this.photoState.focus;
        u.aperture.value = this.photoState.aperture * 0.00004;
        u.maxblur.value = 0.014;
      }
      this.composer!.render();
    } else {
      this.renderer.render(this.scene, this.rig.camera);
    }
  }
}

export type { Action };
export const _routes = ROUTES;
