// Multiplayer controller: lobby flow, race sync, remote skiers, name tags, player contact, slipstream,
// live standings, emotes, spectating and the results screen. The Game calls into it at a few hook points.
import * as THREE from 'three';
import type { Game } from '../core/game';
import {
  Room, newCode, myId, savedSession, clearSession, PARK_SECONDS, WOLF_DELAY, FINISH_GRACE,
  type StartInfo, type Standing, type MpEvent, type Profile, type PlayerResult, type RoomSettings,
} from './room';
import { RemoteSkier, packSnap, FLAG, jacketCss } from './remote';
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
export const EMOTES = ['GG', '😂', 'mp.emote.catch', '👋'];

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
      const i = ['Digit1', 'Digit2', 'Digit3', 'Digit4'].indexOf(e.code);
      if (i >= 0 && (this.g.state === 'skiing' || this.g.state === 'results')) this.emote(i);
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
    return !!this.info && this.info.wolfId === this.room?.me;
  }

  // ================================================================== entry / lobby
  private profile(): Profile {
    const s = this.g.settings;
    return { id: myId(), name: (s.playerName || '').trim() || t('mp.player'), build: s.build ?? 'classic', jacket: s.jacket ?? 0, resort: RESORT.id };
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
    room.onOver = (st) => this.onOver(st);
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
        saveSettings(s);
        room.setProfile(p);
      },
      onReady: () => {
        room.setReady(!room.mePlayer.ready);
        this.g.audio.click();
      },
      onSetting: (s: Partial<RoomSettings>) => room.setSettings(s),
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
    if (room.problem === 'closed' || room.problem === 'full' || room.problem === 'taken' || room.problem === 'unsupported') {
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

  private syncLooks() {
    const room = this.room;
    if (!room) return;
    for (const p of room.state.players) {
      if (p.id === room.me) continue;
      const r = this.remotes.get(p.id);
      if (r) r.setLook(p.build, p.jacket, this.info?.wolfId === p.id);
    }
    if (this.info) this.g.setBuild(this.g.settings.build, this.isWolf);
  }

  // ================================================================== race lifecycle
  private onStart(s: StartInfo) {
    const room = this.room!;
    this.cleanupRace();
    this.info = s;
    this.screen = 'none';
    this.boostsLeft = s.settings.boost;
    if (this.isWolf) this.boostsLeft = -1;
    this.immuneUntil = 0;
    // a skier for everyone else
    for (const id of s.order) {
      if (id === room.me) continue;
      const p = room.player(id);
      if (!p) continue;
      let r = this.remotes.get(id);
      if (!r) {
        r = new RemoteSkier(id, this.g.scene, p.build, p.jacket, id === s.wolfId, 1.3);
        this.remotes.set(id, r);
      }
      r.setLook(p.build, p.jacket, id === s.wolfId);
      this.hist.set(id, []);
      this.ensureTag(id);
    }
    const slot = Math.max(0, s.order.indexOf(room.me));
    this.g.startMpRace(s, slot, this.isWolf);
    this.syncLooks();
    const late = room.now() > s.at + 1000;
    if (late) {
      // reconnected mid-race: go straight in
      this.went = false;
    }
    const kindName = t('mp.kind.' + s.settings.kind);
    this.g.hud.center(this.isWolf ? t('mp.youAreWolf') : kindName, s.settings.kind === 'tag' && !this.isWolf ? t('mp.runFromWolf') : t('mp.round', { n: s.round }), 2400);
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
    this.panel.classList.add('hidden');
    for (const tg of this.tags.values()) tg.el.classList.add('hidden');
    this.selfBubble.el.classList.add('hidden');
    for (const r of this.remotes.values()) r.model.root.visible = false;
    if (this.g.body) this.g.body.draft = 0;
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
    const live = !!this.info && g.mode === 'mp' && (g.state === 'skiing' || g.state === 'results');
    const hostNow = room.now();
    for (const [id, r] of this.remotes) {
      r.update(dt, hostNow, g.world.hf, live && this.info!.order.includes(id));
    }
    if (!live) return;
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
    if (this.kind === 'park' && g.parkScore !== this.lastScore) {
      this.lastScore = g.parkScore;
      room.sendEvent({ e: 'score', score: g.parkScore });
    }
    // spectate someone once we're done
    if (this.done && performance.now() - this.doneAt > 2500) {
      const cur = this.remotes.get(this.spectateId);
      if (!cur || cur.finished || cur.out || !cur.snap) {
        this.spectateId = '';
        for (const [id, r] of this.remotes) if (r.snap && !r.finished && !r.out && r.silence() < 3) this.spectateId = id;
      }
    } else this.spectateId = '';
  }

  /** route progress (m) of this player */
  private progress(): number {
    return this.g.mpProgress();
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
    if (b.crashed || this.done) return;
    const kind = info.settings.kind;
    const myImmune = this.immune();
    for (const [id, r] of this.remotes) {
      if (!r.snap || r.out || r.finished || r.silence() > 1.5) continue;
      const p = r.predicted;
      const dx = b.pos.x - p.x, dz = b.pos.z - p.z;
      const dy = b.pos.y - p.y;
      const d = Math.hypot(dx, dz);
      if (d > CONTACT_R || Math.abs(dy) > 1.9) continue;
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
      const nx = d > 0.01 ? dx / d : Math.sin(b.yaw + Math.PI / 2);
      const nz = d > 0.01 ? dz / d : Math.cos(b.yaw + Math.PI / 2);
      // our half of the separation (their computer does the other half)
      const pen = CONTACT_R - d;
      b.pos.x += nx * pen * 0.55;
      b.pos.z += nz * pen * 0.55;
      const myIn = -(b.vel.x * nx + b.vel.z * nz); // how fast I'm moving into them
      const theirIn = r.vel.x * nx + r.vel.z * nz; // how fast they're moving into me
      const closing = myIn + theirIn;
      if (closing <= 0.2 || (this.contactCool.get(id) ?? 0) > 0) continue;
      this.contactCool.set(id, 0.45);
      // equal masses: swap half the closing speed along the contact normal, plus a little shove
      const imp = closing * 0.55 + 1.2;
      b.vel.x += nx * imp;
      b.vel.z += nz * imp;
      const landingOnMe = -dy > 0.5 && r.vel.y < -3;
      const hard = (closing > 9 && theirIn > myIn + 2) || closing > 17 || (landingOnMe && closing > 3);
      if (hard) {
        b.crash('player' as CrashReason);
        room.sendEvent({ e: 'hit', by: id, hard: true });
        this.g.hud.center(t('mp.takenOut'), t('mp.by', { name: this.name(id) }), 1800);
        this.g.rig.addShake(1);
      } else {
        this.g.audio.bump();
        this.g.rig.addShake(0.25 + Math.min(0.5, closing * 0.04));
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
      topSpeed: this.topSpeed, stars: this.bestStars, caught: 0,
    };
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
      case 'caught':
        if (me) break;
        if (e.by === room.me) {
          this.g.hud.center(t('mp.youCaught', { name: this.name(id) }), '🐺', 2200);
          this.g.audio.howl();
        } else this.g.hud.toast(t('mp.wasCaught', { name: this.name(id) }), 2600);
        break;
    }
  }

  emote(i: number) {
    if (!this.room || !this.info) return;
    this.room.sendEvent({ e: 'emote', i });
  }

  private onOver(st: Standing[]) {
    this.standings = st;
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
    this.g.endMpRace();
    this.screen = 'results';
    this.panel.classList.add('hidden');
    this.results = new ResultsView({
      room,
      standings: this.standings,
      info: this.info,
      click: () => this.g.audio.click(),
      onRematch: () => room.setReady(!room.mePlayer.ready),
      onLobby: () => room.toLobby(),
      onLeave: () => this.leave(),
    });
    this.g.menus.custom(this.results.el, () => this.leave());
    this.results.render();
    const meRow = this.standings.find((s) => s.id === room.me);
    if (meRow?.place === 1) this.g.audio.bell();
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
    const live = !!this.info && g.mode === 'mp' && g.state === 'skiing';
    if (!live) {
      for (const tg of this.tags.values()) tg.el.classList.add('hidden');
      this.selfBubble.el.classList.add('hidden');
      return;
    }
    this.updateTags();
    if (g.state === 'skiing' && performance.now() - this.panelAt > 200) {
      this.panelAt = performance.now();
      this.updatePanel();
    }
    if (this.kind === 'park' && g.state === 'skiing') {
      g.hud.setTimer(Math.max(0, PARK_SECONDS - Math.max(0, this.raceTime())));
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
    const wolfId = this.info?.wolfId ?? '';
    for (const [id, tg] of this.tags) {
      const r = this.remotes.get(id);
      const p = room.player(id);
      if (!r || !r.snap || !p || r.out) {
        tg.el.classList.add('hidden');
        continue;
      }
      tg.el.classList.remove('hidden');
      tg.el.style.setProperty('--jc', jacketCss(p.jacket, id === wolfId));
      const lost = r.silence() > 3;
      setText(tg.name, (id === wolfId ? '🐺 ' : '') + p.name);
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
      rows.push({ id, name: (id === info.wolfId ? '🐺 ' : '') + p.name, jc: jacketCss(p.jacket, id === info.wolfId), key, done: !!res, text, me });
    }
    rows.sort((a, b) => a.key - b.key);
    const myPos = rows.findIndex((r) => r.me) + 1;
    const extra: HTMLElement[] = [];
    if (this.boostsLeft >= 0 && info.settings.boost !== -1 && !this.isWolf) extra.push(h('div', { class: 'mp-e' }, h('span', { class: 'kc' }, 'E'), ` × ${this.boostsLeft}`));
    if (this.g.body.draft > 0.25) extra.push(h('div', { class: 'mp-draft' }, `≋ ${t('mp.slipstream')}`));
    if (this.immune() && this.went && !this.done) extra.push(h('div', { class: 'mp-immune' }, `🛡 ${t('mp.protected')}`));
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
  return t('mp.ord.' + Math.min(4, Math.max(1, n)));
}
