// Multiplayer room: lobby state (host is the authority), clock sync, relay of snapshots / events, standings.
import { createTransport, type NetMsg, type DroppableTransport } from './transport';
import type { WeatherId } from '../data/course';

/** race / park / tag are free-for-all; pack (Wolf Pack) and teamtag (Team Wolf Tag) are team modes */
export type MpKind = 'race' | 'park' | 'tag' | 'pack' | 'teamtag';
export type BotTier = 'easy' | 'normal' | 'hard' | 'boss';
export const BOT_TIERS: BotTier[] = ['easy', 'normal', 'hard', 'boss'];
/** jacket index per bot tier: green, yellow, red, black */
export const BOT_JACKET: Record<BotTier, number> = { easy: 2, normal: 3, hard: 0, boss: 7 };
const BOT_NAMES: Record<BotTier, string[]> = {
  easy: ['Bruno', 'Lotte', 'Pepe', 'Mila'],
  normal: ['Anja', 'Tomek', 'Giulia', 'Felix'],
  hard: ['Marco', 'Kasia', 'Lukas', 'Elsa'],
  boss: ['The Boss'],
};
export const isTeamKind = (k: MpKind) => k === 'pack' || k === 'teamtag';
/** team modes that run on the clock, with laps of the run */
export const isTimedTeamKind = isTeamKind;
/** Team Wolf Tag: after a tag nobody can tag for this long (no instant tag-backs) (s) */
export const TAG_GRACE = 3;
export type TimeOfDay = 'morning' | 'noon' | 'afternoon' | 'sunset';
export type MpRoute = 'olimpia' | 'red' | 'blue';
export type Build = 'slim' | 'classic' | 'big';

export const TIME_MINUTES: Record<TimeOfDay, number> = { morning: 9 * 60 + 30, noon: 12 * 60, afternoon: 15 * 60, sunset: 16 * 60 + 45 };
export const MAX_PLAYERS = 8;
export const TEAM_MAX = 4;
export const TEAM_NAMES = ['blue', 'red'] as const;
/** jacket colour index per team (blue, red) */
export const TEAM_JACKET = [1, 0] as const;
/** Snow Park battle length (s) */
export const PARK_SECONDS = 90;
/** online laps: seconds a chairlift ride back up takes at normal speed (the real lifts are sped up to this) */
export const MP_LIFT_SECONDS = 26;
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
  /** Wolf Pack: wolves on the run */
  wolves: number;
  /** Wolf Pack / Team Wolf Tag: round length (s) */
  packTime?: number;
  /** triple-tap Space super jumps per round: -1 unlimited, 0 off */
  superJumps?: number;
  /** R (back to the last checkpoint) and Shift+R (back to the start) allowed */
  respawn?: boolean;
}

/** Wolf Pack round length choices (s) */
export const PACK_TIMES = [120, 180, 300] as const;
export const packSeconds = (s: RoomSettings) => s.packTime && s.packTime > 0 ? s.packTime : 180;

export interface Player {
  id: string;
  name: string;
  build: Build;
  /** skis or a snowboard */
  gear?: Gear;
  jacket: number;
  ready: boolean;
  /** resort this player's world is built for */
  resort: string;
  ping: number;
  online: boolean;
  wins: number;
  /** computer player (simulated on the host) */
  bot?: BotTier;
  /** team in team modes: 0 = blue, 1 = red */
  team: 0 | 1;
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
  /** Team Wolf Tag: the team that starts as the wolves */
  wolfTeam?: 0 | 1;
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
  /** metres skied down the run (Wolf Pack: in all laps together) */
  dist?: number;
}

export interface Standing extends PlayerResult {
  id: string;
  place: number;
  wolf: boolean;
  team: 0 | 1;
}

export interface TeamResult {
  team: 0 | 1;
  place: number;
  /** Wolf Pack: one point for every time a wolf caught someone on the other team; Team Wolf Tag: tags made */
  points: number;
  /** Team Wolf Tag: this team were the wolves when time ran out (and lost) */
  wolf?: boolean;
  finished: number;
  caught: number;
  members: number;
  best: number;
  dist: number;
}

export type MpEvent =
  | { e: 'split'; i: number; time: number }
  | { e: 'finish'; r: PlayerResult }
  | { e: 'score'; score: number }
  | { e: 'emote'; i: number }
  | { e: 'hit'; by: string; hard: boolean }
  | { e: 'caught'; by: string }
  /** "find me": a trail on the snow leads the others (teammates in team modes) to this player */
  | { e: 'ping' }
  /** a snowy owl snatched me to this chair: my teammates get flown to the same chair */
  | { e: 'owl'; lift: number; chair: number; seat: number }
  | { e: 'owlhit'; who: string }
  /** Team Wolf Tag (host): `by` tagged `who`, so `who`'s team are the wolves now */
  | { e: 'swap'; team: 0 | 1; by: string; who: string };

export type Gear = 'ski' | 'board';

export interface Profile {
  id: string;
  name: string;
  build: Build;
  gear?: Gear;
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
  resort, route: 'olimpia', kind: 'race', weather: 'bluebird', time: 'noon', collisions: true, boost: -1, ghosts: false, series: 1, wolves: 50, packTime: 180, superJumps: -1, respawn: true,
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
  /** Wolf Pack: times each skier was caught this round (Team Wolf Tag: times tagged; tags made go in `scores`) */
  packCaught = new Map<string, number>();
  /** Team Wolf Tag: the team that are the wolves right now, and when they last changed (host clock ms) */
  tagWolf: 0 | 1 = 0;
  tagAt = 0;
  private firstResultAt = 0;
  /** players the host removed: they can't come back to this room */
  private kicked = new Set<string>();
  teams: TeamResult[] = [];

  onState: () => void = () => {};
  onStart: (s: StartInfo) => void = () => {};
  onSnap: (id: string, d: number[]) => void = () => {};
  /** Wolf Pack: the host's wolves */
  onPack: (d: number[]) => void = () => {};
  onEvent: (id: string, e: MpEvent) => void = () => {};
  onOver: (st: Standing[], teams: TeamResult[]) => void = () => {};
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
    const meP: Player = { ...profile, ready: false, ping: 0, online: true, wins: 0, team: 0 };
    this.state = {
      code,
      hostId: isHost ? profile.id : '',
      phase: 'lobby',
      settings: { ...DEFAULT_ROOM_SETTINGS(profile.resort), ...(restored?.settings ?? {}) },
      players: [meP],
      round: restored?.round ?? 0,
      wolfId: '',
      seriesWinner: restored?.seriesWinner ?? '',
    };
    if (restored?.players) {
      // keep the other players (they reconnect after a resort reload) and everybody's series wins
      const old = restored.players.find((p) => p.id === profile.id);
      if (old) {
        meP.wins = old.wins;
        meP.team = old.team ?? 0;
      }
      for (const p of restored.players) {
        if (p.id === profile.id) continue;
        if (p.bot) {
          this.state.players.push({ ...p, online: true, ready: true, resort: this.state.settings.resort });
          continue;
        }
        this.state.players.push({ ...p, online: false, ready: false });
        this.offlineSince.set(p.id, performance.now());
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
        if (this.kicked.has(p.id)) {
          this.send(link, { k: 'kicked' });
          setTimeout(() => this.net.drop(link), 300);
          return;
        }
        let pl = this.player(p.id);
        if (!pl) {
          if (this.state.players.length >= MAX_PLAYERS) {
            // a bot gives up its seat for a real player
            const bot = [...this.state.players].reverse().find((x) => x.bot);
            if (bot) this.state.players.splice(this.state.players.indexOf(bot), 1);
          }
          if (this.state.players.length >= MAX_PLAYERS) {
            this.send(link, { k: 'full' });
            setTimeout(() => this.net.drop(link), 300);
            return;
          }
          pl = { ...p, ready: false, ping: 0, online: true, wins: 0, team: this.openTeam() };
          this.state.players.push(pl);
        }
        Object.assign(pl, { name: p.name, build: p.build, gear: p.gear ?? 'ski', jacket: p.jacket, resort: p.resort, online: true });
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
      case 'pk':
        this.onPack(m.d as number[]);
        break;
      case 'snap':
        if (m.id !== this.me) this.onSnap(String(m.id), m.d as number[]);
        break;
      case 'ev':
        if (m.id !== this.me) this.handleEvent(String(m.id), m.e as MpEvent);
        break;
      case 'over':
        this.standings = m.st as Standing[];
        this.teams = (m.tm as TeamResult[]) ?? [];
        this.onOver(this.standings, this.teams);
        break;
      case 'kicked':
        this.problem = 'kicked';
        this.onStatus();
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
    for (const p of this.state.players) {
      if (p.bot) {
        p.online = true;
        p.ready = true;
        p.resort = this.state.settings.resort;
      }
    }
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

  // ------------------------------------------------------------ host: bots, kicks, teams
  /** the team with room for one more (the smaller one) */
  private openTeam(): 0 | 1 {
    const n = [0, 0];
    for (const p of this.state.players) n[p.team ?? 0]++;
    return n[1] < n[0] ? 1 : 0;
  }

  teamCount(team: 0 | 1) {
    return this.state.players.filter((p) => (p.team ?? 0) === team).length;
  }

  /** host: add a computer player (team: for team modes) */
  addBot(tier: BotTier, team?: 0 | 1) {
    if (!this.isHost || this.state.players.length >= MAX_PLAYERS) return;
    const t = team ?? this.openTeam();
    if (isTeamKind(this.state.settings.kind) && this.teamCount(t) >= TEAM_MAX) return;
    const used = new Set(this.state.players.map((p) => p.name));
    const name = BOT_NAMES[tier].find((n) => !used.has(n)) ?? `${BOT_NAMES[tier][0]} ${this.state.players.length + 1}`;
    this.state.players.push({
      id: 'bot-' + Math.random().toString(36).slice(2, 8), name, build: 'classic', jacket: BOT_JACKET[tier], ready: true,
      // about one bot in three rides a snowboard
      gear: Math.random() < 0.33 ? 'board' : 'ski',
      resort: this.state.settings.resort, ping: 0, online: true, wins: 0, bot: tier, team: t,
    });
    this.broadcastState();
  }

  /** host: remove a bot, or kick a player out of the room */
  kick(id: string) {
    if (!this.isHost || id === this.me) return;
    const p = this.player(id);
    if (!p) return;
    if (!p.bot) {
      this.kicked.add(id);
      for (const [l, pid] of this.linkPlayer) {
        if (pid === id) {
          this.send(l, { k: 'kicked' });
          setTimeout(() => this.net.drop(l), 300);
        }
      }
    }
    this.offlineSince.delete(id);
    this.state.players.splice(this.state.players.indexOf(p), 1);
    this.broadcastState();
  }

  /** host: move a player to the other team */
  setTeam(id: string, team: 0 | 1) {
    if (!this.isHost) return;
    const p = this.player(id);
    if (!p || p.team === team || this.teamCount(team) >= TEAM_MAX) return;
    p.team = team;
    if (!p.bot) p.ready = false;
    this.broadcastState();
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
    for (const p of this.state.players) {
      p.ready = !!p.bot;
      if (p.bot) p.resort = this.state.settings.resort;
    }
    // switching to teams: split the room into two even sides (max 4 each)
    if (s.kind && isTeamKind(s.kind)) {
      const n = [0, 0];
      for (const p of this.state.players) {
        let t = p.team ?? 0;
        if (n[t] >= TEAM_MAX) t = t === 0 ? 1 : 0;
        p.team = t;
        n[t]++;
      }
    }
    this.broadcastState();
  }

  /** host only: everyone back to the lobby */
  toLobby() {
    if (!this.isHost) return;
    this.state.phase = 'lobby';
    this.start = null;
    for (const p of this.state.players) p.ready = !!p.bot;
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
    if (ps.length < 2 || !ps.some((p) => !p.bot)) return false;
    if (isTeamKind(this.state.settings.kind) && (this.teamCount(0) < 1 || this.teamCount(1) < 1)) return false;
    return ps.every((p) => p.bot || (p.online && p.ready && p.resort === this.state.settings.resort));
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
    for (const p of st.players) p.ready = !!p.bot;
    const info: StartInfo = { round: st.round, at: this.now() + 5200, wolfId: st.wolfId, order, settings: { ...st.settings } };
    // Team Wolf Tag: the teams take turns starting as the wolves
    if (st.settings.kind === 'teamtag') info.wolfTeam = (st.round % 2) as 0 | 1;
    this.broadcastState();
    this.broadcast({ k: 'start', s: info });
    this.beginRace(info);
  }

  private beginRace(s: StartInfo) {
    this.start = s;
    this.results.clear();
    this.scores.clear();
    this.splits.clear();
    this.packCaught.clear();
    this.tagWolf = s.wolfTeam ?? 0;
    this.tagAt = 0;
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

  /** host: the Wolf Pack wolves */
  sendPack(d: number[]) {
    if (this.isHost) this.broadcast({ k: 'pk', d });
  }

  /** host: a bot's snapshot / event, sent as if the bot were a player */
  sendSnapAs(id: string, d: number[]) {
    if (this.isHost) this.broadcast({ k: 'snap', id, d });
  }

  sendEventAs(id: string, e: MpEvent) {
    if (!this.isHost) return;
    this.broadcast({ k: 'ev', id, e });
    this.handleEvent(id, e);
  }

  private handleEvent(id: string, e: MpEvent) {
    if (e.e === 'finish') {
      if (!this.results.has(id)) {
        this.results.set(id, e.r);
        if (!this.firstResultAt && e.r.status === 'ok') this.firstResultAt = performance.now();
      }
    } else if (e.e === 'score') this.scores.set(id, e.score);
    else if (e.e === 'caught' && e.by === 'wolf' && this.start?.settings.kind === 'pack') this.packCaught.set(id, (this.packCaught.get(id) ?? 0) + 1);
    else if (e.e === 'caught' && this.start?.settings.kind === 'teamtag') this.hostTag(e.by, id);
    else if (e.e === 'swap') {
      this.tagWolf = e.team;
      this.tagAt = this.now();
      this.scores.set(e.by, (this.scores.get(e.by) ?? 0) + 1);
      this.packCaught.set(e.who, (this.packCaught.get(e.who) ?? 0) + 1);
    }
    else if (e.e === 'split') {
      const a = this.splits.get(id) ?? [];
      a[e.i] = e.time;
      this.splits.set(id, a);
    }
    this.onEvent(id, e);
  }

  /** Team Wolf Tag: can a tag happen right now? (not in the few seconds after the last one) */
  tagOpen(): boolean {
    const s = this.start;
    if (!s || s.settings.kind !== 'teamtag' || this.state.phase !== 'race') return false;
    const now = this.now();
    return now - this.tagAt >= TAG_GRACE * 1000 && now < s.at + packSeconds(s.settings) * 1000;
  }

  /** Team Wolf Tag (host decides): a wolf `by` touched `who`; if it holds, `who`'s team become the wolves */
  hostTag(by: string, who: string) {
    if (!this.isHost || !this.tagOpen()) return;
    const tb = this.player(by)?.team ?? 0;
    const tw = this.player(who)?.team ?? 0;
    if (tb !== this.tagWolf || tw === this.tagWolf) return;
    this.sendEvent({ e: 'swap', team: tw, by, who });
  }

  private hostCheckOver() {
    const st = this.state;
    const s = this.start;
    if (st.phase !== 'race' || !s) return;
    const now = this.now();
    const racers = st.players.filter((p) => s.order.includes(p.id));
    const online = racers.filter((p) => p.online);
    let over = false;
    if (s.settings.kind === 'park' || isTimedTeamKind(s.settings.kind)) {
      // on the clock
      const secs = s.settings.kind === 'park' ? PARK_SECONDS : packSeconds(s.settings);
      over = now > s.at + secs * 1000 + 2500 || online.every((p) => this.results.has(p.id));
    } else {
      const runners = online.filter((p) => p.id !== s.wolfId);
      const counted = s.settings.kind === 'tag' ? runners : online;
      over = counted.every((p) => this.results.has(p.id));
      if (this.firstResultAt && performance.now() - this.firstResultAt > FINISH_GRACE * 1000) over = true;
    }
    // nobody left to race against, or the race is taking forever
    if (online.length < 1 || now > s.at + (isTimedTeamKind(s.settings.kind) ? packSeconds(s.settings) + 60 : 8 * 60) * 1000) over = true;
    if (!over) return;
    const teamOf = new Map(racers.map((p) => [p.id, (p.team ?? 0) as 0 | 1]));
    const standings = this.computeStandings(s, racers.map((p) => p.id), teamOf);
    const teams = isTeamKind(s.settings.kind) ? computeTeams(standings, s.settings.kind === 'teamtag' ? this.tagWolf : undefined) : [];
    this.standings = standings;
    this.teams = teams;
    const need = Math.ceil(st.settings.series / 2);
    const award = (id: string) => {
      const p = this.player(id);
      if (!p) return;
      p.wins++;
      if (st.settings.series > 1 && p.wins >= need) st.seriesWinner = p.id;
    };
    if (teams.length) {
      // the whole winning team scores (no point for a draw)
      if (teams[0] && teams[1] && teams[0].place !== teams[1].place) for (const r of standings) if (r.team === teams[0].team) award(r.id);
    } else {
      const win = standings[0];
      if (win && (win.status === 'ok' || s.settings.kind === 'park' || win.wolf)) award(win.id);
    }
    st.phase = 'results';
    for (const p of st.players) p.ready = !!p.bot;
    this.broadcastState();
    this.broadcast({ k: 'over', st: standings, tm: teams });
    this.onOver(standings, teams);
  }

  computeStandings(s: StartInfo, ids: string[], teamOf = new Map<string, 0 | 1>()): Standing[] {
    return computeStandings(s, ids, this.results, this.scores, teamOf, this.packCaught);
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
  if (p.gear === 'ski' || p.gear === 'board') o.gear = p.gear;
  if (typeof p.jacket === 'number') o.jacket = p.jacket | 0;
  if (typeof p.resort === 'string') o.resort = p.resort;
  return o;
}

/** final order of a round (pure, unit tested) */
export function computeStandings(s: StartInfo, ids: string[], results: Map<string, PlayerResult>, scores: Map<string, number>,
  teamOf: Map<string, 0 | 1> = new Map(), packCaught: Map<string, number> = new Map()): Standing[] {
  const dnf: PlayerResult = { status: 'dnf', time: Infinity, raw: Infinity, penalty: 0, score: 0, topSpeed: 0, stars: 0, caught: 0 };
  const rows: Standing[] = ids.map((id) => {
    const r = results.get(id) ?? { ...dnf, score: scores.get(id) ?? 0 };
    return { ...r, id, place: 0, wolf: id === s.wolfId, team: teamOf.get(id) ?? 0 };
  });
  const kind = s.settings.kind;
  if (kind === 'pack') {
    // the catches everybody saw happen count (also for someone who left early)
    for (const r of rows) r.caught = Math.max(r.caught ?? 0, packCaught.get(r.id) ?? 0);
    // fewest times caught, then who skied furthest; anyone who gave up goes last
    rows.sort((a, b) => (a.status === 'dnf' ? 1 : 0) - (b.status === 'dnf' ? 1 : 0) || a.caught - b.caught || (b.dist ?? 0) - (a.dist ?? 0));
  } else if (kind === 'teamtag') {
    // tags made (score), then fewest times tagged
    for (const r of rows) {
      r.caught = Math.max(r.caught ?? 0, packCaught.get(r.id) ?? 0);
      r.score = Math.max(r.score ?? 0, scores.get(r.id) ?? 0);
    }
    rows.sort((a, b) => (a.status === 'dnf' ? 1 : 0) - (b.status === 'dnf' ? 1 : 0) || b.score - a.score || a.caught - b.caught);
  } else if (kind === 'park') {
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

/** team results. Wolf Pack: a point for every time a wolf caught someone on the other team; more points wins
 *  (equal = draw). Team Wolf Tag (wolfTeam given): the team that were the wolves when time ran out loses. */
export function computeTeams(rows: Standing[], wolfTeam?: 0 | 1): TeamResult[] {
  const tagMode = wolfTeam !== undefined;
  const lost = [0, 1].map((team) => rows.filter((r) => r.team === team).reduce((a, r) => a + (r.caught ?? 0), 0));
  const teams: TeamResult[] = ([0, 1] as const).map((team) => {
    const m = rows.filter((r) => r.team === team);
    const ok = m.filter((r) => r.status === 'ok');
    return {
      team, place: 0,
      points: tagMode ? m.reduce((a, r) => a + (r.score ?? 0), 0) : lost[team ? 0 : 1],
      wolf: tagMode ? team === wolfTeam : undefined,
      members: m.length, finished: ok.length, caught: lost[team],
      best: ok.length ? Math.min(...ok.map((r) => r.time)) : Infinity,
      dist: m.reduce((a, r) => a + (r.dist ?? 0), 0),
    };
  });
  const cmp = tagMode
    ? (a: TeamResult, b: TeamResult) => (a.wolf ? 1 : 0) - (b.wolf ? 1 : 0)
    : (a: TeamResult, b: TeamResult) => b.points - a.points;
  teams.sort(cmp);
  teams[0].place = 1;
  teams[1].place = cmp(teams[0], teams[1]) === 0 ? 1 : 2;
  return teams;
}
