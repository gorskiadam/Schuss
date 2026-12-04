// Pure terrain generation: macro mountain + Dolomite massifs + noise + Tofanaschuss walls + piste carving.
import { ROUTES, LIFTS, LANDMARKS, MASSIFS, WORLD, RESORT } from '../data/course';
import { Simplex2, clamp, smoothstep, lerp, mulberry32 } from '../core/noise';
import { Heightfield, SURF_GROOMED, SURF_ICE, SURF_POWDER, SURF_ROCK } from './heightfield';
import { Route, ROUTE_STEP } from './routes';

const sx = new Simplex2(WORLD.seed);
const sx2 = new Simplex2(WORLD.seed + 7);
const sx3 = new Simplex2(WORLD.seed + 31);

type Keys = [number, number][];

// Fall-line profile through the Tofanaschuss (z -> altitude)
const TAIL: Keys = [
  [-520, 2060], [-120, 1925], [200, 1800], [560, 1626], [680, 1582], [760, 1568], [920, 1560],
  [1600, 1440], [2300, 1270], [2700, 1222], [3200, 1240], [4200, 1420], [6200, 1800], [9000, 2000], [15000, 2100],
];
const HEAD: Keys = [[-15000, 2380], [-6000, 2580], [-2500, 2540], [-1800, 2440]];
const PROFILE_SCHUSS: Keys = [
  ...HEAD,
  [-1500, 2385], [-1300, 2322], [-1160, 2297], [-1050, 2272], [-990, 2250], [-950, 2235], [-900, 2203],
  [-850, 2169], [-800, 2137], [-760, 2116], [-720, 2100], [-680, 2091], [-600, 2083],
  ...TAIL,
];
// Gentler east side (red / blue runs, lift lines)
const PROFILE_EAST: Keys = [
  ...HEAD,
  [-1500, 2385], [-1250, 2312], [-1100, 2270], [-900, 2195], [-700, 2120], [-600, 2088],
  ...TAIL,
];

function hermite(keys: Keys) {
  const n = keys.length;
  const xs = keys.map((k) => k[0]);
  const ys = keys.map((k) => k[1]);
  const d: number[] = [];
  const m: number[] = new Array(n).fill(0);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) m[i] = 0;
    else m[i] = (d[i - 1] + d[i]) / 2;
  }
  // Fritsch-Carlson monotonicity
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const t = 3 / Math.sqrt(s);
      m[i] = t * a * d[i];
      m[i + 1] = t * b * d[i];
    }
  }
  return (x: number) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let lo = 0;
    let hi = n - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (xs[mid] > x) hi = mid;
      else lo = mid;
    }
    const h = xs[hi] - xs[lo];
    const t = (x - xs[lo]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      (2 * t3 - 3 * t2 + 1) * ys[lo] + (t3 - 2 * t2 + t) * h * m[lo] + (-2 * t3 + 3 * t2) * ys[hi] + (t3 - t2) * h * m[hi]
    );
  };
}

// Profiles are rebuilt for the active resort (altitude shift + vertical scale around the finish).
let profS = hermite(PROFILE_SCHUSS);
let profE = hermite(PROFILE_EAST);
let builtFor = '';

/** rebuild resort-dependent terrain functions; call after selectResort() */
export function configureTerrain() {
  if (builtFor === RESORT.id) return;
  builtFor = RESORT.id;
  const { dh, vs } = RESORT.terrain;
  const tf = (k: Keys): Keys => k.map(([z, h]) => [z, 1559 + dh + (h - 1559) * vs]);
  profS = hermite(tf(PROFILE_SCHUSS));
  profE = hermite(tf(PROFILE_EAST));
}

function smax(a: number, b: number, k: number) {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + (h * h * k) / 4;
}

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const vx = bx - ax;
  const vz = bz - az;
  const l2 = vx * vx + vz * vz;
  let t = l2 > 0 ? ((px - ax) * vx + (pz - az) * vz) / l2 : 0;
  t = clamp(t, 0, 1);
  return Math.hypot(px - (ax + vx * t), pz - (az + vz * t));
}

const TOWER_RING = (() => {
  const r = mulberry32(5);
  const out: { ox: number; oz: number; h: number; r: number }[] = [];
  const heights = [2361, 2290, 2255, 2310, 2220];
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + r() * 0.6;
    const rad = i === 0 ? 0 : 90 + r() * 70;
    out.push({ ox: Math.cos(a) * rad, oz: Math.sin(a) * rad, h: heights[i], r: 26 + r() * 18 });
  }
  return out;
})();

/** Regional height without massifs. */
function regional(x: number, z: number): number {
  const mirror = RESORT.terrain.mirror;
  const w = smoothstep(150, 450, Math.abs(x + 60 * mirror));
  const p = lerp(profS(z), profE(z), w);
  const tilt = -0.04 * mirror * clamp(x, -2500, 2500);
  // far rolling hills grow away from the ski area
  const r = Math.hypot(x, z);
  const far = smoothstep(1800, 6000, r);
  const hills = far > 0 ? (sx3.fbm(x / 2600, z / 2600, 3) * 220 + sx3.ridged(x / 1400, z / 1400, 3) * 160) * far : 0;
  return p + tilt + hills;
}

/** Macro height: regional + massifs. Shared by far skyline and the detailed field (so seams match). */
export function macroHeight(x: number, z: number): number {
  let h = regional(x, z);
  for (const m of MASSIFS) {
    const apronLen = m.apronLen ?? 480;
    const reach = m.r + apronLen;
    const minx = Math.min(m.a[0], m.b[0]) - reach;
    const maxx = Math.max(m.a[0], m.b[0]) + reach;
    const minz = Math.min(m.a[1], m.b[1]) - reach;
    const maxz = Math.max(m.a[1], m.b[1]) + reach;
    if (x < minx || x > maxx || z < minz || z > maxz) continue;
    const d = segDist(x, z, m.a[0], m.a[1], m.b[0], m.b[1]);
    if (d > reach) continue;
    const t = d / m.r;
    const crag = sx2.ridged(x / 210, z / 210, 4);
    let mh: number;
    if (m.towers) {
      // Cinque Torri: towers on a shoulder
      mh = m.apron * (1 - smoothstep(0.6, 1.0, t)) + regional(x, z) * smoothstep(0.6, 1.0, t);
      for (const tw of TOWER_RING) {
        const td = Math.hypot(x - (m.a[0] + tw.ox), z - (m.a[1] + tw.oz));
        const tt = td / tw.r + sx2.noise(x / 30, z / 30) * 0.15;
        const th = tw.h - 2361 + m.h;
        if (tt < 1.2) mh = Math.max(mh, lerp(th - (tt * tt) * 12, m.apron - 40, smoothstep(0.8, 1.05, tt)));
      }
    } else if (m.shape === 'peak') {
      // sharp granite pyramid with ridges
      const apronFade = smoothstep(m.r * 0.9, reach, d);
      const apronH = lerp(m.apron + (crag - 0.4) * 40, regional(x, z), apronFade);
      const ridge = sx3.ridged(x / 300, z / 300, 4);
      const peakH = m.h - (m.h - m.apron) * Math.pow(Math.min(1.4, t), 0.8) + (crag - 0.4) * 140 + (ridge - 0.5) * 160;
      mh = Math.max(apronH, peakH);
    } else if (m.shape === 'dome') {
      // rounded grassy alp
      const apronFade = smoothstep(m.r * 0.9, reach, d);
      const apronH = lerp(m.apron, regional(x, z), apronFade);
      const domeH = m.apron + (m.h - m.apron) * (1 - smoothstep(0, 1.15, t)) + sx2.fbm(x / 400, z / 400, 3) * 40;
      mh = Math.max(apronH, domeH);
    } else {
      const edge = t + (sx2.noise(x / 260, z / 260) * 0.22 + (crag - 0.4) * 0.28);
      const tower = sx3.ridged(x / 380, z / 380, 3);
      const summit = m.h - t * t * 160 + (crag - 0.4) * 120 + (tower - 0.5) * 220;
      const cliff = 1 - smoothstep(0.55, 1.0, edge);
      const apronFade = smoothstep(m.r * 0.9, reach, d);
      const apronH = lerp(m.apron + (crag - 0.4) * 30, regional(x, z), apronFade);
      mh = lerp(apronH, summit, cliff);
    }
    h = smax(h, mh, 30);
  }
  return h;
}

export interface WorldData {
  hf: Heightfield;
  routes: Route[];
  /** flat pads (stations, rifugi) */
  pads: { x: number; z: number; r: number; h: number }[];
}

const yieldFrame = () => new Promise<void>((r) => setTimeout(r, 0));

export async function generateWorld(progress: (f: number, label: string) => void = () => {}): Promise<WorldData> {
  configureTerrain();
  const cell = WORLD.cell;
  const nx = Math.round(WORLD.width / cell) + 1;
  const nz = Math.round(WORLD.depth / cell) + 1;
  const hf = new Heightfield(WORLD.x0, WORLD.z0, cell, nx, nz, macroHeight);
  const routes = ROUTES.map((d) => new Route(d));
  const base = new Float32Array(nx * nz);

  // 0. distance to the nearest route (local noise is calmed near pistes so they follow the designed profile)
  const prox = new Float32Array(nx * nz).fill(1e9);
  const PR = 150;
  for (const r of routes) {
    for (let i = 0; i < r.n; i += 4) {
      const cx = r.xs[i];
      const cz = r.zs[i];
      const minX = Math.max(0, Math.floor((cx - PR - WORLD.x0) / cell));
      const maxX = Math.min(nx - 1, Math.ceil((cx + PR - WORLD.x0) / cell));
      const minZ = Math.max(0, Math.floor((cz - PR - WORLD.z0) / cell));
      const maxZ = Math.min(nz - 1, Math.ceil((cz + PR - WORLD.z0) / cell));
      for (let iz = minZ; iz <= maxZ; iz++) {
        const dz = WORLD.z0 + iz * cell - cz;
        for (let ix = minX; ix <= maxX; ix++) {
          const dx = WORLD.x0 + ix * cell - cx;
          const d2 = dx * dx + dz * dz;
          const k = iz * nx + ix;
          if (d2 < prox[k]) prox[k] = d2;
        }
      }
    }
  }

  // 1. macro + local detail
  const edge = 320;
  for (let iz = 0; iz < nz; iz++) {
    const z = WORLD.z0 + iz * cell;
    for (let ix = 0; ix < nx; ix++) {
      const x = WORLD.x0 + ix * cell;
      const m = macroHeight(x, z);
      const ex = Math.min(ix, nx - 1 - ix) * cell;
      const ez = Math.min(iz, nz - 1 - iz) * cell;
      const mask = smoothstep(0, edge, Math.min(ex, ez));
      let local = 0;
      if (mask > 0) {
        const rocky = smoothstep(RESORT.terrain.treeline - 20, RESORT.terrain.treeline + 280, m);
        const und = sx.fbm(x / 620, z / 620, 4) * 26;
        const rid = (sx.ridged(x / 260, z / 260, 3) - 0.32) * (10 + 30 * rocky);
        const fine = sx2.fbm(x / 70, z / 70, 2) * 2.2;
        const calm = lerp(0.18, 1, smoothstep(25, 140, Math.sqrt(prox[iz * nx + ix])));
        local = ((und + rid) * calm + fine) * mask;
      }
      base[iz * nx + ix] = m + local;
    }
    if (iz % 60 === 0) {
      progress((iz / nz) * 0.55, 'loading.terrain');
      await yieldFrame();
    }
  }

  const sampleBase = (x: number, z: number) => {
    const fx = clamp((x - WORLD.x0) / cell, 0, nx - 1.001);
    const fz = clamp((z - WORLD.z0) / cell, 0, nz - 1.001);
    const ix = fx | 0;
    const iz = fz | 0;
    const u = fx - ix;
    const v = fz - iz;
    const i = iz * nx + ix;
    const a = base[i] + (base[i + 1] - base[i]) * u;
    const b = base[i + nx] + (base[i + nx + 1] - base[i + nx]) * u;
    return a + (b - a) * v;
  };

  // 2. Tofanaschuss rock walls (added to base before carving)
  const olimpia = routes[0];
  if (olimpia.def.walls) {
    const add = new Float32Array(nx * nz);
    for (const [a, b] of olimpia.def.walls) {
      const i0 = Math.floor((a * olimpia.length) / ROUTE_STEP);
      const i1 = Math.ceil((b * olimpia.length) / ROUTE_STEP);
      for (let i = i0; i <= i1; i += 2) {
        const env = smoothstep(i0, i0 + 25, i) * (1 - smoothstep(i1 - 25, i1, i));
        const cx = olimpia.xs[i];
        const cz = olimpia.zs[i];
        const [rx, rz] = olimpia.rightAt(i);
        const R = 80;
        const minX = Math.max(0, Math.floor((cx - R - WORLD.x0) / cell));
        const maxX = Math.min(nx - 1, Math.ceil((cx + R - WORLD.x0) / cell));
        const minZ = Math.max(0, Math.floor((cz - R - WORLD.z0) / cell));
        const maxZ = Math.min(nz - 1, Math.ceil((cz + R - WORLD.z0) / cell));
        for (let iz = minZ; iz <= maxZ; iz++) {
          for (let ix = minX; ix <= maxX; ix++) {
            const x = WORLD.x0 + ix * cell;
            const z = WORLD.z0 + iz * cell;
            const dx = x - cx;
            const dz = z - cz;
            const along = dx * olimpia.tx[i] + dz * olimpia.tz[i];
            if (Math.abs(along) > 3) continue;
            const d = dx * rx + dz * rz;
            const ad = Math.abs(d);
            const side = d > 0 ? 1 : 0.8;
            const n = 0.35 + 1.1 * (sx3.fbm(x / 55, z / 55, 3) * 0.5 + 0.5);
            const reach = 40 + sx3.noise(x / 90, z / 90) * 14;
            const prof = smoothstep(14, 26, ad) * (1 - smoothstep(reach - 8, reach + 22, ad));
            const v = 26 * side * n * prof * env;
            const k = iz * nx + ix;
            if (v > add[k]) add[k] = v;
          }
        }
      }
    }
    for (let k = 0; k < base.length; k++) base[k] += add[k];
  }
  progress(0.6, 'loading.pistes');
  await yieldFrame();

  // 3. piste profiles
  const cross: Float32Array[] = [];
  for (const r of routes) {
    const raw = new Float32Array(r.n);
    const cs = new Float32Array(r.n);
    for (let i = 0; i < r.n; i++) {
      raw[i] = sampleBase(r.xs[i], r.zs[i]);
      const [rx, rz] = r.rightAt(i);
      const e = 6;
      cs[i] = (sampleBase(r.xs[i] + rx * e, r.zs[i] + rz * e) - sampleBase(r.xs[i] - rx * e, r.zs[i] - rz * e)) / (2 * e);
    }
    // gaussian smoothing
    const sig = r.def.smooth / ROUTE_STEP;
    const rad = Math.ceil(sig * 2.5);
    const ker: number[] = [];
    for (let k = -rad; k <= rad; k++) ker.push(Math.exp(-(k * k) / (2 * sig * sig)));
    const sm = new Float32Array(r.n);
    const csm = new Float32Array(r.n);
    for (let i = 0; i < r.n; i++) {
      let acc = 0, w = 0, acc2 = 0;
      for (let k = -rad; k <= rad; k++) {
        const j = clamp(i + k, 0, r.n - 1);
        acc += raw[j] * ker[k + rad];
        acc2 += cs[j] * ker[k + rad];
        w += ker[k + rad];
      }
      sm[i] = acc / w;
      csm[i] = clamp(acc2 / w, -0.5, 0.5);
    }
    if (r.def.uniformGrade) {
      const h0 = sm[0];
      const h1 = sm[r.n - 1];
      for (let i = 0; i < r.n; i++) sm[i] = h0 + ((h1 - h0) * i) / (r.n - 1);
    }
    // enforce min grade downhill
    for (let i = 1; i < r.n; i++) {
      const maxH = sm[i - 1] - r.def.minGrade * ROUTE_STEP;
      if (sm[i] > maxH) sm[i] = maxH;
    }
    // features
    for (const f of r.def.features) {
      const s0 = f.t * r.length;
      for (let i = 0; i < r.n; i++) {
        const s = i * ROUTE_STEP;
        const u = (s - s0) / f.length;
        if (f.kind === 'roller') {
          if (Math.abs(u) < 0.5) sm[i] += f.height * Math.cos(Math.PI * u) ** 2;
        } else {
          // kicker: quadratic ramp up to the lip, then a soft drop
          if (u > -1 && u <= 0) sm[i] += f.height * (1 + u) ** 2;
          else if (u > 0 && u < 0.35) sm[i] += f.height * (1 - smoothstep(0, 0.35, u));
        }
      }
    }
    r.hs.set(sm);
    cross.push(csm);
  }

  // 4. carve pistes
  const n = nx * nz;
  const wSum = new Float32Array(n);
  const hSum = new Float32Array(n);
  const wMax = new Float32Array(n);
  const bestD2 = new Float32Array(n);
  const bestI = new Int32Array(n);
  for (let ri = 0; ri < routes.length; ri++) {
    const r = routes[ri];
    bestD2.fill(Infinity);
    bestI.fill(-1);
    const touched: number[] = [];
    for (let i = 0; i < r.n; i++) {
      const { width, bank } = r.widthAt(i * ROUTE_STEP);
      const R = width / 2 + bank + 4;
      const cx = r.xs[i];
      const cz = r.zs[i];
      const minX = Math.max(0, Math.floor((cx - R - WORLD.x0) / cell));
      const maxX = Math.min(nx - 1, Math.ceil((cx + R - WORLD.x0) / cell));
      const minZ = Math.max(0, Math.floor((cz - R - WORLD.z0) / cell));
      const maxZ = Math.min(nz - 1, Math.ceil((cz + R - WORLD.z0) / cell));
      for (let iz = minZ; iz <= maxZ; iz++) {
        const z = WORLD.z0 + iz * cell;
        for (let ix = minX; ix <= maxX; ix++) {
          const x = WORLD.x0 + ix * cell;
          const d2 = (x - cx) ** 2 + (z - cz) ** 2;
          if (d2 > R * R) continue;
          const k = iz * nx + ix;
          if (d2 < bestD2[k]) {
            if (bestI[k] < 0) touched.push(k);
            bestD2[k] = d2;
            bestI[k] = i;
          }
        }
      }
    }
    const iceRanges = r.def.ice;
    for (const k of touched) {
      const i = bestI[k];
      const ix = k % nx;
      const iz = (k / nx) | 0;
      const x = WORLD.x0 + ix * cell;
      const z = WORLD.z0 + iz * cell;
      const dx = x - r.xs[i];
      const dz = z - r.zs[i];
      const along = dx * r.tx[i] + dz * r.tz[i];
      const [rx, rz] = r.rightAt(i);
      const d = dx * rx + dz * rz;
      const s = clamp(i * ROUTE_STEP + along, 0, r.length);
      const { width, bank } = r.widthAt(s);
      let w = 1 - smoothstep(width / 2, width / 2 + bank, Math.abs(d));
      // round the ends
      if ((i === 0 && along < 0) || (i === r.n - 1 && along > 0)) {
        w *= 1 - smoothstep(0, bank + 6, Math.abs(along));
      }
      if (w <= 0) continue;
      const p = r.pointAt(s);
      const dd = clamp(d, -width / 2 - bank, width / 2 + bank);
      const hr = p.h + r.def.tilt * cross[ri][i] * dd;
      wSum[k] += w;
      hSum[k] += w * hr;
      const core = 1 - smoothstep(width / 2 - 2, width / 2 + 3, Math.abs(d));
      if (core > wMax[k] || (core === wMax[k] && w > wMax[k])) {
        wMax[k] = core;
        hf.route[k] = core > 0.05 ? ri : hf.route[k];
        hf.dir[k * 2] = Math.round(r.tx[i] * 127);
        hf.dir[k * 2 + 1] = Math.round(r.tz[i] * 127);
        if (core > 0.5) {
          hf.surf[k] = r.inRanges(s, iceRanges) ? SURF_ICE : SURF_GROOMED;
        }
      }
    }
    progress(0.62 + (ri / routes.length) * 0.2, 'loading.pistes');
    await yieldFrame();
  }
  for (let k = 0; k < n; k++) {
    const W = wSum[k];
    hf.h[k] = W > 1 ? hSum[k] / W : base[k] * (1 - W) + hSum[k];
    // groomed core -> 255; snow-covered banks next to pistes -> a small value (keeps them white, no corduroy)
    const bank = wSum[k] > 0.25 && wMax[k] < 0.02 ? 6 : 0;
    hf.piste[k] = Math.max(bank, Math.round(clamp(wMax[k], 0, 1) * 255));
  }

  // 5. pads for stations and rifugi
  const pads: WorldData['pads'] = [];
  for (const l of LIFTS) {
    pads.push({ x: l.bottom[0], z: l.bottom[1], r: 30, h: 0 });
    pads.push({ x: l.top[0], z: l.top[1], r: 12, h: 0 });
  }
  for (const lm of LANDMARKS) pads.push({ x: lm.pos[0], z: lm.pos[1], r: 26, h: 0 });
  for (const p of pads) p.h = hf.height(p.x, p.z);
  for (const p of pads) {
    const R = p.r + 26;
    const minX = Math.max(0, Math.floor((p.x - R - WORLD.x0) / cell));
    const maxX = Math.min(nx - 1, Math.ceil((p.x + R - WORLD.x0) / cell));
    const minZ = Math.max(0, Math.floor((p.z - R - WORLD.z0) / cell));
    const maxZ = Math.min(nz - 1, Math.ceil((p.z + R - WORLD.z0) / cell));
    for (let iz = minZ; iz <= maxZ; iz++) {
      for (let ix = minX; ix <= maxX; ix++) {
        const x = WORLD.x0 + ix * cell;
        const z = WORLD.z0 + iz * cell;
        const d = Math.hypot(x - p.x, z - p.z);
        const w = 1 - smoothstep(p.r * 0.6, R, d);
        if (w <= 0) continue;
        const k = iz * nx + ix;
        hf.h[k] = lerp(hf.h[k], p.h, w);
        if (w > 0.5 && hf.surf[k] === SURF_POWDER) {
          hf.surf[k] = SURF_GROOMED;
          hf.piste[k] = Math.max(hf.piste[k], Math.round(w * 255));
        }
      }
    }
  }

  // 6. rock on steep faces
  for (let iz = 1; iz < nz - 1; iz++) {
    for (let ix = 1; ix < nx - 1; ix++) {
      const k = iz * nx + ix;
      const gx = (hf.h[k + 1] - hf.h[k - 1]) / (2 * cell);
      const gz = (hf.h[k + nx] - hf.h[k - nx]) / (2 * cell);
      const slope = Math.atan(Math.hypot(gx, gz));
      if (slope > 0.72 && hf.piste[k] < 128) hf.surf[k] = SURF_ROCK;
    }
  }
  progress(0.85, 'loading.pistes');

  // timing gates
  for (const r of routes) {
    const tm = r.def.timing;
    if (tm) r.buildGates(tm.gateSpacing, tm.gateWidth, tm.start * r.length, tm.finish * r.length);
  }
  return { hf, routes, pads };
}
