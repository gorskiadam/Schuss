// Procedural human skier: shaped body (lathe-turned torso and tapered limbs), helmet, goggles, neck gaiter,
// jacket, ski pants, gloves, buckled boots, shaped skis with bindings and poles, all on a bone rig with pose
// blending (stance, carve, tuck, plow, hockey stop, skate, air, tumble, get up, seated on a chair).
// Each bone's parts are merged into one vertex-coloured mesh to keep draw calls low (~16 per skier).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface SkierColors {
  /** jacket */
  suit: number;
  /** pants / gaiter */
  accent: number;
  helmet: number;
  skis: number;
}

export const PLAYER_COLORS: SkierColors = { suit: 0xe63b2e, accent: 0x1c2230, helmet: 0xf4f4f2, skis: 0x1d2b4c };

export interface Pose {
  crouch: number;
  lean: number;
  edge: number;
  plow: number;
  hockey: number;
  push: number;
  pushPhase: number;
  air: number;
  airPitch: number;
  tumble: number;
  tumbleT: number;
  getUp: number;
  seated: number;
  compress: number;
  /** trick flip rotation (rad, + = front flip) */
  flip: number;
  /** 0..1 grabbing the skis */
  grab: number;
  /** wipeout: which way the roll goes (-1 / 1) and how many full rolls */
  tumbleSide: number;
  tumbleTurns: number;
}

export type SkierBuild = 'slim' | 'classic' | 'big';
/** skis or a snowboard */
export type Gear = 'ski' | 'board';
/** a snowboarder stands sideways: how far the body turns from the board (rad); regular stance, left foot forward */
const STANCE = -1.32;
/** snowboard binding spread: each foot this far from the board centre (m) */
const BOARD_FOOT = 0.27;
/** girth of body and coat per build */
const BUILD: Record<SkierBuild, { girth: number; coat: number; legs: number }> = {
  slim: { girth: 0.84, coat: 0.86, legs: 0.82 },
  classic: { girth: 1.1, coat: 1.14, legs: 1.08 },
  big: { girth: 1.42, coat: 1.48, legs: 1.3 },
};

export const DEFAULT_POSE: Pose = {
  crouch: 0.25, lean: 0, edge: 0, plow: 0, hockey: 0, push: 0, pushPhase: 0, air: 0, airPitch: 0,
  tumble: 0, tumbleT: 0, getUp: 0, seated: 0, compress: 0, flip: 0, grab: 0, tumbleSide: 1, tumbleTurns: 0,
};

// body dimensions (metres) for a ~1.78 m skier
const THIGH = 0.45;
const SHIN = 0.43;
const ANKLE = 0.15; // ankle height above the ski base
const UPPER_ARM = 0.29;
const FORE_ARM = 0.25;
const SPINE = 0.56;
const HIP_W = 0.095;
const SHOULDER_W = 0.188;

const SKIN = 0xd6a184;
const GLOVE = 0x1b1d21;
const BOOT = 0x2b2f35;
const POLE = 0xb9c0c7;

// ------------------------------------------------------------ geometry helpers
type Part = THREE.BufferGeometry;

function paint(g: THREE.BufferGeometry, color: number | THREE.Color, m?: THREE.Matrix4): Part {
  let geo = g.index ? g.toNonIndexed() : g;
  if (m) geo.applyMatrix4(m);
  geo.deleteAttribute('uv');
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const c = color instanceof THREE.Color ? color : new THREE.Color(color);
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (geo === g) geo = g.clone();
  return geo;
}

const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  );

/** smooth tapered limb hanging from its joint at y = 0 down to -len (rounded both ends) */
function limb(r1: number, r2: number, len: number, seg = 12): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const cap = 5;
  for (let i = 0; i <= cap; i++) {
    const a = (i / cap) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.sin(a) * r1, Math.cos(a) * r1 * 0.8));
  }
  // slight muscle bulge in the upper third
  const mid = 6;
  for (let i = 1; i < mid; i++) {
    const t = i / mid;
    const r = r1 + (r2 - r1) * t + Math.sin(t * Math.PI) * (r1 - r2) * 0.35;
    pts.push(new THREE.Vector2(r, -len * t));
  }
  for (let i = 0; i <= cap; i++) {
    const a = (i / cap) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.cos(a) * r2, -len - Math.sin(a) * r2 * 0.8));
  }
  return new THREE.LatheGeometry(pts, seg);
}

/** lathe from (radius, y) pairs, flattened front-to-back by depth */
function turned(profile: [number, number][], depth: number, seg = 18): THREE.BufferGeometry {
  const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), seg);
  g.scale(1, 1, depth);
  return g;
}

/** a snowboard lying along x, base at y = 0 (nose and tail kicked up a little) */
function boardGeometry(color: number): Part {
  const L = 1.56, W = 0.27, R = W / 2;
  const shape = new THREE.Shape();
  const half = L / 2 - R;
  shape.moveTo(-half, -R);
  shape.lineTo(half, -R);
  shape.absarc(half, 0, R, -Math.PI / 2, Math.PI / 2, false);
  shape.lineTo(-half, R);
  shape.absarc(-half, 0, R, Math.PI / 2, Math.PI * 1.5, false);
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.006, bevelSize: 0.008, bevelSegments: 2, curveSegments: 10 });
  g.rotateX(-Math.PI / 2);
  // kick the nose and tail up
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const over = Math.max(0, Math.abs(x) - (L / 2 - 0.22));
    pos.setY(i, pos.getY(i) + over * over * 2.2);
  }
  g.computeVertexNormals();
  const top = paint(g, color);
  // a contrasting top-sheet stripe and the two bindings
  const stripe = paint(new THREE.BoxGeometry(L * 0.7, 0.004, 0.05), 0xf2f2ee, M(0, 0.03, 0));
  const binds = [-1, 1].map((sd) => paint(new THREE.BoxGeometry(0.14, 0.05, 0.24), 0x1b1d21, M(sd * BOARD_FOOT, 0.05, 0)));
  return mergeGeometries([top, stripe, ...binds])!;
}

function skiGeometry(color: number): Part {
  const L = 1.74;
  const half = L / 2;
  const shape = new THREE.Shape();
  const N = 24;
  const width = (y: number) => {
    const u = y / half;
    return 0.036 + 0.012 * u * u; // sidecut: wide tip/tail, narrow waist
  };
  shape.moveTo(-width(-half), -half);
  for (let i = 0; i <= N; i++) {
    const y = -half + (L * i) / N;
    shape.lineTo(width(y), y);
  }
  // rounded tip
  shape.quadraticCurveTo(width(half) * 0.6, half + 0.05, 0, half + 0.055);
  shape.quadraticCurveTo(-width(half) * 0.6, half + 0.05, -width(half), half);
  for (let i = N; i >= 0; i--) {
    const y = -half + (L * i) / N;
    shape.lineTo(-width(y), y);
  }
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.018, bevelEnabled: false, curveSegments: 6 });
  // length along +z, thickness along +y
  const pos = g.attributes.position as THREE.BufferAttribute;
  const col = new Float32Array(pos.count * 3);
  const base = new THREE.Color(color);
  const top = new THREE.Color(0xf2f2f2);
  const edge = new THREE.Color(0x30343a);
  for (let i = 0; i < pos.count; i++) {
    const sx = pos.getX(i), sy = pos.getY(i), sz = pos.getZ(i);
    let x = sx, y = sz, z = sy;
    // tip rocker and a small tail kick
    if (z > half - 0.26) y += Math.pow((z - (half - 0.26)) / 0.3, 2) * 0.1;
    if (z < -half + 0.12) y += Math.pow((-half + 0.12 - z) / 0.12, 2) * 0.025;
    pos.setXYZ(i, x, y, z);
    const onTop = sz > 0.017;
    let c = sz < 0.001 ? edge : base;
    if (onTop && (z > half - 0.42 || Math.abs(x) < 0.008)) c = top;
    if (onTop && z > -0.25 && z < 0.25 && Math.abs(x) > 0.02) c = base.clone().multiplyScalar(0.7);
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.deleteAttribute('uv');
  g.computeVertexNormals();
  return g.index ? g.toNonIndexed() : g;
}

function bootGeometry(accent: number): Part[] {
  // side profile (z forward, y up), extruded across the foot
  const s = new THREE.Shape();
  const p: [number, number][] = [
    [-0.15, 0.0], [0.16, 0.0], [0.175, 0.02], [0.165, 0.055], [0.09, 0.085], [0.075, 0.2], [0.085, 0.27],
    [-0.08, 0.29], [-0.11, 0.2], [-0.12, 0.09], [-0.155, 0.05],
  ];
  s.moveTo(p[0][0], p[0][1]);
  for (const q of p.slice(1)) s.lineTo(q[0], q[1]);
  s.closePath();
  const w = 0.105;
  const g = new THREE.ExtrudeGeometry(s, { depth: w - 0.02, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 });
  const pos = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const sx = pos.getX(i), sy = pos.getY(i), sz = pos.getZ(i);
    pos.setXYZ(i, sz - (w - 0.02) / 2, sy + 0.035, sx);
  }
  g.computeVertexNormals();
  const parts: Part[] = [paint(g, BOOT)];
  // buckles + power strap
  for (const [y, z] of [[0.11, 0.1], [0.17, 0.085], [0.235, 0.07]]) {
    parts.push(paint(new THREE.BoxGeometry(0.115, 0.016, 0.03), accent, M(0, y + 0.035, z, 0.3)));
  }
  parts.push(paint(new THREE.BoxGeometry(0.118, 0.035, 0.17), 0x111316, M(0, 0.29, 0.0)));
  // bindings: toe + heel piece with a brake
  parts.push(paint(new THREE.BoxGeometry(0.075, 0.045, 0.08), 0x3a3f46, M(0, 0.04, 0.2)));
  parts.push(paint(new THREE.BoxGeometry(0.078, 0.06, 0.1), 0x3a3f46, M(0, 0.045, -0.2)));
  parts.push(paint(new THREE.BoxGeometry(0.06, 0.012, 0.06), accent, M(0, 0.075, -0.2)));
  parts.push(paint(new THREE.BoxGeometry(0.1, 0.035, 0.5), 0x2a2d33, M(0, 0.028, 0)));
  return parts;
}

function bake(parts: Part[]): THREE.BufferGeometry {
  const g = mergeGeometries(parts, false)!;
  g.computeBoundingSphere();
  return g;
}

// ------------------------------------------------------------ model
export class SkierModel {
  readonly root = new THREE.Group();
  /** rotates with slope + yaw */
  readonly body = new THREE.Group();
  private skis: THREE.Group[] = [];
  private pelvis = new THREE.Group();
  private spineLow = new THREE.Group();
  private spineUp = new THREE.Group();
  private neck = new THREE.Group();
  private head = new THREE.Group();
  private thighs: THREE.Group[] = [];
  private shins: THREE.Group[] = [];
  private upperArms: THREE.Group[] = [];
  private foreArms: THREE.Group[] = [];
  private hands: THREE.Group[] = [];
  private poles: THREE.Group[] = [];
  readonly materials: THREE.MeshStandardMaterial[] = [];
  /** snowboarders: the body turns sideways inside this group; the board rides under the feet */
  private stance = new THREE.Group();
  private board: THREE.Group | null = null;

  readonly build: SkierBuild;
  readonly gear: Gear;

  constructor(colors: SkierColors = PLAYER_COLORS, opts: { ghost?: boolean; build?: SkierBuild; gear?: Gear } = {}) {
    const ghost = !!opts.ghost;
    this.build = opts.build ?? 'classic';
    this.gear = opts.gear ?? 'ski';
    const mk = (params: THREE.MeshStandardMaterialParameters) => {
      const m = new THREE.MeshStandardMaterial(params);
      if (ghost) {
        m.vertexColors = false;
        m.transparent = true;
        m.opacity = 0.38;
        m.depthWrite = false;
        m.color.set(0x9fd0ff);
        m.emissive.set(0x3a6fa8);
        m.metalness = 0;
      }
      this.materials.push(m);
      return m;
    };
    const cloth = mk({ vertexColors: true, roughness: 0.62, metalness: 0 });
    const shell = mk({ vertexColors: true, roughness: 0.32, metalness: 0.05 });
    const lensMat = mk({ color: 0xff8a2a, roughness: 0.08, metalness: 0.9, emissive: 0x3a1500, emissiveIntensity: 0.6 });
    const poleMat = mk({ vertexColors: true, roughness: 0.3, metalness: 0.7 });

    const jacket = new THREE.Color(colors.suit);
    const jacketDark = jacket.clone().multiplyScalar(0.72);
    const pants = new THREE.Color(colors.accent);
    const trim = pants.getHex() === 0xf4f4f4 || pants.r + pants.g + pants.b > 2.4 ? new THREE.Color(0x22262c) : new THREE.Color(0xf2f2f0);

    const mesh = (g: THREE.BufferGeometry, mat: THREE.Material, parent: THREE.Object3D) => {
      const m = new THREE.Mesh(g, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      parent.add(m);
      return m;
    };

    this.root.add(this.stance);
    this.stance.add(this.body);
    const isBoard = this.gear === 'board';

    // ---------------- skis + boots (a snowboarder: just the boots, and one board)
    for (const side of [-1, 1]) {
      const g = new THREE.Group();
      g.position.x = side * (isBoard ? BOARD_FOOT : 0.12);
      mesh(bake(isBoard ? bootGeometry(colors.suit) : [skiGeometry(colors.skis), ...bootGeometry(colors.suit)]), shell, g);
      this.body.add(g);
      this.skis.push(g);
    }
    if (isBoard) {
      // along the body's left-right axis, which the stance turns to point down the hill
      this.board = new THREE.Group();
      mesh(boardGeometry(colors.skis), shell, this.board);
      this.body.add(this.board);
    }

    // ---------------- pelvis (hips in ski pants, jacket hem)
    this.body.add(this.pelvis);
    mesh(bake([
      paint(new THREE.SphereGeometry(1, 16, 12), pants, M(0, -0.01, 0, 0, 0, 0, 0.165, 0.12, 0.12)),
      paint(turned([[0.0, -0.02], [0.17, -0.02], [0.175, 0.03], [0.168, 0.09], [0.0, 0.09]], 0.72), jacket, M(0, 0.02, 0)),
      paint(new THREE.TorusGeometry(0.168, 0.012, 6, 24), jacketDark, M(0, 0.0, 0, Math.PI / 2, 0, 0, 1, 0.72, 1)),
    ]), cloth, this.pelvis);

    // ---------------- legs
    for (const side of [-1, 1]) {
      const th = new THREE.Group();
      th.position.set(side * HIP_W, -0.02, 0);
      mesh(bake([paint(limb(0.088, 0.062, THIGH), pants)]), cloth, th);
      const sh = new THREE.Group();
      sh.position.y = -THIGH;
      mesh(bake([
        paint(limb(0.062, 0.068, SHIN - 0.05), pants),
        // pants flare over the boot cuff
        paint(new THREE.CylinderGeometry(0.068, 0.078, 0.09, 14, 1, true), pants, M(0, -SHIN + 0.06, 0)),
      ]), cloth, sh);
      th.add(sh);
      this.pelvis.add(th);
      this.thighs.push(th);
      this.shins.push(sh);
    }

    // ---------------- torso: two spine bones so the back curves in a tuck
    this.pelvis.add(this.spineLow);
    this.spineLow.position.y = 0.06;
    mesh(bake([
      paint(turned([[0.0, -0.02], [0.155, -0.02], [0.152, 0.08], [0.146, 0.2], [0.0, 0.22]], 0.7), jacket),
    ]), cloth, this.spineLow);
    this.spineLow.add(this.spineUp);
    this.spineUp.position.y = 0.2;
    mesh(bake([
      paint(turned([[0.0, -0.02], [0.148, -0.02], [0.162, 0.08], [0.172, 0.18], [0.165, 0.27], [0.12, 0.33], [0.06, 0.35], [0.0, 0.36]], 0.68), jacket),
      // shoulder yoke panel + chest stripe (contrast trim)
      paint(turned([[0.0, 0.25], [0.168, 0.25], [0.15, 0.3], [0.11, 0.335], [0.06, 0.352], [0.0, 0.36]], 0.69), jacketDark),
      paint(new THREE.CylinderGeometry(0.178, 0.176, 0.026, 28, 1, true), trim, M(0, 0.17, 0, 0, 0, 0, 1, 1, 0.7)),
      // collar
      paint(new THREE.CylinderGeometry(0.078, 0.092, 0.085, 16, 1, true), jacket, M(0, 0.37, 0.0)),
      // back protector hump / pack strap feel
      paint(new THREE.SphereGeometry(1, 12, 8), jacketDark, M(0, 0.17, -0.07, 0, 0, 0, 0.13, 0.15, 0.06)),
    ]), cloth, this.spineUp);

    // ---------------- head: neck gaiter, face, helmet, goggles
    this.neck.position.y = SPINE - 0.22;
    this.spineUp.add(this.neck);
    this.head.position.y = 0.1;
    this.neck.add(this.head);
    mesh(bake([
      // face and skull (one smooth shape; the gaiter covers mouth and chin)
      paint(new THREE.SphereGeometry(0.1, 22, 16), SKIN, M(0, 0.0, 0.006, 0, 0, 0, 0.88, 1.08, 0.98)),
      // nose
      paint(new THREE.ConeGeometry(0.016, 0.036, 10), SKIN, M(0, -0.012, 0.1, Math.PI / 2 + 0.3)),
      // neck gaiter pulled up over the chin
      paint(new THREE.CylinderGeometry(0.09, 0.078, 0.12, 20, 1, false), pants.clone().lerp(jacket, 0.3), M(0, -0.085, 0.008, 0, 0, 0, 1, 1, 0.98)),
      paint(new THREE.TorusGeometry(0.088, 0.008, 6, 24), pants.clone().lerp(jacket, 0.3).multiplyScalar(0.8), M(0, -0.026, 0.008, Math.PI / 2, 0, 0, 1, 0.98, 1)),
    ]), cloth, this.head);
    // helmet shell + vents + goggle strap + goggle frame
    mesh(bake([
      paint(new THREE.SphereGeometry(0.128, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56), colors.helmet, M(0, 0.03, -0.005, -0.1, 0, 0, 1, 1.02, 1.12)),
      paint(new THREE.TorusGeometry(0.121, 0.008, 6, 32), new THREE.Color(colors.helmet).multiplyScalar(0.82), M(0, 0.024, -0.008, Math.PI / 2 - 0.1, 0, 0, 1, 1.13, 1)),
      // goggle strap all the way round (front hidden by the frame)
      paint(new THREE.CylinderGeometry(0.131, 0.131, 0.036, 32, 1, true), 0x15171a, M(0, 0.036, -0.012, 0, 0, 0, 1, 1, 1.1)),
      paint(new THREE.CylinderGeometry(0.1315, 0.1315, 0.012, 32, 1, true), colors.suit, M(0, 0.036, -0.012, 0, 0, 0, 1, 1, 1.1)),
      // goggle frame
      paint(new THREE.CylinderGeometry(0.119, 0.119, 0.07, 24, 1, true, -1.05, 2.1), 0x15171a, M(0, 0.035, 0.016, 0, 0, 0, 1, 1, 1.02)),
    ]), shell, this.head);
    // goggle lens (mirrored)
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 0.056, 24, 1, true, -0.9, 1.8), lensMat);
    lens.position.set(0, 0.035, 0.018);
    lens.scale.z = 1.035;
    lens.castShadow = false;
    this.head.add(lens);

    // ---------------- arms, gloves, poles
    for (const side of [-1, 1]) {
      const ua = new THREE.Group();
      ua.position.set(side * SHOULDER_W * BUILD[this.build].coat, 0.27, -0.01);
      mesh(bake([
        paint(limb(0.066, 0.054, UPPER_ARM - 0.02), jacket),
        // contrast cuff band on the upper sleeve
        paint(new THREE.CylinderGeometry(0.0625, 0.061, 0.022, 14, 1, true), trim, M(0, -0.08, 0)),
      ]), cloth, ua);
      const fa = new THREE.Group();
      fa.position.y = -UPPER_ARM;
      mesh(bake([
        paint(limb(0.056, 0.048, FORE_ARM - 0.04), jacket),
        // cuff
        paint(new THREE.CylinderGeometry(0.05, 0.052, 0.05, 14), jacketDark, M(0, -FORE_ARM + 0.03, 0)),
      ]), cloth, fa);
      const hand = new THREE.Group();
      hand.position.y = -FORE_ARM;
      mesh(bake([
        paint(new THREE.CylinderGeometry(0.05, 0.046, 0.06, 12), GLOVE, M(0, -0.005, 0)),
        paint(new THREE.SphereGeometry(1, 12, 10), GLOVE, M(0, -0.07, 0.008, 0, 0, 0, 0.046, 0.06, 0.04)),
        paint(new THREE.CapsuleGeometry(0.016, 0.03, 3, 6), GLOVE, M(-side * 0.035, -0.055, 0.03, 0.6, 0, -side * 0.4)),
      ]), cloth, hand);
      // pole: grip, shaft, basket, tip (pivot at the fist)
      const p = new THREE.Group();
      p.position.set(0, -0.07, 0.02);
      mesh(bake([
        paint(new THREE.CylinderGeometry(0.019, 0.016, 0.14, 10), 0x15171a, M(0, -0.0, 0)),
        paint(new THREE.CylinderGeometry(0.009, 0.007, 1.12, 6), POLE, M(0, -0.62, 0)),
        paint(new THREE.CylinderGeometry(0.048, 0.048, 0.008, 12), 0x23262b, M(0, -1.08, 0)),
        paint(new THREE.ConeGeometry(0.008, 0.05, 6), 0x777777, M(0, -1.2, 0, Math.PI)),
      ]), poleMat, p);
      hand.add(p);
      fa.add(hand);
      ua.add(fa);
      this.spineUp.add(ua);
      this.upperArms.push(ua);
      this.foreArms.push(fa);
      this.hands.push(hand);
      this.poles.push(p);
      if (isBoard) p.visible = false;
    }
    this.applyBuild();
  }

  /** puff the torso, coat and limbs out for the chosen build (bones stay put, meshes scale) */
  private applyBuild() {
    const b = BUILD[this.build];
    const scaleMeshes = (g: THREE.Object3D, sx: number, sz: number) => {
      for (const c of g.children) if ((c as THREE.Mesh).isMesh) c.scale.set(sx, 1, sz);
    };
    scaleMeshes(this.spineLow, b.coat, b.coat * 1.06);
    scaleMeshes(this.spineUp, b.coat, b.coat);
    scaleMeshes(this.pelvis, b.girth, b.girth * 1.05);
    for (const th of this.thighs) scaleMeshes(th, b.legs, b.legs);
    for (const sh of this.shins) scaleMeshes(sh, Math.sqrt(b.legs), Math.sqrt(b.legs));
    for (const ua of this.upperArms) scaleMeshes(ua, b.coat, b.coat);
    for (const fa of this.foreArms) scaleMeshes(fa, Math.sqrt(b.coat), Math.sqrt(b.coat));
    // hips sit a little wider on a bigger skier
    this.thighs[0].position.x = -HIP_W * Math.sqrt(b.girth);
    this.thighs[1].position.x = HIP_W * Math.sqrt(b.girth);
  }

  setOpacity(o: number) {
    for (const m of this.materials) {
      m.transparent = o < 1;
      m.opacity = o;
    }
  }

  private pivotQ = new THREE.Quaternion();
  private pivotV = new THREE.Vector3();
  /** rotate the whole body about a point `pivotY` above the feet (so it falls over the knees, flips about the hips) */
  private rotateBodyAbout(rx: number, ry: number, rz: number, pivotY: number, lift: number) {
    this.body.rotation.set(rx, ry, rz, 'XYZ');
    this.pivotQ.setFromEuler(this.body.rotation);
    this.pivotV.set(0, pivotY, 0).applyQuaternion(this.pivotQ);
    this.body.position.set(-this.pivotV.x, pivotY - this.pivotV.y + lift, -this.pivotV.z);
  }

  /** Place the model: position, ski yaw, ground normal (for slope alignment). */
  place(pos: THREE.Vector3, yaw: number, normal: THREE.Vector3, upBlend = 0.65) {
    this.root.position.copy(pos);
    const up = new THREE.Vector3(0, 1, 0).lerp(normal, upBlend).normalize();
    const fwd = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    fwd.sub(up.clone().multiplyScalar(fwd.dot(up))).normalize();
    const right = new THREE.Vector3().crossVectors(fwd, up).normalize();
    // basis: x = -right (model +x is to the skier's left), y = up, z = forward
    const m = new THREE.Matrix4().makeBasis(right.clone().negate(), up, fwd);
    this.root.quaternion.setFromRotationMatrix(m);
  }

  pose(p: Pose) {
    const crouch = Math.min(1, p.crouch + p.compress * 0.6 + p.grab * 0.5);
    const L = THREE.MathUtils.lerp;

    // ---------------- seated on a chair (root sits on the seat)
    if (p.seated > 0.5) {
      this.stance.rotation.set(0, 0, 0);
      this.body.rotation.set(0, 0, 0);
      this.body.position.set(0, 0, 0);
      this.pelvis.position.set(0, 0.1, -0.02);
      this.pelvis.rotation.set(0, 0, 0);
      this.spineLow.rotation.set(-0.08, 0, 0);
      this.spineUp.rotation.set(0.02, 0, 0);
      this.neck.rotation.set(0.05, 0, 0);
      this.head.rotation.set(0, 0, 0);
      for (let i = 0; i < 2; i++) {
        const side = i === 0 ? -1 : 1;
        this.thighs[i].rotation.set(-Math.PI / 2 + 0.12, 0, side * 0.06);
        this.shins[i].rotation.set(Math.PI / 2 - 0.1, 0, 0);
        this.upperArms[i].rotation.set(-0.35, 0, side * 0.18);
        this.foreArms[i].rotation.set(-0.95, 0, 0);
        this.hands[i].rotation.set(0, 0, 0);
        this.poles[i].visible = false;
        // feet hang below the knees: skis dangle, tips slightly down
        const kneeY = 0.1 - 0.02 - Math.sin(0.12) * THIGH;
        const kneeZ = Math.cos(0.12) * THIGH - 0.02;
        const s = this.skis[i];
        s.position.set(side * (HIP_W + 0.03), kneeY - SHIN - ANKLE + 0.02, kneeZ + 0.04);
        s.rotation.set(0.28, 0, 0);
        if (this.board && i === 1) {
          // the board hangs off the front foot
          this.board.position.set(0, kneeY - SHIN - ANKLE - 0.02, kneeZ + 0.1);
          this.board.rotation.set(0.28, Math.PI / 2, 0);
        }
      }
      return;
    }
    const board = this.gear === 'board';
    for (const pl of this.poles) pl.visible = !board;
    this.stance.rotation.set(0, board ? STANCE : 0, 0);

    // ---------------- whole-body tumble / get up / lean into the turn
    const tumbling = p.tumble > 0.01;
    if (tumbling) {
      // smooth wipeout: topple forward over the knees, roll along the spine, settle face-down
      const t = p.tumbleT;
      const fall = THREE.MathUtils.smoothstep(t, 0, 0.55);
      const roll = p.tumbleSide * p.tumbleTurns * Math.PI * 2 * THREE.MathUtils.smoothstep(t, 0.15, 1.4);
      const sway = p.tumbleSide * 0.35 * Math.sin(Math.min(1, t / 1.2) * Math.PI);
      this.rotateBodyAbout(1.45 * fall, roll, sway, 0.55, 0.2 * Math.sin(Math.min(1, t / 0.6) * Math.PI) - 0.42 * fall);
    } else if (p.getUp > 0.01) {
      // from face-down back onto the skis
      const g = THREE.MathUtils.smoothstep(p.getUp, 0, 1);
      this.rotateBodyAbout(1.45 * g, 0, 0, 0.55, -0.42 * g);
    } else if (Math.abs(p.flip) > 0.001) {
      // trick flip around the centre of mass
      this.rotateBodyAbout(p.flip, 0, p.lean * 0.95, 0.95, 0);
    } else if (board) {
      // sideways on a board, carving = leaning onto the toes or the heels
      this.body.rotation.set(p.lean * 0.75, 0, 0);
      this.body.position.set(0, 0, 0);
    } else {
      this.body.rotation.set(0, 0, p.lean * 0.95);
      this.body.position.set(0, 0, 0);
    }

    // ---------------- hips + leg IK (ankle sits in the boot cuff)
    const hipH = L(0.98, 0.6, crouch) - p.air * 0.06;
    const hipZ = L(-0.06, -0.24, crouch) - p.airPitch * 0.08;
    this.pelvis.position.set(0, hipH, hipZ);
    this.pelvis.rotation.set(L(0.08, 0.35, crouch), 0, 0);
    const plowOpen = p.plow * 0.22;
    const skateAmt = p.push;
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      const skate = skateAmt * Math.sin(p.pushPhase + (i === 0 ? 0 : Math.PI));
      const footX = board ? side * (BOARD_FOOT - HIP_W) : side * (0.12 + plowOpen * 0.8) - side * HIP_W;
      // foot (ankle) relative to the hip joint, in body space
      const fy = -(hipH - 0.02 - ANKLE) + Math.max(0, skate) * 0.06;
      const fz = -hipZ + skate * 0.1;
      const d = THREE.MathUtils.clamp(Math.hypot(fy, fz), Math.abs(THIGH - SHIN) + 0.02, THIGH + SHIN - 0.002);
      const kneeInner = Math.acos(THREE.MathUtils.clamp((THIGH * THIGH + SHIN * SHIN - d * d) / (2 * THIGH * SHIN), -1, 1));
      const baseAng = Math.atan2(fz, -fy);
      const thighOff = Math.acos(THREE.MathUtils.clamp((THIGH * THIGH + d * d - SHIN * SHIN) / (2 * THIGH * d), -1, 1));
      // pelvis tilt is undone so thighs stay in body space
      const pelvisTilt = this.pelvis.rotation.x;
      this.thighs[i].rotation.set(-(baseAng + thighOff) - pelvisTilt, 0, Math.atan2(footX, hipH) + skate * 0.1);
      this.shins[i].rotation.set(Math.PI - kneeInner, 0, 0);
      const s = this.skis[i];
      s.position.set(side * (0.12 + plowOpen) + skate * side * 0.08, Math.max(0, skate) * 0.06, skate * 0.1);
      const plowYaw = -side * p.plow * 0.35;
      s.rotation.set(0, plowYaw + skate * side * 0.25, -p.lean * 0.6 * (1 + p.edge * 0.01));
      if (board) {
        // feet stay in the bindings, slightly ducked out
        s.position.set(side * BOARD_FOOT, 0, 0);
        s.rotation.set(0, -side * 0.2, 0);
      }
    }
    if (this.board) {
      this.board.position.set(0, -0.005, 0);
      this.board.rotation.set(0, 0, 0);
    }
    // hockey stop: skis sideways, upper body keeps facing down the hill
    if (p.hockey > 0.01 && !board) {
      const turn = p.hockey * 1.25 * (p.lean >= 0 ? 1 : -1);
      for (const s of this.skis) s.rotation.y += turn;
      this.pelvis.rotation.y = turn * 0.55;
      this.spineLow.rotation.y = -turn * 0.25;
    } else {
      this.pelvis.rotation.y = 0;
      this.spineLow.rotation.y = 0;
    }

    // ---------------- spine curve, head stays level (eyes down the hill)
    const pitch = L(0.18, 1.2, crouch) + p.airPitch * -0.6 + p.push * 0.25;
    const lowPitch = pitch * 0.45 - this.pelvis.rotation.x;
    const upPitch = pitch * 0.55;
    this.spineLow.rotation.x = lowPitch;
    this.spineUp.rotation.set(upPitch, 0, -p.lean * 0.15);
    this.neck.rotation.set(-pitch * 0.45, 0, 0);
    this.head.rotation.set(-pitch * 0.4, 0, p.lean * 0.25);
    const total = this.pelvis.rotation.x + lowPitch + upPitch;

    // ---------------- arms: hands forward and wide, tucked under the chin in a tuck
    const tuckArm = crouch > 0.55 ? (crouch - 0.55) / 0.45 : 0;
    for (let i = 0; i < 2; i++) {
      const side = i === 0 ? -1 : 1;
      let ux = L(-0.5, -1.55, tuckArm);
      let uz = side * L(0.32, 0.12, tuckArm);
      let fx = L(-0.85, -1.55, tuckArm);
      // inside hand drops a little in a carve (natural counter-balance)
      ux += p.lean * side * 0.25 * (1 - tuckArm);
      if (p.push > 0.01) {
        const ph = Math.sin(p.pushPhase * 2);
        ux = L(ux, -0.9 + ph * 0.9, p.push);
        fx = L(fx, -0.35, p.push);
      }
      if (p.air > 0.01) {
        ux = L(ux, -0.9, p.air * 0.6);
        uz = L(uz, side * 0.75, p.air * 0.7);
      }
      if (p.grab > 0.01) {
        // reach down for the skis
        ux = L(ux, -0.35, p.grab);
        uz = L(uz, side * 0.2, p.grab);
        fx = L(fx, -0.25, p.grab);
      }
      if (tumbling) {
        // arms brace out, then relax as the body comes to rest
        const t = p.tumbleT;
        const settle = Math.exp(-t * 1.6);
        ux = -1.3 + 0.5 * Math.sin(t * 4 + i * 1.7) * settle;
        uz = side * (0.9 + 0.3 * settle);
        fx = -0.6 - 0.3 * settle;
      }
      this.upperArms[i].rotation.set(ux, 0, uz);
      this.foreArms[i].rotation.set(fx, 0, 0);
      this.hands[i].rotation.set(0.15, 0, 0);
      // poles point down and back (tucked under the arms in a tuck)
      const armPitch = total + ux + fx + 0.15;
      this.poles[i].rotation.set(L(0.5, 1.5, tuckArm) - armPitch, 0, -uz * 0.85);
    }
  }
}
