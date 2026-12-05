// Computer players for online rooms. The host runs them with the same SkierBody physics, timing and jump judge
// as real players and sends them out like any other player, so everybody sees (and can bump into) the same bots.
// Four levels: green (easy), yellow (a normal player), red (hard) and black (the boss: very fast, still beatable).
import { SkierBody, BOOST_MAX_SPEED, type PhysicsEnv, type SkierInput, type CollisionResult } from '../skier/physics';
import { RunTimer, type CourseTiming } from '../modes/timing';
import type { Route } from '../world/routes';
import type { Heightfield } from '../world/heightfield';
import type { ObstacleHash, Obstacle } from '../world/trees';
import { DEFAULT_POSE, type Pose } from '../skier/model';
import { judged, jumpStars, trickPoints } from '../modes/judge';
import { mulberry32 } from '../core/noise';
import { PARK_SECONDS, type BotTier, type MpKind, type MpEvent, type PlayerResult } from './room';
import { FLAG } from './remote';

export const BOT_STEP = 1 / 120;

export interface BotSkill {
  /** cornering nerve: allowed v² × curvature (m/s²) */
  corner: number;
  /** top speed (m/s) */
  cap: number;
  /** share of the straights spent in a tuck */
  tuck: number;
  /** seconds between E bursts on a straight (0 = never) */
  burstEvery: number;
  /** how much the line wanders (m) */
  wander: number;
  /** reaction time (s) */
  lag: number;
  /** wolf jump timing error (s), and the chance of not seeing a wolf coming */
  hopErr: number;
  hopMiss: number;
  /** Snow Park: 0 grabs only, 1 spins, 2 flips and spins */
  tricks: number;
  /** trick execution error (fraction of a rotation) */
  sloppy: number;
}

export const BOT_SKILL: Record<BotTier, BotSkill> = {
  easy: { corner: 4.0, cap: 17, tuck: 0.6, burstEvery: 0, wander: 3.2, lag: 0.3, hopErr: 0.35, hopMiss: 0.45, tricks: 0, sloppy: 0.3 },
  normal: { corner: 5.4, cap: 24, tuck: 0.5, burstEvery: 4.5, wander: 1.8, lag: 0.18, hopErr: 0.2, hopMiss: 0.22, tricks: 1, sloppy: 0.14 },
  hard: { corner: 6.6, cap: 36, tuck: 0.8, burstEvery: 1.9, wander: 1.0, lag: 0.1, hopErr: 0.1, hopMiss: 0.08, tricks: 1, sloppy: 0.06 },
  boss: { corner: 7.6, cap: BOOST_MAX_SPEED, tuck: 0.97, burstEvery: 0.8, wander: 0.4, lag: 0.05, hopErr: 0.05, hopMiss: 0.02, tricks: 2, sloppy: 0.02 },
};

/** Wolf Pack: the speed each level is willing to ski at (m/s) */
const PACK_SPEED: Record<BotTier, number> = { easy: 17, normal: 22, hard: 26, boss: 28 };

/** start grid: rows of 4, second row 6 m back */
export function gridSlot(slot: number, n: number): { lateral: number; back: number } {
  const row = Math.floor(slot / 4);
  const inRow = Math.min(4, n - row * 4);
  const col = slot % 4;
  return { lateral: (col - (inRow - 1) / 2) * 3.6, back: row * 6 };
}

export interface BotOthers {
  id: string;
  x: number;
  z: number;
  vx: number;
  vz: number;
  out: boolean;
}

export interface BotWolf {
  /** which wolf (stable index) */
  i: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  /** charging this bot */
  mine: boolean;
}

export interface BotContext {
  /** seconds since the runners' GO */
  raceTime: number;
  others: BotOthers[];
  /** Wolf Tag: where the wolf is (for runners) */
  wolf?: BotOthers | null;
  /** Wolf Pack: charging wolves */
  wolves?: BotWolf[];
  /** Wolf Pack: roaming wolves nearby (steer round them) */
  roamers?: { x: number; z: number }[];
}

export interface BotOpts {
  id: string;
  tier: BotTier;
  kind: MpKind;
  route: Route;
  hf: Heightfield;
  hash: ObstacleHash | null;
  /** grid position */
  slot: number;
  players: number;
  startS: number;
  timing: CourseTiming | null;
  boosts: number;
  isWolf: boolean;
  seed: number;
  /** Wolf Pack: round length (s) */
  packSeconds?: number;
  /** online laps: the chairlift seat path from the bottom back to the start (f 0..1 → position, returns yaw) */
  liftPath?: ((f: number, out: { x: number; y: number; z: number }) => number) | null;
  /** seconds a ride up takes */
  liftSeconds?: number;
}

/** Snow Park: entry speed into the kickers, by level */
const PARK_SPEED: Record<BotTier, number> = { easy: 13.5, normal: 15.5, hard: 17, boss: 18.5 };
/** Snow Park: how often each level goes for a flip / a spin / a grab, and the biggest spin it tries */
const PARK_TRICKS: Record<BotTier, { flip: number; spin: number; grab: number; maxTurns: number }> = {
  easy: { flip: 0, spin: 0.5, grab: 0.6, maxTurns: 0.5 },
  normal: { flip: 0.15, spin: 0.85, grab: 0.8, maxTurns: 1 },
  hard: { flip: 0.55, spin: 0.95, grab: 0.9, maxTurns: 1.5 },
  boss: { flip: 0.9, spin: 1, grab: 1, maxTurns: 2 },
};

const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

interface AirPlan {
  t0: number;
  flipDir: number;
  flipDur: number;
  spinDir: number;
  spinDur: number;
  grabFrom: number;
  grabTo: number;
  /** a real (auto-rotating) flip, started at t0 */
  autoFlip: boolean;
  flipped: boolean;
}

export class BotDriver {
  readonly id: string;
  readonly tier: BotTier;
  readonly skill: BotSkill;
  readonly body = new SkierBody();
  readonly pose: Pose = { ...DEFAULT_POSE };
  readonly env: PhysicsEnv;
  readonly route: Route;
  readonly kind: MpKind;
  isWolf: boolean;
  /** route progress (m) and lateral offset */
  s = 0;
  d = 0;
  went = false;
  done = false;
  finished = false;
  caught = false;
  score = 0;
  topSpeed = 0;
  stars = 0;
  clock = 0;
  immuneUntil = 0;
  /** things for the host to send out */
  events: MpEvent[] = [];
  private hint = -1;
  private input: SkierInput = { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false };
  private queue: { at: number; inp: SkierInput }[] = [];
  private think = 0;
  private timer: RunTimer | null;
  private rnd: () => number;
  private lane: number;
  private startLane: number;
  private wanderPhase: number;
  private avoid = 0;
  private burstCool = 1;
  private boostsLeft: number;
  private boostsAll: number;
  private stuck = 0;
  private crashHandled = false;
  private air: AirPlan | null = null;
  private hopPress = -1;
  private hopRelease = -1;
  /** wolves we've seen charging: our timing error for each (NaN = didn't notice it) */
  private hopLook = new Map<number, number>();
  private airSmooth = 0;
  private pushPhase = 0;
  private pushTap = 0;
  private buf: Obstacle[] = [];
  private startS: number;
  private timing: CourseTiming | null;
  private packSeconds: number;
  private liftPath: BotOpts['liftPath'];
  private liftSeconds: number;
  /** seconds on the chairlift so far (-1: not riding) */
  private rideT = -1;
  private seatPos = { x: 0, y: 0, z: 0 };
  get riding() {
    return this.rideT >= 0;
  }
  /** Wolf Pack: metres skied in the laps already done */
  private laps = 0;

  constructor(o: BotOpts) {
    this.id = o.id;
    this.tier = o.tier;
    this.skill = BOT_SKILL[o.tier];
    this.route = o.route;
    this.kind = o.kind;
    this.isWolf = o.isWolf;
    this.rnd = mulberry32(o.seed);
    this.boostsLeft = o.isWolf ? -1 : o.boosts;
    this.boostsAll = o.boosts;
    this.timer = o.timing ? new RunTimer(o.timing) : null;
    this.timing = o.timing;
    this.startS = o.startS;
    this.packSeconds = o.packSeconds ?? 180;
    this.liftPath = o.liftPath ?? null;
    this.liftSeconds = o.liftSeconds ?? 26;
    const g = gridSlot(o.slot, o.players);
    this.startLane = g.lateral;
    this.lane = (this.rnd() - 0.5) * 3;
    this.wanderPhase = this.rnd() * 100;
    const hf = o.hf;
    const hash = o.hash;
    this.env = {
      height: (x, z) => hf.height(x, z),
      normal: (x, z, out) => hf.normal(x, z, out),
      surface: (x, z) => hf.surfaceAt(x, z),
      collide: (x, z) => this.collide(hf, hash, x, z),
    };
    const at = Math.max(2, o.startS - g.back - (o.isWolf ? 9 : 0));
    const p = o.route.pointAt(at);
    const yaw = Math.atan2(p.tx, p.tz);
    this.body.place(p.x - p.tz * g.lateral, p.z + p.tx * g.lateral, yaw, this.env, 0);
    this.project(true);
  }

  /** trees, rocks and the world edge (gates and nets are left out: bots stay on the piste) */
  private collide(hf: Heightfield, hash: ObstacleHash | null, x: number, z: number): CollisionResult | null {
    const m = 60;
    if (!hf.inside(x, z, m)) {
      const cx = clamp(x, hf.x0 + m, hf.x1 - m);
      const cz = clamp(z, hf.z0 + m, hf.z1 - m);
      const dx = cx - x, dz = cz - z;
      const l = Math.hypot(dx, dz) || 1;
      return { nx: dx / l, nz: dz / l, depth: l, hard: false, kind: 'bounds' };
    }
    if (!hash) return null;
    for (const o of hash.query(x, z, 7, this.buf)) {
      if (o.kind === 'gate') continue;
      const dx = x - o.x, dz = z - o.z;
      const d = Math.hypot(dx, dz);
      const r = o.r + 0.35;
      if (d >= r) continue;
      const clear = this.body.pos.y - hf.height(x, z);
      if (o.kind === 'rock' && clear > o.r * 0.9) continue;
      if (o.kind === 'tree' && clear > 14) continue;
      const l = d || 1;
      return { nx: dx / l, nz: dz / l, depth: r - d, hard: true, kind: o.kind };
    }
    return null;
  }

  get immune() {
    return this.clock < this.immuneUntil || !this.went;
  }

  get out() {
    return this.caught;
  }

  /** Team Wolf Tag: roles change with every tag (wolves get unlimited E bursts) */
  setWolf(v: boolean) {
    if (v === this.isWolf) return;
    this.isWolf = v;
    this.boostsLeft = v ? -1 : this.boostsAll;
  }

  /** chasing someone (Wolf Tag wolf, or a Team Wolf Tag wolf) */
  private get hunting() {
    return this.isWolf && (this.kind === 'tag' || this.kind === 'teamtag');
  }

  /** metres skied down the run (Wolf Pack: all laps) */
  get dist() {
    return this.laps + Math.max(0, this.s - this.startS);
  }

  /** skis above the snow */
  height() {
    return this.body.pos.y - this.env.height(this.body.pos.x, this.body.pos.z);
  }

  private project(reset = false) {
    const r = this.route;
    const p = r.project(this.body.pos.x, this.body.pos.z, reset ? -1 : this.hint, 40);
    this.hint = p.idx;
    this.s = p.s;
    this.d = p.d;
    return p;
  }

  // ------------------------------------------------------------------ the racing line
  /** lateral target offset at route position s (m, + = right) */
  private lineOffset(s: number): number {
    const r = this.route;
    const half = r.widthAt(s).width / 2;
    let line: number;
    const gates = this.kind === 'race' || this.kind === 'tag' ? r.gates : [];
    if (gates.length && s > gates[0].s - 80 && s < gates[gates.length - 1].s + 40) {
      // through the gates
      let i = gates.findIndex((g) => g.s >= s);
      if (i < 0) i = gates.length - 1;
      const g1 = gates[i];
      const g0 = gates[Math.max(0, i - 1)];
      const u = g1.s === g0.s ? 1 : clamp((s - g0.s) / (g1.s - g0.s), 0, 1);
      line = g0.offset + (g1.offset - g0.offset) * u;
    } else {
      // inside of the coming turn
      const i = r.idxAt(s);
      let c = 0;
      for (let k = 0; k < 8; k++) c += r.curv[Math.min(r.n - 1, i + k * 2)];
      line = clamp((c / 8) * 300, -(half - 5), half - 5);
    }
    const wander = Math.sin(s * 0.011 + this.wanderPhase) * this.skill.wander;
    let off = line + this.lane + wander + this.avoid;
    // from the start slot onto the line over the first 80 m
    const u = clamp((this.s - this.startS) / 80, 0, 1);
    off = this.startLane * (1 - u) + off * u;
    return clamp(off, -(half - 2.5), half - 2.5);
  }

  /** fastest speed that still makes the coming turns */
  private safeSpeed(sp: number): number {
    const r = this.route;
    const icy = this.body.surface === 2 ? 0.75 : 1;
    const K = this.skill.corner * icy;
    let vmax = this.skill.cap;
    const horizon = Math.max(30, sp * 2.6);
    for (let a = 0; a <= horizon; a += 4) {
      const c = Math.max(Math.abs(r.curv[r.idxAt(this.s + a)]), 1e-4);
      const vc = Math.sqrt(K / c);
      const v = Math.sqrt(vc * vc + 2 * 5 * Math.max(0, a - 8));
      if (v < vmax) vmax = v;
    }
    // in the park the better riders carry more speed into the kickers (bigger air, more time for tricks)
    if (this.kind === 'park') vmax = Math.min(vmax, PARK_SPEED[this.tier]);
    // Wolf Pack is about getting down alive: nobody sensible flies into the wolves at full speed
    if (this.kind === 'pack') vmax = Math.min(vmax, PACK_SPEED[this.tier]);
    return vmax;
  }

  /** weaker skiers stand up now and then on the straights */
  private tuckDuty(): boolean {
    const f = this.skill.tuck;
    if (f >= 0.999) return true;
    // a slow cycle (~9 s) with this share of it in the tuck
    const ph = ((this.clock / 9 + this.wanderPhase) % 1 + 1) % 1;
    return ph < f;
  }

  // ------------------------------------------------------------------ decisions (30 Hz, delivered after the reaction time)
  private decide(ctx: BotContext) {
    const b = this.body;
    const r = this.route;
    const sp = Math.hypot(b.vel.x, b.vel.z);
    const inp: SkierInput = { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false };
    // the overtaking / dodging offset fades
    this.avoid *= 0.93;
    let tx: number, tz: number;
    let chasing = false;
    if (this.hunting) {
      // hunt the nearest runner that's still in
      let best: BotOthers | null = null;
      let bd = 140;
      for (const o of ctx.others) {
        if (o.out) continue;
        const d = Math.hypot(o.x - b.pos.x, o.z - b.pos.z);
        if (d < bd) {
          bd = d;
          best = o;
        }
      }
      if (best) {
        const lead = Math.min(0.8, bd / 30);
        tx = best.x + best.vx * lead;
        tz = best.z + best.vz * lead;
        chasing = true;
      }
    }
    if (!chasing) {
      // keep clear of slower skiers just ahead
      const fx = sp > 1 ? b.vel.x / sp : Math.sin(b.yaw), fz = sp > 1 ? b.vel.z / sp : Math.cos(b.yaw);
      const [rx, rz] = r.rightAt(r.idxAt(this.s));
      for (const o of ctx.others) {
        if (o.out) continue;
        const dx = o.x - b.pos.x, dz = o.z - b.pos.z;
        const along = dx * fx + dz * fz;
        const lat = dx * rx + dz * rz;
        const osp = o.vx * fx + o.vz * fz;
        if (along > 0 && along < 4 + sp * 0.4 && Math.abs(lat) < 2.4 && osp < sp + 1) this.avoid = lat >= 0 ? -3 : 3;
      }
      // Wolf Pack: steer round wolves standing in the way (the better the bot, the earlier it sees them)
      const look = 1 - this.skill.hopMiss;
      for (const w of ctx.roamers ?? []) {
        const dx = w.x - b.pos.x, dz = w.z - b.pos.z;
        const along = dx * fx + dz * fz;
        const lat = dx * rx + dz * rz;
        if (along > 0 && along < 5 + sp * 0.7 * look && Math.abs(lat) < 2.6) this.avoid = lat >= 0 ? -3.5 : 3.5;
      }
      // Wolf Tag runner: get away from the wolf sideways
      if (ctx.wolf && !ctx.wolf.out) {
        const dx = ctx.wolf.x - b.pos.x, dz = ctx.wolf.z - b.pos.z;
        const d = Math.hypot(dx, dz);
        if (d < 12) this.avoid = (dx * rx + dz * rz) >= 0 ? -4 : 4;
      }
      const L = 9 + sp * 0.55;
      const sa = Math.min(r.length - 1, this.s + L);
      const p = r.pointAt(sa);
      const [prx, prz] = r.rightAt(p.idx);
      const off = this.lineOffset(sa);
      tx = p.x + prx * off;
      tz = p.z + prz * off;
    }
    const want = Math.atan2(tx! - b.pos.x, tz! - b.pos.z);
    const heading = sp > 6 ? Math.atan2(b.vel.x, b.vel.z) : b.yaw;
    const err = wrap(want - b.yaw) * 0.6 + wrap(want - heading) * 0.4;
    inp.steer = clamp(-err * 2.8, -1, 1);
    // speed
    const vmax = chasing ? this.skill.cap : this.safeSpeed(sp);
    const straight = Math.abs(err) < 0.14;
    if (sp > vmax + 1.5) inp.brake = true;
    else if (sp < vmax * 0.93 && straight && (this.isWolf || sp < 15 || this.tuckDuty())) inp.tuck = true;
    // skate on the flats
    if (sp < 5 && b.grounded && !b.crashed) {
      inp.push = true;
      this.pushTap -= 1 / 30;
      if (this.pushTap <= 0) {
        b.pushImpulse = 1.6;
        this.pushTap = 0.55;
      }
    }
    return inp;
  }

  /** E bursts on straights, as often as the level allows */
  private bursts(ctx: BotContext) {
    const b = this.body;
    const every = this.isWolf ? Math.max(0.5, this.skill.burstEvery || 3) : this.skill.burstEvery;
    if (!every || this.boostsLeft === 0 || !b.grounded || b.crashed) return;
    this.burstCool -= 1 / 30;
    if (this.burstCool > 0) return;
    const sp = Math.hypot(b.vel.x, b.vel.z);
    const vmax = this.hunting ? this.skill.cap : this.safeSpeed(sp);
    // a limited supply is saved for the straights where it pays most
    const need = this.boostsLeft > 0 ? 8 : 3;
    if (sp > vmax - need || Math.abs(this.input.steer) > 0.35) return;
    if (this.kind === 'park') return;
    void ctx;
    if (b.burst()) {
      if (this.boostsLeft > 0) this.boostsLeft--;
      this.burstCool = every * (0.8 + this.rnd() * 0.4);
    }
  }

  /** Wolf Pack: hop over a wolf that's about to reach us */
  private hops(ctx: BotContext) {
    const b = this.body;
    if (!ctx.wolves) return;
    // forget wolves that stopped charging
    for (const k of this.hopLook.keys()) if (!ctx.wolves.some((w) => w.i === k)) this.hopLook.delete(k);
    if (!b.grounded || b.crashed || this.hopRelease > 0) return;
    for (const w of ctx.wolves) {
      // only the wolves coming for us; they turn as they run, so judge by distance and closing speed
      if (!w.mine) continue;
      const rx = w.x - b.pos.x, rz = w.z - b.pos.z;
      const d = Math.hypot(rx, rz) || 1;
      // a wolf behind us that we're outrunning is no threat
      const toward = (b.vel.x * rx + b.vel.z * rz) / d;
      // how fast the gap is closing along the line between us
      const closing = ((b.vel.x - w.vx) * rx + (b.vel.z - w.vz) * rz) / d;
      if (closing < 4 || (toward < 0 && closing < 8)) continue;
      const tca = d / closing;
      if (tca > 2.2) continue;
      // first sight of this wolf: do we notice it, and how good is our timing?
      if (!this.hopLook.has(w.i)) this.hopLook.set(w.i, this.rnd() < this.skill.hopMiss ? NaN : (this.rnd() * 2 - 1) * this.skill.hopErr);
      const err = this.hopLook.get(w.i)!;
      if (Number.isNaN(err)) continue;
      // crouch (0.4 s) and pop: the skis are well clear of the snow ~0.2–0.8 s after the pop
      // (0.65 s ahead worked best against charging wolves in simulation)
      if (tca > 0.65 + err) continue;
      this.hopPress = this.clock;
      this.hopRelease = this.clock + 0.4;
      const r = this.route;
      const [px, pz] = r.rightAt(r.idxAt(this.s));
      this.avoid = rx * px + rz * pz >= 0 ? -3.5 : 3.5;
      return;
    }
  }

  // ------------------------------------------------------------------ Snow Park tricks
  private planAir() {
    const b = this.body;
    // when do we land? (simple ballistic run against the terrain)
    let x = b.pos.x, y = b.pos.y, z = b.pos.z, vy = b.vel.y;
    let T = 0;
    for (; T < 4; T += 0.02) {
      vy -= 9.81 * 0.02;
      x += b.vel.x * 0.02;
      z += b.vel.z * 0.02;
      y += vy * 0.02;
      if (y <= this.env.height(x, z)) break;
    }
    const sk = this.skill;
    const plan: AirPlan = { t0: this.clock + sk.lag * 0.5, flipDir: 0, flipDur: 0, spinDir: 0, spinDur: 0, grabFrom: 0, grabTo: 0, autoFlip: false, flipped: false };
    const usable = T - sk.lag * 0.5 - 0.35;
    const jitter = () => 1 + (this.rnd() * 2 - 1) * sk.sloppy;
    const SPIN = (Math.PI * 2) / 5.2;
    const want = PARK_TRICKS[this.tier];
    // a real flip (front or back) when the air allows it: the auto-rotation is paced to the landing,
    // the bot only has to keep it balanced; the better the bot, the more often it goes for it
    if (usable > 0.75 && this.rnd() < want.flip) {
      plan.autoFlip = true;
      plan.flipDir = this.rnd() < 0.5 ? 1 : -1;
    }
    // spins: 720, 540 (switch), 360 or 180 (switch), whatever fits and the level allows
    if (usable > 0.45 && this.rnd() < want.spin) {
      const turns = [2, 1.5, 1, 0.5].find((n) => n <= want.maxTurns && SPIN * n < usable * (plan.autoFlip ? 0.8 : 0.95)) ?? 0;
      if (turns) {
        plan.spinDir = this.rnd() < 0.5 ? 1 : -1;
        plan.spinDur = SPIN * turns * jitter();
      }
    }
    if (usable > 0.5 && this.rnd() < want.grab) {
      plan.grabFrom = 0.15;
      plan.grabTo = Math.max(0.45, usable * 0.8);
    }
    this.air = plan;
  }

  private airInput(): SkierInput {
    const p = this.air!;
    const t = this.clock - p.t0;
    const on = (dur: number) => t >= 0 && t < dur;
    const b = this.body;
    // keep the flip balanced (a little PD controller; sloppier bots wobble more)
    let airBal = 0;
    if (b.flipActive) airBal = clamp(b.balance * 3 + b.balanceRate * 1.2 + (this.rnd() * 2 - 1) * this.skill.sloppy * 2, -1, 1);
    return {
      steer: on(p.spinDur) ? p.spinDir : 0,
      airSpin: on(p.spinDur) ? p.spinDir : 0,
      airBal,
      push: !p.autoFlip && p.flipDir > 0 && on(p.flipDur),
      brake: !p.autoFlip && p.flipDir < 0 && on(p.flipDur),
      tuck: t >= p.grabFrom && t < p.grabTo,
      jumpHeld: false,
    };
  }

  // ------------------------------------------------------------------ one physics step
  step(ctx: BotContext) {
    const b = this.body;
    const dt = BOT_STEP;
    if (this.done && this.kind !== 'park') {
      // finished or caught: coast to a stop
      if (!this.caught) b.step(dt, { steer: 0, push: false, brake: true, tuck: false, jumpHeld: false }, this.env);
      this.project();
      this.updatePose(dt);
      return;
    }
    const goAt = this.isWolf ? 1.5 : 0;
    if (!this.went) {
      if (ctx.raceTime < goAt) {
        this.updatePose(dt);
        return;
      }
      this.went = true;
      this.clock = ctx.raceTime;
      this.immuneUntil = this.clock + 1.2;
      this.timer?.start(0);
    }
    this.clock += dt;
    if (this.riding) {
      this.rideStep(dt, ctx);
      return;
    }
    // decisions
    this.think -= dt;
    if (this.think <= 0) {
      this.think += 1 / 30;
      this.queue.push({ at: this.clock + this.skill.lag, inp: this.decide(ctx) });
      this.bursts(ctx);
      this.hops(ctx);
    }
    while (this.queue.length && this.queue[0].at <= this.clock) this.input = this.queue.shift()!.inp;
    let inp = this.input;
    if (!b.grounded && this.air && this.kind === 'park') {
      const a = this.air;
      if (a.autoFlip && !a.flipped && this.clock >= a.t0) {
        a.flipped = true;
        b.startFlip(a.flipDir as 1 | -1, this.env);
      }
      inp = this.airInput();
    }
    else if (!b.grounded) inp = { ...inp, push: false, brake: false, tuck: false, jumpHeld: false };
    if (this.hopRelease > 0) {
      inp = { ...inp, jumpHeld: this.clock >= this.hopPress && this.clock < this.hopRelease, tuck: false };
      if (this.clock >= this.hopRelease) this.hopRelease = -1;
    }
    b.tricksAlways = this.kind === 'park';
    b.softCap = this.kind === 'park' ? Math.max(16, PARK_SPEED[this.tier]) : 0;
    const prevS = this.s, prevD = this.d;
    b.step(dt, inp, this.env);
    const p = this.project();
    this.topSpeed = Math.max(this.topSpeed, b.speed);
    // events from the body
    for (const e of b.events) {
      if (e.type === 'takeoff' && this.kind === 'park') this.planAir();
      if (e.type === 'land' && !e.wipeout && judged(e.jump)) {
        const st = jumpStars(e.jump);
        this.stars = Math.max(this.stars, st);
        if (this.kind === 'park') {
          this.score += trickPoints(e.jump, st);
          this.events.push({ e: 'score', score: this.score });
        }
      }
    }
    b.events.length = 0;
    if (b.grounded) this.air = null;
    // timing
    const tm = this.timer;
    if (tm && tm.started && !tm.finished && p.dist < 150 && Math.abs(this.s - prevS) < 30) {
      for (const ev of tm.update(prevS, this.s, prevD, this.d, this.clock - dt, this.clock)) {
        if (ev.type === 'split') this.events.push({ e: 'split', i: ev.index, time: ev.time });
        else if (ev.type === 'finish') {
          if ((this.kind === 'pack' || this.kind === 'teamtag') && this.timing) {
            // Wolf Pack runs on the clock: back to the top for another lap
            this.laps += Math.max(0, this.s - this.startS);
            if (this.liftPath) {
              this.rideT = 0;
              break;
            }
            this.placeAt(this.startS + 2, 8);
            this.timer = new RunTimer(this.timing);
            this.timer.start(this.clock);
            break;
          }
          this.finished = true;
          this.finish({ status: 'ok', time: ev.time, raw: ev.raw, penalty: ev.penalty, score: this.score });
        }
      }
    }
    if ((this.kind === 'pack' || this.kind === 'teamtag') && ctx.raceTime >= this.packSeconds && !this.done) {
      this.finish({ status: 'ok', time: this.packSeconds, raw: this.packSeconds, penalty: 0, score: 0 });
    }
    // park: back to the top at the bottom, and the clock
    if (this.kind === 'park') {
      if (this.s > this.route.length - 22 && !b.crashed && !this.riding) {
        if (this.liftPath) this.rideT = 0;
        else this.placeAt(8, 2);
      }
      if (ctx.raceTime >= PARK_SECONDS && !this.done) {
        this.finish({ status: 'ok', time: PARK_SECONDS, raw: PARK_SECONDS, penalty: 0, score: this.score });
      }
    }
    this.recover(p.dist);
    this.updatePose(dt);
  }

  /** on the chairlift back up: sit, enjoy the view, get off at the top */
  private rideStep(dt: number, ctx: BotContext) {
    const b = this.body;
    this.rideT += dt;
    const sp = this.seatPos;
    const yaw = this.liftPath!(this.rideT / this.liftSeconds, sp);
    b.vel.x = (sp.x - b.pos.x) / dt;
    b.vel.y = (sp.y - b.pos.y) / dt;
    b.vel.z = (sp.z - b.pos.z) / dt;
    if (Math.hypot(b.vel.x, b.vel.z) > 60) b.vel.x = b.vel.y = b.vel.z = 0; // the jump onto the next lift
    b.pos.x = sp.x;
    b.pos.y = sp.y;
    b.pos.z = sp.z;
    b.yaw = yaw;
    this.pose.seated = 1;
    const over = this.kind === 'park' ? ctx.raceTime >= PARK_SECONDS : ctx.raceTime >= this.packSeconds;
    if (over && !this.done) {
      const t = this.kind === 'park' ? PARK_SECONDS : this.packSeconds;
      this.finish({ status: 'ok', time: t, raw: t, penalty: 0, score: this.kind === 'park' ? this.score : 0 });
    }
    if (this.rideT >= this.liftSeconds) {
      this.rideT = -1;
      this.pose.seated = 0;
      if (this.kind === 'park') this.placeAt(8, 2);
      else {
        this.placeAt(this.startS + 2, 8);
        if (this.timing) {
          this.timer = new RunTimer(this.timing);
          this.timer.start(this.clock);
        }
      }
    }
  }

  /** get up after a wipeout, and never stay stuck or lost */
  private recover(dist: number) {
    const b = this.body;
    const r = this.route;
    if (b.crashed) {
      if (b.crashTime > 1.5 && (b.speed < 2.5 || b.crashTime > 4) && !this.crashHandled) {
        this.crashHandled = true;
        this.immuneUntil = Math.max(this.immuneUntil, this.clock + 2.5);
        if (Math.abs(this.d) > r.widthAt(this.s).width / 2 + 6) this.placeAt(this.s, 0);
        else {
          const q = r.pointAt(this.s);
          b.standUp(Math.atan2(q.tx, q.tz));
        }
        this.queue.length = 0;
      }
      return;
    }
    this.crashHandled = false;
    const lost = dist > r.widthAt(this.s).width / 2 + 25;
    if ((b.speed < 1.2 && b.gettingUp <= 0) || lost) this.stuck += BOT_STEP;
    else this.stuck = Math.max(0, this.stuck - BOT_STEP * 2);
    if (this.stuck > (lost ? 2 : 5)) {
      this.stuck = 0;
      this.placeAt(this.s + (lost ? 0 : 6), 0);
    }
  }

  private placeAt(s: number, speed: number) {
    const r = this.route;
    const p = r.pointAt(s);
    const yaw = Math.atan2(p.tx, p.tz);
    const [rx, rz] = r.rightAt(p.idx);
    const off = clamp(this.lane, -3, 3);
    this.body.place(p.x + rx * off, p.z + rz * off, yaw, this.env, speed);
    if (speed <= 0) this.body.standUp(yaw);
    this.immuneUntil = this.clock + 3;
    this.queue.length = 0;
    this.air = null;
    this.hopRelease = -1;
    this.project(true);
  }

  /** the host decided this bot was caught (Wolf Tag: by the wolf; Wolf Pack: by a wolf) */
  catchMe(by: string) {
    if (this.done) return;
    if (this.kind === 'pack') {
      // Wolf Pack: down it goes (a point for the other team), then up and on
      if (this.immune) return;
      this.body.crash('wolf');
      this.body.events.length = 0;
      this.events.push({ e: 'caught', by });
      this.immuneUntil = this.clock + 4.5;
      this.queue.length = 0;
      this.hopRelease = -1;
      return;
    }
    this.caught = true;
    this.body.crash('wolf');
    this.body.events.length = 0;
    this.events.push({ e: 'caught', by });
    this.finish({ status: 'caught', time: Infinity, raw: Infinity, penalty: 0, score: this.score });
  }

  /** knocked over by another skier (host-side contact) */
  knock() {
    this.body.crash('player');
    this.body.events.length = 0;
  }

  private finish(r: Omit<PlayerResult, 'topSpeed' | 'stars' | 'caught'>) {
    if (this.done) return;
    this.done = true;
    const res: PlayerResult = {
      ...r,
      time: isFinite(r.time) ? r.time : 1e9,
      raw: isFinite(r.raw) ? r.raw : 1e9,
      topSpeed: this.topSpeed, stars: this.stars, caught: 0, dist: this.dist,
    };
    this.events.push({ e: 'finish', r: res });
  }

  // ------------------------------------------------------------------ looks
  private updatePose(dt: number) {
    const b = this.body;
    const p = this.pose;
    this.airSmooth += ((b.grounded ? 0 : 1) - this.airSmooth) * Math.min(1, dt * 18);
    if (b.pushing > 0.1) this.pushPhase += dt * 14;
    p.crouch = 0.22 + b.tuckAmt * 0.78;
    p.lean = b.lean;
    p.edge = b.edgeDeg;
    p.plow = b.braking * (1 - b.hockey);
    p.hockey = b.hockey;
    p.push = b.pushing;
    p.pushPhase = this.pushPhase;
    p.air = this.airSmooth;
    p.airPitch = b.grounded ? 0 : b.airPitch;
    if (b.crashed && p.tumble === 0) {
      p.tumbleSide = this.rnd() < 0.5 ? -1 : 1;
      p.tumbleTurns = b.crashSpeed > 14 ? 1 : 0;
    }
    p.tumble = b.crashed ? 1 : 0;
    p.tumbleT = b.crashTime;
    p.getUp = Math.max(0, b.gettingUp / 0.9);
    p.compress = b.compress;
    p.flip = b.grounded ? 0 : b.flipAngle + (b.flipActive ? b.balance * 0.45 : 0);
    p.grab = b.grounded ? 0 : b.grabbing;
  }

  flags(): number {
    const b = this.body;
    let f = 0;
    if (b.crashed) f |= FLAG.crashed;
    if (b.grounded) f |= FLAG.grounded;
    if (this.immune) f |= FLAG.immune;
    if (this.finished) f |= FLAG.finished;
    if (b.boosting) f |= FLAG.boosting;
    if (this.caught) f |= FLAG.caught;
    if (b.tuckAmt > 0.6) f |= FLAG.tuck;
    if (this.riding) f = (f & ~FLAG.grounded) | FLAG.lift;
    return f;
  }
}
