// Multiplayer room: lobby state (host is the authority), clock sync, relay of snapshots / events, standings.
import { createTransport, type NetMsg, type DroppableTransport } from './transport';
import type { WeatherId } from '../data/course';

export type MpKind = 'race' | 'park' | 'tag';
export type TimeOfDay = 'morning' | 'noon' | 'afternoon' | 'sunset';
export type MpRoute = 'olimpia' | 'red' | 'blue';
export type Build = 'slim' | 'classic' | 'big';

export const TIME_MINUTES: Record<TimeOfDay, number> = { morning: 9 * 60 + 30, noon: 12 * 60, afternoon: 15 * 60, sunset: 16 * 60 + 45 };
export const MAX_PLAYERS = 4;
/** Snow Park battle length (s) */
export const PARK_SECONDS = 90;
/** how long the others get after the first finisher before they're DNF (s) */
export const FINISH_GRACE = 45;
/** the wolf starts this much later than the runners (s) */
export const WOLF_DELAY = 1.5;

export interface RoomSettings {
  resort: string;
  route: MpRoute;
  kind: MpKind;
  weather: WeatherId;
  time: TimeOfDay;
  collisions: boolean;
  /** E bursts per race: -1 unlimited, 0 off */
  boost: number;
  ghosts: boolean;
  series: 1 | 3 | 5;
}

export interface Player {
  id: string;
  name: string;
  build: Build;
  jacket: number;
  ready: boolean;
  /** resort this player's world is built for */
  resort: string;
  ping: number;
  online: boolean;
  wins: number;
}

export interface RoomState {
  code: string;
  hostId: string;
  phase: 'lobby' | 'race' | 'results';
  settings: RoomSettings;
  players: Player[];
  round: number;
  wolfId: string;
  seriesWinner: string;
}

export interface StartInfo {
  round: number;
  /** host-clock ms of GO */
  at: number;
  wolfId: string;
  order: string[];
  settings: RoomSettings;
}

export type ResultStatus = 'ok' | 'dnf' | 'caught';
export interface PlayerResult {
  status: ResultStatus;
  time: number;
  raw: number;
  penalty: number;
  score: number;
  topSpeed: number;
  stars: number;
  caught: number;
}

export interface Standing extends PlayerResult {
  id: string;
  place: number;
  wolf: boolean;
}

export type MpEvent =
  | { e: 'split'; i: number; time: number }
  | { e: 'finish'; r: PlayerResult }
  | { e: 'score'; score: number }
  | { e: 'emote'; i: number }
  | { e: 'hit'; by: string; hard: boolean }
  | { e: 'caught'; by: string };

export interface Profile {
  id: string;
  name: string;
  build: Build;
  jacket: number;
  resort: string;
}

const SESSION = 'schuss.mp';
const SESSION_ROOM = 'schuss.mp.room';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

export function newCode(): string {
  let s = '';
  for (let i = 0; i < 4; i++) s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return s;
}

export function cleanCode(s: string): string {
  return s.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
}

export function myId(): string {
  let id = sessionStorage.getItem('schuss.mp.id');
  if (!id) {
    id = Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem('schuss.mp.id', id);
  }
  return id;
}

export interface SavedSession {
  code: string;
  host: boolean;
}

export function savedSession(): SavedSession | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(SESSION) ?? 'null') as SavedSession | null;
    return s && typeof s.code === 'string' ? s : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  sessionStorage.removeItem(SESSION);
  sessionStorage.removeItem(SESSION_ROOM);
}

export const DEFAULT_ROOM_SETTINGS = (resort: string): RoomSettings => ({
  resort, route: 'olimpia', kind: 'race', weather: 'bluebird', time: 'noon', collisions: true, boost: -1, ghosts: false, series: 1,
});

export class Room {
  readonly code: string;
  readonly isHost: boolean;
  readonly me: string;
  state: RoomState;
  /** guest: link to the host is open (host: always) */
  connected: boolean;
  /** 'taken' | 'no-room' | 'network' | 'unsupported' | 'full' | 'closed' */
  problem = '';
  rtt = 0;
  private offset = 0;
  private syncSamples: { rtt: number; off: number }[] = [];
  private net: DroppableTransport;
  private linkPlayer = new Map<string, string>();
  private heard = new Map<string, number>();
  private offlineSince = new Map<string, number>();
  private lastPing = 0;
  private lastBeat = 0;
  private profile: Profile;
  /** networking runs on a timer, not the render loop: a backgrounded tab keeps its link alive */
  private iv = 0;

  // race bookkeeping (host decides when it's over)
  start: StartInfo | null = null;
  results = new Map<string, PlayerResult>();
  scores = new Map<string, number>();
  splits = new Map<string, number[]>();
  standings: Standing[] = [];
  private firstResultAt = 0;

  onState: () => void = () => {};
  onStart: (s: StartInfo) => void = () => {};
  onSnap: (id: string, d: number[]) => void = () => {};
  onEvent: (id: string, e: MpEvent) => void = () => {};
  onOver: (st: Standing[]) => void = () => {};
  onStatus: () => void = () => {};

  constructor(code: string, isHost: boolean, profile: Profile) {
    this.code = code;
    this.isHost = isHost;
    this.me = profile.id;
    this.profile = profile;
    this.connected = isHost;
    let restored: Partial<RoomState> | null = null;
    if (isHost) {
      try {
        const r = JSON.parse(sessionStorage.getItem(SESSION_ROOM) ?? 'null') as RoomState | null;
        if (r && r.code === code) restored = r;
      } catch {
        /* ignore */
      }
    }
    const meP: Player = { ...profile, ready: false, ping: 0, online: true, wins: 0 };
    this.state = {
      code,
      hostId: isHost ? profile.id : '',
      phase: 'lobby',
      settings: restored?.settings ?? DEFAULT_ROOM_SETTINGS(profile.resort),
      players: [meP],
      round: restored?.round ?? 0,
      wolfId: '',
      seriesWinner: restored?.seriesWinner ?? '',
    };
    if (restored?.players) {
      // keep the other players (they reconnect after a resort reload) and everybody's series wins
      const old = restored.players.find((p) => p.id === profile.id);
      if (old) meP.wins = old.wins;
      for (const p of restored.players) {
        if (p.id !== profile.id) {
          this.state.players.push({ ...p, online: false, ready: false });
          this.offlineSince.set(p.id, performance.now());
        }
      }
    }
    sessionStorage.setItem(SESSION, JSON.stringify({ code, host: isHost } satisfies SavedSession));
    this.net = createTransport(code, isHost, {
      onLink: (l) => this.linkUp(l),
      onLinkClosed: (l) => this.linkDown(l),
      onMessage: (l, m) => this.recv(l, m),
      onProblem: (k) => {
        this.problem = k;
        this.onStatus();
      },
    });
    this.persist();
    this.iv = window.setInterval(() => this.tick(), 200);
  }

  // ------------------------------------------------------------ clock
  /** shared clock (host's performance.now()) in ms */
  now(): number {
    return performance.now() + this.offset;
  }

  get host(): Player | undefined {
    return this.state.players.find((p) => p.id === this.state.hostId);
  }

  player(id: string): Player | undefined {
    return this.state.players.find((p) => p.id === id);
  }

  get mePlayer(): Player {
    return this.player(this.me) ?? this.state.players[0];
  }

  // ------------------------------------------------------------ links
  private linkUp(link: string) {
    this.heard.set(link, performance.now());
    if (!this.isHost) {
      this.connected = true;
      this.problem = '';
      this.send('host', { k: 'hello', p: this.profile });
      this.ping();
      this.onStatus();
    }
  }

  private linkDown(link: string) {
    this.heard.delete(link);
    if (this.isHost) {
      const id = this.linkPlayer.get(link);
      this.linkPlayer.delete(link);
      const p = id ? this.player(id) : undefined;
      if (p && ![...this.linkPlayer.values()].includes(p.id)) {
        p.online = false;
        p.ready = false;
        this.offlineSince.set(p.id, performance.now());
        this.broadcastState();
      }
    } else {
      this.connected = false;
      this.onStatus();
    }
  }

  private send(link: string, m: NetMsg) {
    this.net.send(link, m);
  }

  private broadcast(m: NetMsg, except?: string) {
    for (const l of this.net.links()) if (l !== except) this.net.send(l, m);
  }

  private recv(link: string, m: NetMsg) {
    this.heard.set(link, performance.now());
    if (this.isHost) this.hostRecv(link, m);
    else this.guestRecv(m);
  }

  private hostRecv(link: string, m: NetMsg) {
    const id = this.linkPlayer.get(link);
    switch (m.k) {
      case 'hello': {
        const p = m.p as Profile;
        let pl = this.player(p.id);
        if (!pl) {
          if (this.state.players.length >= MAX_PLAYERS) {
            this.send(link, { k: 'full' });
            setTimeout(() => this.net.drop(link), 300);
            return;
          }
          pl = { ...p, ready: false, ping: 0, online: true, wins: 0 };
          this.state.players.push(pl);
        }
        Object.assign(pl, { name: p.name, build: p.build, jacket: p.jacket, resort: p.resort, online: true });
        this.offlineSince.delete(pl.id);
        this.linkPlayer.set(link, pl.id);
        this.broadcastState();
        // a player who reconnects mid-race gets the start again so they can catch up
        if (this.state.phase === 'race' && this.start) this.send(link, { k: 'start', s: this.start });
        return;
      }
      case 'ping':
        this.send(link, { k: 'pong', t: m.t, h: performance.now() });
        if (id) {
          const p = this.player(id);
          if (p) p.ping = Math.round(Number(m.rtt) || 0);
        }
        return;
      case 'bye':
        if (id) this.removePlayer(id);
        this.net.drop(link);
        return;
    }
    if (!id) return;
    const p = this.player(id);
    if (!p) return;
    switch (m.k) {
      case 'profile':
        Object.assign(p, pick(m.p as Partial<Profile>));
        this.broadcastState();
        break;
      case 'ready':
        p.ready = !!m.v;
        this.broadcastState();
        break;
      case 'snap':
        this.broadcast({ k: 'snap', id, d: m.d }, link);
        this.onSnap(id, m.d as number[]);
        break;
      case 'ev':
        this.broadcast({ k: 'ev', id, e: m.e }, link);
        this.handleEvent(id, m.e as MpEvent);
        break;
    }
  }

  private guestRecv(m: NetMsg) {
    switch (m.k) {
      case 'room': {
        const prevPhase = this.state.phase;
        this.state = m.s as RoomState;
        if (prevPhase !== 'lobby' && this.state.phase === 'lobby') this.start = null;
        this.onState();
        break;
      }
      case 'pong': {
        const now = performance.now();
        const rtt = now - Number(m.t);
        this.rtt = rtt;
        this.syncSamples.push({ rtt, off: Number(m.h) + rtt / 2 - now });
        if (this.syncSamples.length > 12) this.syncSamples.shift();
        // the sample with the lowest round trip has the most trustworthy offset
        let best = this.syncSamples[0];
        for (const s of this.syncSamples) if (s.rtt < best.rtt) best = s;
        this.offset = best.off;
        break;
      }
      case 'start':
        this.beginRace(m.s as StartInfo);
        break;
      case 'snap':
        if (m.id !== this.me) this.onSnap(String(m.id), m.d as number[]);
        break;
      case 'ev':
        if (m.id !== this.me) this.handleEvent(String(m.id), m.e as MpEvent);
        break;
      case 'over':
        this.standings = m.st as Standing[];
        this.onOver(this.standings);
        break;
      case 'full':
        this.problem = 'full';
        this.onStatus();
        break;
      case 'closed':
        this.problem = 'closed';
        this.onStatus();
        break;
    }
  }

  private ping() {
    this.lastPing = performance.now();
    this.send('host', { k: 'ping', t: performance.now(), rtt: this.rtt });
  }

  // ------------------------------------------------------------ per frame
  tick() {
    const now = performance.now();
    // heartbeat + clock sync
    if (!this.isHost && this.connected && now - this.lastPing > (this.syncSamples.length < 5 ? 250 : 1000)) this.ping();
    if (this.isHost && now - this.lastBeat > 1000) {
      this.lastBeat = now;
      for (const l of this.net.links()) this.send(l, { k: 'beat' });
    }
    // drop links that went silent
    for (const [l, t] of this.heard) if (now - t > 7000) this.net.drop(l);
    if (!this.isHost) return;
    // forget players who didn't come back
    for (const [id, t] of this.offlineSince) {
      if (now - t > (this.state.phase === 'lobby' ? 45000 : 20000)) this.removePlayer(id);
    }
    this.hostAutoStart();
    this.hostCheckOver();
  }

  private removePlayer(id: string) {
    this.offlineSince.delete(id);
    const i = this.state.players.findIndex((p) => p.id === id);
    if (i > 0 || (i === 0 && id !== this.me)) {
      this.state.players.splice(i, 1);
      this.broadcastState();
    }
  }

  // ------------------------------------------------------------ lobby actions
  setProfile(p: Partial<Profile>) {
    Object.assign(this.profile, pick(p));
    const me = this.mePlayer;
    Object.assign(me, pick(p));
    if (this.isHost) this.broadcastState();
    else {
      this.send('host', { k: 'profile', p: pick(p) });
      this.onState();
    }
  }

  setReady(v: boolean) {
    this.mePlayer.ready = v;
    if (this.isHost) this.broadcastState();
    else {
      this.send('host', { k: 'ready', v });
      this.onState();
    }
  }

  /** host only */
  setSettings(s: Partial<RoomSettings>) {
    if (!this.isHost) return;
    Object.assign(this.state.settings, s);
    // changing what we race un-readies everybody
    for (const p of this.state.players) p.ready = false;
    this.broadcastState();
  }

  /** host only: everyone back to the lobby */
  toLobby() {
    if (!this.isHost) return;
    this.state.phase = 'lobby';
    this.start = null;
    for (const p of this.state.players) p.ready = false;
    this.broadcastState();
  }

  broadcastState() {
    if (!this.isHost) return;
    this.broadcast({ k: 'room', s: this.state });
    this.persist();
    this.onState();
  }

  private persist() {
    if (this.isHost) sessionStorage.setItem(SESSION_ROOM, JSON.stringify(this.state));
  }

  /** everyone online is ready (at least 2 players, all on the right resort) */
  allReady(): boolean {
    const ps = this.state.players;
    return ps.length >= 2 && ps.every((p) => p.online && p.ready && p.resort === this.state.settings.resort);
  }

  private hostAutoStart() {
    if (this.state.phase === 'race' || !this.allReady()) return;
    const st = this.state;
    if (st.seriesWinner) {
      for (const p of st.players) p.wins = 0;
      st.seriesWinner = '';
    }
    st.round++;
    const order = st.players.map((p) => p.id);
    st.wolfId = st.settings.kind === 'tag' ? order[(st.round - 1) % order.length] : '';
    st.phase = 'race';
    for (const p of st.players) p.ready = false;
    const info: StartInfo = { round: st.round, at: this.now() + 5200, wolfId: st.wolfId, order, settings: { ...st.settings } };
    this.broadcastState();
    this.broadcast({ k: 'start', s: info });
    this.beginRace(info);
  }

  private beginRace(s: StartInfo) {
    this.start = s;
    this.results.clear();
    this.scores.clear();
    this.splits.clear();
    this.standings = [];
    this.firstResultAt = 0;
    this.onStart(s);
  }

  // ------------------------------------------------------------ race
  sendSnap(d: number[]) {
    if (this.isHost) this.broadcast({ k: 'snap', id: this.me, d });
    else this.send('host', { k: 'snap', d });
  }

  sendEvent(e: MpEvent) {
    if (this.isHost) this.broadcast({ k: 'ev', id: this.me, e });
    else this.send('host', { k: 'ev', e });
    this.handleEvent(this.me, e);
  }

  private handleEvent(id: string, e: MpEvent) {
    if (e.e === 'finish') {
      if (!this.results.has(id)) {
        this.results.set(id, e.r);
        if (!this.firstResultAt) this.firstResultAt = performance.now();
      }
    } else if (e.e === 'score') this.scores.set(id, e.score);
    else if (e.e === 'split') {
      const a = this.splits.get(id) ?? [];
      a[e.i] = e.time;
      this.splits.set(id, a);
    }
    this.onEvent(id, e);
  }

  private hostCheckOver() {
    const st = this.state;
    const s = this.start;
    if (st.phase !== 'race' || !s) return;
    const now = this.now();
    const racers = st.players.filter((p) => s.order.includes(p.id));
    const online = racers.filter((p) => p.online);
    let over = false;
    if (s.settings.kind === 'park') {
      over = now > s.at + PARK_SECONDS * 1000 + 2500 || online.every((p) => this.results.has(p.id));
    } else {
      const runners = online.filter((p) => p.id !== s.wolfId);
      const counted = s.settings.kind === 'tag' ? runners : online;
      over = counted.every((p) => this.results.has(p.id));
      if (this.firstResultAt && performance.now() - this.firstResultAt > FINISH_GRACE * 1000) over = true;
    }
    // nobody left to race against, or the race is taking forever
    if (online.length < 1 || now > s.at + 8 * 60 * 1000) over = true;
    if (!over) return;
    const standings = this.computeStandings(s, racers.map((p) => p.id));
    this.standings = standings;
    const win = standings[0];
    if (win && (win.status === 'ok' || s.settings.kind === 'park' || win.wolf)) {
      const p = this.player(win.id);
      if (p) {
        p.wins++;
        if (st.settings.series > 1 && p.wins >= Math.ceil(st.settings.series / 2)) st.seriesWinner = p.id;
      }
    }
    st.phase = 'results';
    for (const p of st.players) p.ready = false;
    this.broadcastState();
    this.broadcast({ k: 'over', st: standings });
    this.onOver(standings);
  }

  computeStandings(s: StartInfo, ids: string[]): Standing[] {
    return computeStandings(s, ids, this.results, this.scores);
  }

  /** leave the room (host: closes it for everyone) */
  leave() {
    if (this.isHost) this.broadcast({ k: 'closed' });
    else this.send('host', { k: 'bye' });
    clearInterval(this.iv);
    clearSession();
    setTimeout(() => this.net.close(), 150);
  }

  /** before a page reload (resort switch): keep the session, just close the transport */
  suspend() {
    clearInterval(this.iv);
    this.persist();
    this.net.close();
  }
}

function pick(p: Partial<Profile>): Partial<Profile> {
  const o: Partial<Profile> = {};
  if (typeof p.name === 'string') o.name = p.name.slice(0, 16);
  if (p.build === 'slim' || p.build === 'classic' || p.build === 'big') o.build = p.build;
  if (typeof p.jacket === 'number') o.jacket = p.jacket | 0;
  if (typeof p.resort === 'string') o.resort = p.resort;
  return o;
}

/** final order of a round (pure, unit tested) */
export function computeStandings(s: StartInfo, ids: string[], results: Map<string, PlayerResult>, scores: Map<string, number>): Standing[] {
  const dnf: PlayerResult = { status: 'dnf', time: Infinity, raw: Infinity, penalty: 0, score: 0, topSpeed: 0, stars: 0, caught: 0 };
  const rows: Standing[] = ids.map((id) => {
    const r = results.get(id) ?? { ...dnf, score: scores.get(id) ?? 0 };
    return { ...r, id, place: 0, wolf: id === s.wolfId };
  });
  const kind = s.settings.kind;
  if (kind === 'park') {
    rows.sort((a, b) => b.score - a.score);
  } else if (kind === 'tag') {
    const wolf = rows.find((r) => r.wolf);
    const runners = rows.filter((r) => !r.wolf);
    const caught = runners.filter((r) => r.status === 'caught').length;
    if (wolf) wolf.caught = caught;
    const ok = runners.filter((r) => r.status === 'ok').sort((a, b) => a.time - b.time);
    const out = runners.filter((r) => r.status !== 'ok');
    // the wolf wins by catching everyone; otherwise the runners who made it finish ahead of the wolf
    const ordered = caught === runners.length && runners.length > 0 && wolf ? [wolf, ...out, ...ok] : [...ok, ...(wolf ? [wolf] : []), ...out];
    rows.splice(0, rows.length, ...ordered);
  } else {
    rows.sort((a, b) => (a.status === 'ok' ? a.time : 1e9) - (b.status === 'ok' ? b.time : 1e9));
  }
  rows.forEach((r, i) => (r.place = i + 1));
  return rows;
}
