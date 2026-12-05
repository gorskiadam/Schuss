// Wolf Pack (team mode): ~50 wolves wait along the run, just off the piste, and charge skiers that come close.
// The host runs the wolves and sends them out; every computer decides its own skier's catch from those positions.
// Jumping over a charging wolf (skis high enough off the snow) means it misses and stumbles.
import * as THREE from 'three';
import { Animal, type Mood } from '../world/wildlife';
import type { Route } from '../world/routes';
import type { Heightfield } from '../world/heightfield';
import { mulberry32 } from '../core/noise';

export const PACK = {
  /** a wolf charges skiers closer than this (m), plus a bit more for fast skiers (per m/s) */
  chargeR: 24,
  chargePerSpeed: 0.6,
  /** never closer together than this along the run (m) */
  minSpacing: 36,
  /** caught when a wolf gets this close (horizontal, m) … */
  catchR: 1.5,
  /** … and the skis are lower than this above the snow (m): higher = you jumped it */
  hopH: 0.6,
  /** sprint speed for the first second of a charge, then running speed (m/s) */
  lunge: 17,
  run: 14.5,
  giveUp: 6.5,
  stun: 1.6,
  rearm: 2.5,
  homeSpeed: 6,
  /** first and last wolf distance from the start / finish (m) */
  startGap: 150,
  finishGap: 60,
} as const;

/** 0 waiting at its spot, 1 charging, 2 stumbling after a miss, 3 trotting back */
export type WolfMood = 0 | 1 | 2 | 3;

export interface Wolf {
  hx: number;
  hz: number;
  hyaw: number;
  x: number;
  z: number;
  yaw: number;
  speed: number;
  mood: WolfMood;
  /** id of the skier it is after ('' = none) */
  target: string;
  t: number;
  rearm: number;
}

export interface PackSkier {
  id: string;
  x: number;
  z: number;
  vx: number;
  vz: number;
  /** skis above the snow (m) */
  h: number;
  out: boolean;
  immune: boolean;
  /** this computer decides its catch (host: bots) */
  local: boolean;
}

export interface PackEvents {
  caught: { id: string; wolf: number }[];
  dodged: { id: string; wolf: number }[];
  charged: { id: string; wolf: number }[];
}

const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** time until a runner at speed `sp` can meet a target at (px, pz) moving with (vx, vz) (capped lead) */
function intercept(px: number, pz: number, vx: number, vz: number, sp: number): number {
  const a = vx * vx + vz * vz - sp * sp;
  const b = 2 * (px * vx + pz * vz);
  const c = px * px + pz * pz;
  let t = 0.6;
  if (Math.abs(a) < 1e-6) t = b < 0 ? -c / b : 0.6;
  else {
    const disc = b * b - 4 * a * c;
    if (disc >= 0) {
      const r = Math.sqrt(disc);
      const t1 = (-b - r) / (2 * a), t2 = (-b + r) / (2 * a);
      const best = Math.min(t1 > 0 ? t1 : Infinity, t2 > 0 ? t2 : Infinity);
      if (isFinite(best)) t = best;
    }
  }
  return Math.max(0, Math.min(1.6, t));
}

/** spots for the wolves: spread evenly between start and finish, alternating sides just beyond the piste edge */
export function wolfSpots(route: Route, hf: Heightfield, count: number, seed: number, startS: number, finishS: number) {
  const rnd = mulberry32(seed);
  const a = startS + PACK.startGap;
  const b = Math.max(a + 50, finishS - PACK.finishGap);
  count = Math.max(1, Math.min(count, Math.floor((b - a) / PACK.minSpacing)));
  const gap = (b - a) / count;
  const out: { x: number; z: number; yaw: number; s: number }[] = [];
  let side = rnd() < 0.5 ? -1 : 1;
  for (let i = 0; i < count; i++) {
    const s = a + gap * (i + 0.5) + (rnd() - 0.5) * gap * 0.5;
    if (rnd() < 0.7) side = -side;
    const p = route.pointAt(s);
    const [rx, rz] = route.rightAt(p.idx);
    const half = route.widthAt(s).width / 2;
    // just beyond the piste edge, but never hugging a narrow run nor miles off a wide one
    let off = side * Math.min(24, Math.max(16 + rnd() * 4, half + 2 + rnd() * 7));
    let x = p.x + rx * off, z = p.z + rz * off;
    if (!hf.inside(x, z, 80)) {
      off = -off;
      x = p.x + rx * off;
      z = p.z + rz * off;
    }
    // facing the piste
    out.push({ x, z, yaw: Math.atan2(p.x - x, p.z - z), s });
  }
  return out;
}

/** the host's wolves */
export class PackSim {
  readonly wolves: Wolf[];

  constructor(spots: { x: number; z: number; yaw: number }[]) {
    this.wolves = spots.map((p) => ({ hx: p.x, hz: p.z, hyaw: p.yaw, x: p.x, z: p.z, yaw: p.yaw, speed: 0, mood: 0, target: '', t: 0, rearm: 0 }));
  }

  step(dt: number, skiers: PackSkier[]): PackEvents {
    const ev: PackEvents = { caught: [], dodged: [], charged: [] };
    this.wolves.forEach((w, i) => {
      w.t += dt;
      w.rearm = Math.max(0, w.rearm - dt);
      let wantYaw = w.yaw;
      let wantSpeed = 0;
      let turn = 5;
      if (w.mood === 0) {
        // waiting: who comes close?
        if (w.rearm <= 0) {
          let best: PackSkier | null = null;
          let bd = Infinity;
          for (const k of skiers) {
            if (k.out || k.immune) continue;
            const d = Math.hypot(k.x - w.x, k.z - w.z);
            // only skiers still coming this way: once you're past a wolf, you've got away from it
            if ((w.x - k.x) * k.vx + (w.z - k.z) * k.vz < 0) continue;
            if (d < PACK.chargeR + Math.hypot(k.vx, k.vz) * PACK.chargePerSpeed && d < bd) {
              bd = d;
              best = k;
            }
          }
          if (best) {
            w.mood = 1;
            w.t = 0;
            w.target = best.id;
            ev.charged.push({ id: best.id, wolf: i });
          }
        }
        wantYaw = w.hyaw;
      } else if (w.mood === 1) {
        const k = skiers.find((s) => s.id === w.target);
        if (!k || k.out) {
          w.mood = 3;
          w.t = 0;
        } else {
          const dx = k.x - w.x, dz = k.z - w.z;
          const d = Math.hypot(dx, dz);
          // run to where the skier will be when we get there
          wantSpeed = w.t < 1.1 ? PACK.lunge : PACK.run;
          const lead = intercept(dx, dz, k.vx, k.vz, Math.max(w.speed, wantSpeed * 0.8));
          wantYaw = Math.atan2(dx + k.vx * lead, dz + k.vz * lead);
          turn = 6;
          // a player on another computer decides their own catch: give them the first say
          if (d < (k.local ? PACK.catchR : PACK.catchR * 0.5)) {
            if (k.h < PACK.hopH && !k.immune) {
              if (k.local) ev.caught.push({ id: k.id, wolf: i });
            } else if (k.h >= PACK.hopH) ev.dodged.push({ id: k.id, wolf: i });
            // either way the wolf has lunged: it stumbles (a catch takes the skier out of the game)
            w.mood = 2;
            w.t = 0;
          } else if (w.t > PACK.giveUp || d > 75) {
            w.mood = 3;
            w.t = 0;
          }
        }
      } else if (w.mood === 2) {
        wantSpeed = 0;
        turn = 1;
        if (w.t > PACK.stun) {
          w.mood = 3;
          w.t = 0;
        }
      } else {
        const dx = w.hx - w.x, dz = w.hz - w.z;
        const d = Math.hypot(dx, dz);
        wantYaw = Math.atan2(dx, dz);
        wantSpeed = Math.min(PACK.homeSpeed, d * 1.5);
        if (d < 1.5) {
          w.mood = 0;
          w.t = 0;
          w.rearm = PACK.rearm;
          w.target = '';
        }
      }
      w.yaw += Math.max(-turn * dt, Math.min(turn * dt, wrap(wantYaw - w.yaw)));
      const acc = w.mood === 2 ? 30 : 16;
      w.speed += Math.max(-acc * dt, Math.min(acc * dt, wantSpeed - w.speed));
      w.x += Math.sin(w.yaw) * w.speed * dt;
      w.z += Math.cos(w.yaw) * w.speed * dt;
    });
    return ev;
  }

  /** a skier was caught (on its own computer): the wolf that was after it goes home */
  release(id: string) {
    for (const w of this.wolves) {
      if (w.target === id && w.mood === 1) {
        w.mood = 2;
        w.t = 0;
      }
    }
  }

  /** network: every wolf that isn't sitting at its spot (index, x, z, yaw, speed, mood, target slot) */
  encode(order: string[]): number[] {
    const d: number[] = [];
    this.wolves.forEach((w, i) => {
      if (w.mood === 0 && w.speed < 0.05) return;
      d.push(i, Math.round(w.x * 10) / 10, Math.round(w.z * 10) / 10, Math.round(w.yaw * 100) / 100, Math.round(w.speed * 10) / 10, w.mood, order.indexOf(w.target));
    });
    return d;
  }
}

/** guests: wolves from the host's messages, moved on by their speed between messages */
export function decodePack(d: number[], wolves: Wolf[], order: string[]) {
  const seen = new Set<number>();
  for (let k = 0; k + 6 < d.length; k += 7) {
    const w = wolves[d[k]];
    if (!w) continue;
    seen.add(d[k]);
    w.x = d[k + 1];
    w.z = d[k + 2];
    w.yaw = d[k + 3];
    w.speed = d[k + 4];
    w.mood = d[k + 5] as WolfMood;
    w.target = order[d[k + 6]] ?? '';
  }
  wolves.forEach((w, i) => {
    if (seen.has(i)) return;
    w.x = w.hx;
    w.z = w.hz;
    w.yaw = w.hyaw;
    w.speed = 0;
    w.mood = 0;
    w.target = '';
  });
}

/** guests between messages: keep the wolves moving */
export function coastPack(wolves: Wolf[], dt: number) {
  for (const w of wolves) {
    if (w.speed <= 0) continue;
    w.x += Math.sin(w.yaw) * w.speed * dt;
    w.z += Math.cos(w.yaw) * w.speed * dt;
  }
}

/** is a skier (on this computer) caught? returns the wolf index, -1 = safe, -2 = jumped one */
export function catchCheck(wolves: Wolf[], x: number, z: number, h: number): number {
  let jumped = -1;
  for (let i = 0; i < wolves.length; i++) {
    const w = wolves[i];
    if (w.mood !== 1) continue;
    const d = Math.hypot(w.x - x, w.z - z);
    if (d >= PACK.catchR) continue;
    if (h < PACK.hopH) return i;
    jumped = -2;
  }
  return jumped;
}

const MOOD: Record<WolfMood, Mood> = { 0: 'greet', 1: 'chase', 2: 'leave', 3: 'approach' };

/** the wolves on screen (only the ones near the camera are drawn) */
export class PackView {
  readonly group = new THREE.Group();
  private animals: Animal[] = [];
  private shown: { x: number; z: number; yaw: number }[];

  constructor(count: number, private hf: Heightfield) {
    this.shown = [];
    // grey timber wolves (a few darker, a few sandier) so they show up against the snow
    const coats = [
      { fur: 0x6f6c68, shade: 0x4a4744 }, { fur: 0x5b5d61, shade: 0x3a3c40 },
      { fur: 0x857a6c, shade: 0x5c5248 }, { fur: 0x3f4044, shade: 0x2a2b2e },
    ];
    for (let i = 0; i < count; i++) {
      const a = new Animal('wolf', { ...coats[i % coats.length], size: 1.15 });
      a.friendly = false;
      this.animals.push(a);
      this.group.add(a.root);
      this.shown.push({ x: 0, z: 0, yaw: 0 });
    }
  }

  update(dt: number, wolves: Wolf[], cam: THREE.Vector3) {
    const k = Math.min(1, dt * 12);
    wolves.forEach((w, i) => {
      const a = this.animals[i];
      const s = this.shown[i];
      if (!a) return;
      const far = (w.x - cam.x) ** 2 + (w.z - cam.z) ** 2 > 230 * 230;
      // smooth out the 15 Hz updates (a jump of many metres is a reset: snap)
      if (Math.hypot(w.x - s.x, w.z - s.z) > 8) {
        s.x = w.x;
        s.z = w.z;
        s.yaw = w.yaw;
      } else {
        s.x += (w.x - s.x) * k;
        s.z += (w.z - s.z) * k;
        s.yaw += wrap(w.yaw - s.yaw) * k;
      }
      a.root.visible = !far;
      if (far) return;
      a.mood = MOOD[w.mood];
      a.pos.set(s.x, 0, s.z);
      a.yaw = s.yaw;
      a.speed = w.speed;
      a.update(dt, this.hf);
    });
  }

  dispose() {
    this.group.removeFromParent();
    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material as THREE.Material | undefined;
      mat?.dispose?.();
    });
  }
}
