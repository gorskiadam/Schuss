// Race course + village props: nets, gates, banners, start house, finish arch with live clock, rifugi.
import * as THREE from 'three';
import type { WorldData } from './terrainGen';
import type { Route } from './routes';
import type { Obstacle } from './trees';
import { LANDMARKS, RESORT } from '../data/course';
import { buildVillage, VillageSolids } from './village';

function canvasTex(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const c = cv.getContext('2d')!;
  draw(c);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function netOffset(route: Route, s: number) {
  return route.widthAt(s).width / 2 + 1.5;
}

export class Props {
  readonly group = new THREE.Group();
  private clockCtx: CanvasRenderingContext2D | null = null;
  private clockTex: THREE.CanvasTexture | null = null;
  private lastClock = '';
  readonly windowMats: THREE.MeshStandardMaterial[] = [];
  finishPos = new THREE.Vector3();
  /** solid things on the course (gates are soft) */
  readonly obstacles: Obstacle[] = [];
  /** village houses as solid boxes */
  readonly solids: VillageSolids;
  startPos = new THREE.Vector3();

  constructor(world: WorldData) {
    const hf = world.hf;
    const route = world.routes[0];
    this.buildNets(world, route);
    this.buildGates(world, route);
    this.buildStart(world, route);
    this.buildFinish(world, route);
    this.buildBanners(world, route);
    for (const lm of LANDMARKS) {
      const big = lm.id !== 'rumerlo';
      const b = this.chalet(big ? 22 : 14, big ? 14 : 10, big ? 2 : 1);
      b.position.set(lm.pos[0], hf.height(lm.pos[0], lm.pos[1]) - 0.5, lm.pos[1]);
      b.rotation.y = lm.rotation;
      const w = big ? 22 : 14;
      const d = big ? 14 : 10;
      for (let k = -1; k <= 1; k++) {
        const lx = (k * w) / 3;
        this.obstacles.push({
          x: lm.pos[0] + Math.cos(lm.rotation) * lx,
          z: lm.pos[1] - Math.sin(lm.rotation) * lx,
          r: d / 2 + 0.6,
          kind: 'building',
        });
      }
      this.group.add(b);
    }
    // the village at the bottom of the runs
    const v = buildVillage(world);
    this.solids = v.solids;
    this.group.add(v.group);
    this.windowMats.push(v.windows);
  }

  private buildNets(world: WorldData, r: Route) {
    const hf = world.hf;
    const tex = canvasTex(64, 64, (c) => {
      c.clearRect(0, 0, 64, 64);
      c.strokeStyle = '#ff6a1a';
      c.lineWidth = 5;
      for (let i = -64; i < 128; i += 16) {
        c.beginPath();
        c.moveTo(i, 0);
        c.lineTo(i + 64, 64);
        c.stroke();
        c.beginPath();
        c.moveTo(i + 64, 0);
        c.lineTo(i, 64);
        c.stroke();
      }
      c.fillStyle = '#ff6a1a';
      c.fillRect(0, 0, 64, 6);
    });
    tex.wrapS = THREE.RepeatWrapping;
    const mat = new THREE.MeshStandardMaterial({
      map: tex, color: 0xffffff, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.8,
    });
    const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.4, 5);
    const postMat = new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.6 });
    const posts: THREE.Matrix4[] = [];
    for (const [a, b] of r.def.nets ?? []) {
      for (const side of [-1, 1]) {
        const pos: number[] = [];
        const uv: number[] = [];
        const idx: number[] = [];
        let k = 0;
        for (let s = a * r.length; s <= b * r.length; s += 3) {
          const p = r.pointAt(s);
          const [rx, rz] = r.rightAt(p.idx);
          const off = netOffset(r, s) * side;
          const x = p.x + rx * off;
          const z = p.z + rz * off;
          const y = hf.height(x, z);
          pos.push(x, y - 0.1, z, x, y + 2.0, z);
          uv.push(s / 3.2, 0, s / 3.2, 1);
          if (k > 0) {
            const i0 = (k - 1) * 2;
            idx.push(i0, i0 + 2, i0 + 1, i0 + 1, i0 + 2, i0 + 3);
          }
          if (k % 3 === 0) posts.push(new THREE.Matrix4().makeTranslation(x, y + 1.1, z));
          k++;
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        const mesh = new THREE.Mesh(g, mat);
        mesh.castShadow = true;
        this.group.add(mesh);
      }
    }
    const inst = new THREE.InstancedMesh(postGeo, postMat, posts.length);
    posts.forEach((m, i) => inst.setMatrixAt(i, m));
    inst.computeBoundingSphere();
    this.group.add(inst);
  }

  private buildGates(world: WorldData, r: Route) {
    const hf = world.hf;
    const panelTex = canvasTex(64, 64, (c) => {
      c.fillStyle = '#1b5fd6';
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = 'rgba(255,255,255,0.85)';
      c.fillRect(0, 26, 64, 10);
    });
    const panelMat = new THREE.MeshStandardMaterial({ map: panelTex, side: THREE.DoubleSide, roughness: 0.7 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x1b5fd6, roughness: 0.5 });
    const panelGeo = new THREE.PlaneGeometry(1.3, 0.95);
    const poleGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.9, 6);
    const panels: THREE.Matrix4[] = [];
    const poles: THREE.Matrix4[] = [];
    const q = new THREE.Quaternion();
    const s1 = new THREE.Vector3(1, 1, 1);
    for (const g of r.gates) {
      for (const side of [-1, 1]) {
        const edge = g.offset + side * (g.width / 2);
        const cxIn = g.x + g.rx * (edge - g.offset);
        const czIn = g.z + g.rz * (edge - g.offset);
        const cxOut = cxIn + g.rx * side * 1.3;
        const czOut = czIn + g.rz * side * 1.3;
        const midx = (cxIn + cxOut) / 2;
        const midz = (czIn + czOut) / 2;
        const y = hf.height(midx, midz);
        // panel faces up the course
        q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(g.rx, g.rz) + Math.PI / 2);
        panels.push(new THREE.Matrix4().compose(new THREE.Vector3(midx, y + 1.2, midz), q, s1));
        poles.push(new THREE.Matrix4().makeTranslation(cxIn, hf.height(cxIn, czIn) + 0.95, czIn));
        poles.push(new THREE.Matrix4().makeTranslation(cxOut, hf.height(cxOut, czOut) + 0.95, czOut));
        this.obstacles.push({ x: midx, z: midz, r: 0.75, kind: 'gate' });
      }
    }
    const pi = new THREE.InstancedMesh(panelGeo, panelMat, panels.length);
    panels.forEach((m, i) => pi.setMatrixAt(i, m));
    pi.castShadow = true;
    pi.computeBoundingSphere();
    const po = new THREE.InstancedMesh(poleGeo, poleMat, poles.length);
    poles.forEach((m, i) => po.setMatrixAt(i, m));
    po.computeBoundingSphere();
    this.group.add(pi, po);
  }

  private banner(text: string, w: number, h: number, bg = '#E63B2E', fg = '#ffffff') {
    const tex = canvasTex(512, Math.round((512 * h) / w), (c) => {
      c.fillStyle = bg;
      c.fillRect(0, 0, c.canvas.width, c.canvas.height);
      c.fillStyle = fg;
      c.font = `800 ${Math.round(c.canvas.height * 0.58)}px "Barlow Condensed", Manrope, sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(text, c.canvas.width / 2, c.canvas.height * 0.54);
    });
    return new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.8 });
  }

  private buildStart(world: WorldData, r: Route) {
    const hf = world.hf;
    const p = r.pointAt(3);
    const yaw = Math.atan2(p.tx, p.tz);
    const g = new THREE.Group();
    const wood = new THREE.MeshStandardMaterial({ color: 0x6b4a32, roughness: 0.9 });
    const roofM = new THREE.MeshStandardMaterial({ color: 0xf2f4f7, roughness: 0.85 });
    const hut = new THREE.Mesh(new THREE.BoxGeometry(8, 3.2, 5), wood);
    hut.position.set(0, 1.6, -5.5);
    hut.castShadow = true;
    const roof = new THREE.Mesh(new THREE.BoxGeometry(9, 0.5, 6), roofM);
    roof.position.set(0, 3.45, -5.5);
    const posts = new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.4, 0.3), wood);
    posts.position.set(-1.6, 1.2, -0.5);
    const posts2 = posts.clone();
    posts2.position.x = 1.6;
    const top = new THREE.Mesh(new THREE.BoxGeometry(4, 0.9, 0.3), this.banner('START', 4, 0.9));
    top.position.set(0, 2.6, -0.5);
    const wand = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.2, 6), new THREE.MeshStandardMaterial({ color: 0xffd400 }));
    wand.rotation.z = Math.PI / 2;
    wand.position.set(0, 0.55, -0.5);
    g.add(hut, roof, posts, posts2, top, wand);
    g.position.set(p.x, hf.height(p.x, p.z), p.z);
    g.rotation.y = yaw;
    this.startPos.copy(g.position);
    // start hut sits behind the gate
    this.obstacles.push({ x: p.x - Math.sin(yaw) * 5.5, z: p.z - Math.cos(yaw) * 5.5, r: 3.6, kind: 'building' });
    this.group.add(g);
  }

  private buildFinish(world: WorldData, r: Route) {
    const hf = world.hf;
    const s = (r.def.timing?.finish ?? 0.95) * r.length;
    const p = r.pointAt(s);
    const yaw = Math.atan2(p.tx, p.tz);
    const g = new THREE.Group();
    const span = 34;
    const red = new THREE.MeshStandardMaterial({ color: 0xe63b2e, roughness: 0.5 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x15191b, roughness: 0.6 });
    for (const side of [-1, 1]) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(1.4, 8, 1.4), red);
      pil.position.set((side * span) / 2, 4, 0);
      pil.castShadow = true;
      g.add(pil);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 1.4, 2.6, 1.2), dark);
    beam.position.set(0, 8.6, 0);
    beam.castShadow = true;
    g.add(beam);
    // live clock on the uphill face
    const cv = document.createElement('canvas');
    cv.width = 1024;
    cv.height = 128;
    this.clockCtx = cv.getContext('2d');
    this.clockTex = new THREE.CanvasTexture(cv);
    this.clockTex.colorSpace = THREE.SRGBColorSpace;
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 2),
      new THREE.MeshStandardMaterial({ map: this.clockTex, emissive: 0xffffff, emissiveMap: this.clockTex, emissiveIntensity: 0.9 }),
    );
    face.position.set(0, 8.6, -0.62);
    face.rotation.y = Math.PI;
    g.add(face);
    const sideL = new THREE.Mesh(new THREE.PlaneGeometry(span * 0.42, 1.6), this.banner(RESORT.finishBanner, 12, 1.6, '#15191b'));
    sideL.position.set(0, 6.4, -0.62);
    sideL.rotation.y = Math.PI;
    g.add(sideL);
    this.setClock('0:00.00');
    // finish line paint
    const line = new THREE.Mesh(new THREE.PlaneGeometry(span, 0.6), new THREE.MeshBasicMaterial({ color: 0xe63b2e, transparent: true, opacity: 0.8 }));
    line.rotation.x = -Math.PI / 2;
    line.position.y = 0.06;
    g.add(line);
    // grandstands
    const stand = new THREE.MeshStandardMaterial({ color: 0x8a95a3, roughness: 0.7 });
    for (const side of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(3, 0.8 + k * 0.8, 22), stand);
        st.position.set(side * (span / 2 + 6 + k * 2.6), 0.4 + k * 0.4, 22);
        st.castShadow = true;
        g.add(st);
      }
    }
    g.position.set(p.x, hf.height(p.x, p.z), p.z);
    g.rotation.y = yaw;
    this.finishPos.copy(g.position);
    // arch pillars + grandstands (local x across the course, local z downhill)
    const toWorld = (lx: number, lz: number) => ({
      x: p.x + Math.cos(yaw) * lx + Math.sin(yaw) * lz,
      z: p.z - Math.sin(yaw) * lx + Math.cos(yaw) * lz,
    });
    for (const side of [-1, 1]) {
      this.obstacles.push({ ...toWorld((side * span) / 2, 0), r: 1.1, kind: 'post' });
      for (let k = 0; k < 4; k++) {
        for (const lz of [14, 22, 30]) this.obstacles.push({ ...toWorld(side * (span / 2 + 6 + k * 2.6), lz), r: 2.2, kind: 'building' });
      }
    }
    this.group.add(g);
    // the arch base sits on a slope: drop the paint to the ground
    line.position.y = 0.05;
  }

  setClock(text: string) {
    if (!this.clockCtx || text === this.lastClock) return;
    this.lastClock = text;
    const c = this.clockCtx;
    c.fillStyle = '#15191b';
    c.fillRect(0, 0, 1024, 128);
    c.fillStyle = '#ffd34d';
    c.font = '700 104px "Barlow Condensed", monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(text, 512, 68);
    this.clockTex!.needsUpdate = true;
  }

  private buildBanners(world: WorldData, r: Route) {
    const hf = world.hf;
    const texts = RESORT.banners;
    const mats = texts.map((t, i) => this.banner(t, 6, 1.1, i % 2 ? '#15191b' : '#E63B2E'));
    const geo = new THREE.PlaneGeometry(6, 1.1);
    let n = 0;
    for (let t = 0.05; t < 0.92; t += 0.075) {
      const s = t * r.length;
      if (!r.inRanges(s, r.def.nets)) continue;
      const p = r.pointAt(s);
      const [rx, rz] = r.rightAt(p.idx);
      const side = n % 2 ? 1 : -1;
      const off = netOffset(r, s) * side;
      const x = p.x + rx * off;
      const z = p.z + rz * off;
      const m = new THREE.Mesh(geo, mats[n % mats.length]);
      m.position.set(x - p.tx * 3, hf.height(x, z) + 0.75, z - p.tz * 3);
      m.rotation.y = Math.atan2(p.tx, p.tz);
      this.group.add(m);
      n++;
    }
  }

  private chalet(w: number, d: number, floors: number) {
    const g = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ color: 0x9c958b, roughness: 0.95 });
    const wood = new THREE.MeshStandardMaterial({ color: 0x7a5236, roughness: 0.85 });
    const snow = new THREE.MeshStandardMaterial({ color: 0xf4f6fa, roughness: 0.8 });
    const win = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, emissive: 0xffb35c, emissiveIntensity: 0.2, roughness: 0.3 });
    this.windowMats.push(win);
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 3.2, d), stone);
    base.position.y = 1.6;
    const upper = new THREE.Mesh(new THREE.BoxGeometry(w, 3 * floors, d), wood);
    upper.position.y = 3.2 + 1.5 * floors;
    base.castShadow = upper.castShadow = true;
    base.receiveShadow = upper.receiveShadow = true;
    const top = 3.2 + 3 * floors;
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-d / 2 - 1.2, 0);
    roofShape.lineTo(0, d * 0.42);
    roofShape.lineTo(d / 2 + 1.2, 0);
    roofShape.lineTo(-d / 2 - 1.2, 0);
    const roofG = new THREE.ExtrudeGeometry(roofShape, { depth: w + 2, bevelEnabled: false });
    roofG.translate(0, 0, -(w + 2) / 2);
    const roof = new THREE.Mesh(roofG, snow);
    roof.rotation.y = Math.PI / 2;
    roof.position.y = top;
    roof.castShadow = true;
    g.add(base, upper, roof);
    // windows
    const wg = new THREE.PlaneGeometry(1.2, 1.3);
    for (let f = 0; f < floors + 1; f++) {
      const y = f === 0 ? 1.8 : 3.2 + 1.5 + (f - 1) * 3;
      for (let i = -w / 2 + 2; i <= w / 2 - 2; i += 3) {
        const a = new THREE.Mesh(wg, win);
        a.position.set(i, y, d / 2 + 0.02);
        const b = a.clone();
        b.position.z = -d / 2 - 0.02;
        b.rotation.y = Math.PI;
        g.add(a, b);
      }
    }
    // balcony + chimney
    const bal = new THREE.Mesh(new THREE.BoxGeometry(w * 0.8, 0.25, 1.6), wood);
    bal.position.set(0, 3.4, d / 2 + 0.8);
    const chim = new THREE.Mesh(new THREE.BoxGeometry(1, 3, 1), stone);
    chim.position.set(w * 0.25, top + d * 0.3, 0);
    g.add(bal, chim);
    return g;
  }

  /** evening: light the rifugi windows */
  setWindowGlow(k: number) {
    for (const m of this.windowMats) m.emissiveIntensity = 0.15 + k * 2.5;
  }
}
