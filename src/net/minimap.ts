// Online minimap: a small zoomed-out map in the bottom-left, above the Shortcut Board. Shows the runs and lifts,
// you (arrow), your teammates and the other players (dots), and the M pings: a line from you to whoever pinged,
// and from you to your teammates when you ping them.
import { h, svg } from '../ui/dom';
import type { WorldData } from '../world/terrainGen';
import type { Lift } from '../lifts/lift';
import { SURF_ROCK } from '../world/heightfield';
import { RESORT } from '../data/course';

const RUN_COLORS: Record<string, string> = { black: '#101214', red: '#E63B2E', blue: '#2A6FF0', practice: '#7fb069', park: '#2ecc71' };

export interface MiniDot {
  id: string;
  x: number;
  z: number;
  color: string;
  /** on my team (bigger, outlined) */
  mate: boolean;
  /** this player pinged: pulse + a line to them */
  ping: boolean;
  /** a bot: a small faded dot (the people you play with come first) */
  bot?: boolean;
  /** shown inside a human's dot */
  initial?: string;
}

export class MiniMap {
  readonly el: HTMLDivElement;
  private svgEl: SVGSVGElement;
  private me: SVGGElement;
  private lines: SVGGElement;
  private dotLayer: SVGGElement;
  private dots = new Map<string, SVGGElement>();
  private x0: number;
  private z0: number;
  private k: number;
  private W: number;
  private H: number;

  constructor(world: WorldData, lifts: Lift[], width = 170) {
    // frame the runs and lifts
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    const take = (x: number, z: number) => {
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
    };
    for (const r of world.routes) for (let i = 0; i < r.n; i += 8) take(r.xs[i], r.zs[i]);
    for (const l of lifts) {
      take(l.def.bottom[0], l.def.bottom[1]);
      take(l.def.top[0], l.def.top[1]);
    }
    const pad = 90;
    this.x0 = minX - pad;
    this.z0 = minZ - pad;
    const w = maxX - minX + pad * 2, d = maxZ - minZ + pad * 2;
    this.k = width / w;
    this.W = Math.round(width);
    this.H = Math.round(d * this.k);
    const cv = h('canvas', { width: this.W, height: this.H });
    this.paint(cv, world);
    this.svgEl = svg('svg', { viewBox: `0 0 ${this.W} ${this.H}` }) as SVGSVGElement;
    const P = (x: number, z: number) => `${this.px(x).toFixed(1)},${this.pz(z).toFixed(1)}`;
    for (const l of lifts) {
      this.svgEl.append(svg('polyline', { points: `${P(l.def.bottom[0], l.def.bottom[1])} ${P(l.def.top[0], l.def.top[1])}`, stroke: '#15191b', 'stroke-width': 1.4, 'stroke-dasharray': '3 2' }));
    }
    for (const r of world.routes) {
      if (!r.def.showOnMap && r.def.id !== 'park') continue;
      const pts: string[] = [];
      for (let i = 0; i < r.n; i += 8) pts.push(P(r.xs[i], r.zs[i]));
      pts.push(P(r.xs[r.n - 1], r.zs[r.n - 1]));
      this.svgEl.append(svg('polyline', { points: pts.join(' '), fill: 'none', stroke: RUN_COLORS[r.def.difficulty] ?? '#555', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.85 }));
    }
    this.lines = svg('g', {}) as SVGGElement;
    this.dotLayer = svg('g', {}) as SVGGElement;
    this.me = svg('g', {}) as SVGGElement;
    this.me.append(
      svg('circle', { r: 8, fill: 'rgba(255,255,255,0.35)' }),
      svg('path', { d: 'M0,-6 L4.5,4.5 L0,2 L-4.5,4.5 Z', fill: '#fff', stroke: '#15191b', 'stroke-width': 1.3 }),
    );
    this.svgEl.append(this.lines, this.dotLayer, this.me);
    const box = h('div', { class: 'mp-mini-map' }, cv, this.svgEl);
    box.style.width = this.W + 'px';
    box.style.height = this.H + 'px';
    this.el = h('div', { class: 'mp-mini glass hidden' }, box);
  }

  private px(x: number) {
    return (x - this.x0) * this.k;
  }
  private pz(z: number) {
    return (z - this.z0) * this.k;
  }

  private paint(cv: HTMLCanvasElement, world: WorldData) {
    const c = cv.getContext('2d')!;
    const img = c.createImageData(this.W, this.H);
    const hf = world.hf;
    const s = 1 / this.k;
    for (let j = 0; j < this.H; j++) {
      for (let i = 0; i < this.W; i++) {
        const x = this.x0 + i * s, z = this.z0 + j * s;
        const hgt = hf.height(x, z);
        const [gx, gz] = hf.gradient(x, z, 6);
        const nl = Math.sqrt(gx * gx + 1 + gz * gz);
        const shade = Math.max(0, (0.6 * gx + 0.55 + 0.58 * gz) / nl);
        let r = 236, g = 241, b = 250;
        if (hf.surfaceAt(x, z) === SURF_ROCK) {
          r = 196; g = 186; b = 172;
        } else if (hgt < RESORT.terrain.treeline - 20 && hf.pisteAt(x, z) < 0.2) {
          const f = Math.min(1, (RESORT.terrain.treeline - 20 - hgt) / 120);
          r = 236 - 120 * f; g = 241 - 95 * f; b = 250 - 120 * f;
        }
        const k = 0.55 + shade * 0.6;
        const o = (j * this.W + i) * 4;
        img.data[o] = Math.min(255, r * k);
        img.data[o + 1] = Math.min(255, g * k);
        img.data[o + 2] = Math.min(255, b * k * 1.04);
        img.data[o + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
  }

  show(on: boolean) {
    this.el.classList.toggle('hidden', !on);
  }

  /** keep the map just above the Shortcut Board (it changes height with the context) */
  place(above: HTMLElement | null) {
    const r = above && above.offsetParent ? above.getBoundingClientRect() : null;
    const bottom = r && r.height > 0 ? window.innerHeight - r.top + 10 : 18;
    this.el.style.bottom = `${Math.round(bottom)}px`;
  }

  /** me: position and heading; others: dots; pings: lines from me to these points */
  update(me: { x: number; z: number; yaw: number }, others: MiniDot[], lines: { x: number; z: number; color: string }[], time: number) {
    const mx = this.px(me.x), mz = this.pz(me.z);
    this.me.setAttribute('transform', `translate(${mx.toFixed(1)},${mz.toFixed(1)}) rotate(${(180 - (me.yaw * 180) / Math.PI).toFixed(0)})`);
    const seen = new Set<string>();
    for (const o of others) {
      seen.add(o.id);
      let g = this.dots.get(o.id);
      if (!g) {
        g = svg('g', {}) as SVGGElement;
        g.append(
          svg('circle', { class: 'pulse', r: 4, fill: 'none', 'stroke-width': 2 }),
          svg('circle', { class: 'dot', r: 3.4, 'stroke-width': 1.2 }),
          svg('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 6.5, 'font-weight': 800, fill: '#fff', 'pointer-events': 'none' }),
        );
        this.dots.set(o.id, g);
        // humans on top of the bots
        if (o.bot) this.dotLayer.prepend(g);
        else this.dotLayer.append(g);
      }
      const [pulse, dot, label] = g.children as unknown as SVGElement[];
      dot.setAttribute('fill', o.color);
      dot.setAttribute('r', o.bot ? (o.mate ? '2.8' : '2.2') : o.mate ? '5.6' : '4.6');
      dot.setAttribute('stroke', o.mate ? '#fff' : o.bot ? 'rgba(0,0,0,0.35)' : 'rgba(0,0,0,0.75)');
      dot.setAttribute('stroke-width', o.mate && !o.bot ? '1.8' : '1.2');
      g.setAttribute('opacity', o.bot && !o.ping ? '0.6' : '1');
      label.textContent = o.bot ? '' : (o.initial ?? '').slice(0, 1).toUpperCase();
      pulse.setAttribute('stroke', o.color);
      const ph = (time * 1.4) % 1;
      pulse.setAttribute('r', o.ping ? (5 + ph * 10).toFixed(1) : '0');
      pulse.setAttribute('opacity', o.ping ? (1 - ph).toFixed(2) : '0');
      g.setAttribute('transform', `translate(${this.px(o.x).toFixed(1)},${this.pz(o.z).toFixed(1)})`);
    }
    for (const [id, g] of this.dots) {
      if (!seen.has(id)) {
        g.remove();
        this.dots.delete(id);
      }
    }
    // ping lines: dashes running from me toward them
    while (this.lines.children.length > lines.length) this.lines.lastChild!.remove();
    while (this.lines.children.length < lines.length) this.lines.append(svg('line', { 'stroke-width': 2.6, 'stroke-dasharray': '5 4', 'stroke-linecap': 'round' }));
    lines.forEach((l, i) => {
      const el = this.lines.children[i] as SVGElement;
      el.setAttribute('x1', mx.toFixed(1));
      el.setAttribute('y1', mz.toFixed(1));
      el.setAttribute('x2', this.px(l.x).toFixed(1));
      el.setAttribute('y2', this.pz(l.z).toFixed(1));
      el.setAttribute('stroke', l.color);
      el.setAttribute('stroke-dashoffset', (-time * 22).toFixed(1));
    });
  }

  dispose() {
    this.el.remove();
  }
}
