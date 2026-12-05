// In-run HUD and lift HUD.
import { h, svg } from './dom';
import { t } from './i18n';
import type { Route } from '../world/routes';
import { formatTime } from '../modes/timing';
import { formatEta } from '../lifts/liftMath';

export class Hud {
  readonly el: HTMLDivElement;
  private speedV: HTMLElement;
  private speedU: HTMLElement;
  private altV: HTMLElement;
  private timerChip: HTMLElement;
  private timerV: HTMLElement;
  private clockChip: HTMLElement;
  private clockV: HTMLElement;
  private runBox: HTMLElement;
  private profileBox: HTMLElement;
  private profileSvg: SVGSVGElement;
  private marker: SVGElement;
  private ghostMarker: SVGElement;
  private profileRoute: Route | null = null;
  private splits: HTMLElement;
  private centerEl: HTMLElement | null = null;
  private centerTimer = 0;
  private promptEl: HTMLElement;
  private promptKey = '';
  private toasts: HTMLElement;
  private speedBox: HTMLElement;
  private boostBox: HTMLElement;
  private jumpBox: HTMLElement;
  private jumpFill: HTMLElement;
  private scoreChip: HTMLElement;
  private scoreV: HTMLElement;
  private scoreBest: HTMLElement;
  private starsEl: HTMLElement;
  private balanceEl: HTMLElement;
  private balanceDot: HTMLElement;
  private starsTimer = 0;
  private boostFill: HTMLElement;
  private lastBoost = -1;
  imperial = false;
  private lastSpeed = -1;
  private lastAlt = -1;

  constructor() {
    this.speedV = h('div', { class: 'v' }, '0');
    this.speedU = h('div', { class: 'u' }, t('hud.speed'));
    this.altV = h('div', { class: 'alt num' }, '');
    this.boostFill = h('i');
    this.boostBox = h('div', { class: 'hud-boost hidden' }, h('span', null, t('hud.boost')), h('div', { class: 'bar' }, this.boostFill));
    this.jumpFill = h('i');
    this.jumpBox = h('div', { class: 'hud-jump hidden' }, h('span', null, t('hud.jump')), h('div', { class: 'bar' }, this.jumpFill));
    this.speedBox = h('div', { class: 'hud-speed' }, this.speedV, this.speedU, this.altV, this.boostBox, this.jumpBox);
    this.scoreV = h('div', { class: 'v' }, '0');
    this.scoreBest = h('div', { class: 'k' });
    this.scoreChip = h('div', { class: 'hud-chip glass hidden' }, h('div', { class: 'k' }, t('park.score')), this.scoreV, this.scoreBest);
    this.starsEl = h('div', { class: 'judge hidden' });
    this.balanceDot = h('i', { class: 'dot' });
    this.balanceEl = h('div', { class: 'balance hidden' },
      h('div', { class: 'bl' }, h('span', { class: 'kc' }, 'W'), h('b', null, t('hud.balance')), h('span', { class: 'kc' }, 'S')),
      h('div', { class: 'track' }, h('i', { class: 'safe' }), this.balanceDot));
    this.timerV = h('div', { class: 'v' }, '0.00');
    this.timerChip = h('div', { class: 'hud-chip glass hidden' }, h('div', { class: 'k' }, t('hud.time')), this.timerV);
    this.clockV = h('div', { class: 'v' }, '08:30');
    this.clockChip = h('div', { class: 'hud-chip glass hidden' }, h('div', { class: 'k' }, t('hud.clock')), this.clockV);
    this.runBox = h('div', { class: 'hud-run glass hidden' });
    this.profileSvg = svg('svg', { viewBox: '0 0 200 50', preserveAspectRatio: 'none' }) as SVGSVGElement;
    this.marker = svg('circle', { r: 3.4, fill: '#E63B2E', stroke: '#fff', 'stroke-width': 1.2 });
    this.ghostMarker = svg('circle', { r: 2.6, fill: '#9fd0ff', stroke: '#fff', 'stroke-width': 0.8, opacity: 0 });
    this.profileBox = h('div', { class: 'hud-profile glass hidden' }, this.profileSvg);
    this.splits = h('div', { class: 'splits' });
    this.promptEl = h('div', { class: 'prompt glass hidden' });
    this.toasts = h('div', { class: 'toasts' });
    this.el = h(
      'div',
      { id: 'hud' },
      this.speedBox,
      h('div', { class: 'hud-top' }, this.timerChip, this.clockChip, this.scoreChip),
      this.starsEl,
      this.balanceEl,
      this.runBox,
      this.profileBox,
      this.splits,
      this.promptEl,
      this.toasts,
    );
  }

  showSkiing(on: boolean) {
    this.speedBox.classList.toggle('hidden', !on);
    this.profileBox.classList.toggle('hidden', !on || !this.profileRoute);
    this.runBox.classList.toggle('hidden', !on || !this.profileRoute);
  }

  setSpeed(ms: number) {
    const v = Math.round(this.imperial ? ms * 2.23694 : ms * 3.6);
    if (v !== this.lastSpeed) {
      this.lastSpeed = v;
      this.speedV.textContent = String(v);
      this.speedU.textContent = this.imperial ? t('hud.speed.mph') : t('hud.speed');
    }
  }

  /** jump charge while Space is held (null hides it) */
  setJumpCharge(c: number | null) {
    this.jumpBox.classList.toggle('hidden', c === null);
    if (c === null) return;
    this.jumpFill.style.width = `${Math.round(c * 100)}%`;
    this.jumpBox.classList.toggle('full', c >= 1);
  }

  /** flip balance: -1.5..1.5, safe zone +-0.65 (null hides it) */
  setBalance(v: number | null) {
    this.balanceEl.classList.toggle('hidden', v === null);
    if (v === null) return;
    const f = Math.max(0, Math.min(1, (v + 1.5) / 3));
    this.balanceDot.style.left = `${(f * 100).toFixed(1)}%`;
    this.balanceEl.classList.toggle('danger', Math.abs(v) > 0.65);
  }

  /** Snow Park score (null hides it) */
  setScore(score: number | null, best: number) {
    this.scoreChip.classList.toggle('hidden', score === null);
    if (score === null) return;
    this.scoreV.textContent = score.toLocaleString('en-US');
    this.scoreBest.textContent = `${t('park.best')} ${best.toLocaleString('en-US')}`;
  }

  /** jump judge: 0–3 stars (a single red star for a wipeout) */
  showStars(stars: number, label: string, trick: string, points = 0) {
    const row = stars === 0
      ? [h('span', { class: 'star red' }, '★')]
      : [1, 2, 3].map((i) => h('span', { class: `star ${i <= stars ? 'on' : ''}` }, '★'));
    this.starsEl.replaceChildren(
      h('div', { class: 'stars' }, row),
      h('div', { class: 'jl' }, label),
      trick ? h('div', { class: 'jt' }, trick) : '',
      points > 0 ? h('div', { class: 'jp' }, `+${points.toLocaleString('en-US')}`) : '',
    );
    this.starsEl.classList.remove('hidden', 'pop');
    void this.starsEl.offsetWidth;
    this.starsEl.classList.add('pop');
    clearTimeout(this.starsTimer);
    this.starsTimer = window.setTimeout(() => this.starsEl.classList.add('hidden'), 2600);
  }

  /** boost meter: energy 0..1, or null to hide (races) */
  setBoost(energy: number | null, active: boolean) {
    this.boostBox.classList.toggle('hidden', energy === null);
    if (energy === null) return;
    const v = Math.round(energy * 100);
    if (v !== this.lastBoost) {
      this.lastBoost = v;
      this.boostFill.style.width = `${v}%`;
    }
    this.boostBox.classList.toggle('on', active);
    this.boostBox.classList.toggle('low', energy < 0.2);
  }

  setAlt(m: number) {
    const v = Math.round(this.imperial ? m * 3.28084 : m);
    if (v !== this.lastAlt) {
      this.lastAlt = v;
      this.altV.textContent = `${v.toLocaleString('en-US')} ${this.imperial ? t('hud.alt.ft') : t('hud.alt')}`;
    }
  }

  setTimer(sec: number | null) {
    this.timerChip.classList.toggle('hidden', sec === null);
    if (sec !== null) this.timerV.textContent = formatTime(sec);
  }

  setClock(text: string | null, warn = false) {
    this.clockChip.classList.toggle('hidden', text === null);
    this.clockChip.classList.toggle('warn', warn);
    if (text !== null) this.clockV.textContent = text;
  }

  setRoute(r: Route | null) {
    if (r === this.profileRoute) return;
    this.profileRoute = r;
    this.profileSvg.replaceChildren();
    if (!r) {
      this.profileBox.classList.add('hidden');
      this.runBox.classList.add('hidden');
      return;
    }
    const d = r.def;
    const len = Math.round(r.length);
    const vert = Math.round(r.hs[0] - r.hs[r.n - 1]);
    this.runBox.replaceChildren(
      h('div', { class: 'name' }, h('span', { class: `diff-dot ${d.difficulty}` }), t(d.nameKey)),
      h('div', { class: 'meta' }, `${t('diff.' + d.difficulty)} · ${fmtLen(len, this.imperial)} · ${fmtVert(vert, this.imperial)}`),
    );
    let min = Infinity, max = -Infinity;
    for (let i = 0; i < r.n; i++) {
      min = Math.min(min, r.hs[i]);
      max = Math.max(max, r.hs[i]);
    }
    const pts: string[] = [];
    for (let i = 0; i < r.n; i += 4) pts.push(`${((i / (r.n - 1)) * 200).toFixed(1)},${(46 - ((r.hs[i] - min) / (max - min)) * 42).toFixed(1)}`);
    const area = svg('path', { d: `M0,50 L${pts.join(' L')} L200,50 Z`, fill: 'rgba(255,255,255,0.12)' });
    const line = svg('polyline', { points: pts.join(' '), fill: 'none', stroke: '#fff', 'stroke-width': 1.4, 'vector-effect': 'non-scaling-stroke' });
    this.profileSvg.append(area, line, this.ghostMarker, this.marker);
    (this.profileSvg as unknown as { _min: number; _max: number })._min = min;
    (this.profileSvg as unknown as { _min: number; _max: number })._max = max;
  }

  setProgress(s: number, ghostS: number | null = null) {
    const r = this.profileRoute;
    if (!r) return;
    const meta = this.profileSvg as unknown as { _min: number; _max: number };
    const place = (el: SVGElement, ss: number) => {
      const f = Math.max(0, Math.min(1, ss / r.length));
      const hgt = r.pointAt(ss).h;
      el.setAttribute('cx', (f * 200).toFixed(1));
      el.setAttribute('cy', (46 - ((hgt - meta._min) / (meta._max - meta._min)) * 42).toFixed(1));
    };
    place(this.marker, s);
    if (ghostS !== null) {
      this.ghostMarker.setAttribute('opacity', '1');
      place(this.ghostMarker, ghostS);
    } else this.ghostMarker.setAttribute('opacity', '0');
  }

  showSplit(label: string, time: number, delta: number | null) {
    const d = delta === null ? null : h('span', { class: `d ${delta <= 0 ? 'good' : 'bad'}` }, formatTime(delta, true));
    const el = h('div', { class: 'split-pop glass' }, h('span', { class: 'l' }, label), h('span', { class: 't' }, formatTime(time)), d);
    this.splits.replaceChildren(el);
    setTimeout(() => el.remove(), 3200);
  }

  center(text: string, sub = '', ms = 1600) {
    this.centerEl?.remove();
    clearTimeout(this.centerTimer);
    const el = h('div', { class: 'center-msg' }, text, sub ? h('small', null, sub) : null);
    this.el.appendChild(el);
    this.centerEl = el;
    if (ms > 0) this.centerTimer = window.setTimeout(() => el.remove(), ms);
  }

  clearCenter() {
    this.centerEl?.remove();
    this.centerEl = null;
  }

  prompt(text: string | null, key = '') {
    const k = (text ?? '') + key;
    if (k === this.promptKey) return;
    this.promptKey = k;
    this.promptEl.classList.toggle('hidden', !text);
    if (text) this.promptEl.replaceChildren(key ? h('span', { class: 'kc' }, key) : '', text);
  }

  toast(text: string, ms = 2200) {
    const el = h('div', { class: 'toast glass' }, text);
    this.toasts.appendChild(el);
    while (this.toasts.children.length > 3) this.toasts.firstChild?.remove();
    setTimeout(() => el.remove(), ms);
  }

  clearTransient() {
    this.splits.replaceChildren();
    this.clearCenter();
    this.prompt(null);
  }
}

export function fmtLen(m: number, imperial: boolean) {
  if (imperial) return `${(m / 1609.34).toFixed(2)} mi`;
  return m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m)} m`;
}
export function fmtVert(m: number, imperial: boolean) {
  return imperial ? `${Math.round(m * 3.28084).toLocaleString('en-US')} ft` : `${Math.round(m)} m`;
}

export interface LiftHudCallbacks {
  skip: () => void;
  speed: () => void;
  getOff: () => void;
}

export class LiftHud {
  readonly el: HTMLDivElement;
  readonly badge: HTMLDivElement;
  private nameEl: HTMLElement;
  private typeEl: HTMLElement;
  private fill: HTMLElement;
  private chair: HTMLElement;
  private stations: HTMLElement;
  private etaV: HTMLElement;
  private clockV: HTMLElement;
  private speedBtn: HTMLButtonElement;
  private offBtn: HTMLButtonElement;
  private skipBtn: HTMLButtonElement;
  private lastMult = 1;
  /** mid-station name for the get-off button */
  midName = '';

  constructor(cb: LiftHudCallbacks) {
    this.nameEl = h('div', { class: 'name' });
    this.typeEl = h('div', { class: 'type' });
    this.fill = h('div', { class: 'fill' });
    this.chair = h('div', { class: 'chair' });
    this.stations = h('div');
    this.etaV = h('div', { class: 'v' }, '0:00');
    this.clockV = h('div', { class: 'type num', style: { fontSize: '15px' } });
    this.speedBtn = h('button', { class: 'btn', onclick: cb.speed });
    this.skipBtn = h('button', { class: 'btn primary', onclick: cb.skip });
    this.offBtn = h('button', { class: 'btn', onclick: cb.getOff });
    this.el = h(
      'div',
      { class: 'lift-hud glass hidden' },
      h('div', null, this.nameEl, this.typeEl, this.clockV),
      h('div', { class: 'eta' }, h('div', { class: 'k' }, t('lift.eta')), this.etaV),
      h('div', { class: 'track' }, h('div', { class: 'rail' }), this.fill, this.stations, this.chair),
      h('div', { class: 'actions' }, this.skipBtn, this.speedBtn, this.offBtn),
    );
    this.badge = h('div', { class: 'speed-badge hidden' }, '1×');
  }

  show(on: boolean) {
    this.el.classList.toggle('hidden', !on);
    if (!on) this.badge.classList.add('hidden');
  }

  setLift(name: string, type: string, stops: { label: string; f: number }[]) {
    this.nameEl.textContent = name;
    this.typeEl.textContent = type;
    this.stations.replaceChildren(
      ...stops.flatMap((s) => [
        h('div', { class: 'st', style: { left: `calc(8px + (100% - 16px) * ${s.f})` } }),
        h('div', { class: 'stl', style: { left: `calc(8px + (100% - 16px) * ${s.f})` } }, s.label),
      ]),
    );
  }

  update(progress: number, eta: number, mult: number, clock: string, canGetOff: boolean, willGetOff: boolean, keys: { skip: string; speed: string; off: string }, canSkip = true) {
    this.skipBtn.classList.toggle('hidden', !canSkip);
    const f = Math.max(0, Math.min(1, progress));
    this.fill.style.width = `calc((100% - 16px) * ${f})`;
    this.chair.style.left = `calc(8px + (100% - 16px) * ${f})`;
    this.etaV.textContent = formatEta(eta);
    this.clockV.textContent = clock;
    this.speedBtn.textContent = `${mult}× (${keys.speed})`;
    this.skipBtn.textContent = `${t('lift.skip')} (${keys.skip})`;
    this.offBtn.classList.toggle('hidden', !canGetOff);
    this.offBtn.classList.toggle('on', willGetOff);
    this.offBtn.textContent = `${willGetOff ? '✓ ' + t('lift.willgetoff', { mid: this.midName }) : t('lift.getoff', { mid: this.midName })} (${keys.off})`;
    if (mult !== this.lastMult) {
      this.lastMult = mult;
      this.badge.textContent = `${mult}×`;
      this.badge.classList.toggle('hidden', mult === 1);
      this.badge.classList.remove('bump');
      void this.badge.offsetWidth;
      this.badge.classList.add('bump');
    }
  }
}
