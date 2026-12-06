// Frosted-glass Shortcut Board: always shows the keys for the current context; keycaps light up when pressed.
import { h } from './dom';
import { t } from './i18n';
import { keyLabel, PAD_BINDINGS, PAD_NAMES, type Action, type Input } from '../core/input';

export type BoardCtx = 'skiing' | 'lift' | 'menu' | 'photo';

interface Item {
  actions: Action[];
  label: string;
  /** special non-key input */
  special?: 'drag' | 'stick' | 'photoMove' | 'tricks' | 'flips' | 'emotes' | 'super' | 'mega' | 'drift';
  dim?: () => boolean;
}

export class ShortcutBoard {
  readonly el: HTMLDivElement;
  readonly chip: HTMLButtonElement;
  private input: Input;
  ctx: BoardCtx = 'menu';
  collapsed = false;
  private items: Record<BoardCtx, Item[]>;
  canGetOff = () => false;
  canBoost = () => true;
  canEmote = () => false;
  onToggle: (collapsed: boolean) => void = () => {};

  constructor(input: Input) {
    this.input = input;
    this.el = h('div', { id: 'board', class: 'glass ctx-menu' });
    this.chip = h('button', { id: 'boardChip', class: 'glass hidden ctx-menu', onclick: () => this.toggle() }, t('board.chip'));
    this.items = {
      skiing: [
        { actions: ['left', 'right'], label: 'key.carve' },
        { actions: ['push'], label: 'key.push' },
        { actions: ['brake'], label: 'key.brake' },
        { actions: ['tuck'], label: 'key.tuck' },
        { actions: ['jump'], label: 'key.jump' },
        { actions: ['boost'], label: 'key.boost' },
        { actions: [], label: 'key.flips', special: 'flips' },
        { actions: [], label: 'key.tricks', special: 'tricks' },
        { actions: [], label: 'key.drift', special: 'drift' },
        { actions: [], label: 'key.mega', special: 'mega' },
        { actions: [], label: 'key.super', special: 'super' },
        { actions: [], label: 'key.emotes', special: 'emotes', dim: () => !this.canEmote() },
        { actions: ['respawn'], label: 'key.respawn' },
        { actions: ['restart'], label: 'key.restart' },
        { actions: ['camera'], label: 'key.camera' },
        { actions: ['map'], label: 'key.map' },
        { actions: ['photo'], label: 'key.photo' },
        { actions: ['pause'], label: 'key.pause' },
        { actions: ['music'], label: 'key.music' },
        { actions: ['debug'], label: 'key.debug' },
        { actions: ['board'], label: 'key.board' },
      ],
      lift: [
        { actions: ['liftSpeed'], label: 'key.liftSpeed' },
        { actions: ['skip'], label: 'key.skip' },
        { actions: ['getOff'], label: 'key.getOff', dim: () => !this.canGetOff() },
        { actions: ['back'], label: 'key.jumpOff' },
        { actions: ['camera'], label: 'key.camera' },
        { actions: [], label: 'key.look', special: 'drag' },
        { actions: ['map'], label: 'key.map' },
        { actions: ['photo'], label: 'key.photo' },
        { actions: ['pause'], label: 'key.pause' },
        { actions: ['music'], label: 'key.music' },
        { actions: ['debug'], label: 'key.debug' },
        { actions: ['board'], label: 'key.board' },
      ],
      menu: [
        { actions: ['up', 'down'], label: 'key.navigate' },
        { actions: ['confirm'], label: 'key.confirm' },
        { actions: ['back'], label: 'key.back' },
        { actions: ['music'], label: 'key.music' },
        { actions: ['debug'], label: 'key.debug' },
        { actions: ['board'], label: 'key.board' },
      ],
      photo: [
        { actions: [], label: 'key.photoMove', special: 'photoMove' },
        { actions: ['photoUp', 'photoDown'], label: 'key.photoUpDown' },
        { actions: ['tuck'], label: 'key.photoFast' },
        { actions: [], label: 'key.look', special: 'drag' },
        { actions: ['photoSave'], label: 'key.photoSave' },
        { actions: ['photo', 'back'], label: 'key.photoExit' },
        { actions: ['board'], label: 'key.board' },
      ],
    };
    input.onAction((a) => this.flash(a));
    input.onDeviceChange(() => this.render());
  }

  setContext(c: BoardCtx) {
    if (c === this.ctx) return;
    this.ctx = c;
    this.el.classList.toggle('ctx-menu', c === 'menu');
    this.chip.classList.toggle('ctx-menu', c === 'menu');
    this.render();
  }

  setCollapsed(c: boolean) {
    this.collapsed = c;
    this.el.classList.toggle('hidden', c);
    this.chip.classList.toggle('hidden', !c);
  }

  toggle() {
    this.setCollapsed(!this.collapsed);
    this.onToggle(this.collapsed);
  }

  private caps(item: Item): HTMLElement[] {
    const pad = this.input.lastDevice === 'pad';
    if (item.special === 'drag') return [h('span', { class: 'kc' }, pad ? 'RS' : '🖱 drag')];
    if (item.special === 'flips') {
      if (pad) return [h('span', { class: 'kc pad' }, 'RS ↓'), h('span', { class: 'kc pad' }, 'RS ↑')];
      return [h('span', { class: 'kc' }, '↓'), h('span', { class: 'kc' }, '↑')];
    }
    if (item.special === 'emotes') return [h('span', { class: 'kc' }, '1–8')];
    if (item.special === 'super') return [h('span', { class: 'kc' }, 'Space ×3')];
    if (item.special === 'mega') return [h('span', { class: 'kc' }, 'Space ×2')];
    if (item.special === 'drift') return [h('span', { class: 'kc' }, '←'), h('span', { class: 'kc' }, '→')];
    if (item.special === 'tricks') {
      if (pad) return [h('span', { class: 'kc pad' }, 'LS'), h('span', { class: 'kc pad X' }, 'X'), h('span', { class: 'kc pad B' }, 'B'), h('span', { class: 'kc pad' }, 'RT')];
      const b = this.input.bindings;
      return [b.left[0], b.right[0], b.push[0], b.brake[0], b.tuck[0]].map((c) => h('span', { class: 'kc' }, keyLabel(c)));
    }
    if (item.special === 'photoMove') {
      if (pad) return [h('span', { class: 'kc pad' }, 'LS')];
      return ['push', 'left', 'brake', 'right'].map((a) =>
        h('span', { class: 'kc', 'data-action': a }, keyLabel(this.input.bindings[a as Action][0])),
      );
    }
    const out: HTMLElement[] = [];
    if (pad) {
      if (item.actions.includes('left')) return [h('span', { class: 'kc pad' }, 'LS ←→')];
      if (item.actions.includes('up')) return [h('span', { class: 'kc pad' }, 'D↑↓ / LS')];
      for (const a of item.actions) {
        const btns = PAD_BINDINGS[a] ?? [];
        if (btns.length) {
          const n = PAD_NAMES[btns[0]];
          out.push(h('span', { class: `kc pad ${n}`, 'data-action': a }, n));
        } else if (a === 'debug') out.push(h('span', { class: 'kc', 'data-action': a }, 'F3'));
      }
      return out;
    }
    for (const a of item.actions) {
      const b = this.input.bindings[a];
      // show up to two bindings for movement, one otherwise
      const n = ['left', 'right', 'push', 'brake'].includes(a) ? 2 : 1;
      for (let i = 0; i < Math.min(n, b.length); i++) {
        out.push(h('span', { class: 'kc', 'data-action': a, 'data-code': b[i] }, keyLabel(b[i])));
      }
    }
    // Esc / P for pause
    if (item.actions[0] === 'pause' && this.input.bindings.pause[1]) {
      out.push(h('span', { class: 'kc', 'data-action': 'pause' }, keyLabel(this.input.bindings.pause[1])));
    }
    return out;
  }

  render() {
    const list = this.items[this.ctx];
    const ul = h(
      'ul',
      null,
      list.map((it) =>
        h(
          'li',
          { style: it.dim && it.dim() ? { opacity: '0.4' } : undefined },
          h('span', { class: 'keys' }, this.caps(it)),
          h('span', { class: 'lbl' }, t(it.label)),
        ),
      ),
    );
    this.el.replaceChildren(
      h(
        'div',
        { class: 'hd' },
        h('span', null, h('b', null, t('board.title')), ' · ', h('span', { class: 'ctx' }, t('board.ctx.' + this.ctx))),
        h('button', { onclick: () => this.toggle(), title: 'H' }, t('board.collapse') + ' (H)'),
      ),
      ul,
    );
    this.chip.textContent = t('board.chip');
  }

  refreshDim() {
    if (this.ctx === 'lift') this.render();
  }

  flash(a: Action) {
    const els = this.el.querySelectorAll<HTMLElement>(`[data-action="${a}"]`);
    els.forEach((e) => {
      e.classList.add('lit');
      e.dataset.flash = '1';
      setTimeout(() => {
        delete e.dataset.flash;
        e.classList.remove('lit');
      }, 220);
    });
  }

  /** keep held keys lit (carving, tucking) */
  syncHeld() {
    if (this.collapsed) return;
    const els = this.el.querySelectorAll<HTMLElement>('[data-action]');
    els.forEach((e) => {
      const a = e.dataset.action as Action;
      const code = e.dataset.code;
      const held = code && !code.includes('+') ? this.input.isKeyDown(code) : this.input.held(a);
      if (held) e.classList.add('lit');
      else if (!e.dataset.flash) e.classList.remove('lit');
    });
  }
}
