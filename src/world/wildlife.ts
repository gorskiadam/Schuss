// Forest wildlife: a white fox (friendly) and a white wolf (usually chases you, sometimes says hello).
// They only show up when you are off-piste below the treeline. The wolf never follows you onto a piste:
// on the Olimpia that means jumping back over the safety net.
import * as THREE from 'three';
import type { Heightfield } from './heightfield';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type Kind = 'fox' | 'wolf';
export type Mood = 'hidden' | 'approach' | 'greet' | 'chase' | 'leave';

export type WildlifeEvent =
  | { type: 'fox-greet' }
  | { type: 'wolf-greet' }
  | { type: 'wolf-chase' }
  | { type: 'wolf-escaped' }
  | { type: 'wolf-caught' };

export interface WildlifeContext {
  /** player position + velocity */
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  /** true while the player is in the forest, off any piste and below the treeline */
  inForest: boolean;
  /** true while the player is safely on a piste (inside the nets on the Olimpia) */
  safe: boolean;
  crashed: boolean;
  /** player's height above the snow (you can't be caught mid-air) */
  height: number;
}

function paint(g: THREE.BufferGeometry, color: number, m: THREE.Matrix4): THREE.BufferGeometry {
  const geo = (g.index ? g.toNonIndexed() : g).applyMatrix4(m);
  geo.deleteAttribute('uv');
  const c = new THREE.Color(color);
  const col = new Float32Array(geo.attributes.position.count * 3);
  for (let i = 0; i < col.length; i += 3) col.set([c.r, c.g, c.b], i);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

const M = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz),
  );

export class Animal {
  readonly kind: Kind;
  readonly root = new THREE.Group();
  private bodyG = new THREE.Group();
  private head = new THREE.Group();
  private tail = new THREE.Group();
  private legs: THREE.Group[] = [];
  pos = new THREE.Vector3();
  yaw = 0;
  speed = 0;
  mood: Mood = 'hidden';
  friendly = true;
  timer = 0;
  private gait = 0;
  private sit = 0;
  readonly topSpeed: number;
  private legLen: number;

  /** coat: optional fur colours and size (the Wolf Pack's grey timber wolves stand out on the snow) */
  constructor(kind: Kind, coat?: { fur: number; shade: number; size?: number }) {
    this.kind = kind;
    const wolf = kind === 'wolf';
    const s = (wolf ? 1 : 0.62) * (coat?.size ?? 1);
    this.topSpeed = wolf ? 13 : 10;
    const fur = coat?.fur ?? (wolf ? 0xe9edf0 : 0xfafaf7);
    const furShade = coat?.shade ?? (wolf ? 0xc5ccd3 : 0xe8e6df);
    const dark = 0x1a1c1f;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
    const L = 0.95 * s; // body length
    const H = 0.62 * s; // shoulder height
    this.legLen = H * 0.92;
    // body
    const body = mergeGeometries([
      paint(new THREE.SphereGeometry(1, 16, 12), fur, M(0, 0, 0, 0, 0, 0, 0.22 * s, 0.22 * s, L * 0.55)),
      paint(new THREE.SphereGeometry(1, 14, 10), fur, M(0, 0.03 * s, L * 0.3, 0, 0, 0, 0.24 * s, 0.25 * s, 0.26 * s)),
      paint(new THREE.SphereGeometry(1, 12, 8), furShade, M(0, 0.12 * s, -0.05, 0, 0, 0, 0.17 * s, 0.1 * s, L * 0.45)),
    ])!;
    const bm = new THREE.Mesh(body, mat);
    bm.castShadow = true;
    this.bodyG.add(bm);
    this.bodyG.position.y = H;
    this.root.add(this.bodyG);
    // head with snout, ears, eyes, nose
    this.head.position.set(0, 0.16 * s, L * 0.55);
    const hg = mergeGeometries([
      paint(new THREE.SphereGeometry(1, 14, 10), fur, M(0, 0, 0, 0, 0, 0, 0.15 * s, 0.14 * s, 0.16 * s)),
      paint(new THREE.ConeGeometry(0.07 * s, 0.24 * s, 10), fur, M(0, -0.03 * s, 0.2 * s, Math.PI / 2, 0, 0, 1, 1, 0.8)),
      paint(new THREE.ConeGeometry(0.055 * s, (wolf ? 0.14 : 0.17) * s, 6), fur, M(-0.075 * s, 0.14 * s, -0.02 * s, -0.15, 0, 0.25)),
      paint(new THREE.ConeGeometry(0.055 * s, (wolf ? 0.14 : 0.17) * s, 6), fur, M(0.075 * s, 0.14 * s, -0.02 * s, -0.15, 0, -0.25)),
      paint(new THREE.SphereGeometry(0.022 * s, 8, 6), dark, M(0, -0.03 * s, 0.32 * s)),
      paint(new THREE.SphereGeometry(0.018 * s, 8, 6), wolf ? 0x6a8fb5 : dark, M(-0.06 * s, 0.04 * s, 0.11 * s)),
      paint(new THREE.SphereGeometry(0.018 * s, 8, 6), wolf ? 0x6a8fb5 : dark, M(0.06 * s, 0.04 * s, 0.11 * s)),
    ])!;
    const hm = new THREE.Mesh(hg, mat);
    hm.castShadow = true;
    this.head.add(hm);
    this.bodyG.add(this.head);
    // tail (bushy for the fox)
    this.tail.position.set(0, 0.06 * s, -L * 0.55);
    const tg = paint(
      new THREE.SphereGeometry(1, 10, 8),
      fur,
      M(0, -0.08 * s, -0.22 * s, 0.5, 0, 0, (wolf ? 0.07 : 0.1) * s, (wolf ? 0.07 : 0.1) * s, (wolf ? 0.26 : 0.32) * s),
    );
    const tm = new THREE.Mesh(tg, mat);
    tm.castShadow = true;
    this.tail.add(tm);
    this.bodyG.add(this.tail);
    // legs
    for (const [x, z] of [[-0.1, 0.36], [0.1, 0.36], [-0.1, -0.36], [0.1, -0.36]]) {
      const leg = new THREE.Group();
      leg.position.set(x * s, 0, z * L);
      const lg = mergeGeometries([
        paint(new THREE.CylinderGeometry(0.045 * s, 0.03 * s, this.legLen, 8), fur, M(0, -this.legLen / 2, 0)),
        paint(new THREE.SphereGeometry(0.04 * s, 8, 6), furShade, M(0, -this.legLen, 0.02 * s, 0, 0, 0, 1, 0.6, 1.4)),
      ])!;
      const lm = new THREE.Mesh(lg, mat);
      lm.castShadow = true;
      leg.add(lm);
      this.bodyG.add(leg);
      this.legs.push(leg);
    }
    this.root.visible = false;
  }

  update(dt: number, hf: Heightfield) {
    if (this.mood === 'hidden') return;
    this.pos.y = hf.height(this.pos.x, this.pos.z);
    this.root.position.copy(this.pos);
    // align with the slope a little
    const [gx, gz] = hf.gradient(this.pos.x, this.pos.z);
    const pitch = -Math.atan(gx * Math.sin(this.yaw) + gz * Math.cos(this.yaw)) * 0.8;
    this.root.rotation.set(0, this.yaw, 0);
    this.bodyG.rotation.x = pitch;
    // gait: trot -> gallop
    const sitTarget = this.mood === 'greet' ? 1 : 0;
    this.sit += (sitTarget - this.sit) * Math.min(1, dt * 4);
    this.gait += dt * (4 + this.speed * 1.1);
    const stride = Math.min(1, this.speed / 6) * 0.7;
    this.legs.forEach((l, i) => {
      const phase = this.gait + (i === 0 || i === 3 ? 0 : Math.PI) + (i >= 2 ? 0.6 : 0);
      l.rotation.x = Math.sin(phase) * stride;
    });
    // sitting: rear end down, chest up
    this.bodyG.rotation.x += -this.sit * 0.55;
    this.bodyG.position.y = this.legLen + 0.05 - this.sit * this.legLen * 0.35 + Math.abs(Math.sin(this.gait)) * stride * 0.04;
    this.legs[2].rotation.x += this.sit * 1.2;
    this.legs[3].rotation.x += this.sit * 1.2;
    // head looks up when greeting, tail wags when friendly
    this.head.rotation.x = this.mood === 'greet' ? -0.45 : this.mood === 'chase' ? 0.15 : 0;
    const wag = this.friendly && this.mood !== 'chase' ? Math.sin(performance.now() * 0.015) * 0.6 : Math.sin(this.gait) * 0.15;
    this.tail.rotation.set(this.mood === 'chase' ? 0.3 : -0.2, wag, 0);
  }
}

export class Wildlife {
  readonly group = new THREE.Group();
  private fox = new Animal('fox');
  private wolf = new Animal('wolf');
  private hf: Heightfield;
  private forestTime = 0;
  private nextEncounter = 6;
  private cooldown = 0;
  enabled = true;

  constructor(hf: Heightfield) {
    this.hf = hf;
    this.group.add(this.fox.root, this.wolf.root);
  }

  /** the wolf is currently chasing the player */
  get chasing() {
    return this.wolf.mood === 'chase';
  }

  wolfDistance(p: THREE.Vector3) {
    return this.wolf.mood === 'hidden' ? Infinity : Math.hypot(this.wolf.pos.x - p.x, this.wolf.pos.z - p.z);
  }

  reset() {
    for (const a of [this.fox, this.wolf]) {
      a.mood = 'hidden';
      a.root.visible = false;
    }
    this.forestTime = 0;
    this.cooldown = 4;
  }

  update(dt: number, ctx: WildlifeContext): WildlifeEvent[] {
    const ev: WildlifeEvent[] = [];
    this.cooldown = Math.max(0, this.cooldown - dt);
    const active = [this.fox, this.wolf].find((a) => a.mood !== 'hidden');
    if (!active && this.enabled && ctx.inForest && !ctx.crashed) {
      this.forestTime += dt;
      if (this.forestTime > this.nextEncounter && this.cooldown <= 0) {
        this.spawn(Math.random() < 0.45 ? this.fox : this.wolf, ctx);
        this.forestTime = 0;
        this.nextEncounter = 7 + Math.random() * 10;
      }
    } else if (!ctx.inForest) this.forestTime = Math.max(0, this.forestTime - dt * 2);

    for (const a of [this.fox, this.wolf]) {
      if (a.mood === 'hidden') continue;
      a.timer += dt;
      const dx = ctx.pos.x - a.pos.x;
      const dz = ctx.pos.z - a.pos.z;
      const dist = Math.hypot(dx, dz);
      const toPlayer = Math.atan2(dx, dz);
      let targetYaw = a.yaw;
      let targetSpeed = 0;
      if (a.mood === 'approach') {
        targetYaw = toPlayer;
        targetSpeed = Math.min(a.topSpeed, Math.max(4, dist * 0.6, Math.hypot(ctx.vel.x, ctx.vel.z) * 0.95));
        const near = a.kind === 'fox' ? 5 : 7;
        if (dist < near) {
          if (a.kind === 'fox' || a.friendly) {
            a.mood = 'greet';
            a.timer = 0;
            ev.push({ type: a.kind === 'fox' ? 'fox-greet' : 'wolf-greet' });
          } else {
            a.mood = 'chase';
            a.timer = 0;
          }
        }
        if (!a.friendly && a.kind === 'wolf' && dist < 30 && a.timer > 0.2) {
          a.mood = 'chase';
          a.timer = 0;
          ev.push({ type: 'wolf-chase' });
        }
        if (a.timer > 25) this.leave(a);
      } else if (a.mood === 'greet') {
        targetYaw = toPlayer;
        targetSpeed = dist > 9 ? Math.min(a.topSpeed, Math.hypot(ctx.vel.x, ctx.vel.z)) : 0;
        if (a.timer > 4.5 || dist > 45) this.leave(a);
      } else if (a.mood === 'chase') {
        // lead the target a little
        const lx = ctx.pos.x + ctx.vel.x * 0.4 - a.pos.x;
        const lz = ctx.pos.z + ctx.vel.z * 0.4 - a.pos.z;
        targetYaw = Math.atan2(lx, lz);
        targetSpeed = a.topSpeed * Math.min(1, 0.75 + a.timer * 0.05);
        if (ctx.safe) {
          ev.push({ type: 'wolf-escaped' });
          this.leave(a);
        } else if (dist < 1.7 && !ctx.crashed && ctx.height < 1.2) {
          ev.push({ type: 'wolf-caught' });
          this.leave(a);
        } else if (a.timer > 28 || dist > 120) {
          ev.push({ type: 'wolf-escaped' });
          this.leave(a);
        }
      } else if (a.mood === 'leave') {
        targetYaw = toPlayer + Math.PI;
        targetSpeed = a.topSpeed * 0.7;
        if (dist > 90 || a.timer > 12) {
          a.mood = 'hidden';
          a.root.visible = false;
          this.cooldown = 10;
        }
      }
      let dy = targetYaw - a.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      a.yaw += dy * Math.min(1, dt * 5);
      a.speed += (targetSpeed - a.speed) * Math.min(1, dt * 3);
      a.pos.x += Math.sin(a.yaw) * a.speed * dt;
      a.pos.z += Math.cos(a.yaw) * a.speed * dt;
      a.update(dt, this.hf);
    }
    return ev;
  }

  private spawn(a: Animal, ctx: WildlifeContext) {
    // appear ahead-ish and to the side, out of the trees
    const vy = Math.hypot(ctx.vel.x, ctx.vel.z) > 1 ? Math.atan2(ctx.vel.x, ctx.vel.z) : 0;
    const side = Math.random() < 0.5 ? -1 : 1;
    // a fox pops out ahead to the side; a wolf comes out of the trees behind you
    const ang = a.kind === 'fox' ? vy + side * (0.9 + Math.random() * 0.8) : vy + Math.PI + side * (0.5 + Math.random() * 0.7);
    const d = 32 + Math.random() * 14;
    a.pos.set(ctx.pos.x + Math.sin(ang) * d, 0, ctx.pos.z + Math.cos(ang) * d);
    a.yaw = Math.atan2(ctx.pos.x - a.pos.x, ctx.pos.z - a.pos.z);
    a.speed = 0;
    a.timer = 0;
    a.friendly = a.kind === 'fox' ? true : Math.random() < 0.35;
    a.mood = 'approach';
    a.root.visible = true;
    a.update(0, this.hf);
  }

  private leave(a: Animal) {
    a.mood = 'leave';
    a.timer = 0;
  }
}
