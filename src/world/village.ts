// The resort village at the bottom of the runs: the race run ends between the houses (like Saalbach, where you
// ski right into the village), a church in the middle, hotels and chalets around. Each resort has its own look:
// Tyrolean (Sölden, Saalbach, Salzburg), Italian Dolomites (Cortina, Madonna) and Savoyard (Val d'Isère).
// It's an impression of the real places, not a survey: the layout is generated around this game's own runs.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LIFTS, LANDMARKS, RESORT, type ResortId } from '../data/course';
import { mulberry32, hashString } from '../core/noise';
import type { WorldData } from './terrainGen';
import type { Obstacle } from './trees';

export type VillageStyle = 'tyrol' | 'italian' | 'savoy';

export interface House {
  x: number;
  z: number;
  /** ridge direction */
  yaw: number;
  w: number;
  d: number;
  floors: number;
  kind: 'house' | 'hotel' | 'church';
  /** wall colour */
  color: number;
}

interface StyleDef {
  style: VillageStyle;
  /** plaster colours of the houses */
  walls: number[];
  /** ground floor */
  base: number;
  wood: number;
  /** roof pitch (rise per run) */
  pitch: number;
  /** church tower top */
  top: 'onion' | 'spire' | 'campanile';
  /** copper / slate colour of the tower top */
  metal: number;
  /** how many houses */
  houses: number;
  /** how much bigger the village is (the bigger towns) */
  spread: number;
}

const STYLES: Record<ResortId, StyleDef> = {
  // Cortina: pastel plaster, stone ground floors, the tall white campanile of the Basilica
  cortina: { style: 'italian', walls: [0xe8c98f, 0xe3a585, 0xf1e6cc, 0xd9b67a, 0xeed9b0, 0xcf8f6f], base: 0xa59c8f, wood: 0x6e4a30, pitch: 0.34, top: 'campanile', metal: 0x4d7563, houses: 70, spread: 1.15 },
  // Madonna di Campiglio: a smaller Trentino village, warm plaster and dark timber
  madonna: { style: 'italian', walls: [0xf0e2c4, 0xe6c08a, 0xe8b39a, 0xf4ecd8], base: 0x9e978c, wood: 0x5e3d27, pitch: 0.36, top: 'spire', metal: 0x585d63, houses: 55, spread: 1 },
  // Tyrol: white plaster, timber upper floors with long balconies, wide low roofs, an onion-domed church
  solden: { style: 'tyrol', walls: [0xf4f1ea, 0xf0ece2, 0xf6f2e8, 0xeee6d6], base: 0xf1ede5, wood: 0x6b4127, pitch: 0.3, top: 'spire', metal: 0x3f6a58, houses: 70, spread: 1.1 },
  // Saalbach: the run ends in the village square, the church with its tall spire right by the finish
  saalbach: { style: 'tyrol', walls: [0xf5f2eb, 0xefe8da, 0xf7f3ea, 0xece4d2], base: 0xf2eee6, wood: 0x70452a, pitch: 0.29, top: 'spire', metal: 0x3a3f46, houses: 80, spread: 1.2 },
  salzburg: { style: 'tyrol', walls: [0xf4efe4, 0xf1e3c4, 0xf6f1e6, 0xe9dcc3], base: 0xefe9de, wood: 0x6a4428, pitch: 0.3, top: 'onion', metal: 0x4a7a63, houses: 65, spread: 1.05 },
  // Val d'Isère: stone and larch, heavy slate roofs, the old stone church tower
  valdisere: { style: 'savoy', walls: [0xb9ad9a, 0xa89c8a, 0xc2b6a2, 0xb0a28e], base: 0x958a7b, wood: 0x5f4129, pitch: 0.42, top: 'spire', metal: 0x50545a, houses: 70, spread: 1.1 },
};

export function villageStyle(id: ResortId = RESORT.id): StyleDef {
  return STYLES[id] ?? STYLES.cortina;
}

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const dx = bx - ax, dz = bz - az;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1)));
  return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
}

const cache = new WeakMap<WorldData, House[]>();

/** where the houses go (pure and deterministic: the trees keep clear of the same spots) */
export function villageLayout(world: WorldData): House[] {
  const hit = cache.get(world);
  if (hit) return hit;
  const hf = world.hf;
  const st = villageStyle();
  const rnd = mulberry32(hashString('village.' + RESORT.id));
  const houses: House[] = [];
  const main = world.routes[0];
  const endS = main.length - 1;
  const end = main.pointAt(endS);
  const fx = end.tx, fz = end.tz;

  const free = (x: number, z: number, r: number) => {
    if (x < hf.x0 + 60 || x > hf.x1 - 60 || z < hf.z0 + 60 || z > hf.z1 - 60) return false;
    // off every piste (with room for the nets)
    for (let a = 0; a < 6; a++) {
      const ax = x + Math.cos(a) * (r + 6), az = z + Math.sin(a) * (r + 6);
      if (hf.pisteAt(ax, az) > 0.02) return false;
    }
    if (hf.pisteAt(x, z) > 0.02) return false;
    if (hf.slopeDeg(x, z) > 20) return false;
    for (const l of LIFTS) {
      if (segDist(x, z, l.bottom[0], l.bottom[1], l.top[0], l.top[1]) < r + 14) return false;
      if (Math.hypot(x - l.bottom[0], z - l.bottom[1]) < r + 30) return false;
    }
    for (const lm of LANDMARKS) if (Math.hypot(x - lm.pos[0], z - lm.pos[1]) < r + 22) return false;
    for (const h of houses) if (Math.hypot(x - h.x, z - h.z) < r + Math.max(h.w, h.d) * 0.62 + 4) return false;
    return true;
  };
  const downhillYaw = (x: number, z: number) => {
    const n = { x: 0, y: 1, z: 0 };
    hf.normal(x, z, n);
    // ridges run along the contour lines (gable to the valley), the usual alpine way
    return Math.atan2(n.x, n.z) + Math.PI / 2;
  };
  const wall = () => st.walls[Math.floor(rnd() * st.walls.length)];

  // the church: just past the finish, beside the run
  for (let k = 0; k < 40 && !houses.some((h) => h.kind === 'church'); k++) {
    const ahead = 40 + k * 6;
    for (const side of [1, -1]) {
      const lat = side * (34 + (k % 4) * 8);
      const x = end.x + fx * ahead - fz * lat, z = end.z + fz * ahead + fx * lat;
      if (free(x, z, 16)) {
        houses.push({ x, z, yaw: Math.atan2(fx, fz) + Math.PI / 2, w: 26, d: 12, floors: 3, kind: 'church', color: 0xf6f3ec });
        break;
      }
    }
  }
  // the street: houses lining the last few hundred metres of the race run, facing the piste
  for (let s = Math.max(0, endS - 420); s < endS; s += 17 + rnd() * 8) {
    const p = main.pointAt(s);
    const [rx, rz] = main.rightAt(p.idx);
    const half = main.widthAt(s).width / 2;
    for (const side of [1, -1]) {
      if (rnd() < 0.15) continue;
      const big = rnd() < 0.3;
      const w = big ? 18 + rnd() * 6 : 11 + rnd() * 5;
      const d = big ? 12 + rnd() * 3 : 9 + rnd() * 2;
      const off = half + 9 + d / 2 + rnd() * 4;
      const x = p.x + rx * off * side, z = p.z + rz * off * side;
      if (!free(x, z, Math.max(w, d) / 2)) continue;
      houses.push({ x, z, yaw: Math.atan2(p.tx, p.tz) + Math.PI / 2 + (rnd() - 0.5) * 0.1, w, d, floors: big ? 3 + Math.floor(rnd() * 2) : 2 + Math.floor(rnd() * 2), kind: big ? 'hotel' : 'house', color: wall() });
    }
  }
  // the village itself: around and below the finish, thinning out
  const cx = end.x + fx * 120, cz = end.z + fz * 120;
  const R = 330 * st.spread;
  for (let tries = 0; tries < 2400 && houses.length < st.houses; tries++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd()) * R;
    if (rnd() < r / R - 0.25) continue; // denser in the middle
    const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r * 1.3;
    const big = rnd() < 0.22 + (1 - r / R) * 0.2;
    const w = big ? 18 + rnd() * 8 : 10 + rnd() * 6;
    const d = big ? 12 + rnd() * 4 : 8 + rnd() * 3;
    if (!free(x, z, Math.max(w, d) / 2)) continue;
    houses.push({ x, z, yaw: downhillYaw(x, z) + (rnd() - 0.5) * 0.3, w, d, floors: big ? 3 + Math.floor(rnd() * 2) : 2 + Math.floor(rnd() * 2), kind: big ? 'hotel' : 'house', color: wall() });
  }
  cache.set(world, houses);
  return houses;
}

// ------------------------------------------------------------------------------------------- building the meshes
type Part = 'wall' | 'wood' | 'roof' | 'eave' | 'win' | 'metal' | 'stone';

class Batch {
  readonly parts = new Map<Part, THREE.BufferGeometry[]>();
  private m = new THREE.Matrix4();
  private c = new THREE.Color();

  add(part: Part, g: THREE.BufferGeometry, house: THREE.Matrix4, local: THREE.Matrix4 | null, color: number) {
    let geo = g.index ? g.toNonIndexed() : g;
    if (geo === g) geo = g.clone();
    geo.deleteAttribute('uv');
    this.m.copy(house);
    if (local) this.m.multiply(local);
    geo.applyMatrix4(this.m);
    const n = geo.getAttribute('position').count;
    const col = new Float32Array(n * 3);
    this.c.setHex(color);
    for (let i = 0; i < n; i++) {
      col[i * 3] = this.c.r;
      col[i * 3 + 1] = this.c.g;
      col[i * 3 + 2] = this.c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    let list = this.parts.get(part);
    if (!list) this.parts.set(part, (list = []));
    list.push(geo);
  }
}

const L = (x: number, y: number, z: number, ry = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sx, sy, sz));

/** a gable roof prism: ridge along x, width w (x), depth d (z), rise h */
function roofGeo(w: number, d: number, h: number) {
  const s = new THREE.Shape();
  s.moveTo(-d / 2, 0);
  s.lineTo(0, h);
  s.lineTo(d / 2, 0);
  s.lineTo(-d / 2, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
  g.translate(0, 0, -w / 2);
  g.rotateY(Math.PI / 2);
  return g;
}

export interface VillageBuild {
  group: THREE.Group;
  windows: THREE.MeshStandardMaterial;
}

/** build the village meshes (a handful of merged meshes) and add its walls to the obstacles */
export function buildVillage(world: WorldData, obstacles: Obstacle[]): VillageBuild {
  const hf = world.hf;
  const st = villageStyle();
  const houses = villageLayout(world);
  const b = new Batch();
  const box = new THREE.BoxGeometry(1, 1, 1);
  const H = new THREE.Matrix4();
  const rnd = mulberry32(hashString('village.look.' + RESORT.id));
  const FLOOR = 2.9;
  for (const hs of houses) {
    // sit on the lowest corner so nothing floats on a slope
    const c = Math.cos(hs.yaw), sn = Math.sin(hs.yaw);
    let y0 = Infinity;
    for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) {
      const wx = hs.x + (lx * hs.w * c + lz * hs.d * sn) / 2;
      const wz = hs.z + (-lx * hs.w * sn + lz * hs.d * c) / 2;
      y0 = Math.min(y0, hf.height(wx, wz));
    }
    H.compose(new THREE.Vector3(hs.x, y0, hs.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, hs.yaw, 0)), new THREE.Vector3(1, 1, 1));
    // walls into the ground collide
    const n = Math.max(1, Math.round(hs.w / hs.d));
    for (let k = 0; k < n; k++) {
      const lx = n === 1 ? 0 : -hs.w / 2 + (hs.w / n) * (k + 0.5);
      obstacles.push({ x: hs.x + c * lx, z: hs.z - sn * lx, r: hs.d / 2 + 0.8, kind: 'building' });
    }
    if (hs.kind === 'church') {
      church(b, box, H, hs, st);
      continue;
    }
    const { w, d, floors } = hs;
    const sink = 2.5;
    // ground floor: stone (Italy, Savoy) or the same white plaster (Tyrol)
    const baseH = FLOOR + 0.4;
    b.add(st.style === 'tyrol' ? 'wall' : 'stone', box, H, L(0, (baseH - sink) / 2, 0, 0, w, baseH + sink, d), st.style === 'tyrol' ? hs.color : st.base);
    // upper floors: plaster, the top one in timber (Tyrol, Savoy); Italy keeps the colour all the way up
    let y = baseH;
    for (let f = 1; f < floors; f++) {
      const timber = st.style !== 'italian' ? f === floors - 1 : f === floors - 1 && rnd() < 0.5;
      b.add(timber ? 'wood' : st.style === 'savoy' ? 'stone' : 'wall', box, H, L(0, y + FLOOR / 2, 0, 0, w, FLOOR, d), timber ? st.wood : st.style === 'savoy' ? hs.color : hs.color);
      // long balconies on the sunny sides
      if (st.style !== 'italian' || f === 1) {
        for (const side of [1, -1]) {
          b.add('wood', box, H, L(0, y + 0.1, side * (d / 2 + 0.7), 0, w * 0.86, 0.18, 1.4), st.wood);
          b.add('wood', box, H, L(0, y + 0.65, side * (d / 2 + 1.35), 0, w * 0.86, 0.9, 0.08), st.wood);
        }
      }
      y += FLOOR;
    }
    // windows on both long sides and the gables
    for (let f = 0; f < floors; f++) {
      const wy = (f === 0 ? 0 : baseH + (f - 1) * FLOOR) + 1.5;
      for (let x = -w / 2 + 2; x <= w / 2 - 1.8; x += 2.9) {
        for (const side of [1, -1]) b.add('win', box, H, L(x, wy, side * (d / 2 + 0.03), 0, 1.1, 1.25, 0.08), 0xffffff);
      }
      for (let z = -d / 2 + 2; z <= d / 2 - 1.8; z += 3.2) {
        for (const side of [1, -1]) b.add('win', box, H, L(side * (w / 2 + 0.03), wy, z, 0, 0.08, 1.25, 1.1), 0xffffff);
      }
    }
    // the roof: snow on top, dark timber eaves showing underneath
    const over = st.style === 'tyrol' ? 2 : 1.3;
    const rise = (d / 2 + over) * st.pitch * 2;
    b.add('eave', roofGeo(w + over * 1.6, d + over * 2, rise), H, L(0, y - 0.05, 0), st.style === 'savoy' ? 0x4c4e53 : 0x4a3425);
    b.add('roof', roofGeo(w + over * 1.6 + 0.1, d + over * 2 + 0.1, rise), H, L(0, y + 0.3, 0), 0xf4f7fb);
    // chimney
    b.add('stone', box, H, L(w * 0.22, y + rise * 0.7, d * 0.12, 0, 0.9, 2.4, 0.9), st.style === 'tyrol' ? 0xe9e4da : st.base);
  }
  const group = new THREE.Group();
  const windows = new THREE.MeshStandardMaterial({ color: 0x2c2a28, emissive: 0xffb35c, emissiveIntensity: 0.2, roughness: 0.3 });
  const mats: Record<Part, THREE.Material> = {
    wall: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92 }),
    stone: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, flatShading: true }),
    wood: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }),
    roof: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }),
    eave: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }),
    metal: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.35 }),
    win: windows,
  };
  for (const [part, list] of b.parts) {
    const geo = mergeGeometries(list, false);
    for (const g of list) g.dispose();
    if (!geo) continue;
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mats[part]);
    mesh.castShadow = part !== 'win';
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  box.dispose();
  return { group, windows };
}

function church(b: Batch, box: THREE.BoxGeometry, H: THREE.Matrix4, hs: House, st: StyleDef) {
  const { w, d } = hs;
  const sink = 2.5;
  const naveH = 10;
  const white = st.style === 'savoy' ? 0xb7ab98 : 0xf6f3ec;
  const part: Part = st.style === 'savoy' ? 'stone' : 'wall';
  // nave
  b.add(part, box, H, L(0, (naveH - sink) / 2, 0, 0, w, naveH + sink, d), white);
  b.add('eave', roofGeo(w + 1.2, d + 1.6, d * 0.6), H, L(0, naveH - 0.05, 0), 0x3f4247);
  b.add('roof', roofGeo(w + 1.3, d + 1.7, d * 0.6), H, L(0, naveH + 0.3, 0), 0xf4f7fb);
  // tall arched windows
  for (let x = -w / 2 + 4; x <= w / 2 - 6; x += 4.5) {
    for (const side of [1, -1]) b.add('win', box, H, L(x, 5, side * (d / 2 + 0.03), 0, 1.3, 4, 0.08), 0xffffff);
  }
  // apse at the back
  const apse = new THREE.CylinderGeometry(d * 0.42, d * 0.42, naveH * 0.85, 10, 1, false, 0, Math.PI);
  b.add(part, apse, H, L(-w / 2, (naveH * 0.85) / 2 - 0.5, 0, -Math.PI / 2), white);
  // the tower at the front
  const tw = st.top === 'campanile' ? 6 : 5;
  const th = st.top === 'campanile' ? 46 : 28;
  const tx = w / 2 + tw / 2 - 0.5;
  b.add(part, box, H, L(tx, (th - sink) / 2, 0, 0, tw, th + sink, tw), st.top === 'campanile' ? 0xe9e2d2 : white);
  // belfry openings and a clock
  for (const [ox, oz, ry] of [[0, tw / 2 + 0.03, 0], [0, -tw / 2 - 0.03, 0], [tw / 2 + 0.03, 0, Math.PI / 2], [-tw / 2 - 0.03, 0, Math.PI / 2]] as const) {
    b.add('eave', box, H, L(tx + ox, th - 3, oz, ry, 1.6, 3, 0.1), 0x23262a);
    const clock = new THREE.CylinderGeometry(1.1, 1.1, 0.12, 16);
    clock.rotateX(Math.PI / 2);
    b.add('metal', clock, H, L(tx + ox * 1.02, th - 8, oz * 1.02, ry), 0xd9b25a);
  }
  // the top
  if (st.top === 'onion') {
    const bulb = new THREE.SphereGeometry(tw * 0.62, 14, 10);
    b.add('metal', bulb, H, L(tx, th + tw * 0.5, 0, 0, 1, 1.15, 1), st.metal);
    const neck = new THREE.CylinderGeometry(0.5, tw * 0.3, 2.2, 10);
    b.add('metal', neck, H, L(tx, th + tw * 1.25, 0), st.metal);
    const spike = new THREE.ConeGeometry(0.55, 4.5, 8);
    b.add('metal', spike, H, L(tx, th + tw * 1.25 + 3.2, 0), st.metal);
  } else {
    const h = st.top === 'campanile' ? 12 : 16;
    const cone = new THREE.ConeGeometry(tw * 0.74, h, 8);
    b.add('metal', cone, H, L(tx, th + h / 2, 0, Math.PI / 8), st.metal);
  }
  // a cross on top
  const top = st.top === 'onion' ? th + tw * 1.25 + 5.6 : th + (st.top === 'campanile' ? 12 : 16) + 0.6;
  b.add('metal', box, H, L(tx, top + 0.9, 0, 0, 0.18, 2, 0.18), 0xd9b25a);
  b.add('metal', box, H, L(tx, top + 1.2, 0, 0, 0.18, 0.18, 1.1), 0xd9b25a);
}
