// Instanced larch + spruce forest in chunks with hi/lo detail, plus boulders. Exposes a collision hash.
import * as THREE from 'three';
import type { Heightfield } from './heightfield';
import { SURF_ROCK } from './heightfield';
import { LIFTS, LANDMARKS, RESORT } from '../data/course';
import { villageLayout } from './village';
import { Simplex2, mulberry32, smoothstep } from '../core/noise';
import type { WorldData } from './terrainGen';

export interface Obstacle {
  x: number;
  z: number;
  r: number;
  /** tree / rock / post / building are solid; gate panels are soft slaps */
  kind: 'tree' | 'rock' | 'post' | 'building' | 'gate';
}

export class ObstacleHash {
  private cell = 8;
  private map = new Map<number, Obstacle[]>();
  private key(ix: number, iz: number) {
    return (ix + 2000) * 10000 + (iz + 2000);
  }
  add(o: Obstacle) {
    const ix = Math.floor(o.x / this.cell);
    const iz = Math.floor(o.z / this.cell);
    const k = this.key(ix, iz);
    let l = this.map.get(k);
    if (!l) this.map.set(k, (l = []));
    l.push(o);
  }
  query(x: number, z: number, r: number, out: Obstacle[] = []): Obstacle[] {
    out.length = 0;
    const x0 = Math.floor((x - r - 2) / this.cell);
    const x1 = Math.floor((x + r + 2) / this.cell);
    const z0 = Math.floor((z - r - 2) / this.cell);
    const z1 = Math.floor((z + r + 2) / this.cell);
    for (let ix = x0; ix <= x1; ix++) for (let iz = z0; iz <= z1; iz++) {
      const l = this.map.get(this.key(ix, iz));
      if (l) for (const o of l) out.push(o);
    }
    return out;
  }
}

function coneLayer(
  geo: { pos: number[]; col: number[]; idx: number[] },
  y0: number, y1: number, r: number, seg: number, base: THREE.Color, tip: THREE.Color, rnd: () => number, twist = 0,
) {
  const start = geo.pos.length / 3;
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * Math.PI * 2 + twist;
    const rr = r * (0.85 + rnd() * 0.3);
    geo.pos.push(Math.cos(a) * rr, y0 + (rnd() - 0.5) * 0.3, Math.sin(a) * rr);
    const snow = rnd() < 0.45;
    const c = snow ? base.clone().lerp(new THREE.Color(0.92, 0.94, 0.98), 0.55) : base;
    geo.col.push(c.r, c.g, c.b);
  }
  geo.pos.push(0, y1, 0);
  geo.col.push(tip.r, tip.g, tip.b);
  const apex = start + seg;
  for (let i = 0; i < seg; i++) geo.idx.push(start + i, apex, start + ((i + 1) % seg));
  // underside
  geo.pos.push(0, y0 + (y1 - y0) * 0.15, 0);
  geo.col.push(base.r * 0.5, base.g * 0.5, base.b * 0.5);
  const under = start + seg + 1;
  for (let i = 0; i < seg; i++) geo.idx.push(start + ((i + 1) % seg), under, start + i);
}

function trunk(geo: { pos: number[]; col: number[]; idx: number[] }, h: number, r: number, c: THREE.Color) {
  const start = geo.pos.length / 3;
  const seg = 5;
  for (let i = 0; i < seg; i++) {
    const a = (i / seg) * Math.PI * 2;
    geo.pos.push(Math.cos(a) * r, 0, Math.sin(a) * r, Math.cos(a) * r * 0.4, h, Math.sin(a) * r * 0.4);
    geo.col.push(c.r, c.g, c.b, c.r, c.g, c.b);
  }
  for (let i = 0; i < seg; i++) {
    const a = start + i * 2, b = start + ((i + 1) % seg) * 2;
    geo.idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
}

function toGeometry(geo: { pos: number[]; col: number[]; idx: number[] }) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(geo.pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(geo.col, 3));
  g.setIndex(geo.idx);
  g.computeVertexNormals();
  return g;
}

/** unit-height tree geometries (scaled per instance) */
function makeGeometries() {
  const rnd = mulberry32(42);
  const sp = { pos: [] as number[], col: [] as number[], idx: [] as number[] };
  const dark = new THREE.Color(0.08, 0.17, 0.12);
  const darker = new THREE.Color(0.05, 0.12, 0.09);
  trunk(sp, 0.25, 0.035, new THREE.Color(0.22, 0.15, 0.1));
  coneLayer(sp, 0.12, 0.55, 0.25, 9, darker, dark, rnd, 0);
  coneLayer(sp, 0.32, 0.78, 0.2, 9, dark, dark, rnd, 0.3);
  coneLayer(sp, 0.55, 1.0, 0.13, 8, dark, new THREE.Color(0.7, 0.75, 0.8), rnd, 0.6);
  const spruceHi = toGeometry(sp);

  const spl = { pos: [] as number[], col: [] as number[], idx: [] as number[] };
  coneLayer(spl, 0.05, 1.0, 0.24, 5, dark, new THREE.Color(0.5, 0.56, 0.6), mulberry32(1), 0);
  const spruceLo = toGeometry(spl);

  // larch in winter: bare, rusty-brown twigs in a soft cone
  const la = { pos: [] as number[], col: [] as number[], idx: [] as number[] };
  const twig = new THREE.Color(0.42, 0.3, 0.2);
  const twig2 = new THREE.Color(0.55, 0.4, 0.27);
  trunk(la, 0.95, 0.03, new THREE.Color(0.3, 0.22, 0.16));
  coneLayer(la, 0.15, 0.5, 0.2, 7, twig, twig2, rnd, 0);
  coneLayer(la, 0.38, 0.74, 0.16, 7, twig2, twig, rnd, 0.4);
  coneLayer(la, 0.6, 1.0, 0.1, 6, twig, twig2, rnd, 0.8);
  const larchHi = toGeometry(la);
  const lal = { pos: [] as number[], col: [] as number[], idx: [] as number[] };
  coneLayer(lal, 0.08, 1.0, 0.19, 5, twig, twig2, mulberry32(2), 0);
  const larchLo = toGeometry(lal);
  return { spruceHi, spruceLo, larchHi, larchLo };
}

interface TreeChunk {
  center: THREE.Vector3;
  hi: THREE.InstancedMesh[];
  lo: THREE.InstancedMesh[];
  state: number;
}

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const vx = bx - ax, vz = bz - az;
  const l2 = vx * vx + vz * vz;
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / l2));
  return Math.hypot(px - ax - vx * t, pz - az - vz * t);
}

export class Forest {
  readonly group = new THREE.Group();
  readonly hash = new ObstacleHash();
  private chunks: TreeChunk[] = [];
  count = 0;
  hiDist = 260;
  drawDist = 1900;
  farTrees = true;

  constructor(world: WorldData) {
    const hf = world.hf;
    const geos = makeGeometries();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0 });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xbdb3a6, roughness: 0.95, flatShading: true });
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    const noise = new Simplex2(77);
    const rnd = mulberry32(1234);
    const CH = 256;
    const spacing = 9.5;
    const T = RESORT.terrain.treeline;
    type Inst = { x: number; y: number; z: number; s: number; rot: number; larch: boolean; rock: boolean };
    const buckets = new Map<string, Inst[]>();
    const avoid: { x: number; z: number; r: number }[] = [];
    for (const l of LIFTS) {
      avoid.push({ x: l.bottom[0], z: l.bottom[1], r: 45 });
      avoid.push({ x: l.top[0], z: l.top[1], r: 40 });
    }
    for (const lm of LANDMARKS) avoid.push({ x: lm.pos[0], z: lm.pos[1], r: 45 });
    for (const h of villageLayout(world)) avoid.push({ x: h.x, z: h.z, r: Math.max(h.w, h.d) * 0.6 + 7 });

    for (let z = hf.z0 + 20; z < hf.z1 - 20; z += spacing) {
      for (let x = hf.x0 + 20; x < hf.x1 - 20; x += spacing) {
        const px = x + (rnd() - 0.5) * spacing * 0.9;
        const pz = z + (rnd() - 0.5) * spacing * 0.9;
        const h = hf.height(px, pz);
        const dens = noise.fbm(px / 380, pz / 380, 3) * 0.5 + 0.5;
        const clump = noise.noise(px / 60, pz / 60) * 0.5 + 0.5;
        let p = dens * 0.85 + clump * 0.45 - 0.42;
        p *= 1 - smoothstep(T - 120, T + 90, h + noise.noise(px / 90, pz / 90) * 60);
        // open glades so the forest can be skied
        const glade = noise.noise(px / 140 + 31, pz / 140 - 17);
        if (glade > 0.25) p *= 0.12;
        // the finish valley is open meadow
        if (h < 1600 + RESORT.terrain.dh) p *= 0.7;
        const isRock = rnd() < 0.012 && h > T - 50;
        if (!isRock && rnd() > p) continue;
        const slope = hf.slopeDeg(px, pz);
        if (slope > 40) continue;
        if (hf.surfaceAt(px, pz) === SURF_ROCK && !isRock) continue;
        // piste clearance
        const clear = isRock ? 3 : 6;
        if (
          hf.pisteAt(px, pz) > 0.05 || hf.pisteAt(px + clear, pz) > 0.05 || hf.pisteAt(px - clear, pz) > 0.05 ||
          hf.pisteAt(px, pz + clear) > 0.05 || hf.pisteAt(px, pz - clear) > 0.05
        ) continue;
        let bad = false;
        for (const l of LIFTS) if (segDist(px, pz, l.bottom[0], l.bottom[1], l.top[0], l.top[1]) < 14) bad = true;
        for (const a of avoid) if (Math.hypot(px - a.x, pz - a.z) < a.r) bad = true;
        if (bad) continue;
        const larch = rnd() < 0.25 + smoothstep(T - 200, T, h) * 0.4;
        const s = isRock ? 0.8 + rnd() * 2.2 : (larch ? 12 : 10) + rnd() * 12;
        const key = `${Math.floor((px - hf.x0) / CH)},${Math.floor((pz - hf.z0) / CH)}`;
        let b = buckets.get(key);
        if (!b) buckets.set(key, (b = []));
        b.push({ x: px, y: h - (isRock ? s * 0.35 : 0.3), z: pz, s, rot: rnd() * Math.PI * 2, larch, rock: isRock });
        // trunk plus the low branches you would actually hit
        this.hash.add({ x: px, z: pz, r: isRock ? s * 0.75 : 0.45 + s * 0.035, kind: isRock ? 'rock' : 'tree' });
        this.count++;
      }
    }

    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const v = new THREE.Vector3();
    const sc = new THREE.Vector3();
    for (const list of buckets.values()) {
      const groups: { geoHi: THREE.BufferGeometry; geoLo: THREE.BufferGeometry | null; items: Inst[]; m: THREE.Material }[] = [
        { geoHi: geos.spruceHi, geoLo: geos.spruceLo, items: list.filter((i) => !i.larch && !i.rock), m: mat },
        { geoHi: geos.larchHi, geoLo: geos.larchLo, items: list.filter((i) => i.larch && !i.rock), m: mat },
        { geoHi: rockGeo, geoLo: null, items: list.filter((i) => i.rock), m: rockMat },
      ];
      const ch: TreeChunk = { center: new THREE.Vector3(), hi: [], lo: [], state: -1 };
      let cx = 0, cz = 0;
      for (const i of list) {
        cx += i.x;
        cz += i.z;
      }
      ch.center.set(cx / list.length, 0, cz / list.length);
      for (const gdef of groups) {
        if (!gdef.items.length) continue;
        const hi = new THREE.InstancedMesh(gdef.geoHi, gdef.m, gdef.items.length);
        const lo = gdef.geoLo ? new THREE.InstancedMesh(gdef.geoLo, gdef.m, gdef.items.length) : null;
        gdef.items.forEach((it, k) => {
          q.setFromAxisAngle(up, it.rot);
          v.set(it.x, it.y, it.z);
          if (it.rock) sc.set(it.s * 1.3, it.s * 0.8, it.s);
          else sc.set(it.s * (it.larch ? 0.85 : 1), it.s, it.s * (it.larch ? 0.85 : 1));
          m.compose(v, q, sc);
          hi.setMatrixAt(k, m);
          lo?.setMatrixAt(k, m);
        });
        hi.castShadow = !gdef.items[0].rock || true;
        hi.receiveShadow = true;
        hi.computeBoundingSphere();
        hi.visible = false;
        this.group.add(hi);
        ch.hi.push(hi);
        if (lo) {
          lo.computeBoundingSphere();
          lo.visible = false;
          this.group.add(lo);
          ch.lo.push(lo);
        } else ch.lo.push(hi);
      }
      this.chunks.push(ch);
    }
  }

  update(cam: THREE.Vector3) {
    for (const ch of this.chunks) {
      const d = Math.hypot(cam.x - ch.center.x, cam.z - ch.center.z);
      const state = d < this.hiDist ? 0 : d < this.drawDist && this.farTrees ? 1 : d < this.drawDist * 0.5 ? 1 : 2;
      if (state === ch.state) continue;
      ch.state = state;
      for (let i = 0; i < ch.hi.length; i++) {
        const same = ch.hi[i] === ch.lo[i];
        if (same) ch.hi[i].visible = state <= 1;
        else {
          ch.hi[i].visible = state === 0;
          ch.lo[i].visible = state === 1;
        }
      }
    }
  }

  forceRefresh() {
    for (const ch of this.chunks) ch.state = -1;
  }
}
