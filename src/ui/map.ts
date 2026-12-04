// Trail map: shaded-relief canvas + SVG runs, lifts, labels and the player marker.
import { h, svg } from './dom';
import { t } from './i18n';
import type { WorldData } from '../world/terrainGen';
import type { Lift } from '../lifts/lift';
import { LANDMARKS, MAP_LABELS, RESORT } from '../data/course';
import { SURF_ROCK } from '../world/heightfield';

const COLORS: Record<string, string> = { black: '#101214', red: '#E63B2E', blue: '#2A6FF0', practice: '#7fb069', park: '#2ecc71' };

export class TrailMap {
  readonly el: HTMLDivElement;
  readonly tilt: HTMLDivElement;
  private svgEl: SVGSVGElement;
  private player: SVGElement;
  private runEls = new Map<string, SVGElement>();
  private x0 = -760;
  private z0 = -1420;
  private w = 1600;
  private d = 2340;
  private k: number;
  onHover: (id: string | null) => void = () => {};
  onClick: (id: string) => void = () => {};

  constructor(world: WorldData, lifts: Lift[], px = 520) {
    this.k = px / this.w;
    const W = Math.round(this.w * this.k);
    const H = Math.round(this.d * this.k);
    const cv = h('canvas', { width: W, height: H, style: { width: W + 'px', height: H + 'px' } });
    this.paintRelief(cv, world);
    this.svgEl = svg('svg', { viewBox: `0 0 ${W} ${H}` }) as SVGSVGElement;
    const P = (x: number, z: number) => `${((x - this.x0) * this.k).toFixed(1)},${((z - this.z0) * this.k).toFixed(1)}`;
    // lifts
    for (const l of lifts) {
      const a = P(l.def.bottom[0], l.def.bottom[1]);
      const b = P(l.def.top[0], l.def.top[1]);
      this.svgEl.append(svg('polyline', { points: `${a} ${b}`, stroke: '#15191b', 'stroke-width': 2.2, 'stroke-dasharray': '1 0' }));
      this.svgEl.append(svg('polyline', { points: `${a} ${b}`, stroke: '#fff', 'stroke-width': 0.8, 'stroke-dasharray': '4 3' }));
    }
    // runs
    for (const r of world.routes) {
      if (!r.def.showOnMap) continue;
      const pts: string[] = [];
      for (let i = 0; i < r.n; i += 6) pts.push(P(r.xs[i], r.zs[i]));
      pts.push(P(r.xs[r.n - 1], r.zs[r.n - 1]));
      const col = COLORS[r.def.difficulty];
      const halo = svg('polyline', { points: pts.join(' '), fill: 'none', stroke: 'rgba(255,255,255,0.85)', 'stroke-width': 8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      const line = svg('polyline', {
        points: pts.join(' '), fill: 'none', stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'map-run',
      });
      if (r.def.difficulty === 'blue') line.setAttribute('stroke-dasharray', '7 4');
      line.addEventListener('mouseenter', () => this.onHover(r.def.id));
      line.addEventListener('mouseleave', () => this.onHover(null));
      line.addEventListener('click', () => this.onClick(r.def.id));
      // wide invisible hit area
      const hit = svg('polyline', { points: pts.join(' '), fill: 'none', stroke: 'transparent', 'stroke-width': 18, style: 'cursor:pointer' });
      hit.addEventListener('mouseenter', () => this.onHover(r.def.id));
      hit.addEventListener('mouseleave', () => this.onHover(null));
      hit.addEventListener('click', () => this.onClick(r.def.id));
      this.svgEl.append(halo, line, hit);
      this.runEls.set(r.def.id, line);
    }
    // stations + labels
    for (const l of lifts) {
      for (const p of [l.def.bottom, l.def.top]) {
        const [x, y] = P(p[0], p[1]).split(',').map(Number);
        this.svgEl.append(svg('circle', { cx: x, cy: y, r: 4, fill: '#fff', stroke: '#15191b', 'stroke-width': 2 }));
      }
    }
    for (const lm of LANDMARKS) {
      const [x, y] = P(lm.pos[0], lm.pos[1]).split(',').map(Number);
      this.svgEl.append(svg('rect', { x: x - 4, y: y - 4, width: 8, height: 8, fill: '#E63B2E', stroke: '#fff', 'stroke-width': 1.5, rx: 2 }));
      const right = x > W * 0.62;
      const label = svg('text', { x: right ? x - 9 : x + 9, y: y + 4, class: 'map-label', 'text-anchor': right ? 'end' : 'start' });
      label.textContent = `${t(lm.nameKey)} ${Math.round(world.hf.height(lm.pos[0], lm.pos[1]))} m`;
      this.svgEl.append(label);
    }
    for (const ml of MAP_LABELS) {
      const [x, y] = P(ml.pos[0], ml.pos[1]).split(',').map(Number);
      if (y < 0 || y > H) continue;
      const label = svg('text', { x: x + 10, y, class: 'map-label', 'font-style': 'italic' });
      label.textContent = t(ml.key);
      this.svgEl.append(label);
    }
    this.player = svg('g', {});
    this.player.append(
      svg('circle', { r: 9, fill: 'rgba(230,59,46,0.25)' }),
      svg('path', { d: 'M0,-7 L5,5 L0,2 L-5,5 Z', fill: '#E63B2E', stroke: '#fff', 'stroke-width': 1.5 }),
    );
    this.svgEl.append(this.player);
    this.tilt = h('div', { class: 'map-tilt' }, cv, this.svgEl);
    this.tilt.style.position = 'relative';
    this.tilt.style.width = W + 'px';
    this.tilt.style.height = H + 'px';
    this.el = h('div', { class: 'map-wrap' }, this.tilt);
  }

  private paintRelief(cv: HTMLCanvasElement, world: WorldData) {
    const c = cv.getContext('2d')!;
    const W = cv.width;
    const H = cv.height;
    const img = c.createImageData(W, H);
    const hf = world.hf;
    const sx = this.w / W;
    const lx = -0.6, ly = 0.55, lz = -0.58;
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < W; i++) {
        const x = this.x0 + i * sx;
        const z = this.z0 + j * sx;
        const hgt = hf.height(x, z);
        const [gx, gz] = hf.gradient(x, z, 4);
        const nl = Math.sqrt(gx * gx + 1 + gz * gz);
        const shade = Math.max(0, (-gx * lx + ly - gz * lz) / nl);
        const piste = hf.pisteAt(x, z);
        const rock = hf.surfaceAt(x, z) === SURF_ROCK;
        let r = 236, g = 241, b = 250;
        if (rock) {
          r = 196; g = 186; b = 172;
        } else if (hgt < RESORT.terrain.treeline - 20 && piste < 0.2) {
          // forest tint
          const f = Math.min(1, (RESORT.terrain.treeline - 20 - hgt) / 120);
          r = 236 - 120 * f; g = 241 - 95 * f; b = 250 - 120 * f;
        }
        if (piste > 0.3) {
          r = 250; g = 252; b = 255;
        }
        const s = 0.55 + shade * 0.6;
        const k = (j * W + i) * 4;
        img.data[k] = Math.min(255, r * s);
        img.data[k + 1] = Math.min(255, g * s);
        img.data[k + 2] = Math.min(255, b * s * 1.04);
        img.data[k + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
    // contour lines every 50 m
    c.globalAlpha = 0.14;
    c.fillStyle = '#2b3a4a';
    for (let j = 0; j < H; j += 1) {
      for (let i = 0; i < W; i += 1) {
        const x = this.x0 + i * sx;
        const z = this.z0 + j * sx;
        const a = Math.floor(hf.height(x, z) / 50);
        const b = Math.floor(hf.height(x + sx, z) / 50);
        const d = Math.floor(hf.height(x, z + sx) / 50);
        if (a !== b || a !== d) c.fillRect(i, j, 1, 1);
      }
    }
    c.globalAlpha = 1;
  }

  setPlayer(x: number, z: number, yaw: number, visible = true) {
    this.player.style.display = visible ? '' : 'none';
    const px = (x - this.x0) * this.k;
    const py = (z - this.z0) * this.k;
    // yaw 0 = +z (down on the map)
    const deg = 180 - (yaw * 180) / Math.PI;
    this.player.setAttribute('transform', `translate(${px.toFixed(1)},${py.toFixed(1)}) rotate(${deg.toFixed(0)})`);
  }

  highlight(id: string | null) {
    for (const [k, el] of this.runEls) el.classList.toggle('hot', k === id);
  }

  setFlat(flat: boolean) {
    this.tilt.classList.toggle('flat', flat);
  }
}
