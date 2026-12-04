// Multiplayer screens: create / join, the room lobby (players, profile, race settings, ready), results.
import { h } from './dom';
import { t } from './i18n';
import { RESORTS } from '../data/course';
import { formatTime, medalFor } from '../modes/timing';
import { cleanCode, MAX_PLAYERS, type Room, type RoomSettings, type Standing, type StartInfo, type Profile, type MpRoute } from '../net/room';
import { JACKETS, jacketCss } from '../net/remote';

const MEDAL_ICON: Record<string, string> = { record: '🏆', gold: '🥇', silver: '🥈', bronze: '🥉' };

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

    // players
    const series = s.series > 1;
    const slots = [];
    for (const p of st.players) {
      const loading = p.resort !== s.resort;
      const badge = !p.online ? h('span', { class: 'badge off' }, t('mp.offline'))
        : loading ? h('span', { class: 'badge wait' }, t('mp.loading'))
          : p.ready ? h('span', { class: 'badge ok' }, '✓ ' + t('mp.ready'))
            : h('span', { class: 'badge' }, t('mp.notReady'));
      slots.push(h('div', { class: `mp-player ${p.id === room.me ? 'me' : ''}` },
        h('i', { class: 'swatch', style: { background: jacketCss(p.jacket) } }),
        h('div', { class: 'who' },
          h('b', null, (p.id === st.hostId ? '👑 ' : '') + p.name + (p.id === room.me ? ` (${t('mp.youShort')})` : '')),
          h('small', null, `${t('build.' + p.build)}${p.id !== room.me && p.online ? ` · ${p.ping} ms` : ''}${series ? ` · ${'★'.repeat(p.wins)}${'☆'.repeat(Math.max(0, Math.ceil(s.series / 2) - p.wins))}` : ''}`)),
        badge));
    }
    for (let i = st.players.length; i < MAX_PLAYERS; i++) {
      slots.push(h('div', { class: 'mp-player empty' }, h('i', { class: 'swatch' }), h('div', { class: 'who' }, h('small', null, i === 1 ? t('mp.waitingFriend', { code: room.code }) : t('mp.openSlot')))));
    }
    this.players.replaceChildren(...slots);

    // my look
    const me = room.mePlayer;
    this.me.replaceChildren(
      row(t('menu.skier'), (['slim', 'classic', 'big'] as const).map((b) => chip(t('build.' + b), me.build === b, () => { api.click(); api.onProfile({ build: b }); }))),
      row(t('mp.jacket'), h('div', { class: 'swatches' }, JACKETS.map((_, i) =>
        h('button', { class: `sw ${me.jacket === i ? 'on' : ''}`, style: { background: jacketCss(i) }, 'aria-label': `${t('mp.jacket')} ${i + 1}`, onclick: () => { api.click(); api.onProfile({ jacket: i }); } })))),
    );

    // race settings (host edits, guests see them)
    const set = (v: Partial<RoomSettings>) => {
      api.click();
      api.onSetting(v);
    };
    const resort = RESORTS.find((r) => r.id === s.resort) ?? RESORTS[0];
    const runName = (id: MpRoute) => t(resort.routes.find((r) => r.id === id)?.nameKey ?? id);
    const dis = !host;
    this.settingsBox.replaceChildren(
      row(t('mp.mode'),
        chip('🏁 ' + t('mp.kind.race'), s.kind === 'race', () => set({ kind: 'race' }), dis),
        chip('🛹 ' + t('mp.kind.park'), s.kind === 'park', () => set({ kind: 'park' }), dis),
        chip('🐺 ' + t('mp.kind.tag'), s.kind === 'tag', () => set({ kind: 'tag' }), dis)),
      h('div', { class: 'mp-kind-desc' }, t('mp.kind.' + s.kind + '.desc')),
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
      s.kind !== 'park' ? row(t('mp.ghost'), chip(t('mp.on'), s.ghosts, () => set({ ghosts: true }), dis), chip(t('mp.off'), !s.ghosts, () => set({ ghosts: false }), dis)) : '',
      row(t('mp.series'), ([1, 3, 5] as const).map((n) => chip(n === 1 ? t('mp.single') : t('mp.bestOf', { n }), s.series === n, () => set({ series: n }), dis))),
      dis ? h('div', { class: 'mp-hint' }, t('mp.hostPicks')) : '',
    );

    // status + ready
    const others = st.players.filter((p) => p.id !== room.me);
    let msg = this.forcedStatus;
    if (!msg) {
      const loading = st.players.filter((p) => p.online && p.resort !== s.resort);
      const notReady = st.players.filter((p) => p.online && !p.ready);
      if (!room.connected && !host) msg = t('mp.connecting');
      else if (others.length === 0) msg = t('mp.shareCode', { code: room.code });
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
    const name = (id: string) => room.player(id)?.name ?? t('mp.player');
    const jacket = (id: string) => room.player(id)?.jacket ?? 0;
    const resort = RESORTS.find((r) => r.id === info.settings.resort) ?? RESORTS[0];
    const route = resort.routes.find((r) => r.id === info.settings.route);
    const medals = route?.timing?.medals;
    const win = standings[0];
    const iWon = win?.id === room.me;
    let headline: string;
    if (!win) headline = t('mp.over');
    else if (kind === 'tag' && win.wolf) headline = iWon ? t('mp.wolfWinsYou') : t('mp.wolfWins', { name: name(win.id) });
    else if (kind !== 'park' && win.status !== 'ok') headline = t('mp.nobody');
    else headline = iWon ? t('mp.youWin') : t('mp.wins', { name: name(win.id) });
    const kmh = (ms: number) => `${Math.round(ms * 3.6)} km/h`;
    const rows = standings.map((s) => {
      let main: string;
      if (kind === 'park') main = `${s.score.toLocaleString('en-US')} ${t('mp.pts')}`;
      else if (s.wolf && kind === 'tag') main = `🐺 ${t('mp.caughtN', { n: s.caught })}`;
      else if (s.status === 'ok') main = formatTime(s.time);
      else if (s.status === 'caught') main = `🐺 ${t('mp.caught')}`;
      else main = 'DNF';
      const m = kind !== 'park' && s.status === 'ok' && medals && !s.wolf ? medalFor(s.time, medals) : null;
      const gap = kind !== 'park' && s.status === 'ok' && win && win.status === 'ok' && s.place > 1 && !win.wolf ? `+${(s.time - win.time).toFixed(2)}` : '';
      return h('tr', { class: s.id === room.me ? 'me' : '' },
        h('td', { class: 'pl' }, s.place === 1 ? '🏆' : String(s.place)),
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
      h('table', { class: 'mp-table' },
        h('thead', null, h('tr', null, h('th', null, '#'), h('th', null, t('mp.player')), h('th', null, kind === 'park' ? t('park.score') : t('hud.time')), h('th', null, ''), h('th', null, t('mp.top')), h('th', null, t('mp.jumps')))),
        h('tbody', null, rows)),
      series ? h('div', { class: 'mp-series' },
        st.seriesWinner ? h('b', null, `🏆 ${t('mp.seriesWon', { name: name(st.seriesWinner) })}`) : h('span', null, t('mp.seriesTo', { n: need })),
        h('div', { class: 'mp-series-row' }, st.players.map((p) => h('span', null, h('i', { class: 'swatch', style: { background: jacketCss(p.jacket) } }), `${p.name} `, h('b', null, `${p.wins}`))))) : '',
      h('div', { class: 'mp-foot' },
        h('button', { class: 'btn ghost', onclick: () => { api.click(); api.onLeave(); } }, '‹ ' + t('mp.leave')),
        room.isHost ? h('button', { class: 'btn', onclick: () => { api.click(); api.onLobby(); } }, t('mp.toLobby')) : h('span', { class: 'mp-hint' }, t('mp.hostLobby')),
        h('button', { class: `btn ${me.ready ? '' : 'primary'} mp-ready`, onclick: () => { api.click(); api.onRematch(); } },
          `${me.ready ? '✓ ' : '↻ '}${st.seriesWinner ? t('mp.newSeries') : t('mp.rematch')} (${readyN}/${total})`)),
    );
  }
}
