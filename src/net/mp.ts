// Multiplayer controller: lobby flow, race sync, remote skiers, name tags, player contact, slipstream,
// live standings, emotes, spectating and the results screen. The Game calls into it at a few hook points.
import * as THREE from 'three';
import type { Game } from '../core/game';
import {
  Room, newCode, myId, savedSession, clearSession, PARK_SECONDS, WOLF_DELAY, FINISH_GRACE, TEAM_JACKET, isTeamKind, isTimedTeamKind, packSeconds, MP_LIFT_SECONDS,
  type StartInfo, type Standing, type MpEvent, type Profile, type PlayerResult, type RoomSettings, type Player, type TeamResult,
} from './room';
import { RemoteSkier, packSnap, FLAG, jacketCss } from './remote';
import { BotDriver, BOT_STEP, type BotContext, type BotOthers } from './bots';
import { PingTrail, PING_SECONDS } from './ping';
import { MiniMap, type MiniDot } from './minimap';
import { PackSim, PackView, wolfSpots, makeWolves, decodePack, coastPack, catchCheck, PACK, type Wolf, type PackSkier } from './pack';
import type { SkierBody } from '../skier/physics';
import { EntryView, LobbyView, ResultsView } from '../ui/lobby';
import { RESORT, RESORTS } from '../data/course';
import { saveSettings } from '../core/settings';
import { t } from '../ui/i18n';
import { h } from '../ui/dom';
import { formatTime } from '../modes/timing';
import type { CrashReason } from '../skier/physics';

const SNAP_HZ = 30;
/** bodies are drawn 1.3x; contact radius between two skiers (m) */
const CONTACT_R = 1.3;
/** keys 1–8 */
export const EMOTES = ['😂', '😭', 'GG', 'mp.emote.catch', 'mp.emote.love', 'mp.emote.slow', 'mp.emote.fire', 'mp.emote.bye'];
/** bots' "good game" */
const EMOTE_GG = 2;

interface Hist {
  t: number;
  s: number;
}

interface Tag {
  el: HTMLElement;
  name: HTMLElement;
  sub: HTMLElement;
  bubble: HTMLElement;
  bubbleUntil: number;
}

/** a skier as seen by the contact rules */
interface Contactee {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
}

/**
 * Push one skier (our half) out of another and swap momentum along the contact normal.
 * Returns 'none' (not touching / already separating), 'bump' or 'hard' (knocked over).
 */
function bodyContact(b: SkierBody, o: Contactee, cool: number): 'none' | 'touch' | 'bump' | 'hard' {
  const dx = b.pos.x - o.x, dz = b.pos.z - o.z;
  const dy = b.pos.y - o.y;
  const d = Math.hypot(dx, dz);
  if (d > CONTACT_R || Math.abs(dy) > 1.9) return 'none';
  const nx = d > 0.01 ? dx / d : Math.sin(b.yaw + Math.PI / 2);
  const nz = d > 0.01 ? dz / d : Math.cos(b.yaw + Math.PI / 2);
  // our half of the separation (their computer does the other half)
  const pen = CONTACT_R - d;
  b.pos.x += nx * pen * 0.55;
  b.pos.z += nz * pen * 0.55;
  const myIn = -(b.vel.x * nx + b.vel.z * nz); // how fast I'm moving into them
  const theirIn = o.vx * nx + o.vz * nz; // how fast they're moving into me
  const closing = myIn + theirIn;
  if (closing <= 0.2 || cool > 0) return 'touch';
  // equal masses: swap half the closing speed along the contact normal, plus a little shove
  const imp = closing * 0.55 + 1.2;
  b.vel.x += nx * imp;
  b.vel.z += nz * imp;
  const landingOnMe = -dy > 0.5 && o.vy < -3;
  const hard = (closing > 9 && theirIn > myIn + 2) || closing > 17 || (landingOnMe && closing > 3);
  return hard ? 'hard' : 'bump';
}

export interface SkierViewLike {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  yaw: number;
  speed: number;
  tuck: number;
  grounded: boolean;
  crashed: boolean;
}

export class Multiplayer {
  private g: Game;
  room: Room | null = null;
  readonly remotes = new Map<string, RemoteSkier>();
  info: StartInfo | null = null;

  // race state (this player)
  went = false;
  done = false;
  private finished = false;
  private caught = false;
  private sentResult = false;
  private boostsLeft = -1;
  private immuneUntil = 0;
  private bestStars = 0;
  private topSpeed = 0;
  private doneAt = 0;
  private lastCount = 0;
  private myHist: Hist[] = [];
  private hist = new Map<string, Hist[]>();
  private lastSnap = 0;
  private lastScore = -1;
  private contactCool = new Map<string, number>();
  private spectateId = '';
  standings: Standing[] | null = null;
  private resultsTimer = 0;
  private graceToast = false;
  private draftOn = false;

  // UI
  private layer: HTMLElement;
  private tagLayer: HTMLElement;
  private tags = new Map<string, Tag>();
  private selfBubble: Tag;
  private panel: HTMLElement;
  private netBadge: HTMLElement;
  private screen: 'none' | 'entry' | 'lobby' | 'results' = 'none';
  private entry: EntryView | null = null;
  private lobby: LobbyView | null = null;
  private results: ResultsView | null = null;
  private reloading = false;
  private v = new THREE.Vector3();
  private v2 = new THREE.Vector3();
  private panelAt = 0;
  private panelKey = '';
  // bots (host only)
  private bots = new Map<string, BotDriver>();
  private botAcc = 0;
  private botSnapAt = 0;
  private botCool = new Map<string, number>();
  // Wolf Pack
  private packSim: PackSim | null = null;
  private packView: PackView | null = null;
  private wolves: Wolf[] = [];
  private packSentAt = 0;
  private dodgeCool = 0;
  /** "find me" trails we're following, by player */
  private pings = new Map<string, PingTrail>();
  private pingCool = 0;
  /** until when the line from me to my teammates shows on the minimap (after I pressed M) */
  private myPingUntil = 0;
  private mini: MiniMap | null = null;
  /** Wolf Pack: metres skied in laps already done */
  private packLaps = 0;
  teams: TeamResult[] = [];

  constructor(g: Game, uiRoot: HTMLElement) {
    this.g = g;
    this.tagLayer = h('div', { class: 'mp-tags' });
    this.panel = h('div', { class: 'mp-panel glass hidden' });
    this.netBadge = h('div', { class: 'mp-net hidden' });
    this.layer = h('div', { id: 'mp' }, this.tagLayer, this.panel, this.netBadge);
    this.selfBubble = this.makeTag(true);
    uiRoot.appendChild(this.layer);
    window.addEventListener('keydown', (e) => {
      if (e.repeat || !this.room || !this.info) return;
      const tg = e.target as HTMLElement | null;
      if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA')) return;
      const i = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8'].indexOf(e.code);
      if (i >= 0 && (this.g.state === 'skiing' || this.g.state === 'results' || this.g.state === 'lift')) this.emote(i);
      // M online: show the others where we are
      if (this.g.input.bindings.map.includes(e.code) && this.g.mode === 'mp' && (this.g.state === 'skiing' || this.g.riding)) this.ping();
    });
  }

  get active() {
    return !!this.room;
  }

  /** in a multiplayer race right now */
  get racing() {
    return !!this.room && !!this.info && this.g.mode === 'mp';
  }

  get kind() {
    return this.info?.settings.kind ?? 'race';
  }

  get isWolf() {
    return !!this.info && !!this.room && this.wolfOf(this.room.me);
  }

  /** is this player a wolf right now? (Team Wolf Tag: the whole wolf team) */
  wolfOf(id: string): boolean {
    const info = this.info;
    const room = this.room;
    if (!info || !room) return false;
    if (info.settings.kind === 'teamtag') return (room.player(id)?.team ?? 0) === room.tagWolf;
    return info.wolfId === id;
  }

  /** Team Wolf Tag: these two are on opposite teams */
  private rivals(a: string, b: string): boolean {
    const room = this.room!;
    return (room.player(a)?.team ?? 0) !== (room.player(b)?.team ?? 0);
  }

  // ================================================================== entry / lobby
  private profile(): Profile {
    const s = this.g.settings;
    return { id: myId(), name: (s.playerName || '').trim() || t('mp.player'), build: s.build ?? 'classic', gear: s.gear ?? 'ski', jacket: s.jacket ?? 0, resort: RESORT.id };
  }

  /** title screen button / ?room= link */
  open(joinCode = '') {
    const saved = savedSession();
    if (saved && !this.room) {
      this.connect(saved.code, saved.host);
      return;
    }
    if (this.room) {
      this.showLobby();
      return;
    }
    this.screen = 'entry';
    this.g.showLobbyBackdrop();
    this.entry = new EntryView({
      name: this.g.settings.playerName,
      code: joinCode,
      local: new URLSearchParams(location.search).get('net') === 'local',
      click: () => this.g.audio.click(),
      onName: (n) => {
        this.g.settings.playerName = n.slice(0, 16);
        saveSettings(this.g.settings);
      },
      onCreate: () => this.connect(newCode(), true),
      onJoin: (code) => this.connect(code, false),
      onBack: () => this.backToTitle(),
    });
    this.g.menus.custom(this.entry.el, () => this.backToTitle());
    if (joinCode.length === 4 && this.g.settings.playerName) this.connect(joinCode, false);
  }

  private backToTitle() {
    this.screen = 'none';
    this.g.goTitle();
  }

  private connect(code: string, host: boolean) {
    // links like ?room=ABCD only join once; after that the session takes over
    const url = new URL(location.href);
    if (url.searchParams.has('room')) {
      url.searchParams.delete('room');
      history.replaceState(null, '', url.toString());
    }
    const room = new Room(code, host, this.profile());
    this.room = room;
    room.onState = () => this.onState();
    room.onStatus = () => this.onStatus();
    room.onStart = (s) => this.onStart(s);
    room.onSnap = (id, d) => this.onSnap(id, d);
    room.onEvent = (id, e) => this.onEvent(id, e);
    room.onOver = (st, tm) => this.onOver(st, tm);
    room.onPack = (d) => {
      if (!this.info || room.isHost || !this.wolves.length) return;
      const before = this.wolves.map((w) => w.target);
      decodePack(d, this.wolves, this.info.order);
      // a wolf just started after us
      if (this.wolves.some((w, i) => w.target === room.me && before[i] !== room.me) && !this.done) this.g.audio.growl();
    };
    this.showLobby();
  }

  private showLobby() {
    const room = this.room;
    if (!room) return;
    this.cleanupRace();
    this.screen = 'lobby';
    this.g.showLobbyBackdrop();
    this.lobby = new LobbyView({
      room,
      click: () => this.g.audio.click(),
      onProfile: (p) => {
        const s = this.g.settings;
        if (p.name !== undefined) s.playerName = p.name;
        if (p.build) {
          s.build = p.build;
          this.g.setBuild(p.build);
        }
        if (p.jacket !== undefined) {
          s.jacket = p.jacket;
          this.g.setBuild(s.build);
        }
        if (p.gear) {
          s.gear = p.gear;
          this.g.setBuild(s.build);
        }
        saveSettings(s);
        room.setProfile(p);
      },
      onReady: () => {
        room.setReady(!room.mePlayer.ready);
        this.g.audio.click();
      },
      onSetting: (s: Partial<RoomSettings>) => room.setSettings(s),
      onAddBot: (tier, team) => {
        room.addBot(tier, team);
        this.g.audio.click();
      },
      onKick: (id) => {
        room.kick(id);
        this.g.audio.click();
      },
      onTeam: (id, team) => {
        room.setTeam(id, team);
        this.g.audio.click();
      },
      onLeave: () => this.leave(),
      copyLink: () => this.copyLink(),
    });
    this.g.menus.custom(this.lobby.el, () => this.leave());
    this.lobby.render();
    this.checkResort();
  }

  private copyLink() {
    if (!this.room) return;
    const u = new URL(location.href);
    u.search = '';
    u.searchParams.set('room', this.room.code);
    if (sessionStorage.getItem('schuss.net') === 'local') u.searchParams.set('net', 'local');
    void navigator.clipboard?.writeText(u.toString()).then(
      () => this.g.hud.toast(t('mp.copied')),
      () => this.g.hud.toast(u.toString(), 6000),
    );
  }

  /** leave the room and go back to the title screen */
  leave() {
    this.room?.leave();
    this.room = null;
    this.cleanupRace();
    for (const r of this.remotes.values()) r.dispose();
    this.remotes.clear();
    for (const tg of this.tags.values()) tg.el.remove();
    this.tags.clear();
    this.screen = 'none';
    this.netBadge.classList.add('hidden');
    this.g.goTitle();
  }

  /** the world must be built for the room's resort: reload into it, the session reconnects by itself */
  private checkResort() {
    const room = this.room;
    if (!room || this.reloading) return;
    const want = room.state.settings.resort;
    if (!room.isHost && !room.state.hostId) return; // no state from the host yet
    if (want === RESORT.id || !RESORTS.some((r) => r.id === want)) return;
    this.reloading = true;
    const name = RESORTS.find((r) => r.id === want)!.name;
    this.lobby?.setStatus(t('mp.loadingResort', { resort: name }));
    this.g.hud.toast(t('mp.loadingResort', { resort: name }), 4000);
    setTimeout(() => {
      this.g.settings.resort = want;
      saveSettings(this.g.settings);
      room.suspend();
      location.reload();
    }, 700);
  }

  private onStatus() {
    const room = this.room;
    if (!room) return;
    if (room.problem === 'closed' || room.problem === 'full' || room.problem === 'taken' || room.problem === 'unsupported' || room.problem === 'kicked') {
      const msg = t('mp.problem.' + room.problem);
      const wasHost = room.isHost;
      room.leave();
      this.room = null;
      clearSession();
      this.cleanupRace();
      for (const r of this.remotes.values()) r.dispose();
      this.remotes.clear();
      if (room.problem === 'taken' && wasHost) {
        // extremely unlikely: pick another code
        this.connect(newCode(), true);
        return;
      }
      this.g.goTitle();
      this.open();
      this.entry?.setError(msg);
      return;
    }
    this.lobby?.render();
  }

  private onState() {
    const room = this.room;
    if (!room) return;
    this.checkResort();
    // drop skiers who left
    for (const [id, r] of this.remotes) {
      if (!room.player(id)) {
        r.dispose();
        this.remotes.delete(id);
        this.tags.get(id)?.el.remove();
        this.tags.delete(id);
      }
    }
    this.syncLooks();
    if (this.screen === 'lobby') this.lobby?.render();
    else if (this.screen === 'results') {
      if (room.state.phase === 'lobby') this.showLobby();
      else this.results?.render();
    } else if (room.state.phase === 'lobby' && (this.g.state === 'results' || this.g.mode === 'mp')) this.showLobby();
  }

  /** jacket colour for this round: team colours in team modes */
  jacketOf(p: Player): number {
    const kind = this.info?.settings.kind ?? this.room?.state.settings.kind ?? 'race';
    return isTeamKind(kind) ? TEAM_JACKET[p.team ?? 0] : p.jacket;
  }

  private syncLooks() {
    const room = this.room;
    if (!room) return;
    for (const p of room.state.players) {
      if (p.id === room.me) continue;
      const r = this.remotes.get(p.id);
      if (r) r.setLook(p.build, this.jacketOf(p), this.wolfOf(p.id), p.gear ?? 'ski');
    }
    if (this.info) this.g.setBuild(this.g.settings.build, this.isWolf, isTeamKind(this.kind) ? this.jacketOf(room.mePlayer) : undefined);
    else this.g.setBuild(this.g.settings.build);
  }

  // ================================================================== race lifecycle
  private onStart(s: StartInfo) {
    const room = this.room!;
    this.cleanupRace();
    this.info = s;
    this.mini = new MiniMap(this.g.world, this.g.lifts);
    this.layer.appendChild(this.mini.el);
    this.screen = 'none';
    this.boostsLeft = s.settings.boost;
    this.superLeft = s.settings.superJumps ?? -1;
    if (this.isWolf) this.boostsLeft = -1;
    this.immuneUntil = 0;
    // a skier for everyone else
    for (const id of s.order) {
      if (id === room.me) continue;
      const p = room.player(id);
      if (!p) continue;
      let r = this.remotes.get(id);
      if (!r) {
        r = new RemoteSkier(id, this.g.scene, p.build, this.jacketOf(p), this.wolfOf(id), 1.3, p.gear ?? 'ski');
        this.remotes.set(id, r);
      }
      r.setLook(p.build, this.jacketOf(p), this.wolfOf(id), p.gear ?? 'ski');
      this.hist.set(id, []);
      this.ensureTag(id);
    }
    const slot = Math.max(0, s.order.indexOf(room.me));
    this.g.startMpRace(s, slot, this.isWolf);
    this.syncLooks();
    const course = this.g.mpCourse(s.settings);
    // the host drives the bots
    if (room.isHost) {
      // laps (park, Wolf Pack, Team Wolf Tag): bots ride the chairlift back up like everyone else
      const laps = s.settings.kind === 'park' || isTimedTeamKind(s.settings.kind);
      const seatPath = laps
        ? this.g.mpLiftPath(s.settings.kind === 'park', course.route, course.startS, course.timing ? course.timing.finishS : course.route.length - 22)
        : null;
      const seatV = new THREE.Vector3();
      const liftPath = seatPath
        ? (f: number, out: { x: number; y: number; z: number }) => {
          const yaw = seatPath(f, seatV);
          out.x = seatV.x;
          out.y = seatV.y;
          out.z = seatV.z;
          return yaw;
        }
        : null;
      s.order.forEach((id, i) => {
        const p = room.player(id);
        if (!p?.bot) return;
        this.bots.set(id, new BotDriver({
          id, tier: p.bot, kind: s.settings.kind, route: course.route, hf: this.g.world.hf, hash: this.g.forest.hash,
          slot: i, players: s.order.length, startS: course.startS, timing: course.timing, boosts: s.settings.boost,
          isWolf: this.wolfOf(id), seed: hashStr(id) + s.round * 7919, packSeconds: packSeconds(s.settings),
          liftPath, liftSeconds: MP_LIFT_SECONDS,
        }));
      });
    }
    // Wolf Pack: the same wolf spots on every computer, the host runs them
    if (s.settings.kind === 'pack' && course.timing) {
      const spots = wolfSpots(course.route, this.g.world.hf, s.settings.wolves, hashStr(room.code) + s.round * 104729, course.startS, course.timing.finishS);
      if (room.isHost) {
        this.packSim = new PackSim(spots);
        this.wolves = this.packSim.wolves;
      } else this.wolves = makeWolves(spots);
      this.packView = new PackView(this.wolves.length, this.g.world.hf);
      this.g.scene.add(this.packView.group);
    }
    const late = room.now() > s.at + 1000;
    if (late) {
      // reconnected mid-race: go straight in
      this.went = false;
    }
    const kindName = t('mp.kind.' + s.settings.kind);
    const myTeam = room.mePlayer.team ?? 0;
    const teamName = (tm: number) => t('mp.team.' + (tm ? 'red' : 'blue'));
    const sub = s.settings.kind === 'teamtag'
      ? (this.isWolf ? t('mp.ttag.hunt', { team: teamName(myTeam ? 0 : 1) }) : t('mp.ttag.run', { team: teamName(myTeam ? 0 : 1) }))
      : s.settings.kind === 'tag' && !this.isWolf ? t('mp.runFromWolf')
      : s.settings.kind === 'pack' ? t('mp.pack.hint', { team: t('mp.team.' + (room.mePlayer.team ? 'red' : 'blue')), min: Math.round(packSeconds(s.settings) / 60) })
      : t('mp.round', { n: s.round });
    const head = s.settings.kind === 'teamtag' ? (this.isWolf ? t('mp.ttag.youWolves') : t('mp.ttag.youRun')) : this.isWolf ? t('mp.youAreWolf') : kindName;
    this.g.hud.center(head, sub, isTimedTeamKind(s.settings.kind) ? 3600 : 2400);
    this.panel.classList.remove('hidden');
  }

  private cleanupRace() {
    this.info = null;
    this.went = false;
    this.done = false;
    this.finished = false;
    this.caught = false;
    this.sentResult = false;
    this.bestStars = 0;
    this.topSpeed = 0;
    this.doneAt = 0;
    this.lastCount = 0;
    this.myHist = [];
    this.hist.clear();
    this.contactCool.clear();
    this.spectateId = '';
    this.standings = null;
    this.graceToast = false;
    this.draftOn = false;
    this.lastScore = -1;
    clearTimeout(this.resultsTimer);
    this.results?.el.remove();
    this.results = null;
    this.panel.classList.add('hidden');
    for (const tg of this.tags.values()) tg.el.classList.add('hidden');
    this.selfBubble.el.classList.add('hidden');
    for (const r of this.remotes.values()) r.model.root.visible = false;
    if (this.g.body) this.g.body.draft = 0;
    this.bots.clear();
    this.botAcc = 0;
    this.botCool.clear();
    this.packView?.dispose();
    this.packView = null;
    this.packSim = null;
    this.wolves = [];
    this.packLaps = 0;
    this.teams = [];
    for (const tr of this.pings.values()) tr.dispose();
    this.pings.clear();
    this.myPingUntil = 0;
    this.mini?.dispose();
    this.mini = null;
  }

  /** seconds until this player's GO (wolf starts later) */
  toGo(): number {
    if (!this.info || !this.room) return 0;
    const at = this.info.at + (this.isWolf ? WOLF_DELAY * 1000 : 0);
    return (at - this.room.now()) / 1000;
  }

  /** race seconds since the (runners') GO on the shared clock */
  raceTime(): number {
    if (!this.info || !this.room) return 0;
    return (this.room.now() - this.info.at) / 1000;
  }

  /** countdown handling: returns true while we're still waiting for GO */
  countdown(): boolean {
    if (this.went || !this.info) return false;
    const left = this.toGo();
    const n = Math.ceil(left);
    if (left > 0) {
      if (n !== this.lastCount && n >= 1 && n <= 3) {
        this.g.audio.beep(false);
        this.g.hud.center(String(n), this.isWolf ? t('mp.wolfReleased') : '', 800);
      }
      this.lastCount = n;
      return true;
    }
    this.went = true;
    this.g.audio.beep(true);
    this.g.hud.center(this.isWolf ? t('mp.hunt') : t('hud.go'), '', 800);
    this.immuneUntil = this.g.simTime + 1.2;
    return false;
  }

  // ================================================================== per frame
  frame(dt: number) {
    const room = this.room;
    if (!room) return;
    const g = this.g;
    const live = !!this.info && g.mode === 'mp' && (g.state === 'skiing' || g.state === 'results' || g.riding);
    const hostNow = room.now();
    for (const [id, r] of this.remotes) {
      r.update(dt, hostNow, g.world.hf, live && this.info!.order.includes(id));
    }
    if (!live) return;
    if (room.isHost && (this.bots.size || this.packSim)) this.runBots(dt, hostNow);
    if (this.pings.size) this.updatePings();
    if (this.wolves.length) {
      if (!room.isHost) coastPack(this.wolves, dt, Math.max(0, this.raceTime()));
      this.packView?.update(dt, this.wolves, g.rig.camera.position);
    }
    // send our skier
    const now = performance.now();
    if (now - this.lastSnap > 1000 / SNAP_HZ - 2) {
      this.lastSnap = now;
      room.sendSnap(this.snapshot(hostNow));
    }
    const b = g.body;
    const rt = this.raceTime();
    if (this.went && !this.done) {
      this.topSpeed = Math.max(this.topSpeed, b.speed);
      const s = this.progress();
      const last = this.myHist[this.myHist.length - 1];
      if (!last || (rt - last.t > 0.1 && s > last.s)) this.myHist.push({ t: rt, s });
    }
    for (const [id, r] of this.remotes) {
      const hs = this.hist.get(id);
      if (!hs || !r.snap) continue;
      const last = hs[hs.length - 1];
      const rtt = (r.t - this.info!.at) / 1000;
      if (!last || (rtt - last.t > 0.1 && r.s > last.s)) hs.push({ t: rtt, s: r.s });
    }
    this.updateDraft();
    // Snow Park battle clock
    if (this.kind === 'park' && this.went && !this.done && rt >= PARK_SECONDS) {
      this.g.hud.center(t('mp.timeUp'), `${g.parkScore.toLocaleString('en-US')} ${t('mp.pts')}`, 2500);
      this.g.audio.bell();
      this.finishWith({ status: 'ok', time: PARK_SECONDS, raw: PARK_SECONDS, penalty: 0, score: g.parkScore });
    }
    // Wolf Pack / Team Wolf Tag clock
    if (isTimedTeamKind(this.kind) && this.went && !this.done && rt >= packSeconds(this.info!.settings)) {
      const secs = packSeconds(this.info!.settings);
      const n = room.packCaught.get(room.me) ?? 0;
      const sub = this.kind === 'teamtag'
        ? (this.isWolf ? t('mp.ttag.endWolves') : t('mp.ttag.endSafe'))
        : n ? t('mp.pack.youCaughtN', { n }) : t('mp.pack.neverCaught');
      this.g.hud.center(t('mp.timeUp'), sub, 2500);
      this.g.audio.bell();
      this.finishWith({ status: 'ok', time: secs, raw: secs, penalty: 0, score: room.scores.get(room.me) ?? 0, dist: this.packDist() });
    }
    if (this.kind === 'park' && g.parkScore !== this.lastScore) {
      this.lastScore = g.parkScore;
      room.sendEvent({ e: 'score', score: g.parkScore });
    }
    // no spectating: after your run you keep skiing and ride the lift like everyone else
    this.spectateId = '';
  }

  /** route progress (m) of this player */
  private progress(): number {
    return this.g.mpProgress();
  }

  /** Wolf Pack: metres skied in all laps */
  private packDist(): number {
    const start = this.g.mpCourse(this.info!.settings).startS;
    return Math.round(this.packLaps + Math.max(0, this.progress() - start));
  }

  /** Wolf Pack: we reached the bottom; the game puts us back at the top */
  packLap() {
    if (!this.info) return;
    const c = this.g.mpCourse(this.info.settings);
    this.packLaps += Math.max(0, (c.timing?.finishS ?? 0) - c.startS);
    this.g.hud.toast(t('mp.pack.lap'), 1800);
  }

  private snapshot(hostNow: number): number[] {
    const g = this.g;
    const b = g.body;
    let flags = 0;
    if (b.crashed) flags |= FLAG.crashed;
    if (b.grounded) flags |= FLAG.grounded;
    if (this.immune()) flags |= FLAG.immune;
    if (this.finished) flags |= FLAG.finished;
    if (b.boosting) flags |= FLAG.boosting;
    if (this.caught) flags |= FLAG.caught;
    if (b.tuckAmt > 0.6) flags |= FLAG.tuck;
    if (g.riding) flags = (flags & ~FLAG.grounded) | FLAG.lift | (this.finished ? FLAG.finished : 0);
    const yaw = b.crashed ? b.crashYaw : b.yaw;
    return packSnap(hostNow, b.pos, b.vel, yaw, g.pose, flags, this.progress(), g.parkScore, b.speed);
  }

  private immune() {
    return this.g.simTime < this.immuneUntil || !this.went;
  }

  /** after a respawn or getting up: a few seconds where nobody can hit you */
  protect(sec = 3) {
    this.immuneUntil = Math.max(this.immuneUntil, this.g.simTime + sec);
  }

  // ================================================================== contact, slipstream, boosts
  /** called every physics step: resolve body contact with the other skiers */
  contacts(dt: number) {
    const info = this.info;
    const room = this.room;
    if (!info || !room || !this.went) return;
    const b = this.g.body;
    for (const [id, c] of this.contactCool) this.contactCool.set(id, c - dt);
    const kind = info.settings.kind;
    const myImmune = this.immune();
    // Wolf Pack (guests): the host's wolves, checked against our own skier (the host checks its own in runBots)
    if (kind === 'pack' && !room.isHost && !this.done && this.wolves.length) {
      const h = b.pos.y - this.g.world.hf.height(b.pos.x, b.pos.z);
      const c = catchCheck(this.wolves, b.pos.x, b.pos.z, h);
      if (c >= 0 && !myImmune) {
        this.caughtByPack();
        return;
      }
      if (c === -2) this.jumpedWolf();
    }
    if (b.crashed || this.done) return;
    for (const [id, r] of this.remotes) {
      if (!r.snap || r.out || r.finished || r.silence() > 1.5) continue;
      const p = r.predicted;
      const dx = b.pos.x - p.x, dz = b.pos.z - p.z;
      const dy = b.pos.y - p.y;
      const d = Math.hypot(dx, dz);
      if (d > CONTACT_R || Math.abs(dy) > 1.9) continue;
      // Team Wolf Tag: a wolf touching us (we're the runner) is a tag; the host checks it and swaps the teams
      if (kind === 'teamtag' && this.rivals(id, room.me)) {
        if (!this.isWolf && this.wolfOf(id) && !r.crashed && !myImmune && room.tagOpen() && (this.contactCool.get(id) ?? 0) <= 0) {
          this.contactCool.set(id, 1);
          if (room.isHost) room.hostTag(id, room.me);
          else room.sendEvent({ e: 'caught', by: id });
        }
        continue;
      }
      // Wolf Tag: the runner's computer decides the catch
      if (kind === 'tag' && id === info.wolfId && !myImmune && !r.immune && !r.crashed) {
        this.caught = true;
        b.crash('wolf' as CrashReason);
        room.sendEvent({ e: 'caught', by: id });
        this.g.hud.center(t('mp.caughtBy', { name: this.name(id) }), '🐺', 2400);
        this.g.audio.growl();
        this.finishWith({ status: 'caught', time: Infinity, raw: Infinity, penalty: 0, score: 0 });
        return;
      }
      if (kind === 'tag' && (this.isWolf || id === info.wolfId)) continue;
      if (!info.settings.collisions || myImmune || r.immune) continue;
      const v0 = Math.hypot(b.vel.x, b.vel.z);
      const res = bodyContact(b, { x: p.x, y: p.y, z: p.z, vx: r.vel.x, vy: r.vel.y, vz: r.vel.z }, this.contactCool.get(id) ?? 0);
      if (res === 'none' || res === 'touch') continue;
      this.contactCool.set(id, 0.45);
      if (res === 'hard') {
        b.crash('player' as CrashReason);
        room.sendEvent({ e: 'hit', by: id, hard: true });
        this.g.hud.center(t('mp.takenOut'), t('mp.by', { name: this.name(id) }), 1800);
        this.g.rig.addShake(1);
      } else {
        this.g.audio.bump();
        this.g.rig.addShake(0.25 + Math.min(0.5, Math.abs(Math.hypot(b.vel.x, b.vel.z) - v0) * 0.08));
      }
    }
  }

  /** Wolf Pack: a wolf got us. Down we go, the other team gets a point, then up and on */
  private caughtByPack() {
    const room = this.room;
    if (this.done || !room || this.immune()) return;
    this.g.body.crash('wolf' as CrashReason);
    // safe for a few seconds: get up and away before the next wolf
    this.protect(4.5);
    room.sendEvent({ e: 'caught', by: 'wolf' });
    const other = room.mePlayer.team ? 'blue' : 'red';
    this.g.hud.center(t('mp.pack.caught'), t('mp.pack.pointFor', { team: t('mp.team.' + other) }), 2400);
    this.g.audio.growl();
  }

  /** Wolf Pack: we jumped right over a charging wolf */
  private jumpedWolf() {
    if (performance.now() < this.dodgeCool) return;
    this.dodgeCool = performance.now() + 1500;
    this.g.hud.toast(t('mp.pack.jumped'), 1600);
    this.g.audio.whoosh();
  }

  // ================================================================== bots and wolves (host)
  /** everyone on the hill right now, as the host sees them */
  private skierList(): (BotOthers & Contactee & { immune: boolean; crashed: boolean; h: number; bot: boolean })[] {
    const room = this.room!;
    const hf = this.g.world.hf;
    const b = this.g.body;
    const list = [{
      id: room.me, x: b.pos.x, y: b.pos.y, z: b.pos.z, vx: b.vel.x, vy: b.vel.y, vz: b.vel.z, out: this.done || this.g.riding,
      immune: this.immune(), crashed: b.crashed, h: b.pos.y - hf.height(b.pos.x, b.pos.z), bot: false,
    }];
    for (const [id, r] of this.remotes) {
      if (this.bots.has(id) || !r.snap || !this.info?.order.includes(id)) continue;
      const p = r.predicted;
      list.push({
        id, x: p.x, y: p.y, z: p.z, vx: r.vel.x, vy: r.vel.y, vz: r.vel.z, out: r.out || r.finished || r.silence() > 3,
        immune: r.immune, crashed: r.crashed, h: p.y - hf.height(p.x, p.z), bot: false,
      });
    }
    for (const [id, bot] of this.bots) {
      const bb = bot.body;
      list.push({
        id, x: bb.pos.x, y: bb.pos.y, z: bb.pos.z, vx: bb.vel.x, vy: bb.vel.y, vz: bb.vel.z, out: bot.done || bot.riding,
        immune: bot.immune, crashed: bb.crashed, h: bot.height(), bot: true,
      });
    }
    return list;
  }

  /** host: run the bots (and the Wolf Pack wolves) at the physics rate, then send them out */
  private runBots(dt: number, hostNow: number) {
    const room = this.room!;
    const info = this.info!;
    this.botAcc = Math.min(this.botAcc + dt, 0.25);
    const rt0 = this.raceTime() - this.botAcc;
    let k = 0;
    while (this.botAcc >= BOT_STEP) {
      this.botAcc -= BOT_STEP;
      k++;
      const rt = rt0 + k * BOT_STEP;
      for (const [id, c] of this.botCool) this.botCool.set(id, c - BOT_STEP);
      const list = this.skierList();
      if (this.packSim && rt > 0) {
        const ev = this.packSim.step(BOT_STEP, list.map((o): PackSkier => ({
          id: o.id, x: o.x, z: o.z, vx: o.vx, vz: o.vz, h: o.h, out: o.out, immune: o.immune, local: o.bot || o.id === room.me,
        })), rt);
        for (const c of ev.caught) {
          if (c.id === room.me) this.caughtByPack();
          else this.bots.get(c.id)?.catchMe('wolf');
        }
        for (const c of ev.dodged) if (c.id === room.me) this.jumpedWolf();
        for (const c of ev.charged) if (c.id === room.me && !this.done) this.g.audio.growl();
      }
      const charging = this.packSim ? this.packSim.wolves.flatMap((w, i) => (w.mood === 1 ? [{ w, i }] : [])) : null;
      for (const bot of this.bots.values()) {
        const tt = info.settings.kind === 'teamtag';
        // Team Wolf Tag: a wolf hunts the other team; a runner keeps away from the nearest wolf
        const others = tt
          ? list.filter((o) => o.id !== bot.id && (!bot.isWolf || this.rivals(o.id, bot.id)))
          : list.filter((o) => o.id !== bot.id && (!bot.isWolf || o.id !== info.wolfId));
        const nearestWolf = tt && !bot.isWolf
          ? list.filter((o) => this.wolfOf(o.id) && !o.out).sort((a, c) =>
            Math.hypot(a.x - bot.body.pos.x, a.z - bot.body.pos.z) - Math.hypot(c.x - bot.body.pos.x, c.z - bot.body.pos.z))[0] ?? null
          : null;
        const ctx: BotContext = {
          raceTime: rt,
          others,
          wolf: tt ? nearestWolf : info.settings.kind === 'tag' && !bot.isWolf ? list.find((o) => o.id === info.wolfId) ?? null : null,
          wolves: charging?.map(({ w, i }) => ({ i, x: w.x, z: w.z, vx: Math.sin(w.yaw) * w.speed, vz: Math.cos(w.yaw) * w.speed, mine: w.target === bot.id })),
          roamers: this.packSim?.wolves.filter((w) => w.mood === 0 && Math.abs(w.x - bot.body.pos.x) < 45 && Math.abs(w.z - bot.body.pos.z) < 45),
        };
        bot.step(ctx);
        this.botContacts(bot, list);
      }
    }
    // send them out (and draw them here through the same remote skiers everybody else uses)
    const hf = this.g.world.hf;
    const send = performance.now() - this.botSnapAt > 1000 / SNAP_HZ - 2;
    if (send) this.botSnapAt = performance.now();
    for (const [id, bot] of this.bots) {
      for (const e of bot.events) {
        room.sendEventAs(id, e);
        // a good sport now and then
        if (e.e === 'finish' && e.r.status === 'ok' && Math.random() < 0.3) {
          window.setTimeout(() => this.room?.sendEventAs(id, { e: 'emote', i: EMOTE_GG }), 1200 + Math.random() * 1500);
        }
      }
      bot.events.length = 0;
      const b = bot.body;
      const d = packSnap(hostNow, b.pos, b.vel, b.crashed ? b.crashYaw : b.yaw, bot.pose, bot.flags(), bot.s, bot.score, b.speed);
      this.remotes.get(id)?.push(d, hostNow, hf);
      if (send) room.sendSnapAs(id, d);
    }
    if (this.packSim && performance.now() - this.packSentAt > 66) {
      this.packSentAt = performance.now();
      room.sendPack(this.packSim.encode(info.order));
    }
  }

  /** host: a bot bumping into anyone (the bot's half; players do their own half on their computers) */
  private botContacts(bot: BotDriver, list: ReturnType<Multiplayer['skierList']>) {
    const info = this.info!;
    const b = bot.body;
    if (!bot.went || bot.done || b.crashed) return;
    const kind = info.settings.kind;
    for (const o of list) {
      if (o.id === bot.id || o.out) continue;
      const dx = b.pos.x - o.x, dz = b.pos.z - o.z;
      if (dx * dx + dz * dz > CONTACT_R * CONTACT_R || Math.abs(b.pos.y - o.y) > 1.9) continue;
      // Team Wolf Tag: a bot runner touched by a wolf (the host decides straight away)
      if (kind === 'teamtag' && this.rivals(o.id, bot.id)) {
        if (!bot.isWolf && this.wolfOf(o.id) && !o.crashed && !bot.immune) this.room!.hostTag(o.id, bot.id);
        continue;
      }
      // Wolf Tag: a bot runner decides its own catch, like a player
      if (kind === 'tag' && o.id === info.wolfId && !bot.immune && !o.immune && !o.crashed) {
        bot.catchMe(o.id);
        return;
      }
      if (kind === 'tag' && (bot.isWolf || o.id === info.wolfId)) continue;
      if (!info.settings.collisions || bot.immune || o.immune) continue;
      const key = bot.id + '|' + o.id;
      const res = bodyContact(b, o, this.botCool.get(key) ?? 0);
      if (res === 'bump' || res === 'hard') this.botCool.set(key, 0.45);
      if (res === 'hard') {
        bot.knock();
        this.room!.sendEventAs(bot.id, { e: 'hit', by: o.id, hard: true });
        return;
      }
    }
  }

  /** tucking right behind someone cuts your drag */
  private updateDraft() {
    const b = this.g.body;
    let draft = 0;
    if (this.went && !this.done && b.grounded && !b.crashed && b.speed > 12 && b.tuckAmt > 0.5) {
      const sp = b.speed;
      const fx = b.vel.x / sp, fz = b.vel.z / sp;
      for (const r of this.remotes.values()) {
        if (!r.snap || r.out || r.crashed || r.speed < 9) continue;
        const rx = r.predicted.x - b.pos.x, rz = r.predicted.z - b.pos.z;
        const along = rx * fx + rz * fz;
        const lat = Math.abs(rx * fz - rz * fx);
        if (along > 1.5 && along < 16 && lat < 2.2) {
          const k = (1 - lat / 2.2) * (along < 10 ? 1 : 1 - (along - 10) / 6);
          draft = Math.max(draft, k);
        }
      }
    }
    b.draft += (draft - b.draft) * 0.2;
    const on = b.draft > 0.25;
    if (on && !this.draftOn) this.g.audio.whoosh();
    this.draftOn = on;
  }

  canBurst(): boolean {
    if (!this.racing) return true;
    if (this.done) return false;
    return this.boostsLeft !== 0;
  }

  /** triple-tap Space super jumps left this round (-1 = no limit) */
  private superLeft = -1;

  respawnAllowed(): boolean {
    return !this.info || this.info.settings.respawn !== false;
  }

  canSuperJump(): boolean {
    if (!this.racing) return true;
    if (this.done) return false;
    return this.superLeft !== 0;
  }

  usedSuperJump() {
    if (this.racing && this.superLeft > 0) {
      this.superLeft--;
      this.g.hud.toast(t('hud.superLeft', { n: this.superLeft }), 1200);
    }
  }

  usedBurst() {
    if (this.racing && this.boostsLeft > 0) this.boostsLeft--;
  }

  noteStars(stars: number) {
    if (this.racing && !this.done) this.bestStars = Math.max(this.bestStars, stars);
  }

  /** the time-trial timer hit a split: tell the others, and return our gap to the best of them there */
  split(i: number, time: number): { delta: number; vs: string } | null {
    const room = this.room;
    if (!room || !this.racing) return null;
    room.sendEvent({ e: 'split', i, time });
    let best = Infinity;
    let who = '';
    for (const [id, a] of room.splits) {
      if (id === room.me || a[i] === undefined) continue;
      if (a[i] < best) {
        best = a[i];
        who = id;
      }
    }
    return who ? { delta: time - best, vs: this.name(who) } : null;
  }

  /** our run is over: crossed the line (race / tag runner / wolf) */
  localFinish(time: number, raw: number, penalty: number) {
    this.finished = true;
    this.finishWith({ status: 'ok', time, raw, penalty, score: this.g.parkScore });
  }

  giveUp() {
    if (!this.racing || this.done) return;
    this.finishWith({ status: 'dnf', time: Infinity, raw: Infinity, penalty: 0, score: this.g.parkScore });
  }

  private finishWith(r: Omit<PlayerResult, 'topSpeed' | 'stars' | 'caught'>) {
    if (this.sentResult || !this.room) return;
    this.sentResult = true;
    this.done = true;
    this.doneAt = performance.now();
    const res: PlayerResult = {
      ...r,
      time: isFinite(r.time) ? r.time : 1e9,
      raw: isFinite(r.raw) ? r.raw : 1e9,
      topSpeed: this.topSpeed, stars: this.bestStars,
      caught: this.kind === 'pack' ? this.room.packCaught.get(this.room.me) ?? 0 : 0,
    };
    if (this.kind === 'pack' && res.dist === undefined) res.dist = this.packDist();
    this.room.sendEvent({ e: 'finish', r: res });
  }

  // ================================================================== events
  private name(id: string): string {
    return this.room?.player(id)?.name ?? t('mp.player');
  }

  private onSnap(id: string, d: number[]) {
    const room = this.room;
    if (!room) return;
    const r = this.remotes.get(id);
    if (r) r.push(d, room.now(), this.g.world.hf);
  }

  private onEvent(id: string, e: MpEvent) {
    const room = this.room;
    if (!room) return;
    const me = id === room.me;
    switch (e.e) {
      case 'ping':
        this.onPing(id);
        break;
      case 'owl':
        // a teammate was snatched by an owl: one comes for me too, to the same chair
        if (!me && isTeamKind(this.kind) && !this.rivals(id, room.me)) this.g.owlSnatchTo(e.lift, e.chair, e.seat, this.name(id));
        break;
      case 'owlhit': {
        // someone's owl flew into a player: if it's me (or my bot, on the host), down we go
        if (me) break;
        if (e.who === room.me) {
          if (!this.g.body.crashed) {
            this.g.body.crash('player' as CrashReason);
            this.g.hud.center(t('owl.knockedOut'), t('mp.by', { name: this.name(id) }), 2000);
            this.g.rig.addShake(1);
          }
        } else if (room.isHost) this.bots.get(e.who)?.knock();
        break;
      }
      case 'emote': {
        const tg = me ? this.selfBubble : this.tags.get(id);
        if (tg) {
          const txt = EMOTES[e.i] ?? '';
          tg.bubble.textContent = txt.startsWith('mp.') ? t(txt) : txt;
          tg.bubbleUntil = performance.now() + 2800;
        }
        if (!me) this.g.audio.click();
        break;
      }
      case 'finish':
        if (me) break;
        if (e.r.status === 'ok' && this.kind !== 'park') {
          this.g.hud.toast(`🏁 ${this.name(id)} · ${formatTime(e.r.time)}`, 3200);
          if (!this.done && !this.graceToast && this.kind === 'race') {
            this.graceToast = true;
            this.g.hud.toast(t('mp.grace', { s: FINISH_GRACE }), 3600);
          }
        } else if (e.r.status === 'dnf') this.g.hud.toast(t('mp.gaveUp', { name: this.name(id) }), 2600);
        break;
      case 'hit':
        if (e.by === room.me) {
          this.g.hud.toast(t('mp.youTookOut', { name: this.name(id) }), 2600);
          this.g.audio.bump();
        } else if (!me) this.g.hud.toast(t('mp.tookOut', { a: this.name(e.by), b: this.name(id) }), 2600);
        break;
      case 'swap':
        this.onSwap(e.team, e.by, e.who);
        break;
      case 'caught':
        if (this.kind === 'teamtag') break;
        if (this.packSim && e.by === 'wolf') this.packSim.release(id);
        if (me) break;
        if (e.by === 'wolf') {
          const other = (room.player(id)?.team ?? 0) ? 'blue' : 'red';
          this.g.hud.toast(t('mp.pack.wasCaught', { name: this.name(id), team: t('mp.team.' + other) }), 2600);
          break;
        }
        if (e.by === room.me) {
          this.g.hud.center(t('mp.youCaught', { name: this.name(id) }), '🐺', 2200);
          this.g.audio.howl();
        } else this.g.hud.toast(t('mp.wasCaught', { name: this.name(id) }), 2600);
        break;
    }
  }

  /** Team Wolf Tag: a tag landed, `team` are the wolves now */
  private onSwap(team: 0 | 1, by: string, who: string) {
    const room = this.room;
    const info = this.info;
    if (!room || !info) return;
    for (const bot of this.bots.values()) bot.setWolf((room.player(bot.id)?.team ?? 0) === team);
    this.boostsLeft = this.isWolf ? -1 : info.settings.boost;
    this.syncLooks();
    const teamName = (tm: number) => t('mp.team.' + (tm ? 'red' : 'blue'));
    const mine = (room.mePlayer.team ?? 0) === team;
    if (who === room.me) this.g.hud.center(t('mp.ttag.gotYou', { name: this.name(by) }), t('mp.ttag.nowWolves'), 2200);
    else if (by === room.me) this.g.hud.center(t('mp.ttag.youTagged', { name: this.name(who) }), t('mp.ttag.runNow'), 2200);
    else if (mine) this.g.hud.center(t('mp.ttag.teamTagged', { name: this.name(who) }), t('mp.ttag.nowWolves'), 2000);
    else this.g.hud.center(t('mp.ttag.wolvesNow', { team: teamName(team) }), t('mp.ttag.runNow'), 2000);
    if (mine) this.g.audio.howl();
    else this.g.audio.whoosh();
    this.panelKey = '';
  }

  private owlHitCool = new Map<string, number>();
  /** I'm flying an owl low over the snow: whoever it flies into goes down (they find out from the event) */
  owlSweep(p: { x: number; y: number; z: number }) {
    const room = this.room;
    if (!room || !this.info) return;
    const now = performance.now();
    for (const [id, r] of this.remotes) {
      if (!r.snap || r.out || r.finished || r.crashed || r.silence() > 1.5) continue;
      const q = r.predicted;
      if (Math.hypot(q.x - p.x, q.z - p.z) > 3.2 || Math.abs(q.y - p.y) > 3) continue;
      if ((this.owlHitCool.get(id) ?? 0) > now) continue;
      this.owlHitCool.set(id, now + 2500);
      room.sendEvent({ e: 'owlhit', who: id });
      this.g.hud.toast(t('owl.knocked', { name: this.name(id) }), 2400);
      this.g.audio.bump();
      this.g.rig.addShake(0.4);
    }
  }

  /** an owl is flying me to a chair: my teammates follow on the same chair (team modes) */
  owlSnatch(lift: number, chair: number, seat: number) {
    if (this.room && this.info && isTeamKind(this.kind)) this.room.sendEvent({ e: 'owl', lift, chair, seat });
  }

  /** M: a trail on the snow leads the others to us (teammates only in team modes) */
  ping() {
    if (!this.room || !this.info) return;
    if (performance.now() < this.pingCool) {
      this.g.hud.toast(t('mp.ping.wait'), 1200);
      return;
    }
    this.pingCool = performance.now() + 3000;
    this.room.sendEvent({ e: 'ping' });
  }

  private onPing(id: string) {
    const room = this.room;
    if (!room || !this.info) return;
    if (id === room.me) {
      // straight away on my screen too: lines to the people who now see my trail, and a trail on the snow
      // from me to each of my teammates (it works both ways; never to the other team)
      this.myPingUntil = performance.now() + PING_SECONDS * 1000;
      if (isTeamKind(this.kind)) {
        for (const [rid, r] of this.remotes) {
          const rp = room.player(rid);
          if (!rp || !r.snap || this.rivals(rid, room.me) || !this.info.order.includes(rid)) continue;
          let tr = this.pings.get(rid);
          if (!tr) {
            tr = new PingTrail(jacketCss(this.jacketOf(rp)));
            this.pings.set(rid, tr);
            this.g.scene.add(tr.mesh);
          }
          tr.until = performance.now() + PING_SECONDS * 1000;
        }
      }
      this.g.hud.toast(t(isTeamKind(this.kind) ? 'mp.ping.sentTeam' : 'mp.ping.sent'), 2200);
      this.g.audio.click();
      return;
    }
    // in team modes only your own team follows you
    if (isTeamKind(this.kind) && this.rivals(id, room.me)) return;
    const p = room.player(id);
    if (!p) return;
    let tr = this.pings.get(id);
    if (!tr) {
      tr = new PingTrail(jacketCss(this.jacketOf(p)));
      this.pings.set(id, tr);
      this.g.scene.add(tr.mesh);
    }
    tr.until = performance.now() + PING_SECONDS * 1000;
    this.g.hud.toast(t('mp.ping.got', { name: this.name(id) }), 3000);
    this.g.audio.click();
  }

  /** the minimap: everyone's position, and the ping lines */
  private updateMini() {
    const mini = this.mini;
    const room = this.room;
    if (!mini || !room || !this.info) return;
    mini.show(true);
    const b = this.g.board;
    const liftHud = this.g.liftHud.el;
    mini.place(!liftHud.classList.contains('hidden') ? liftHud : b.el.classList.contains('hidden') ? b.chip : b.el);
    const now = performance.now();
    const team = isTeamKind(this.kind);
    const dots: MiniDot[] = [];
    const lines: { x: number; z: number; color: string }[] = [];
    const mine = now < this.myPingUntil;
    for (const [id, r] of this.remotes) {
      const p = room.player(id);
      if (!p || !r.snap || !this.info.order.includes(id) || r.silence() > 6 || (r.flags & FLAG.out)) continue;
      const color = jacketCss(this.jacketOf(p), this.wolfOf(id));
      const mate = team && !this.rivals(id, room.me);
      const ping = this.pings.has(id);
      dots.push({ id, x: r.pos.x, z: r.pos.z, color, mate, ping, bot: !!p.bot, initial: p.name });
      if (ping) lines.push({ x: r.pos.x, z: r.pos.z, color });
      // I pinged: a line to everyone who sees my trail
      else if (mine && (!team || mate)) lines.push({ x: r.pos.x, z: r.pos.z, color: '#ffffff' });
    }
    const me = this.g.renderPosition;
    mini.update({ x: me.x, z: me.z, yaw: this.g.body.yaw }, dots, lines, now / 1000);
  }

  private updatePings() {
    const now = performance.now();
    for (const [id, tr] of this.pings) {
      const r = this.remotes.get(id);
      const left = (tr.until - now) / 1000;
      if (left <= 0 || !r || !r.snap) {
        tr.dispose();
        this.pings.delete(id);
        continue;
      }
      tr.update(this.g.renderPosition, r.pos, this.g.world.hf, now / 1000, left);
    }
  }

  emote(i: number) {
    if (!this.room || !this.info) return;
    this.room.sendEvent({ e: 'emote', i });
  }

  private onOver(st: Standing[], teams: TeamResult[] = []) {
    this.standings = st;
    this.teams = teams;
    if (!this.sentResult) {
      this.sentResult = true;
      this.done = true;
    }
    clearTimeout(this.resultsTimer);
    // let the finish moment breathe before the results card
    const wait = Math.max(600, 2200 - (performance.now() - this.doneAt));
    this.resultsTimer = window.setTimeout(() => this.showResults(), wait);
  }

  private showResults() {
    const room = this.room;
    if (!room || !this.standings || !this.info) return;
    // no results screen: a small card while you keep skiing (Rematch / Lobby on it)
    this.results?.el.remove();
    this.screen = 'results';
    this.panel.classList.add('hidden');
    this.results = new ResultsView({
      room,
      standings: this.standings,
      teams: this.teams,
      info: this.info,
      click: () => this.g.audio.click(),
      onRematch: () => room.setReady(!room.mePlayer.ready),
      onLobby: () => room.toLobby(),
      onLeave: () => this.leave(),
    });
    this.results.el.className = 'mp-results-float';
    this.layer.appendChild(this.results.el);
    this.results.render();
    const meRow = this.standings.find((s) => s.id === room.me);
    const won = this.teams.length ? this.teams[0].place === 1 && this.teams[1]?.place !== 1 && this.teams[0].team === meRow?.team : meRow?.place === 1;
    if (won) this.g.audio.bell();
  }

  // ================================================================== spectate
  spectateView(): SkierViewLike | null {
    const r = this.spectateId ? this.remotes.get(this.spectateId) : null;
    if (!r || !r.snap) return null;
    return {
      pos: r.pos, vel: r.vel, yaw: r.yaw, speed: r.speed, tuck: (r.flags & FLAG.tuck) ? 1 : 0,
      grounded: r.grounded, crashed: r.crashed,
    };
  }

  /** frozen pause is impossible online */
  get blocksPause() {
    return this.racing;
  }

  // ================================================================== HUD (after the camera moved)
  lateUpdate() {
    const room = this.room;
    const g = this.g;
    if (!room) return;
    // connection badge
    const ping = room.isHost ? Math.max(0, ...room.state.players.filter((p) => p.id !== room.me && p.online).map((p) => p.ping)) : Math.round(room.rtt);
    const lost = !room.isHost && !room.connected;
    this.netBadge.classList.toggle('hidden', this.g.mode !== 'mp' && !lost);
    this.netBadge.classList.toggle('bad', lost);
    this.netBadge.textContent = lost ? `⚠ ${t('mp.reconnecting')}` : `📶 ${ping} ms · ${room.code}`;
    const live = !!this.info && g.mode === 'mp' && (g.state === 'skiing' || g.riding);
    if (!live) {
      for (const tg of this.tags.values()) tg.el.classList.add('hidden');
      this.selfBubble.el.classList.add('hidden');
      this.mini?.show(false);
      return;
    }
    this.updateTags();
    this.updateMini();
    if ((g.state === 'skiing' || g.riding) && this.screen !== 'results' && performance.now() - this.panelAt > 200) {
      this.panelAt = performance.now();
      this.updatePanel();
    }
    if ((this.kind === 'park' || isTimedTeamKind(this.kind)) && (g.state === 'skiing' || g.riding) && this.info) {
      // on the clock: show the time left
      const secs = this.kind === 'park' ? PARK_SECONDS : packSeconds(this.info.settings);
      g.hud.setTimer(Math.max(0, secs - Math.max(0, this.raceTime())));
    }
    const sp = this.spectateId ? this.remotes.get(this.spectateId) : null;
    if (sp && g.state === 'skiing') {
      g.hud.setSpeed(sp.speed);
      g.hud.prompt(t('mp.spectating', { name: this.name(sp.id) }));
    }
  }

  private makeTag(self = false): Tag {
    const name = h('b');
    const sub = h('span', { class: 'sub' });
    const bubble = h('div', { class: 'bubble' });
    const el = h('div', { class: `mp-tag hidden ${self ? 'self' : ''}` }, bubble, h('div', { class: 'plate' }, name, sub));
    this.tagLayer.appendChild(el);
    return { el, name, sub, bubble, bubbleUntil: 0 };
  }

  private ensureTag(id: string) {
    if (!this.tags.has(id)) this.tags.set(id, this.makeTag());
  }

  /** gap to a remote in seconds (+ = they're ahead of me) using both progress histories */
  private gapTo(id: string): number | null {
    const r = this.remotes.get(id);
    const hs = this.hist.get(id);
    if (!r || !hs || hs.length < 2 || this.myHist.length < 2) return null;
    const myS = this.progress();
    const now = this.raceTime();
    if (r.s > myS + 0.5) {
      const tr = timeAt(hs, myS);
      return tr === null ? null : now - tr;
    }
    if (r.s < myS - 0.5) {
      const rt = (r.t - this.info!.at) / 1000;
      const tm = timeAt(this.myHist, r.s);
      return tm === null ? null : -(rt - tm);
    }
    return 0;
  }

  private updateTags() {
    const g = this.g;
    const cam = g.rig.camera;
    const w = window.innerWidth, hh = window.innerHeight;
    const room = this.room!;
    const now = performance.now();
    const tt = this.kind === 'teamtag';
    for (const [id, tg] of this.tags) {
      const wolf = this.wolfOf(id);
      const r = this.remotes.get(id);
      const p = room.player(id);
      if (!r || !r.snap || !p || r.out) {
        tg.el.classList.add('hidden');
        continue;
      }
      tg.el.classList.remove('hidden');
      tg.el.style.setProperty('--jc', jacketCss(this.jacketOf(p), wolf && !tt));
      const lost = r.silence() > 3;
      setText(tg.name, (wolf ? '🐺 ' : '') + (p.bot ? BOT_DOT[p.bot] + ' ' : '') + p.name);
      setText(tg.sub, lost ? `⚠ ${t('mp.connection')}` : this.tagSub(id, r));
      tg.el.classList.toggle('lost', lost);
      tg.bubble.classList.toggle('on', tg.bubbleUntil > now);
      this.v.copy(r.pos);
      this.v.y += 2.75;
      this.place(tg.el, this.v, cam, w, hh);
    }
    // our own emote bubble
    const sb = this.selfBubble;
    if (sb.bubbleUntil > now) {
      sb.el.classList.remove('hidden');
      sb.bubble.classList.add('on');
      this.v.copy(g.renderPosition);
      this.v.y += 2.75;
      this.place(sb.el, this.v, cam, w, hh);
    } else sb.el.classList.add('hidden');
  }

  /** put a tag over a world point, or pin it to the screen edge with an arrow when it's off-screen */
  private place(el: HTMLElement, world: THREE.Vector3, cam: THREE.Camera, w: number, hh: number) {
    const v = this.v2.copy(world).project(cam);
    const behind = v.z > 1;
    let x = (v.x * 0.5 + 0.5) * w;
    let y = (-v.y * 0.5 + 0.5) * hh;
    if (behind) {
      x = w - x;
      y = hh - 40;
    }
    const m = 46;
    const off = behind || x < m || x > w - m || y < m || y > hh - m;
    el.classList.toggle('edge', off);
    if (off) {
      x = Math.max(m, Math.min(w - m, x));
      y = Math.max(m, Math.min(hh - m, y));
      const ang = Math.atan2(y - hh / 2, x - w / 2);
      el.style.setProperty('--ang', `${ang}rad`);
    }
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }

  private tagSub(id: string, r: RemoteSkier): string {
    const kind = this.kind;
    if (r.finished && kind !== 'park') {
      const res = this.room?.results.get(id);
      return res && res.status === 'ok' ? `🏁 ${formatTime(res.time)}` : '🏁';
    }
    if (r.crashed) return '💥';
    if (kind === 'park') return `${r.score.toLocaleString('en-US')} ${t('mp.pts')}`;
    const dist = Math.round(this.g.renderPosition.distanceTo(r.pos));
    if (kind === 'tag') return `${dist} m`;
    if (this.done) return `${dist} m`;
    const gap = this.gapTo(id);
    if (gap === null || Math.abs(gap) < 0.05) return `${dist} m`;
    return gap > 0 ? t('mp.ahead', { s: gap.toFixed(1) }) : t('mp.behind', { s: (-gap).toFixed(1) });
  }

  /** live standings, E bursts, slipstream */
  private updatePanel() {
    const room = this.room!;
    const info = this.info!;
    const kind = info.settings.kind;
    type Row = { id: string; name: string; jc: string; key: number; done: boolean; text: string; me: boolean };
    const rows: Row[] = [];
    for (const id of info.order) {
      const p = room.player(id);
      if (!p) continue;
      const me = id === room.me;
      const r = me ? null : this.remotes.get(id);
      const res = room.results.get(id);
      const s = me ? this.progress() : r?.s ?? 0;
      const score = me ? this.g.parkScore : r?.score ?? 0;
      let key: number;
      let text = '';
      if (kind === 'park') {
        key = -score;
        text = score.toLocaleString('en-US');
      } else if (kind === 'teamtag') {
        // most tags on top
        const n = room.scores.get(id) ?? 0;
        key = -n * 1e5 + (room.packCaught.get(id) ?? 0);
        text = res?.status === 'dnf' ? 'DNF' : `🐾 ${n}`;
      } else if (kind === 'pack') {
        // fewest times caught on top
        const n = room.packCaught.get(id) ?? 0;
        key = n * 1e5 - (res ? 0 : 1) * 1e4;
        text = res?.status === 'dnf' ? 'DNF' : n ? `🐺 ${n}` : '—';
      } else if (res && res.status === 'ok') {
        key = -1e6 + res.time;
        text = formatTime(res.time);
      } else if (res) {
        key = 1e6;
        text = res.status === 'caught' ? '🐺' : 'DNF';
      } else {
        key = -s;
        text = me ? '' : r && r.silence() > 3 ? '⚠' : (() => {
          const gp = this.gapTo(id);
          return gp === null ? '' : gp > 0 ? `+${gp.toFixed(1)}` : `−${(-gp).toFixed(1)}`;
        })();
      }
      const wolf = this.wolfOf(id);
      rows.push({ id, name: (wolf ? '🐺 ' : '') + (p.bot ? BOT_DOT[p.bot] + ' ' : '') + p.name, jc: jacketCss(this.jacketOf(p), wolf && kind !== 'teamtag'), key, done: !!res, text, me });
    }
    rows.sort((a, b) => a.key - b.key);
    const myPos = rows.findIndex((r) => r.me) + 1;
    const extra: HTMLElement[] = [];
    if (this.boostsLeft >= 0 && info.settings.boost !== -1 && !this.isWolf) extra.push(h('div', { class: 'mp-e' }, h('span', { class: 'kc' }, 'E'), ` × ${this.boostsLeft}`));
    if (this.g.body.draft > 0.25) extra.push(h('div', { class: 'mp-draft' }, `≋ ${t('mp.slipstream')}`));
    if (this.immune() && this.went && !this.done) extra.push(h('div', { class: 'mp-immune' }, `🛡 ${t('mp.protected')}`));
    if (kind === 'teamtag') {
      // who are the wolves now (they lose if the clock runs out on them)
      for (const team of [0, 1] as const) {
        const wolves = room.tagWolf === team;
        extra.push(h('div', { class: `mp-teamline ${wolves ? 'wolves' : ''}` },
          h('i', { style: { background: jacketCss(TEAM_JACKET[team]) } }),
          h('b', null, t('mp.team.' + (team ? 'red' : 'blue'))),
          h('span', { class: 'pts' }, wolves ? `🐺 ${t('mp.ttag.wolves')}` : `⛷ ${t('mp.ttag.running')}`)));
      }
      if (!room.tagOpen() && this.went && !this.done) extra.push(h('div', { class: 'mp-immune' }, `🛡 ${t('mp.ttag.grace')}`));
    }
    if (kind === 'pack') {
      // the score: a point for every catch on the other team
      const lost = [0, 1].map((team) => info.order.filter((id) => (room.player(id)?.team ?? 0) === team)
        .reduce((a, id) => a + (room.packCaught.get(id) ?? 0), 0));
      for (const team of [0, 1] as const) {
        extra.push(h('div', { class: 'mp-teamline' },
          h('i', { style: { background: jacketCss(TEAM_JACKET[team]) } }),
          h('b', null, t('mp.team.' + (team ? 'red' : 'blue'))),
          h('span', { class: 'pts' }, t('mp.pack.points', { n: lost[team ? 0 : 1] }))));
      }
    }
    const key = JSON.stringify([myPos, rows.map((r) => [r.name, r.jc, r.text]), extra.map((e) => e.textContent)]);
    if (key === this.panelKey) return;
    this.panelKey = key;
    this.panel.replaceChildren(
      h('div', { class: 'pos' }, h('b', null, ordinal(myPos)), h('span', null, ` / ${rows.length}`)),
      h('ol', null, rows.map((r) => h('li', { class: r.me ? 'me' : '' },
        h('i', { style: { background: r.jc } }), h('span', { class: 'n' }, r.name), h('span', { class: 'g' }, r.text)))),
      ...extra,
    );
  }
}

function setText(el: HTMLElement, s: string) {
  if (el.textContent !== s) el.textContent = s;
}

function timeAt(hs: Hist[], s: number): number | null {
  if (!hs.length || s < hs[0].s || s > hs[hs.length - 1].s) return null;
  let lo = 0, hi = hs.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (hs[m].s > s) hi = m;
    else lo = m;
  }
  const a = hs[lo], b = hs[hi];
  const u = (s - a.s) / (b.s - a.s || 1);
  return a.t + (b.t - a.t) * u;
}

export function ordinal(n: number): string {
  return t('mp.ord.' + Math.min(8, Math.max(1, n)));
}

/** small stable hash of a string (seeds) */
function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** bot level marker */
export const BOT_DOT: Record<string, string> = { easy: '🟢', normal: '🟡', hard: '🔴', boss: '⚫' };
