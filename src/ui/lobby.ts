// Multiplayer screens: create / join, the room lobby (players, profile, race settings, ready), results.
import { h } from './dom';
import { t } from './i18n';
import { RESORTS } from '../data/course';
import { formatTime, medalFor } from '../modes/timing';
import {
  cleanCode, MAX_PLAYERS, TEAM_MAX, TEAM_JACKET, BOT_TIERS, isTeamKind, PACK_TIMES, packSeconds,
  type Room, type RoomSettings, type Standing, type StartInfo, type Profile, type MpRoute, type Player, type BotTier, type TeamResult,
} from '../net/room';
import { JACKETS, jacketCss } from '../net/remote';

const MEDAL_ICON: Record<string, string> = { record: '🏆', gold: '🥇', silver: '🥈', bronze: '🥉' };
export const BOT_ICON: Record<BotTier, string> = { easy: '🟢', normal: '🟡', hard: '🔴', boss: '⚫' };
const teamName = (team: number) => t('mp.team.' + (team ? 'red' : 'blue'));

function chip(label: string, on: boolean, fn: () => void, disabled = false, title = '') {
  return h('button', { class: `chip ${on ? 'on' : ''}`, disabled: disabled || undefined, title: title || undefined, onclick: () => !disabled && fn() }, label);
}

function row(label: string, ...content: (HTMLElement | HTMLElement[])[]) {
  return h('div', { class: 'picker' }, h('span', { class: 'pk' }, label), ...content);
}

function stopKeys(i: HTMLInputElement) {
  // typing a name must not steer the skier or open menus
  i.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') e.stopPropagation();
  });
}

// ------------------------------------------------------------------ create / join
export interface EntryApi {
  name: string;
  code: string;
  local: boolean;
  click: () => void;
  onName: (n: string) => void;
  onCreate: () => void;
  onJoin: (code: string) => void;
  onBack: () => void;
}

export class EntryView {
  readonly el: HTMLElement;
  private err: HTMLElement;

  constructor(api: EntryApi) {
    const name = h('input', { class: 'mp-input', maxlength: 16, placeholder: t('mp.namePh'), value: api.name }) as HTMLInputElement;
    const code = h('input', { class: 'mp-input code', maxlength: 4, placeholder: 'ABCD', value: api.code, autocapitalize: 'characters', spellcheck: 'false' }) as HTMLInputElement;
    stopKeys(name);
    stopKeys(code);
    this.err = h('div', { class: 'mp-err' });
    const needName = () => {
      const n = name.value.trim();
      if (!n) {
        this.setError(t('mp.needName'));
        name.focus();
        return false;
      }
      api.onName(n);
      return true;
    };
    const join = () => {
      const c = cleanCode(code.value);
      if (c.length !== 4) {
        this.setError(t('mp.needCode'));
        code.focus();
        return;
      }
      if (!needName()) return;
      api.click();
      api.onJoin(c);
    };
    name.addEventListener('input', () => api.onName(name.value.trim()));
    code.addEventListener('input', () => {
      code.value = cleanCode(code.value);
    });
    code.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') join();
    });
    this.el = h('div', { class: 'screen dim' },
      h('div', { class: 'panel glass mp-entry' },
        h('h2', null, t('mp.title')),
        h('p', { class: 'sub' }, t('mp.entrySub')),
        h('label', { class: 'mp-label' }, t('mp.yourName')), name,
        h('button', { class: 'btn primary wide', onclick: () => { if (needName()) { api.click(); api.onCreate(); } } }, '＋ ' + t('mp.create')),
        h('div', { class: 'mp-or' }, h('span', null, t('mp.orJoin'))),
        h('div', { class: 'mp-join' }, code, h('button', { class: 'btn', onclick: join }, t('mp.join'))),
        this.err,
        h('p', { class: 'mp-note' }, api.local ? t('mp.localNote') : t('mp.netNote')),
        h('button', { class: 'btn ghost', onclick: () => { api.click(); api.onBack(); } }, '‹ ' + t('menu.back'))));
    setTimeout(() => (api.name ? code : name).focus(), 50);
  }

  setError(msg: string) {
    this.err.textContent = msg;
  }
}

// ------------------------------------------------------------------ lobby
export interface LobbyApi {
  room: Room;
  click: () => void;
  onProfile: (p: Partial<Profile>) => void;
  onReady: () => void;
  onSetting: (s: Partial<RoomSettings>) => void;
  onAddBot: (tier: BotTier, team?: 0 | 1) => void;
  onKick: (id: string) => void;
  onTeam: (id: string, team: 0 | 1) => void;
  onLeave: () => void;
  copyLink: () => void;
}

export class LobbyView {
  readonly el: HTMLElement;
  private api: LobbyApi;
  private players: HTMLElement;
  private me: HTMLElement;
  private settingsBox: HTMLElement;
  private foot: HTMLElement;
  private status: HTMLElement;
  private conn: HTMLElement;
  private nameInput: HTMLInputElement;
  private forcedStatus = '';

  constructor(api: LobbyApi) {
    this.api = api;
    const room = api.room;
    this.players = h('div', { class: 'mp-players' });
    this.me = h('div', { class: 'mp-me' });
    this.settingsBox = h('div', { class: 'mp-settings' });
    this.foot = h('div', { class: 'mp-foot' });
    this.status = h('div', { class: 'mp-status' });
    this.conn = h('div', { class: 'mp-conn' });
    this.nameInput = h('input', { class: 'mp-input', maxlength: 16, value: room.mePlayer.name }) as HTMLInputElement;
    stopKeys(this.nameInput);
    let nameTimer = 0;
    this.nameInput.addEventListener('input', () => {
      clearTimeout(nameTimer);
      nameTimer = window.setTimeout(() => {
        const n = this.nameInput.value.trim();
        if (n) api.onProfile({ name: n });
      }, 350);
    });
    this.el = h('div', { class: 'screen dim' },
      h('div', { class: 'panel glass mp-lobby' },
        h('div', { class: 'mp-head' },
          h('div', null, h('h2', null, t('mp.title')), this.conn),
          h('div', { class: 'mp-code' },
            h('span', { class: 'k' }, t('mp.roomCode')),
            h('b', null, room.code),
            h('button', { class: 'btn', onclick: () => { api.click(); api.copyLink(); } }, '🔗 ' + t('mp.copyLink')))),
        h('div', { class: 'mp-grid' },
          h('div', { class: 'mp-col' },
            h('h3', null, t('mp.players')), this.players,
            h('h3', null, t('mp.you')),
            h('div', { class: 'mp-me-name' }, this.nameInput), this.me),
          h('div', { class: 'mp-col' }, h('h3', null, t('mp.raceSettings')), this.settingsBox)),
        this.status,
        this.foot));
  }

  setStatus(s: string) {
    this.forcedStatus = s;
    this.render();
  }

  render() {
    const api = this.api;
    const room = api.room;
    const st = room.state;
    const s = st.settings;
    const host = room.isHost;
    const resortName = (id: string) => RESORTS.find((r) => r.id === id)?.name ?? id;
    // connection line
    this.conn.textContent = !room.connected
      ? `⚠ ${room.isHost ? '' : t('mp.connecting')}`
      : host ? `👑 ${t('mp.youHost')}` : `📶 ${Math.round(room.rtt)} ms · ${t('mp.hostIs', { name: room.host?.name ?? '…' })}`;
    this.conn.classList.toggle('bad', !room.connected);

    // players: free-for-all list, or two team columns
    const series = s.series > 1;
    const teams = isTeamKind(s.kind);
    const playerRow = (p: Player) => {
      const loading = p.resort !== s.resort;
      const badge = p.bot ? h('span', { class: 'badge bot' }, `${BOT_ICON[p.bot]} ${t('mp.bot.' + p.bot)}`)
        : !p.online ? h('span', { class: 'badge off' }, t('mp.offline'))
          : loading ? h('span', { class: 'badge wait' }, t('mp.loading'))
            : p.ready ? h('span', { class: 'badge ok' }, '✓ ' + t('mp.ready'))
              : h('span', { class: 'badge' }, t('mp.notReady'));
      const sub = p.bot ? t('mp.bot.' + p.bot + '.desc')
        : `${p.gear === 'board' ? '🏂' : '⛷'} ${t('build.' + p.build)}${p.id !== room.me && p.online ? ` · ${p.ping} ms` : ''}`;
      const other = (p.team ?? 0) === 0 ? 1 : 0;
      const canSwitch = host && teams && room.teamCount(other) < TEAM_MAX;
      return h('div', { class: `mp-player ${p.id === room.me ? 'me' : ''} ${p.bot ? 'is-bot' : ''}` },
        h('i', { class: 'swatch', style: { background: jacketCss(teams ? TEAM_JACKET[p.team ?? 0] : p.jacket) } }),
        h('div', { class: 'who' },
          h('b', null, (p.id === st.hostId ? '👑 ' : '') + (p.bot && teams ? BOT_ICON[p.bot] + ' ' : '') + p.name + (p.id === room.me ? ` (${t('mp.youShort')})` : '')),
          h('small', null, `${sub}${series ? ` · ${'★'.repeat(p.wins)}${'☆'.repeat(Math.max(0, Math.ceil(s.series / 2) - p.wins))}` : ''}`)),
        badge,
        canSwitch ? h('button', { class: 'mp-x swap', title: t('mp.switchTeam'), 'aria-label': t('mp.switchTeam'), onclick: () => api.onTeam(p.id, other as 0 | 1) }, '⇄') : '',
        host && p.id !== room.me ? h('button', { class: 'mp-x', title: p.bot ? t('mp.removeBot') : t('mp.kick'), 'aria-label': p.bot ? t('mp.removeBot') : t('mp.kick'), onclick: () => api.onKick(p.id) }, '✕') : '');
    };
    const emptyRow = (label: string, team?: 0 | 1) => h('div', { class: 'mp-player empty' },
      h('i', { class: 'swatch' }),
      h('div', { class: 'who' }, h('small', null, label)),
      host ? h('div', { class: 'mp-bots', title: t('mp.addBot') }, BOT_TIERS.map((tier) =>
        h('button', { class: `mp-bot ${tier}`, title: `${t('mp.addBot')}: ${t('mp.bot.' + tier)} — ${t('mp.bot.' + tier + '.desc')}`, 'aria-label': `${t('mp.addBot')}: ${t('mp.bot.' + tier)}`,
          onclick: () => api.onAddBot(tier, team) }, BOT_ICON[tier]))) : '');
    const free = MAX_PLAYERS - st.players.length;
    if (!teams) {
      const slots = st.players.map(playerRow);
      for (let i = 0; i < free; i++) {
        slots.push(emptyRow(i === 0 && st.players.length === 1 ? t('mp.waitingFriend', { code: room.code }) : host ? t('mp.openSlotBot') : t('mp.openSlot')));
      }
      this.players.className = 'mp-players';
      this.players.replaceChildren(...slots);
    } else {
      const cols = ([0, 1] as const).map((team) => {
        const ps = st.players.filter((p) => (p.team ?? 0) === team);
        const room4 = Math.min(TEAM_MAX - ps.length, free);
        const slots = ps.map(playerRow);
        for (let i = 0; i < Math.max(0, room4); i++) slots.push(emptyRow(host ? t('mp.openSlotBot') : t('mp.openSlot'), team));
        return h('div', { class: `mp-team t${team}` },
          h('div', { class: 'mp-team-head' }, h('i', { class: 'swatch', style: { background: jacketCss(TEAM_JACKET[team]) } }), h('b', null, teamName(team)), h('small', null, ` ${ps.length}/${TEAM_MAX}`)),
          ...slots);
      });
      this.players.className = 'mp-players teams';
      this.players.replaceChildren(...cols);
    }

    // my look
    const me = room.mePlayer;
    this.me.replaceChildren(
      row(t('menu.skier'), (['slim', 'classic', 'big'] as const).map((b) => chip(t('build.' + b), me.build === b, () => { api.click(); api.onProfile({ build: b }); }))),
      row(t('menu.gear'), (['ski', 'board'] as const).map((g) => chip(t('gear.' + g), (me.gear ?? 'ski') === g, () => { api.click(); api.onProfile({ gear: g }); }))),
      row(t('mp.jacket'), h('div', { class: 'swatches' }, JACKETS.map((_, i) =>
        h('button', { class: `sw ${me.jacket === i ? 'on' : ''}`, style: { background: jacketCss(i) }, 'aria-label': `${t('mp.jacket')} ${i + 1}`, onclick: () => { api.click(); api.onProfile({ jacket: i }); } })))),
      teams ? h('div', { class: 'mp-hint' }, t('mp.teamJacket')) : '',
    );

    // race settings (host edits, guests see them)
    const set = (v: Partial<RoomSettings>) => {
      api.click();
      api.onSetting(v);
    };
    const resort = RESORTS.find((r) => r.id === s.resort) ?? RESORTS[0];
    const runName = (id: MpRoute) => t(resort.routes.find((r) => r.id === id)?.nameKey ?? id);
    const dis = !host;
    const tab = (on: boolean, label: string, fn: () => void) =>
      h('button', { class: `mp-tab ${on ? 'on' : ''}`, disabled: dis || undefined, role: 'tab', 'aria-selected': on ? 'true' : 'false', onclick: () => !dis && !on && fn() }, label);
    this.settingsBox.replaceChildren(
      h('div', { class: 'mp-tabs', role: 'tablist' },
        tab(!teams, '🏁 ' + t('mp.tab.ffa'), () => set({ kind: 'race' })),
        tab(teams, '👥 ' + t('mp.tab.teams'), () => set({ kind: 'pack' }))),
      teams
        ? row(t('mp.mode'),
          chip('🐺 ' + t('mp.kind.pack'), s.kind === 'pack', () => set({ kind: 'pack' }), dis),
          chip('🐾 ' + t('mp.kind.teamtag'), s.kind === 'teamtag', () => set({ kind: 'teamtag', packTime: 120 }), dis))
        : row(t('mp.mode'),
          chip('🏁 ' + t('mp.kind.race'), s.kind === 'race', () => set({ kind: 'race' }), dis),
          chip('🛹 ' + t('mp.kind.park'), s.kind === 'park', () => set({ kind: 'park' }), dis),
          chip('🐺 ' + t('mp.kind.tag'), s.kind === 'tag', () => set({ kind: 'tag' }), dis)),
      h('div', { class: 'mp-kind-desc' }, t('mp.kind.' + s.kind + '.desc')),
      isTeamKind(s.kind) ? row(t('mp.packTime'), PACK_TIMES.map((n) => chip(`⏱ ${n / 60} min`, packSeconds(s) === n, () => set({ packTime: n }), dis))) : '',
      s.kind === 'pack' ? row(t('mp.wolves'), ([30, 50, 80, 120] as const).map((n) => chip(`🐺 ${n}`, s.wolves === n, () => set({ wolves: n }), dis))) : '',
      row(t('menu.resort'), RESORTS.map((r) => chip(`${r.flag} ${r.name}`, r.id === s.resort, () => set({ resort: r.id }), dis))),
      s.kind !== 'park'
        ? row(t('mp.run'), (['olimpia', 'red', 'blue'] as const).map((id) =>
          h('button', { class: `chip run ${s.route === id ? 'on' : ''}`, disabled: dis || undefined, onclick: () => !dis && set({ route: id }) },
            h('span', { class: `diff-dot ${id === 'olimpia' ? 'black' : id}` }), runName(id))))
        : row(t('mp.run'), chip(t('menu.park'), true, () => {}, true)),
      row(t('mp.weather'), (['bluebird', 'snow', 'fog'] as const).map((w) => chip(t('weather.' + w), s.weather === w, () => set({ weather: w }), dis))),
      row(t('mp.time'), (['morning', 'noon', 'afternoon', 'sunset'] as const).map((x) => chip(t('mp.time.' + x), s.time === x, () => set({ time: x }), dis))),
      row(t('mp.collisions'), chip(t('mp.on'), s.collisions, () => set({ collisions: true }), dis), chip(t('mp.off'), !s.collisions, () => set({ collisions: false }), dis)),
      row(t('mp.boosts'), ([-1, 3, 5, 10, 0] as const).map((n) => chip(n === -1 ? '∞' : n === 0 ? t('mp.off') : `${n}×`, s.boost === n, () => set({ boost: n }), dis))),
      row(t('mp.superJumps'), ([-1, 10, 5, 0] as const).map((n) => chip(n === -1 ? '∞' : n === 0 ? t('mp.off') : `🚀 ${n}×`, (s.superJumps ?? -1) === n, () => set({ superJumps: n }), dis))),
      row(t('mp.respawn'), chip(t('mp.on'), s.respawn !== false, () => set({ respawn: true }), dis), chip(t('mp.off'), s.respawn === false, () => set({ respawn: false }), dis)),
      s.kind === 'race' ? row(t('mp.ghost'), chip(t('mp.on'), s.ghosts, () => set({ ghosts: true }), dis), chip(t('mp.off'), !s.ghosts, () => set({ ghosts: false }), dis)) : '',
      row(t('mp.series'), ([1, 3, 5] as const).map((n) => chip(n === 1 ? t('mp.single') : t('mp.bestOf', { n }), s.series === n, () => set({ series: n }), dis))),
      dis ? h('div', { class: 'mp-hint' }, t('mp.hostPicks')) : '',
    );

    // status + ready
    const others = st.players.filter((p) => p.id !== room.me);
    let msg = this.forcedStatus;
    if (!msg) {
      const loading = st.players.filter((p) => !p.bot && p.online && p.resort !== s.resort);
      const notReady = st.players.filter((p) => !p.bot && p.online && !p.ready);
      if (!room.connected && !host) msg = t('mp.connecting');
      else if (others.length === 0) msg = t(host ? 'mp.shareCodeBots' : 'mp.shareCode', { code: room.code });
      else if (teams && (room.teamCount(0) === 0 || room.teamCount(1) === 0)) msg = t('mp.needTeams');
      else if (loading.length) msg = t('mp.isLoading', { name: loading.map((p) => p.name).join(', '), resort: resortName(s.resort) });
      else if (room.allReady()) msg = t('mp.starting');
      else if (notReady.length) msg = t('mp.waitingFor', { names: notReady.map((p) => p.name).join(', ') });
    }
    this.status.textContent = msg;
    const ready = me.ready;
    this.foot.replaceChildren(
      h('button', { class: 'btn ghost', onclick: () => { api.click(); api.onLeave(); } }, '‹ ' + t('mp.leave')),
      h('button', { class: `btn ${ready ? '' : 'primary'} mp-ready`, disabled: (!room.connected && !host) || undefined, onclick: () => api.onReady() },
        ready ? '✓ ' + t('mp.readyOn') : t('mp.readyBtn')),
    );
  }
}

// ------------------------------------------------------------------ results
export interface ResultsApi {
  room: Room;
  standings: Standing[];
  teams: TeamResult[];
  info: StartInfo;
  click: () => void;
  onRematch: () => void;
  onLobby: () => void;
  onLeave: () => void;
}

export class ResultsView {
  readonly el: HTMLElement;
  private api: ResultsApi;
  private body: HTMLElement;

  constructor(api: ResultsApi) {
    this.api = api;
    this.body = h('div');
    this.el = h('div', { class: 'screen dim' }, h('div', { class: 'panel glass mp-results' }, this.body));
  }

  render() {
    const { room, standings, info } = this.api;
    const api = this.api;
    const st = room.state;
    const kind = info.settings.kind;
    const teamMode = isTeamKind(kind) && api.teams.length === 2;
    const name = (id: string) => {
      const p = room.player(id);
      return p ? (p.bot ? BOT_ICON[p.bot] + ' ' : '') + p.name : t('mp.player');
    };
    const rowTeam = (id: string) => standings.find((x) => x.id === id)?.team ?? room.player(id)?.team ?? 0;
    const jacket = (id: string) => teamMode ? TEAM_JACKET[rowTeam(id)] : room.player(id)?.jacket ?? 0;
    const resort = RESORTS.find((r) => r.id === info.settings.resort) ?? RESORTS[0];
    const route = resort.routes.find((r) => r.id === info.settings.route);
    const medals = route?.timing?.medals;
    const win = standings[0];
    const iWon = win?.id === room.me;
    let headline: string;
    if (!win) headline = t('mp.over');
    else if (kind === 'tag' && win.wolf) headline = iWon ? t('mp.wolfWinsYou') : t('mp.wolfWins', { name: name(win.id) });
    else if (kind !== 'park' && win.status !== 'ok' && !teamMode) headline = t('mp.nobody');
    else headline = iWon ? t('mp.youWin') : t('mp.wins', { name: name(win.id) });
    let teamBox: HTMLElement | string = '';
    if (teamMode) {
      const [a, b] = api.teams;
      const myTeam = rowTeam(room.me);
      if (a.place === b.place) headline = t('mp.teamDraw');
      else headline = a.team === myTeam ? t('mp.teamWinsYou') : t('mp.teamWins', { team: teamName(a.team) });
      const tagMode = kind === 'teamtag';
      teamBox = h('div', { class: 'mp-teams-res' }, api.teams.map((tr) =>
        h('div', { class: `mp-team-res ${tr.place === 1 && a.place !== b.place ? 'win' : ''}` },
          h('i', { class: 'swatch', style: { background: jacketCss(TEAM_JACKET[tr.team]) } }),
          h('b', null, teamName(tr.team)),
          tagMode
            ? h('span', null, t('mp.ttag.teamLine', { n: tr.points }) + (tr.wolf ? ` · 🐺 ${t('mp.ttag.wolvesEnd')}` : ` · ⛷ ${t('mp.ttag.safeEnd')}`))
            : h('span', null, t('mp.teamLine', { p: tr.points, c: tr.caught })),
          tagMode ? '' : h('small', null, ` · ${(tr.dist / 1000).toFixed(1)} km`))));
    }
    const kmh = (ms: number) => `${Math.round(ms * 3.6)} km/h`;
    const rows = standings.map((s) => {
      let main: string;
      if (kind === 'park') main = `${s.score.toLocaleString('en-US')} ${t('mp.pts')}`;
      else if (kind === 'teamtag') main = s.status === 'dnf' ? 'DNF' : `🐾 ${s.score}`;
      else if (kind === 'pack') main = s.status === 'dnf' ? 'DNF' : s.caught ? `🐺 ${t('mp.pack.caughtN', { n: s.caught })}` : `🛡 ${t('mp.pack.clean')}`;
      else if (s.wolf && kind === 'tag') main = `🐺 ${t('mp.caughtN', { n: s.caught })}`;
      else if (s.status === 'ok') main = formatTime(s.time);
      else if (s.status === 'caught') main = `🐺 ${t('mp.caught')}`;
      else main = 'DNF';
      const m = kind !== 'park' && !isTeamKind(kind) && s.status === 'ok' && medals && !s.wolf ? medalFor(s.time, medals) : null;
      const gap = kind === 'teamtag' ? (s.caught ? t('mp.ttag.taggedN', { n: s.caught }) : '')
        : kind === 'pack' ? (s.dist ? `${(s.dist / 1000).toFixed(1)} km` : '')
        : kind !== 'park' && s.status === 'ok' && win && win.status === 'ok' && s.place > 1 && !win.wolf ? `+${(s.time - win.time).toFixed(2)}` : '';
      return h('tr', { class: s.id === room.me ? 'me' : '' },
        h('td', { class: 'pl' }, s.place === 1 && !teamMode ? '🏆' : String(s.place)),
        h('td', null, h('i', { class: 'swatch', style: { background: jacketCss(jacket(s.id), s.wolf) } }), h('b', null, name(s.id))),
        h('td', { class: 'num' }, main, gap ? h('small', null, ` ${gap}`) : ''),
        h('td', null, m ? MEDAL_ICON[m] : s.penalty > 0 ? h('small', null, `+${s.penalty}s ${t('mp.pen')}`) : ''),
        h('td', { class: 'num' }, s.topSpeed ? kmh(s.topSpeed) : '—'),
        h('td', { class: 'stars' }, s.stars ? '★'.repeat(s.stars) : '—'));
    });
    const series = st.settings.series > 1;
    const need = Math.ceil(st.settings.series / 2);
    const readyN = st.players.filter((p) => p.ready && p.online).length;
    const total = st.players.filter((p) => p.online).length;
    const me = room.mePlayer;
    this.body.replaceChildren(
      h('div', { class: 'mp-res-head' },
        h('span', { class: 'k' }, `${t('mp.kind.' + kind)} · ${t('mp.round', { n: info.round })} · ${resort.flag} ${kind === 'park' ? t('menu.park') : t(route?.nameKey ?? '')}`),
        h('h2', null, headline)),
      teamBox,
      h('table', { class: 'mp-table' },
        h('thead', null, h('tr', null, h('th', null, '#'), h('th', null, t('mp.player')), h('th', null, kind === 'park' ? t('park.score') : kind === 'pack' ? t('mp.pack.col') : kind === 'teamtag' ? t('mp.ttag.col') : t('hud.time')), h('th', null, ''), h('th', null, t('mp.top')), h('th', null, t('mp.jumps')))),
        h('tbody', null, rows)),
      series ? h('div', { class: 'mp-series' },
        st.seriesWinner ? h('b', null, `🏆 ${teamMode ? t('mp.seriesWonTeam', { team: teamName(rowTeam(st.seriesWinner)) }) : t('mp.seriesWon', { name: name(st.seriesWinner) })}`) : h('span', null, t('mp.seriesTo', { n: need })),
        h('div', { class: 'mp-series-row' }, st.players.map((p) => h('span', null, h('i', { class: 'swatch', style: { background: jacketCss(teamMode ? TEAM_JACKET[p.team ?? 0] : p.jacket) } }), `${p.name} `, h('b', null, `${p.wins}`))))) : '',
      h('div', { class: 'mp-foot' },
        h('button', { class: 'btn ghost', onclick: () => { api.click(); api.onLeave(); } }, '‹ ' + t('mp.leave')),
        room.isHost ? h('button', { class: 'btn', onclick: () => { api.click(); api.onLobby(); } }, t('mp.toLobby')) : h('span', { class: 'mp-hint' }, t('mp.hostLobby')),
        h('button', { class: `btn ${me.ready ? '' : 'primary'} mp-ready`, onclick: () => { api.click(); api.onRematch(); } },
          `${me.ready ? '✓ ' : '↻ '}${st.seriesWinner ? t('mp.newSeries') : t('mp.rematch')} (${readyN}/${total})`)),
    );
  }
}
