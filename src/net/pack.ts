// Wolf Pack (team mode): ~50 wolves roam the run and its edges like real animals, and charge skiers that come close.
// While a wolf just roams, its path is worked out from the shared round clock, so every computer sees the same wolf
// without sending anything. The host runs the charges and sends out only the wolves that are busy; every computer
// decides its own skier's catch from those positions. Jumping over a wolf (skis high enough off the snow) means it misses.
import * as THREE from 'three';
import { Animal, type Mood } from '../world/wildlife';
import type { Route } from '../world/routes';
import type { Heightfield } from '../world/heightfield';
import { mulberry32 } from '../core/noise';

export const PACK = {
  /** a wolf charges skiers closer than this (m), plus a bit more for fast skiers (per m/s) */
  chargeR: 24,
  chargePerSpeed: 0.35,
  /** a wolf crouches this long before it lunges (s): your moment to see it coming */
  crouch: 0.35,
  /** how fast a charging wolf can turn (rad/s) */
  chargeTurn: 4,
  /** never closer together than this along the run (m) */
  minSpacing: 14,
  /** how far either side of the piste edge they roam (m) */
  roamOut: 14,
  /** caught when a charging wolf gets this close (horizontal, m) … */
  catchR: 1.5,
  /** … or when you ski right into a roaming one */
  touchR: 1.1,
  /** … and the skis are lower than this above the snow (m): higher = you jumped it */
  hopH: 0.3,
  /** sprint speed for the first second of a charge, then running speed (m/s) */
  lunge: 17,
  run: 14.5,
  giveUp: 6.5,
  stun: 1.6,
  rearm: 2.5,
  homeSpeed: 6,
  /** first and last wolf distance from the start / finish (m) */
  startGap: 120,
  finishGap: 30,
} as const;

/** 0 waiting at its spot, 1 charging, 2 stumbling after a miss, 3 trotting back */
export type WolfMood = 0 | 1 | 2 | 3;

export interface Wolf {
  /** centre of its roaming loop, and the loop: half-axes, turn of the loop, pace, pauses, phases */
  hx: number;
  hz: number;
  ra: number;
  rb: number;
  rphi: number;
  rom: number;
  rnu: number;
  rp: number;
  rq: number;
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

export interface WolfSpot {
  x: number;
  z: number;
  s: number;
  ra: number;
  rb: number;
  rphi: number;
  rom: number;
  rnu: number;
  rp: number;
  rq: number;
}

/** where the wolves roam: spread evenly between start and finish, on the piste and either side of it */
export function wolfSpots(route: Route, hf: Heightfield, count: number, seed: number, startS: number, finishS: number): WolfSpot[] {
  const rnd = mulberry32(seed);
  const a = startS + PACK.startGap;
  const b = Math.max(a + 50, finishS - PACK.finishGap);
  count = Math.max(1, Math.min(count, Math.floor((b - a) / PACK.minSpacing)));
  const gap = (b - a) / count;
  const out: WolfSpot[] = [];
  for (let i = 0; i < count; i++) {
    const s = a + gap * (i + 0.5) + (rnd() - 0.5) * gap * 0.6;
    const p = route.pointAt(s);
    const [rx, rz] = route.rightAt(p.idx);
    const half = route.widthAt(s).width / 2;
    // along the piste edges and a bit into the trees, a few out in the middle: there's always a way through
    const mid = rnd() < 0.15;
    let off = (rnd() < 0.5 ? -1 : 1) * (mid ? rnd() * half * 0.45 : half * 0.45 + rnd() * (half * 0.55 + PACK.roamOut));
    let x = p.x + rx * off, z = p.z + rz * off;
    if (!hf.inside(x, z, 80)) {
      off = -off;
      x = p.x + rx * off;
      z = p.z + rz * off;
    }
    const big = 4 + rnd() * 6;
    out.push({
      x, z, s,
      // the loop runs mostly up and down the hill
      ra: big, rb: big * (0.35 + rnd() * 0.4), rphi: Math.atan2(p.tz, p.tx) + (rnd() - 0.5) * 0.7,
      // roughly 1 m/s on average, faster in between stops to sniff around
      rom: (0.75 + rnd() * 0.5) / big * (rnd() < 0.5 ? -1 : 1), rnu: 0.45 + rnd() * 0.5,
      rp: rnd() * Math.PI * 2, rq: rnd() * Math.PI * 2,
    });
  }
  return out;
}

/** a roaming wolf at round time t: walks its loop, stops now and then (same answer on every computer) */
export function roamAt(w: Wolf, t: number): { x: number; z: number; yaw: number; speed: number } {
  const ph = w.rnu * t + w.rq;
  const th = w.rp + w.rom * t - (w.rom / w.rnu) * Math.sin(ph);
  const dth = w.rom * (1 - Math.cos(ph));
  const c = Math.cos(th), sn = Math.sin(th);
  const cp = Math.cos(w.rphi), sp = Math.sin(w.rphi);
  const ex = w.ra * c, ez = w.rb * sn;
  // heading along the loop, in the direction it walks
  const dir = w.rom >= 0 ? 1 : -1;
  const tx = -w.ra * sn * dir, tz = w.rb * c * dir;
  return {
    x: w.hx + ex * cp - ez * sp,
    z: w.hz + ex * sp + ez * cp,
    yaw: Math.atan2(tx * cp - tz * sp, tx * sp + tz * cp),
    speed: Math.abs(dth) * Math.hypot(tx, tz),
  };
}

/** the host's wolves */
export class PackSim {
  readonly wolves: Wolf[];

  constructor(spots: WolfSpot[]) {
    this.wolves = makeWolves(spots);
  }

  /** t = round time (s) */
  step(dt: number, skiers: PackSkier[], t: number): PackEvents {
    const ev: PackEvents = { caught: [], dodged: [], charged: [] };
    this.wolves.forEach((w, i) => {
      w.t += dt;
      w.rearm = Math.max(0, w.rearm - dt);
      let wantYaw = w.yaw;
      let wantSpeed = 0;
      let turn = 5;
      if (w.mood === 0) {
        // roaming: on its loop (nothing to move here), and who comes close?
        const r = roamAt(w, t);
        w.x = r.x;
        w.z = r.z;
        w.yaw = r.yaw;
        w.speed = r.speed;
        // skiing right into a wolf gets you caught, whatever it was doing
        for (const k of skiers) {
          if (!k.local || k.out || k.immune || k.h >= PACK.hopH) continue;
          if (Math.hypot(k.x - w.x, k.z - w.z) < PACK.touchR) {
            ev.caught.push({ id: k.id, wolf: i });
            w.mood = 2;
            w.t = 0;
            w.speed = 0;
            return;
          }
        }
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
        if (w.mood === 0) return;
      } else if (w.mood === 1) {
        const k = skiers.find((s) => s.id === w.target);
        if (!k || k.out) {
          w.mood = 3;
          w.t = 0;
        } else {
          const dx = k.x - w.x, dz = k.z - w.z;
          const d = Math.hypot(dx, dz);
          // crouch, then run to where the skier will be when we get there
          const crouching = w.t < PACK.crouch;
          wantSpeed = crouching ? 0 : w.t < PACK.crouch + 1.1 ? PACK.lunge : PACK.run;
          const lead = intercept(dx, dz, k.vx, k.vz, Math.max(w.speed, PACK.lunge * 0.8));
          wantYaw = Math.atan2(dx + k.vx * lead, dz + k.vz * lead);
          turn = crouching ? 8 : PACK.chargeTurn;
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
        // trot back to where its loop has got to by now, then carry on roaming
        const r = roamAt(w, t);
        const dx = r.x - w.x, dz = r.z - w.z;
        const d = Math.hypot(dx, dz);
        wantYaw = Math.atan2(dx, dz);
        wantSpeed = Math.min(PACK.homeSpeed, 1 + d * 1.5);
        if (d < 1.2) {
          w.mood = 0;
          w.t = 0;
          w.rearm = PACK.rearm;
          w.target = '';
          w.x = r.x;
          w.z = r.z;
          w.yaw = r.yaw;
          w.speed = r.speed;
          return;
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

  /** network: every wolf that isn't just roaming (index, x, z, yaw, speed, mood, target slot) */
  encode(order: string[]): number[] {
    const d: number[] = [];
    this.wolves.forEach((w, i) => {
      if (w.mood === 0) return;
      d.push(i, Math.round(w.x * 10) / 10, Math.round(w.z * 10) / 10, Math.round(w.yaw * 100) / 100, Math.round(w.speed * 10) / 10, w.mood, order.indexOf(w.target));
    });
    return d;
  }
}

export function makeWolves(spots: WolfSpot[]): Wolf[] {
  return spots.map((p) => ({
    hx: p.x, hz: p.z, ra: p.ra, rb: p.rb, rphi: p.rphi, rom: p.rom, rnu: p.rnu, rp: p.rp, rq: p.rq,
    x: p.x, z: p.z, yaw: 0, speed: 0, mood: 0 as WolfMood, target: '', t: 0, rearm: 0,
  }));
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
    // not in the message: back to roaming
    w.mood = 0;
    w.target = '';
  });
}

/** guests between messages: roaming wolves walk their loops, busy ones keep going */
export function coastPack(wolves: Wolf[], dt: number, t: number) {
  for (const w of wolves) {
    if (w.mood === 0) {
      const r = roamAt(w, t);
      w.x = r.x;
      w.z = r.z;
      w.yaw = r.yaw;
      w.speed = r.speed;
      continue;
    }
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
    if (w.mood !== 1 && w.mood !== 0) continue;
    const d = Math.hypot(w.x - x, w.z - z);
    if (d >= (w.mood === 1 ? PACK.catchR : PACK.touchR)) continue;
    if (h < PACK.hopH) return i;
    jumped = -2;
  }
  return jumped;
}

const MOOD: Record<WolfMood, Mood> = { 0: 'approach', 1: 'chase', 2: 'leave', 3: 'approach' };

/** the wolves on screen (only the ones near the camera are drawn) */
export class PackView {
  readonly group = new THREE.Group();
  private animals: Animal[] = [];
  private shown: { x: number; z: number; yaw: number }[];

  constructor(count: number, private hf: Heightfield) {
    this.shown = [];
    // the same wolf you meet in the woods
    for (let i = 0; i < count; i++) {
      const a = new Animal('wolf');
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
      const far = (w.x - cam.x) ** 2 + (w.z - cam.z) ** 2 > 320 * 320;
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
      // a roaming wolf sits down when it stops
      a.mood = w.mood === 0 && w.speed < 0.3 ? 'greet' : MOOD[w.mood];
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
