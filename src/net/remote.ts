// Other players' skiers: compact snapshots, dead-reckoned prediction with a decaying error offset
// (no rubber-banding, almost no visible lag), smoothed pose so flips, grabs, tucks and wipeouts look the same.
import * as THREE from 'three';
import { SkierModel, DEFAULT_POSE, PLAYER_COLORS, type Pose, type SkierBuild, type SkierColors, type Gear } from '../skier/model';
import type { Heightfield } from '../world/heightfield';

/** jacket colours players can pick (index 8 = the wolf in Wolf Tag) */
export const JACKETS = [0xe63b2e, 0x2f6fe4, 0x2fa35a, 0xf2c230, 0x8a4fd8, 0xf07a22, 0xe8579c, 0x22262e];
export const WOLF_JACKET = 0xeef2f6;

export function colorsFor(jacket: number, wolf = false): SkierColors {
  if (wolf) return { suit: WOLF_JACKET, accent: 0x8a9099, helmet: 0xdfe5ea, skis: 0x3a4048 };
  const suit = JACKETS[((jacket % JACKETS.length) + JACKETS.length) % JACKETS.length];
  return { ...PLAYER_COLORS, suit, accent: suit === 0x22262e ? 0x5b6470 : PLAYER_COLORS.accent };
}

export function jacketCss(jacket: number, wolf = false): string {
  return '#' + colorsFor(jacket, wolf).suit.toString(16).padStart(6, '0');
}

// snapshot layout
export const F = {
  t: 0, x: 1, y: 2, z: 3, vx: 4, vy: 5, vz: 6, yaw: 7,
  crouch: 8, lean: 9, edge: 10, plow: 11, hockey: 12, push: 13, air: 14, airPitch: 15,
  tumble: 16, tumbleT: 17, getUp: 18, compress: 19, flip: 20, grab: 21, tumbleSide: 22, tumbleTurns: 23,
  flags: 24, s: 25, score: 26, speed: 27,
} as const;
export const FLAG = { crashed: 1, grounded: 2, immune: 4, finished: 8, boosting: 16, caught: 32, out: 64, tuck: 128, lift: 256 } as const;

const r2 = (v: number) => Math.round(v * 100) / 100;
const r3 = (v: number) => Math.round(v * 1000) / 1000;

export function packSnap(t: number, pos: { x: number; y: number; z: number }, vel: { x: number; y: number; z: number }, yaw: number,
  p: Pose, flags: number, s: number, score: number, speed: number): number[] {
  return [
    Math.round(t), r2(pos.x), r2(pos.y), r2(pos.z), r2(vel.x), r2(vel.y), r2(vel.z), r3(yaw),
    r2(p.crouch), r2(p.lean), r2(p.edge), r2(p.plow), r2(p.hockey), r2(p.push), r2(p.air), r2(p.airPitch),
    p.tumble, r2(p.tumbleT), r2(p.getUp), r2(p.compress), r3(p.flip), r2(p.grab), p.tumbleSide, p.tumbleTurns,
    flags, Math.round(s * 10) / 10, score, r2(speed),
  ];
}

const POSE_KEYS: (keyof Pose & keyof typeof F)[] = ['crouch', 'lean', 'edge', 'plow', 'hockey', 'push', 'air', 'airPitch', 'getUp', 'compress', 'grab'];

export class RemoteSkier {
  readonly id: string;
  model: SkierModel;
  private scene: THREE.Scene;
  private build: SkierBuild;
  private jacket: number;
  private wolf: boolean;
  snap: number[] | null = null;
  /** local time a snapshot last arrived (ms) */
  heardAt = 0;
  /** displayed position (smooth) */
  readonly pos = new THREE.Vector3();
  /** best guess of the real position right now (for contacts) */
  readonly predicted = new THREE.Vector3();
  readonly vel = new THREE.Vector3();
  private err = new THREE.Vector3();
  private placed = false;
  yaw = 0;
  readonly pose: Pose = { ...DEFAULT_POSE };
  flags = 0;
  s = 0;
  score = 0;
  speed = 0;
  /** last snapshot timestamp (host clock) */
  t = 0;
  private n = new THREE.Vector3();
  private tmp = new THREE.Vector3();

  private gear: Gear = 'ski';

  constructor(id: string, scene: THREE.Scene, build: SkierBuild, jacket: number, wolf: boolean, private scale: number, gear: Gear = 'ski') {
    this.id = id;
    this.scene = scene;
    this.build = build;
    this.gear = gear;
    this.jacket = jacket;
    this.wolf = wolf;
    this.model = this.make();
  }

  private make() {
    const m = new SkierModel(colorsFor(this.jacket, this.wolf), { build: this.build, gear: this.gear });
    m.root.visible = false;
    m.root.scale.setScalar(this.scale);
    this.scene.add(m.root);
    return m;
  }

  /** a simple chair for a player riding the lift (their chair is not ours: the lifts run on each screen) */
  private chair: THREE.Group | null = null;
  private seat() {
    if (this.chair) return this.chair;
    const g = new THREE.Group();
    const mat = new THREE.MeshLambertMaterial({ color: 0x30363e });
    const add = (w: number, h: number, d: number, x: number, y: number, z: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      g.add(m);
    };
    add(1.1, 0.08, 0.55, 0, -0.05, 0.05); // seat
    add(1.1, 0.6, 0.06, 0, 0.25, -0.22); // back
    add(0.06, 2.6, 0.06, 0, 1.55, -0.22); // hanger
    add(1.1, 0.05, 0.05, 0, 0.55, 0.45); // bar
    this.scene.add(g);
    this.chair = g;
    return g;
  }

  /** change build / jacket / wolf costume */
  setLook(build: SkierBuild, jacket: number, wolf: boolean, gear: Gear = 'ski') {
    if (build === this.build && jacket === this.jacket && wolf === this.wolf && gear === this.gear) return;
    this.gear = gear;
    this.build = build;
    this.jacket = jacket;
    this.wolf = wolf;
    const vis = this.model.root.visible;
    this.dispose();
    this.model = this.make();
    this.model.root.visible = vis;
  }

  dispose() {
    this.scene.remove(this.model.root);
    this.model.root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
    });
    for (const mt of this.model.materials) mt.dispose();
    if (this.chair) {
      this.scene.remove(this.chair);
      this.chair.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
      this.chair = null;
    }
  }

  get crashed() {
    return (this.flags & FLAG.crashed) !== 0;
  }
  get grounded() {
    return (this.flags & FLAG.grounded) !== 0;
  }
  get immune() {
    return (this.flags & FLAG.immune) !== 0;
  }
  get finished() {
    return (this.flags & FLAG.finished) !== 0;
  }
  get out() {
    return (this.flags & (FLAG.out | FLAG.caught | FLAG.lift)) !== 0;
  }
  get onLift() {
    return (this.flags & FLAG.lift) !== 0;
  }

  /** a new snapshot arrived */
  push(d: number[], hostNow: number, hf: Heightfield) {
    if (this.snap && d[F.t] < this.snap[F.t]) return; // out of order
    const had = this.placed;
    const before = this.tmp.copy(this.pos);
    this.snap = d;
    this.heardAt = performance.now();
    this.t = d[F.t];
    this.flags = d[F.flags];
    this.s = d[F.s];
    this.score = d[F.score];
    this.speed = d[F.speed];
    this.extrapolate(hostNow, hf, this.predicted);
    if (had) {
      this.err.subVectors(before, this.predicted);
      // a respawn / teleport: jump straight there
      if (this.err.lengthSq() > 36) this.err.set(0, 0, 0);
    } else {
      this.pos.copy(this.predicted);
      this.yaw = d[F.yaw];
      this.placed = true;
    }
  }

  /** where the skier should be now: last snapshot moved on by its velocity (capped) */
  private extrapolate(hostNow: number, hf: Heightfield, out: THREE.Vector3) {
    const d = this.snap!;
    const age = Math.min(0.25, Math.max(0, (hostNow - d[F.t]) / 1000));
    out.set(d[F.x] + d[F.vx] * age, d[F.y], d[F.z] + d[F.vz] * age);
    const g = hf.height(out.x, out.z);
    if ((d[F.flags] & FLAG.lift) !== 0) out.y = d[F.y] + d[F.vy] * age;
    else if ((d[F.flags] & FLAG.grounded) !== 0) out.y = g;
    else out.y = Math.max(g, d[F.y] + d[F.vy] * age - 4.9 * age * age);
    this.vel.set(d[F.vx], d[F.vy], d[F.vz]);
    return out;
  }

  /** seconds since we last heard from this player */
  silence(): number {
    return (performance.now() - this.heardAt) / 1000;
  }

  update(dt: number, hostNow: number, hf: Heightfield, visible: boolean) {
    const d = this.snap;
    if (!d) {
      this.model.root.visible = false;
      return;
    }
    this.extrapolate(hostNow, hf, this.predicted);
    // the error offset bleeds away quickly: corrections are smooth, never a snap
    this.err.multiplyScalar(Math.exp(-dt * 8));
    this.pos.copy(this.predicted).add(this.err);
    const g = hf.height(this.pos.x, this.pos.z);
    if (this.grounded || this.crashed) this.pos.y = g;
    else this.pos.y = Math.max(g, this.pos.y);
    // heading and pose
    let dy = d[F.yaw] - this.yaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    this.yaw += dy * Math.min(1, dt * 16);
    const k = Math.min(1, dt * 14);
    const p = this.pose;
    for (const key of POSE_KEYS) p[key] += (d[F[key]] - p[key]) * k;
    const flip = d[F.flip];
    p.flip = Math.abs(flip - p.flip) > 2.5 ? flip : p.flip + (flip - p.flip) * Math.min(1, dt * 20);
    p.tumble = d[F.tumble];
    p.tumbleT = d[F.tumbleT] + Math.min(0.25, Math.max(0, (hostNow - d[F.t]) / 1000));
    p.tumbleSide = d[F.tumbleSide];
    p.tumbleTurns = d[F.tumbleTurns];
    p.snow = p.tumble ? Math.min(1, Math.max(0, (p.tumbleT - 0.15) / 0.9)) : Math.max(0, (p.snow ?? 0) - 0.006);
    if (p.push > 0.1) p.pushPhase += dt * 7.2;
    const m = this.model;
    m.root.visible = visible && this.silence() < 12 && (this.flags & FLAG.out) === 0;
    if (this.chair) this.chair.visible = m.root.visible && this.onLift;
    if (!m.root.visible) return;
    if (this.onLift) {
      // on the chairlift: sitting, high above the snow
      this.pos.copy(this.predicted).add(this.err);
      const c = this.seat();
      c.visible = true;
      c.position.copy(this.pos);
      c.rotation.set(0, this.yaw, 0);
      m.root.position.copy(this.pos);
      m.root.rotation.set(0, this.yaw, 0);
      m.root.scale.setScalar(this.scale);
      m.pose({ ...DEFAULT_POSE, seated: 1 });
      return;
    }
    hf.normal(this.pos.x, this.pos.z, this.n);
    m.place(this.pos, this.yaw, this.n, this.crashed ? 0.9 : this.grounded ? 0.65 : 0.2);
    m.root.scale.setScalar(this.scale);
    m.pose(p);
  }
}
