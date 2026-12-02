// Route splines: centripetal Catmull-Rom through control points, resampled at fixed arc length.
import type { RouteDef, XZ } from '../data/course';
import { smoothstep } from '../core/noise';

export const ROUTE_STEP = 2;

export interface Gate {
  index: number;
  s: number;
  /** centre lateral offset from the centreline (m, +right of travel) */
  offset: number;
  width: number;
  x: number;
  z: number;
  /** unit lateral (right) vector at the gate */
  rx: number;
  rz: number;
}

export interface Projection {
  idx: number;
  s: number;
  /** signed lateral distance, + = right of travel direction */
  d: number;
  dist: number;
}

export class Route {
  readonly def: RouteDef;
  readonly n: number;
  readonly xs: Float32Array;
  readonly zs: Float32Array;
  /** unit tangent */
  readonly tx: Float32Array;
  readonly tz: Float32Array;
  /** piste surface height along the centreline (filled by terrain generation) */
  readonly hs: Float32Array;
  /** signed curvature (1/m) */
  readonly curv: Float32Array;
  readonly length: number;
  gates: Gate[] = [];

  constructor(def: RouteDef) {
    this.def = def;
    const pts = sampleCatmull(def.control, ROUTE_STEP);
    this.n = pts.length;
    this.xs = new Float32Array(this.n);
    this.zs = new Float32Array(this.n);
    this.tx = new Float32Array(this.n);
    this.tz = new Float32Array(this.n);
    this.hs = new Float32Array(this.n);
    this.curv = new Float32Array(this.n);
    for (let i = 0; i < this.n; i++) {
      this.xs[i] = pts[i][0];
      this.zs[i] = pts[i][1];
    }
    for (let i = 0; i < this.n; i++) {
      const a = Math.max(0, i - 2);
      const b = Math.min(this.n - 1, i + 2);
      let dx = this.xs[b] - this.xs[a];
      let dz = this.zs[b] - this.zs[a];
      const l = Math.hypot(dx, dz) || 1;
      dx /= l;
      dz /= l;
      this.tx[i] = dx;
      this.tz[i] = dz;
    }
    for (let i = 0; i < this.n; i++) {
      const a = Math.max(0, i - 4);
      const b = Math.min(this.n - 1, i + 4);
      const cross = this.tx[a] * this.tz[b] - this.tz[a] * this.tx[b];
      const ds = (b - a) * ROUTE_STEP || 1;
      this.curv[i] = Math.asin(Math.max(-1, Math.min(1, cross))) / ds;
    }
    this.length = (this.n - 1) * ROUTE_STEP;
  }

  idxAt(s: number): number {
    return Math.max(0, Math.min(this.n - 1, Math.round(s / ROUTE_STEP)));
  }

  /** lateral (right-hand) unit vector at index: travel dir rotated -90deg around +Y */
  rightAt(i: number): [number, number] {
    // (fx,0,fz) x (0,1,0) = (-fz, 0, fx)
    return [-this.tz[i], this.tx[i]];
  }

  pointAt(s: number) {
    const f = Math.max(0, Math.min(this.n - 1.001, s / ROUTE_STEP));
    const i = Math.floor(f);
    const u = f - i;
    const j = Math.min(this.n - 1, i + 1);
    return {
      x: this.xs[i] + (this.xs[j] - this.xs[i]) * u,
      z: this.zs[i] + (this.zs[j] - this.zs[i]) * u,
      h: this.hs[i] + (this.hs[j] - this.hs[i]) * u,
      tx: this.tx[i],
      tz: this.tz[i],
      idx: i,
    };
  }

  widthAt(s: number): { width: number; bank: number } {
    const d = this.def;
    let width = d.width;
    let bank = d.bank;
    if (!d.pinch) return { width, bank };
    const t = s / this.length;
    for (const p of d.pinch) {
      const ramp = 0.02;
      const w = smoothstep(p.from - ramp, p.from, t) * (1 - smoothstep(p.to, p.to + ramp, t));
      width += (p.width - d.width) * w;
      bank += (p.bank - d.bank) * w;
    }
    return { width, bank };
  }

  inRanges(s: number, ranges?: [number, number][]): boolean {
    if (!ranges) return false;
    const t = s / this.length;
    for (const [a, b] of ranges) if (t >= a && t <= b) return true;
    return false;
  }

  /** Project a point onto the centreline. With a hint index only a window is searched. */
  project(x: number, z: number, hint = -1, window = 80): Projection {
    let lo = 0;
    let hi = this.n - 1;
    if (hint >= 0) {
      lo = Math.max(0, hint - window);
      hi = Math.min(this.n - 1, hint + window);
    }
    let best = Infinity;
    let bi = lo;
    const step = hint >= 0 ? 1 : 3;
    for (let i = lo; i <= hi; i += step) {
      const dx = x - this.xs[i];
      const dz = z - this.zs[i];
      const d2 = dx * dx + dz * dz;
      if (d2 < best) {
        best = d2;
        bi = i;
      }
    }
    if (step > 1) {
      const a = Math.max(0, bi - 3);
      const b = Math.min(this.n - 1, bi + 3);
      for (let i = a; i <= b; i++) {
        const dx = x - this.xs[i];
        const dz = z - this.zs[i];
        const d2 = dx * dx + dz * dz;
        if (d2 < best) {
          best = d2;
          bi = i;
        }
      }
    }
    // refine along tangent
    const dx = x - this.xs[bi];
    const dz = z - this.zs[bi];
    const along = dx * this.tx[bi] + dz * this.tz[bi];
    const [rx, rz] = this.rightAt(bi);
    const d = dx * rx + dz * rz;
    const s = Math.max(0, Math.min(this.length, bi * ROUTE_STEP + along));
    return { idx: bi, s, d, dist: Math.sqrt(best) };
  }

  /** Build downhill gates every `spacing` metres, offset to the inside of turns. */
  buildGates(spacing: number, width: number, startS: number, finishS: number) {
    this.gates = [];
    if (spacing <= 0) return;
    let k = 0;
    for (let s = startS + spacing; s < finishS - spacing * 0.6; s += spacing) {
      const i = this.idxAt(s);
      // look a bit ahead for the turn direction
      const j = Math.min(this.n - 1, i + 10);
      const c = (this.curv[i] + this.curv[j]) * 0.5;
      const pinch = this.widthAt(s);
      const maxOff = Math.max(0, Math.min(6, pinch.width / 2 - width / 2 - 2));
      // negative curvature = turning left; place the gate toward the inside of the turn
      const offset = Math.max(-maxOff, Math.min(maxOff, c * 450));
      const [rx, rz] = this.rightAt(i);
      const w = Math.min(width, pinch.width - 4);
      this.gates.push({
        index: k++,
        s,
        offset,
        width: w,
        x: this.xs[i] + rx * offset,
        z: this.zs[i] + rz * offset,
        rx,
        rz,
      });
    }
  }
}

function sampleCatmull(ctrl: XZ[], step: number): XZ[] {
  // dense sampling of a centripetal Catmull-Rom, then arc-length resample
  const dense: XZ[] = [];
  const P = [
    [2 * ctrl[0][0] - ctrl[1][0], 2 * ctrl[0][1] - ctrl[1][1]] as XZ,
    ...ctrl,
    [2 * ctrl[ctrl.length - 1][0] - ctrl[ctrl.length - 2][0], 2 * ctrl[ctrl.length - 1][1] - ctrl[ctrl.length - 2][1]] as XZ,
  ];
  for (let i = 1; i < P.length - 2; i++) {
    const p0 = P[i - 1], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2];
    const t0 = 0;
    const t1 = t0 + Math.pow(Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), 0.5) + 1e-6;
    const t2 = t1 + Math.pow(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), 0.5) + 1e-6;
    const t3 = t2 + Math.pow(Math.hypot(p3[0] - p2[0], p3[1] - p2[1]), 0.5) + 1e-6;
    const segs = 40;
    for (let k = 0; k < segs; k++) {
      const t = t1 + ((t2 - t1) * k) / segs;
      const pt: XZ = [0, 0];
      for (let c = 0; c < 2; c++) {
        const A1 = ((t1 - t) / (t1 - t0)) * p0[c] + ((t - t0) / (t1 - t0)) * p1[c];
        const A2 = ((t2 - t) / (t2 - t1)) * p1[c] + ((t - t1) / (t2 - t1)) * p2[c];
        const A3 = ((t3 - t) / (t3 - t2)) * p2[c] + ((t - t2) / (t3 - t2)) * p3[c];
        const B1 = ((t2 - t) / (t2 - t0)) * A1 + ((t - t0) / (t2 - t0)) * A2;
        const B2 = ((t3 - t) / (t3 - t1)) * A2 + ((t - t1) / (t3 - t1)) * A3;
        pt[c] = ((t2 - t) / (t2 - t1)) * B1 + ((t - t1) / (t2 - t1)) * B2;
      }
      dense.push(pt);
    }
  }
  dense.push(ctrl[ctrl.length - 1]);
  const out: XZ[] = [dense[0]];
  let carry = 0;
  for (let i = 1; i < dense.length; i++) {
    const a = dense[i - 1];
    const b = dense[i];
    const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
    let pos = step - carry;
    while (pos <= seg) {
      const u = pos / seg;
      out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
      pos += step;
    }
    carry = seg - (pos - step);
  }
  return out;
}
