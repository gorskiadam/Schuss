// Menu screens: title, run select, daily, pause, settings, journal, day summary, results, map overlay, photo panel.
import { h, ICONS } from './dom';
import { t, setLang } from './i18n';
import { TrailMap } from './map';
import { fmtLen, fmtVert } from './hud';
import { formatTime, medalFor, type Medal } from '../modes/timing';
import { keyLabel, REBINDABLE, DEFAULT_BINDINGS, type Action, type Input } from '../core/input';
import type { Settings, Quality, Lang } from '../core/settings';
import { store, type LifetimeStats, type BestRecord, type ProfileSample, type DailyEntry } from '../core/save';
import type { WorldData } from '../world/terrainGen';
import type { Lift } from '../lifts/lift';
import { ROUTES, WEATHER, RESORT, RESORTS, resortKey } from '../data/course';
import type { DailySpec } from '../modes/daily';

export interface MenuApi {
  input: Input;
  settings: Settings;
  world: WorldData;
  lifts: Lift[];
  applySettings: () => void;
  startFreeRide: () => void;
  startSchool: () => void;
  startTimeTrial: (route: string) => void;
  startDaily: () => void;
  startPark: () => void;
  startMultiplayer: () => void;
  /** switch resort (rebuilds the mountain) */
  setResort: (id: string) => void;
  setBuild: (b: 'slim' | 'classic' | 'big') => void;
  setGear: (g: 'ski' | 'board') => void;
  dailySpec: () => DailySpec;
  click: () => void;
  /** change the weather you see right now (and for the next runs) */
  liveWeather: (w: 'bluebird' | 'snow' | 'fog') => void;
  /** the skiing camera */
  getCam: () => string;
  setCam: (c: string) => void;
}

export interface DayStats {
  runs: number;
  vertical: number;
  distance: number;
  topSpeed: number;
  skiTime: number;
  liftTime: number;
  crashes: number;
  airTime: number;
  bestOlimpia: number;
}

export interface ResultData {
  route: string;
  time: number;
  raw: number;
  penalty: number;
  missed: number;
  gates: number;
  splits: number[];
  bestBefore: BestRecord | null;
  isBest: boolean;
  medals: { bronze: number; silver: number; gold: number; record: number };
  daily?: { date: string; board: DailyEntry[]; myAt: number };
}

const FOCUSABLE = 'button:not([disabled]):not(.hidden), .run-item, input[type=range]';

export class Menus {
  readonly root: HTMLDivElement;
  private api: MenuApi;
  private current: HTMLElement | null = null;
  private back: (() => void) | null = null;
  private focusIdx = -1;
  private mapCache: TrailMap | null = null;
  private routeLengths: Record<string, { len: number; vert: number; steep: number }> = {};
  isOpen = false;

  constructor(api: MenuApi) {
    this.api = api;
    this.root = h('div', { style: { position: 'absolute', inset: '0', pointerEvents: 'none' } });
    for (const r of api.world.routes) {
      let steep = 0;
      for (let i = 15; i < r.n; i++) steep = Math.max(steep, Math.atan((r.hs[i - 15] - r.hs[i]) / 30));
      this.routeLengths[r.def.id] = { len: r.length, vert: r.hs[0] - r.hs[r.n - 1], steep: (steep * 180) / Math.PI };
    }
  }

  private show(el: HTMLElement, back: (() => void) | null) {
    this.close();
    el.style.pointerEvents = 'auto';
    this.root.appendChild(el);
    this.current = el;
    this.back = back;
    this.focusIdx = -1;
    this.isOpen = true;
  }

  /** show a screen built elsewhere (multiplayer lobby / results) with keyboard navigation */
  custom(el: HTMLElement, back: (() => void) | null) {
    this.show(el, back);
  }

  close() {
    this.current?.remove();
    this.current = null;
    this.back = null;
    this.isOpen = false;
  }

  /** gamepad / keyboard navigation */
  nav(dir: 'up' | 'down' | 'confirm' | 'back') {
    if (!this.current) return false;
    const items = Array.from(this.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((e) => e.offsetParent !== null);
    if (dir === 'back') {
      if (this.back) {
        this.api.click();
        this.back();
        return true;
      }
      return false;
    }
    if (!items.length) return false;
    if (dir === 'confirm') {
      if (this.focusIdx < 0) return false;
      items[this.focusIdx]?.click();
      return true;
    }
    items.forEach((e) => e.classList.remove('focus'));
    this.focusIdx = dir === 'down' ? (this.focusIdx + 1) % items.length : (this.focusIdx - 1 + items.length) % items.length;
    const el = items[this.focusIdx];
    el.classList.add('focus');
    el.focus({ preventScroll: false });
    el.dispatchEvent(new Event('mouseenter'));
    this.api.click();
    return true;
  }

  // ---------------- title ----------------
  title(onSettings: () => void, onStats: () => void) {
    const a = this.api;
    const mode = (key: string, desc: string, fn: () => void) =>
      h('button', { class: 'mode-btn', onclick: () => { a.click(); fn(); } },
        h('span', { class: 't' }, t(key)), h('span', { class: 'd' }, t(desc)), h('span', { class: 'arrow' }, '›'));
    const el = h(
      'div',
      { id: 'title' },
      h(
        'div',
        { class: 'hero' },
        h('div', { class: 'logo' }, h('span', { class: 'big' }, 'SCH', h('span', null, 'U'), 'SS'), h('span', { class: 'small' }, RESORT.name.replace('Madonna di ', ''))),
        h('div', { class: 'tag' }, `${RESORT.flag} ${RESORT.region}`),
        h(
          'div',
          { class: 'modes' },
          mode('menu.freeride', 'menu.freeride.desc', a.startFreeRide),
          mode('menu.timetrial', 'menu.timetrial.desc', () => this.runSelect(() => this.title(onSettings, onStats))),
          mode('menu.daily', 'menu.daily.desc', () => this.daily(() => this.title(onSettings, onStats))),
          mode('menu.park', 'menu.park.desc', a.startPark),
          mode('menu.mp', 'menu.mp.desc', a.startMultiplayer),
        ),
        h('div', { class: 'pickers' },
          h('div', { class: 'picker' }, h('span', { class: 'pk' }, t('menu.resort')),
            RESORTS.map((r) => h('button', {
              class: `chip ${r.id === RESORT.id ? 'on' : ''}`,
              title: `${r.name}, ${r.country}`,
              onclick: () => { a.click(); if (r.id !== RESORT.id) a.setResort(r.id); },
            }, `${r.flag} ${r.name}`))),
          h('div', { class: 'picker' }, h('span', { class: 'pk' }, t('menu.skier')),
            (['slim', 'classic', 'big'] as const).map((b) => h('button', {
              class: `chip ${a.settings.build === b ? 'on' : ''}`,
              onclick: () => { a.click(); a.setBuild(b); this.title(onSettings, onStats); },
            }, t('build.' + b)))),
          h('div', { class: 'picker' }, h('span', { class: 'pk' }, t('menu.gear')),
            (['ski', 'board'] as const).map((g) => h('button', {
              class: `chip ${(a.settings.gear ?? 'ski') === g ? 'on' : ''}`,
              onclick: () => { a.click(); a.setGear(g); this.title(onSettings, onStats); },
            }, t('gear.' + g))))),
        h('div', null, h('button', { class: 'btn ghost', style: { fontSize: '13px' }, onclick: () => { a.click(); a.startSchool(); } }, '⛷ ' + t('menu.school'))),
      ),
      h(
        'div',
        { class: 'corner' },
        h('button', { class: 'icon-btn', title: t('menu.stats'), 'aria-label': t('menu.stats'), html: ICONS.stats, onclick: () => { a.click(); onStats(); } }),
        h('button', { class: 'icon-btn', title: t('menu.settings'), 'aria-label': t('menu.settings'), html: ICONS.settings, onclick: () => { a.click(); onSettings(); } }),
      ),
      h('div', { class: 'foot' }, h('span', null, t('app.disclaimer'))),
    );
    this.show(el, null);
  }

  // ---------------- run selector ----------------
  runSelect(back: () => void) {
    const a = this.api;
    const map = this.map();
    map.setFlat(false);
    map.setPlayer(0, 0, 0, false);
    const card = h('div', { class: 'run-card glass' });
    const bests = store.bests();
    const fill = (id: string | null) => {
      const r = ROUTES.find((x) => x.id === (id ?? 'olimpia'))!;
      const st = this.routeLengths[r.id];
      const best = bests[resortKey(r.id)];
      const imp = a.settings.units === 'imperial';
      card.replaceChildren(
        h('div', { class: 'diff' }, h('span', { class: `diff-dot ${r.difficulty}` }), t('diff.' + r.difficulty)),
        h('h3', null, t(r.nameKey)),
        h(
          'div',
          { class: 'stat-grid' },
          stat(t('run.length'), fmtLen(st.len, imp)),
          stat(t('run.vertical'), fmtVert(st.vert, imp)),
          stat(t('run.steep'), `${Math.round(st.steep)}°`),
          stat(t('run.best'), best ? formatTime(best.time) : '—'),
        ),
        r.timing ? h('div', { class: 'diff', style: { marginBottom: '12px' } },
          `${t('tt.targets')}: 🥇 ${formatTime(r.timing.medals.gold)} · 🥈 ${formatTime(r.timing.medals.silver)} · 🥉 ${formatTime(r.timing.medals.bronze)}`) : '',
        h('button', { class: 'btn primary', style: { width: '100%' }, onclick: () => { a.click(); a.startTimeTrial(r.id); } }, t('menu.start')),
      );
      map.highlight(r.id);
    };
    const list = h(
      'div',
      { class: 'run-list' },
      ROUTES.filter((r) => r.showOnMap && r.timing).map((r) =>
        h('button', {
          class: 'run-item',
          onmouseenter: () => fill(r.id),
          onclick: () => { a.click(); a.startTimeTrial(r.id); },
        },
        h('span', null, h('span', { class: `diff-dot ${r.difficulty}` }), t(r.nameKey)),
        h('small', null, bests[resortKey(r.id)] ? formatTime(bests[resortKey(r.id)].time) : t('run.none'))),
      ),
    );
    map.onHover = (id) => id && fill(id);
    map.onClick = (id) => { a.click(); a.startTimeTrial(id); };
    fill('olimpia');
    const el = h(
      'div',
      { class: 'screen dim' },
      h(
        'div',
        { class: 'row map-overlay', style: { alignItems: 'center', justifyContent: 'center' } },
        map.el,
        h('div', { class: 'col' },
          h('div', { class: 'panel glass', style: { minWidth: '300px', padding: '20px 22px' } },
            h('h2', null, t('run.select')), h('p', { class: 'sub' }, t('run.select.hint')), list,
            h('button', { class: 'btn ghost', style: { marginTop: '14px' }, onclick: () => { a.click(); back(); } }, '‹ ' + t('menu.back'))),
          card),
      ),
    );
    this.show(el, back);
  }

  map(): TrailMap {
    if (!this.mapCache) this.mapCache = new TrailMap(this.api.world, this.api.lifts, Math.max(260, Math.min(520, Math.round((window.innerHeight * 0.8) / 1.46), Math.round(window.innerWidth * 0.5))));
    return this.mapCache;
  }

  mapOverlay(px: number, pz: number, yaw: number, close: () => void) {
    const map = this.map();
    map.setFlat(true);
    map.highlight(null);
    map.onHover = () => {};
    map.onClick = () => {};
    map.setPlayer(px, pz, yaw, true);
    const legend = h('div', { class: 'panel glass', style: { minWidth: '240px' } },
      h('h2', null, t('map.title')),
      h('div', { class: 'col', style: { fontSize: '14px', gap: '8px', marginTop: '10px' } },
        ROUTES.filter((r) => r.showOnMap).map((r) =>
          h('div', null, h('span', { class: `diff-dot ${r.difficulty}` }), t(r.nameKey), h('div', { style: { color: 'var(--muted)', fontSize: '12px', marginLeft: '18px' } }, t('diff.' + r.difficulty)))),
        h('div', null, '┄ ', t('map.lift')),
        this.api.lifts.map((l) => h('div', { style: { color: 'var(--muted)', fontSize: '12px' } }, `${t(l.def.nameKey)} · ${t(l.def.typeKey)}`)),
        h('div', null, h('span', { style: { color: 'var(--accent)' } }, '▲ '), t('map.you'))),
      h('button', { class: 'btn', style: { marginTop: '16px' }, onclick: () => { this.api.click(); close(); } }, `${t('map.close')} (M)`));
    const el = h('div', { class: 'screen dim' }, h('div', { class: 'row map-overlay', style: { alignItems: 'center', justifyContent: 'center' } }, map.el, legend));
    this.show(el, close);
  }

  // ---------------- daily ----------------
  daily(back: () => void) {
    const a = this.api;
    const spec = a.dailySpec();
    const board = store.daily(resortKey(spec.date));
    const hh = Math.floor(spec.minutes / 60);
    const mm = String(spec.minutes % 60).padStart(2, '0');
    const r = ROUTES.find((x) => x.id === spec.route)!;
    const el = h(
      'div',
      { class: 'screen dim' },
      h('div', { class: 'panel glass', style: { width: 'min(560px, 94vw)' } },
        h('h2', null, t('daily.title')),
        h('p', { class: 'sub' }, t('daily.date', { d: spec.date })),
        h('div', { class: 'stat-grid' },
          stat(t('daily.conditions'), t(WEATHER[spec.weather].nameKey)),
          stat(t('daily.time'), `${hh}:${mm}`),
          stat(t('daily.run'), t(r.nameKey)),
          stat(t('daily.start'), t('daily.gate.' + spec.gate))),
        h('h3', { style: { margin: '10px 0 6px', fontSize: '14px', color: 'var(--muted)' } }, t('daily.board')),
        boardTable(board),
        h('div', { class: 'row', style: { marginTop: '18px' } },
          h('button', { class: 'btn primary', onclick: () => { a.click(); a.startDaily(); } }, t('menu.start')),
          h('button', { class: 'btn ghost', onclick: () => { a.click(); back(); } }, t('menu.back')))),
    );
    this.show(el, back);
  }

  // ---------------- pause ----------------
  pause(opts: { resume: () => void; restart: (() => void) | null; map: (() => void) | null; settings: () => void; endDay: (() => void) | null; quit: () => void; giveUp?: (() => void) | null; online?: boolean }) {
    const a = this.api;
    const b = (label: string, fn: () => void, primary = false) =>
      h('button', { class: `btn ${primary ? 'primary' : ''}`, onclick: () => { a.click(); fn(); } }, label);
    const el = h('div', { class: 'screen dim' },
      h('div', { class: 'panel glass', style: { width: '360px' } },
        h('h2', null, t('menu.paused')),
        opts.online ? h('p', { class: 'sub' }, t('mp.pauseNote')) : null,
        h('div', { class: 'col', style: { marginTop: '16px' } },
          b(t('menu.resume'), opts.resume, true),
          opts.restart ? b(t('menu.restart'), opts.restart) : null,
          opts.map ? b(t('menu.map'), opts.map) : null,
          opts.giveUp ? b(t('mp.giveUp'), opts.giveUp) : null,
          b(t('menu.settings'), opts.settings),
          opts.endDay ? b(t('menu.endday'), opts.endDay) : null,
          b(t('menu.quit'), opts.quit))));
    this.show(el, opts.resume);
  }

  /** settings on top of whatever is showing (title, lobby, pause...); Back returns to it */
  overlaySettings(onDone: () => void) {
    if (this.current?.querySelector('.settings')) return;
    const prevEl = this.current, prevBack = this.back;
    if (prevEl) prevEl.remove();
    this.current = null;
    this.settings(() => {
      this.close();
      if (prevEl) this.show(prevEl, prevBack);
      onDone();
    }, 'view');
  }

  // ---------------- settings ----------------
  settings(back: () => void, tab = 'view') {
    const a = this.api;
    const s = a.settings;
    const apply = () => {
      a.applySettings();
      this.settings(back, tab);
    };
    const seg = <T extends string | number | boolean>(opts: [T, string][], cur: T, set: (v: T) => void) =>
      h('div', { class: 'seg' }, opts.map(([v, l]) => h('button', { class: v === cur ? 'on' : '', onclick: () => { a.click(); set(v); apply(); } }, l)));
    const slider = (val: number, min: number, max: number, step: number, set: (v: number) => void) => {
      const i = h('input', { type: 'range', min, max, step, value: val }) as HTMLInputElement;
      i.addEventListener('input', () => { set(Number(i.value)); a.applySettings(); });
      i.addEventListener('keydown', (e) => e.stopPropagation());
      return i;
    };
    const row = (label: string, ctrl: HTMLElement) => h('div', { class: 'set-row' }, h('span', null, label), ctrl);
    const onOff = (v: boolean, set: (v: boolean) => void) => seg<boolean>([[true, t('settings.on')], [false, t('settings.off')]], v, set);
    let body: HTMLElement;
    if (tab === 'view') {
      const cw = s.weather === 'random' ? '' : s.weather;
      body = h('div', null,
        row(t('settings.mouseLook'), onOff(s.mouseLook, (v) => { s.mouseLook = v; })),
        row(`${t('settings.mouseSens')} (${s.mouseSens.toFixed(1)})`, slider(s.mouseSens, 0.3, 3, 0.1, (v) => { s.mouseSens = v; }) as HTMLElement),
        row(t('settings.invertY'), onOff(s.invertY, (v) => { s.invertY = v; })),
        row(t('settings.recenter'), onOff(s.camRecenter, (v) => { s.camRecenter = v; })),
        row(t('settings.camera'), seg<string>(
          [['chase', t('cam.chase')], ['close', t('cam.close')], ['helmet', t('cam.helmet')], ['tv', t('cam.tv')]],
          a.getCam(), (v) => a.setCam(v))),
        row(t('settings.timeOfDay'), seg<number>(
          [[-1, t('settings.time.auto')], [450, '07:30'], [600, '10:00'], [750, '12:30'], [900, '15:00'], [1050, '17:30']],
          s.timeOfDay, (v) => { s.timeOfDay = v; })),
        row(t('settings.weatherNow'), seg<string>(
          [['bluebird', t('weather.bluebird')], ['snow', t('weather.snow')], ['fog', t('weather.fog')]],
          cw, (v) => { s.weather = v as Settings['weather']; a.liveWeather(v as 'bluebird' | 'snow' | 'fog'); })),
        h('p', { class: 'sub', style: { marginTop: '10px' } }, t('settings.mouseHint')),
      );
    } else if (tab === 'graphics') {
      const q: Quality | 'auto' = s.qualityAuto ? 'auto' : s.quality;
      body = h('div', null,
        row(t('settings.quality'), seg<Quality | 'auto'>(
          [['auto', t('settings.auto')], ['low', t('settings.low')], ['medium', t('settings.medium')], ['high', t('settings.high')], ['ultra', t('settings.ultra')]],
          q, (v) => { if (v === 'auto') s.qualityAuto = true; else { s.qualityAuto = false; s.quality = v; } })),
        row(`${t('settings.fov')} (${s.fov}°)`, slider(s.fov, 55, 95, 1, (v) => { s.fov = v; }) as HTMLElement),
        row(t('settings.units'), seg<'metric' | 'imperial'>([['metric', t('settings.metric')], ['imperial', t('settings.imperial')]], s.units, (v) => { s.units = v; })),
        row(t('settings.reduceMotion'), onOff(s.reduceMotion, (v) => { s.reduceMotion = v; })),
      );
    } else if (tab === 'audio') {
      body = h('div', null,
        row(t('settings.master'), slider(s.master, 0, 1, 0.05, (v) => { s.master = v; })),
        row(t('settings.sfx'), slider(s.sfx, 0, 1, 0.05, (v) => { s.sfx = v; })),
        row(t('settings.ambience'), slider(s.ambience, 0, 1, 0.05, (v) => { s.ambience = v; })),
        row(t('settings.music'), slider(s.music, 0, 1, 0.05, (v) => { s.music = v; })),
        row(t('settings.musicOn') + ' (N)', onOff(s.musicOn, (v) => { s.musicOn = v; })),
      );
    } else if (tab === 'gameplay') {
      const name = h('input', { type: 'text', value: s.playerName, maxlength: 16, placeholder: t('daily.you') }) as HTMLInputElement;
      name.addEventListener('change', () => { s.playerName = name.value.trim().slice(0, 16); a.applySettings(); });
      body = h('div', null,
        row(t('settings.autoSkip'), onOff(s.autoSkipLifts, (v) => { s.autoSkipLifts = v; })),
        row(t('settings.dayPace'), seg<number>([[1, t('settings.pace.1')], [3, t('settings.pace.3')], [6, t('settings.pace.6')]], s.dayPace, (v) => { s.dayPace = v; })),
        row(t('settings.weather'), seg<Settings['weather']>(
          [['bluebird', t('weather.bluebird')], ['snow', t('weather.snow')], ['fog', t('weather.fog')], ['random', t('weather.random')]],
          s.weather, (v) => { s.weather = v; })),
        row(t('settings.name'), name),
      );
    } else if (tab === 'controls') {
      const inp = a.input;
      body = h('div', null,
        h('p', { class: 'sub' }, t('settings.rebind')),
        REBINDABLE.map((act) => {
          const btn = h('button', { class: 'bind-btn' }, inp.bindings[act].map(keyLabel).join(' / '));
          btn.addEventListener('click', () => {
            a.click();
            btn.classList.add('wait');
            btn.textContent = t('settings.press');
            inp.captureNextKey((code) => {
              if (code) {
                const rest = inp.bindings[act].filter((c) => c !== code).slice(0, 1);
                inp.setBinding(act, [code, ...rest]);
                s.bindings[act] = inp.bindings[act];
                a.applySettings();
              }
              this.settings(back, 'controls');
            });
          });
          return row(t('key.' + (act === 'left' ? 'carve' : act === 'right' ? 'carve' : act)) + (act === 'left' ? ' ←' : act === 'right' ? ' →' : ''), btn);
        }),
        h('div', { class: 'row', style: { marginTop: '14px' } },
          h('button', { class: 'btn', onclick: () => {
            a.click();
            for (const act of Object.keys(DEFAULT_BINDINGS) as Action[]) inp.setBinding(act, [...DEFAULT_BINDINGS[act]]);
            s.bindings = {};
            apply();
          } }, t('settings.resetKeys'))),
      );
    } else {
      body = h('div', null,
        row(t('settings.language'), seg<Lang>([['en', 'English'], ['pl', 'Polski'], ['it', 'Italiano']], s.lang, (v) => { s.lang = v; setLang(v); })));
    }
    const tabs = ['view', 'graphics', 'audio', 'gameplay', 'controls', 'language'];
    const tabKey: Record<string, string> = { view: 'settings.view', graphics: 'settings.graphics', audio: 'settings.audio', gameplay: 'settings.gameplay', controls: 'settings.controls', language: 'settings.language' };
    const el = h('div', { class: 'screen dim' },
      h('div', { class: 'panel glass settings' },
        h('h2', null, t('settings.title')),
        h('div', { class: 'tabs' }, tabs.map((k) => h('button', { class: k === tab ? 'on' : '', onclick: () => { a.click(); this.settings(back, k); } }, t(tabKey[k])))),
        body,
        h('div', { class: 'row', style: { marginTop: '18px' } }, h('button', { class: 'btn primary', onclick: () => { a.click(); back(); } }, t('menu.back')))));
    this.show(el, back);
  }

  // ---------------- journal ----------------
  stats(back: () => void) {
    const a = this.api;
    const st: LifetimeStats = store.stats();
    const bests = store.bests();
    const imp = a.settings.units === 'imperial';
    const prof = store.lastProfile();
    const chart = h('canvas', { class: 'profile-chart', width: 1200, height: 400 }) as HTMLCanvasElement;
    const el = h('div', { class: 'screen dim' },
      h('div', { class: 'panel glass summary-card' },
        h('h2', null, t('stats.title')),
        h('p', { class: 'sub' }, t('stats.lifetime')),
        h('div', { class: 'summary-grid' },
          stat(t('stats.days'), String(st.days)),
          stat(t('summary.runs'), String(st.runs)),
          stat(t('summary.vertical'), fmtVert(st.vertical, imp)),
          stat(t('summary.distance'), fmtLen(st.distance, imp)),
          stat(t('summary.topspeed'), imp ? `${Math.round(st.topSpeed * 2.237)} mph` : `${Math.round(st.topSpeed * 3.6)} km/h`),
          stat(t('summary.crashes'), String(st.crashes)),
          stat(t('summary.skitime'), hm(st.skiTime)),
          stat(t('summary.lifttime'), hm(st.liftTime)),
          stat(t('summary.air'), `${st.airTime.toFixed(1)} s`),
          stat(`${t('menu.park')} · ${t('park.best')}`, (bests[resortKey('park.score')]?.time ?? 0).toLocaleString('en-US'))),
        h('h3', { style: { fontSize: '14px', color: 'var(--muted)', margin: '0 0 8px' } }, t('stats.besttimes')),
        h('table', { class: 'table' },
          ROUTES.filter((r) => r.showOnMap && r.timing).map((r) => {
            const b = bests[resortKey(r.id)];
            const m = b && r.timing ? medalFor(b.time, r.timing.medals) : null;
            return h('tr', null,
              h('td', null, h('span', { class: `diff-dot ${r.difficulty}` }), t(r.nameKey)),
              h('td', null, m ? medalEmoji(m) : ''),
              h('td', { class: 'r' }, b ? formatTime(b.time) : '—'));
          })),
        h('h3', { style: { fontSize: '14px', color: 'var(--muted)', margin: '18px 0 8px' } }, t('stats.lastrun')),
        prof.length > 2 ? chart : h('p', { class: 'sub' }, t('stats.norun')),
        prof.length > 2 ? h('div', { class: 'row', style: { alignItems: 'center', fontSize: '12px', color: 'var(--muted)', marginTop: '6px' } },
          t('stats.slow'), h('span', { class: 'legend-grad' }), t('stats.fast')) : null,
        h('div', { class: 'row', style: { marginTop: '18px', justifyContent: 'space-between' } },
          h('button', { class: 'btn primary', onclick: () => { a.click(); back(); } }, t('menu.back')),
          h('button', { class: 'btn ghost', style: { fontSize: '12px' }, onclick: () => {
            if (confirm(t('stats.reset.confirm'))) {
              try {
                Object.keys(localStorage).filter((k) => k.startsWith('schuss.cortina.') && !k.endsWith('settings')).forEach((k) => localStorage.removeItem(k));
              } catch { /* ignore */ }
              this.stats(back);
            }
          } }, t('stats.reset')))));
    this.show(el, back);
    if (prof.length > 2) requestAnimationFrame(() => drawProfile(chart, prof, imp));
  }

  // ---------------- day summary ----------------
  summary(d: DayStats, onNew: () => void, onTitle: () => void) {
    const a = this.api;
    const imp = a.settings.units === 'imperial';
    const tot = d.skiTime + d.liftTime || 1;
    const el = h('div', { class: 'screen dim' },
      h('div', { class: 'panel glass summary-card' },
        h('h2', null, t('summary.title')),
        h('p', { class: 'sub' }, t('summary.sub')),
        h('div', { class: 'summary-grid' },
          stat(t('summary.runs'), String(d.runs)),
          stat(t('summary.vertical'), fmtVert(d.vertical, imp)),
          stat(t('summary.distance'), fmtLen(d.distance, imp)),
          stat(t('summary.topspeed'), imp ? `${Math.round(d.topSpeed * 2.237)} mph` : `${Math.round(d.topSpeed * 3.6)} km/h`),
          stat(t('summary.crashes'), String(d.crashes)),
          stat(t('summary.bestrun'), isFinite(d.bestOlimpia) ? formatTime(d.bestOlimpia) : '—')),
        h('div', { style: { fontSize: '13px', fontWeight: '700' } },
          h('div', { class: 'row', style: { justifyContent: 'space-between' } },
            h('span', null, `⛷ ${t('summary.skitime')} ${hm(d.skiTime)}`), h('span', null, `🚡 ${t('summary.lifttime')} ${hm(d.liftTime)}`)),
          h('div', { class: 'splitbar' },
            h('i', { style: { width: `${(d.skiTime / tot) * 100}%`, background: 'var(--accent)' } }),
            h('i', { style: { width: `${(d.liftTime / tot) * 100}%`, background: 'var(--blue)' } }))),
        h('div', { class: 'row', style: { marginTop: '20px' } },
          h('button', { class: 'btn primary', onclick: () => { a.click(); onNew(); } }, t('menu.newday')),
          h('button', { class: 'btn', onclick: () => { a.click(); onTitle(); } }, t('menu.title')))));
    this.show(el, onTitle);
  }

  // ---------------- time trial results ----------------
  results(r: ResultData, onRetry: () => void, onRuns: () => void, onTitle: () => void) {
    const a = this.api;
    const medal: Medal = medalFor(r.time, r.medals);
    const prev = r.bestBefore;
    const routeDef = ROUTES.find((x) => x.id === r.route)!;
    const el = h('div', { class: 'screen dim' },
      h('div', { class: 'panel glass', style: { width: 'min(620px, 94vw)' } },
        h('h2', null, r.daily ? t('daily.title') : t('tt.results')),
        h('p', { class: 'sub' }, `${t(routeDef.nameKey)} · ${r.isBest ? t('hud.newbest') : t('hud.improve')}`),
        h('div', { class: 'row', style: { alignItems: 'center', gap: '22px' } },
          h('div', { class: `medal ${medal ?? 'none'}` }, medal === 'record' ? '🏆' : medal ? t('tt.medal.' + medal) : '—'),
          h('div', null,
            h('div', { class: 'k', style: { fontSize: '11px', color: 'var(--muted)', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: '700' } }, t('tt.yourtime')),
            h('div', { class: 'big-time' }, formatTime(r.time)),
            h('div', { style: { fontSize: '14px', color: 'var(--muted)' } },
              medal ? t('tt.medal.' + medal) : t('tt.medal.none'),
              r.penalty > 0 ? ` · ${t('tt.penalty')} +${r.penalty.toFixed(0)} s (${r.missed})` : '',
              prev ? ` · ${t('tt.best')} ${formatTime(prev.time)}` : ''))),
        r.splits.length ? h('table', { class: 'table', style: { marginTop: '16px' } },
          h('tr', null, h('th', null, t('tt.splits')), h('th', { class: 'r' }, t('hud.time')), h('th', { class: 'r' }, 'Δ')),
          r.splits.map((sp, i) => {
            const bp = prev?.splits?.[i];
            const d = bp !== undefined && isFinite(bp) && isFinite(sp) ? sp - bp : null;
            return h('tr', null, h('td', null, `${t('hud.split')} ${i + 1}`), h('td', { class: 'r' }, formatTime(sp)),
              h('td', { class: `r ${d === null ? '' : d <= 0 ? 'good' : 'bad'}` }, d === null ? '—' : formatTime(d, true)));
          })) : null,
        h('div', { class: 'diff', style: { marginTop: '12px', fontSize: '13px', color: 'var(--muted)' } },
          `${t('tt.targets')}: ${t('tt.medal.record')} ${formatTime(r.medals.record)} · 🥇 ${formatTime(r.medals.gold)} · 🥈 ${formatTime(r.medals.silver)} · 🥉 ${formatTime(r.medals.bronze)}`),
        r.daily ? h('div', null, h('h3', { style: { fontSize: '14px', color: 'var(--muted)', margin: '16px 0 6px' } }, t('daily.board')), boardTable(r.daily.board, r.daily.myAt)) : null,
        h('div', { class: 'row', style: { marginTop: '20px' } },
          h('button', { class: 'btn primary', onclick: () => { a.click(); onRetry(); } }, `${t('menu.retry')} (Enter)`),
          r.daily ? null : h('button', { class: 'btn', onclick: () => { a.click(); onRuns(); } }, t('run.select')),
          h('button', { class: 'btn ghost', onclick: () => { a.click(); onTitle(); } }, t('menu.title')))));
    this.show(el, onTitle);
  }

  // ---------------- photo panel ----------------
  photo(state: { minutes: number; focus: number; aperture: number; weather: string }, on: { time: (m: number) => void; focus: (f: number) => void; aperture: (a: number) => void; weather: (w: 'bluebird' | 'snow' | 'fog') => void; save: () => void; exit: () => void }) {
    const a = this.api;
    const mk = (label: string, min: number, max: number, step: number, val: number, fn: (v: number) => void, fmt: (v: number) => string) => {
      const out = h('span', { class: 'num', style: { color: '#fff' } }, fmt(val));
      const i = h('input', { type: 'range', min, max, step, value: val }) as HTMLInputElement;
      i.addEventListener('input', () => { fn(Number(i.value)); out.textContent = fmt(Number(i.value)); });
      i.addEventListener('keydown', (e) => e.stopPropagation());
      return h('label', null, h('span', { class: 'row', style: { justifyContent: 'space-between' } }, label, out), i);
    };
    const el = h('div', { class: 'photo-panel glass' },
      h('b', { style: { fontFamily: 'var(--cond)', fontSize: '22px', textTransform: 'uppercase' } }, t('photo.title')),
      mk(t('photo.time'), 7 * 60, 18 * 60, 5, state.minutes, on.time, (v) => `${Math.floor(v / 60)}:${String(Math.round(v % 60)).padStart(2, '0')}`),
      h('label', null, t('photo.weather'), h('div', { class: 'seg' }, (['bluebird', 'snow', 'fog'] as const).map((w) =>
        h('button', { class: state.weather === w ? 'on' : '', onclick: (e: Event) => {
          a.click();
          state.weather = w;
          on.weather(w);
          (e.currentTarget as HTMLElement).parentElement!.querySelectorAll('button').forEach((b) => b.classList.remove('on'));
          (e.currentTarget as HTMLElement).classList.add('on');
        } }, t('weather.' + w))))),
      mk(t('photo.focus'), 2, 200, 1, state.focus, on.focus, (v) => `${v} m`),
      mk(t('photo.aperture'), 0, 10, 0.5, state.aperture, on.aperture, (v) => v.toFixed(1)),
      h('div', { class: 'row' },
        h('button', { class: 'btn primary', onclick: () => { a.click(); on.save(); } }, `${t('photo.save')} (Enter)`),
        h('button', { class: 'btn', onclick: () => { a.click(); on.exit(); } }, `${t('photo.exit')} (V)`)));
    this.show(el, on.exit);
  }
}

function stat(k: string, v: string) {
  return h('div', { class: 'stat' }, h('div', { class: 'k' }, k), h('div', { class: 'v' }, v));
}

function hm(sec: number) {
  const m = Math.round(sec / 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
}

function medalEmoji(m: Medal) {
  return m === 'record' ? '🏆' : m === 'gold' ? '🥇' : m === 'silver' ? '🥈' : m === 'bronze' ? '🥉' : '';
}

function boardTable(board: DailyEntry[], myAt = -1) {
  if (!board.length) return h('p', { class: 'sub' }, t('daily.empty'));
  const sorted = [...board].sort((a, b) => a.time - b.time).slice(0, 10);
  return h('table', { class: 'table' },
    sorted.map((e, i) =>
      h('tr', { style: e.at === myAt ? { background: 'rgba(230,59,46,0.18)' } : undefined },
        h('td', null, `${i + 1}.`), h('td', null, e.name || t('daily.you')),
        h('td', { style: { color: 'var(--muted)', fontSize: '12px' } }, new Date(e.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
        h('td', { class: 'r' }, formatTime(e.time)))));
}

function drawProfile(cv: HTMLCanvasElement, prof: ProfileSample[], imp: boolean) {
  const c = cv.getContext('2d')!;
  const W = cv.width, H = cv.height;
  c.clearRect(0, 0, W, H);
  const pad = 46;
  const maxD = prof[prof.length - 1].d || 1;
  let minA = Infinity, maxA = -Infinity, maxS = 1;
  for (const p of prof) {
    minA = Math.min(minA, p.alt);
    maxA = Math.max(maxA, p.alt);
    maxS = Math.max(maxS, p.speed);
  }
  const X = (d: number) => pad + (d / maxD) * (W - pad * 2);
  const Y = (a: number) => H - pad - ((a - minA) / (maxA - minA || 1)) * (H - pad * 2);
  // area
  c.beginPath();
  c.moveTo(X(0), H - pad);
  for (const p of prof) c.lineTo(X(p.d), Y(p.alt));
  c.lineTo(X(maxD), H - pad);
  c.closePath();
  c.fillStyle = 'rgba(255,255,255,0.06)';
  c.fill();
  // speed-coloured line
  const col = (s: number) => {
    const f = Math.min(1, s / maxS);
    const stops = [[42, 111, 240], [46, 204, 113], [242, 201, 76], [230, 59, 46]];
    const x = f * (stops.length - 1);
    const i = Math.min(stops.length - 2, Math.floor(x));
    const u = x - i;
    const a = stops[i], b = stops[i + 1];
    return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * u)).join(',')})`;
  };
  c.lineWidth = 5;
  c.lineCap = 'round';
  for (let i = 1; i < prof.length; i++) {
    c.strokeStyle = col(prof[i].speed);
    c.beginPath();
    c.moveTo(X(prof[i - 1].d), Y(prof[i - 1].alt));
    c.lineTo(X(prof[i].d), Y(prof[i].alt));
    c.stroke();
  }
  c.fillStyle = 'rgba(255,255,255,0.65)';
  c.font = '22px Manrope, sans-serif';
  const u = imp ? 3.28084 : 1;
  c.fillText(`${Math.round(maxA * u)} ${imp ? 'ft' : 'm'}`, 6, Y(maxA) + 8);
  c.fillText(`${Math.round(minA * u)} ${imp ? 'ft' : 'm'}`, 6, Y(minA));
  c.fillText(imp ? `${(maxD / 1609).toFixed(2)} mi` : `${(maxD / 1000).toFixed(2)} km`, W - pad - 70, H - 12);
  const top = prof.reduce((a, b) => (b.speed > a.speed ? b : a));
  c.fillStyle = '#fff';
  c.beginPath();
  c.arc(X(top.d), Y(top.alt), 7, 0, Math.PI * 2);
  c.fill();
  c.fillText(imp ? `${Math.round(top.speed * 2.237)} mph` : `${Math.round(top.speed * 3.6)} km/h`, X(top.d) + 12, Y(top.alt) - 10);
}
