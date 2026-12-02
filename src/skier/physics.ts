// Arcade-realistic skier physics on a heightfield. Pure math helpers are exported for unit tests.
import { SURF_GROOMED, SURF_ICE, SURF_POWDER, SURF_ROCK, SURF_SLUSH } from '../world/heightfield';

export const G = 9.81;
export const MASS = 80;
export const RHO = 1.0; // air density at ~2000 m
export const CDA_STAND = 0.7;
export const CDA_TUCK = 0.34;
export const PUSH_MAX_SPEED = 25 / 3.6;
/** speed burst: each tap pushes hard for a short moment; taps stack, no limit on how many */
export const BOOST_ACCEL = 16;
export const BOOST_BURST = 0.35;
export const BOOST_STACK_MAX = 1.4;
export const BOOST_MAX_SPEED = 180 / 3.6;

export interface V3 {
  x: number;
  y: number;
  z: number;
}

export interface SurfaceProps {
  friction: number;
  grip: number;
  /** linear sink drag (1/s) */
  sink: number;
  /** 0 soft .. 1 hard (for sound / spray) */
  hardness: number;
}

export const SURFACE_PROPS: Record<number, SurfaceProps> = {
  [SURF_POWDER]: { friction: 0.11, grip: 0.72, sink: 0.22, hardness: 0.1 },
  [SURF_GROOMED]: { friction: 0.055, grip: 1.0, sink: 0, hardness: 0.55 },
  [SURF_ICE]: { friction: 0.046, grip: 0.62, sink: 0, hardness: 1 },
  [SURF_ROCK]: { friction: 0.3, grip: 0.45, sink: 0, hardness: 1 },
  [SURF_SLUSH]: { friction: 0.085, grip: 0.86, sink: 0.05, hardness: 0.2 },
};

/** Gravity component in the slope plane. Returns acceleration vector (m/s^2). */
export function gravityAlongSlope(n: V3, g = G): V3 {
  // a = g_vec - (g_vec . n) n with g_vec = (0, -g, 0)
  const gn = -g * n.y;
  return { x: -gn * n.x, y: -g - gn * n.y, z: -gn * n.z };
}

/** Aerodynamic deceleration magnitude (m/s^2). */
export function dragDecel(speed: number, cda: number, rho = RHO, mass = MASS): number {
  return (0.5 * rho * cda * speed * speed) / mass;
}

/** Terminal speed on a slope of angle theta (rad) with friction mu and drag area cda. */
export function terminalSpeed(theta: number, mu: number, cda: number, rho = RHO, mass = MASS): number {
  const a = G * (Math.sin(theta) - mu * Math.cos(theta));
  if (a <= 0) return 0;
  return Math.sqrt((2 * mass * a) / (rho * cda));
}

/**
 * Edge grip: removes velocity perpendicular to the skis, up to gripAccel*dt.
 * A clean carve (velocity nearly along the skis) loses almost no speed; a skid (large angle) scrubs speed.
 * Returns new along / lateral components and the lateral accel actually applied.
 */
export function applyGrip(vAlong: number, vLat: number, gripAccel: number, dt: number) {
  const maxRemove = gripAccel * dt;
  const remove = Math.min(Math.abs(vLat), maxRemove);
  const newLat = vLat - Math.sign(vLat) * remove;
  return { vAlong, vLat: newLat, latAccel: remove / dt };
}

export interface SkierInput {
  /** -1 left .. +1 right (already shaped by hold time) */
  steer: number;
  push: boolean;
  brake: boolean;
  tuck: boolean;
  jumpHeld: boolean;
}

export interface CollisionResult {
  /** push-out normal in xz */
  nx: number;
  nz: number;
  /** penetration to resolve */
  depth: number;
  /** true for trees / rocks (crash at speed), false for nets (soft bounce) */
  hard: boolean;
}

export interface PhysicsEnv {
  height(x: number, z: number): number;
  normal(x: number, z: number, out: V3): V3;
  surface(x: number, z: number): number;
  /** optional obstacle query */
  collide?(x: number, z: number, px: number, pz: number): CollisionResult | null;
}

export type SkierEvent =
  | { type: 'land'; impact: number; airTime: number; hard: boolean }
  | { type: 'takeoff' }
  | { type: 'crash'; reason: 'landing' | 'tree' | 'rock' | 'wall' }
  | { type: 'bounce'; strength: number }
  | { type: 'getup' };

export class SkierBody {
  pos: V3 = { x: 0, y: 0, z: 0 };
  vel: V3 = { x: 0, y: 0, z: 0 };
  /** ski heading: direction (sin yaw, 0, cos yaw) */
  yaw = 0;
  grounded = true;
  airTime = 0;
  /** body pitch while airborne (rad, + = leaning back) relative to the trajectory */
  airPitch = 0;
  crashed = false;
  crashTime = 0;
  gettingUp = 0;
  /** smoothed visual / debug values */
  tuckAmt = 0;
  compress = 0;
  edgeDeg = 0;
  lean = 0;
  skid = 0;
  slopeDeg = 0;
  surface = SURF_GROOMED;
  grip = 1;
  braking = 0;
  hockey = 0;
  pushing = 0;
  speed = 0;
  /** seconds the current steer direction has been held */
  private steerHold = 0;
  private lastSteerSign = 0;
  steerShaped = 0;
  /** extra friction/grip modifiers */
  slush = 0;
  /** one-shot skate / pole push (m/s), set by the game on a key tap */
  pushImpulse = 0;
  /** true while a burst is pushing this step */
  boosting = false;
  /** seconds of burst left (taps add to it) */
  boostTime = 0;
  events: SkierEvent[] = [];
  private n: V3 = { x: 0, y: 1, z: 0 };

  place(x: number, z: number, yaw: number, env: PhysicsEnv, speed = 0) {
    this.pos.x = x;
    this.pos.z = z;
    this.pos.y = env.height(x, z);
    this.yaw = yaw;
    env.normal(x, z, this.n);
    const f = this.skiDir(this.n);
    this.vel.x = f.x * speed;
    this.vel.y = f.y * speed;
    this.vel.z = f.z * speed;
    this.grounded = true;
    this.crashed = false;
    this.crashTime = 0;
    this.gettingUp = 0;
    this.airTime = 0;
    this.compress = 0;
    this.speed = speed;
  }

  /** ski forward direction projected onto the plane with normal n */
  skiDir(n: V3): V3 {
    const dx = Math.sin(this.yaw);
    const dz = Math.cos(this.yaw);
    const dn = dx * n.x + dz * n.z;
    let fx = dx - dn * n.x;
    let fy = -dn * n.y;
    let fz = dz - dn * n.z;
    const l = Math.hypot(fx, fy, fz) || 1;
    fx /= l;
    fy /= l;
    fz /= l;
    return { x: fx, y: fy, z: fz };
  }

  /** tap of the boost key: add a short, strong push (stacks up to BOOST_STACK_MAX seconds) */
  burst() {
    if (this.crashed || this.gettingUp > 0) return false;
    this.boostTime = Math.min(BOOST_STACK_MAX, this.boostTime + BOOST_BURST);
    return true;
  }

  step(dt: number, input: SkierInput, env: PhysicsEnv) {
    this.boostTime = Math.max(0, this.boostTime - dt);
    if (this.crashed) this.boostTime = 0;
    const n = env.normal(this.pos.x, this.pos.z, this.n);
    this.slopeDeg = (Math.acos(Math.min(1, n.y)) * 180) / Math.PI;
    let surf = env.surface(this.pos.x, this.pos.z);
    if (surf === SURF_GROOMED && this.slush > 0.5) surf = SURF_SLUSH;
    this.surface = surf;
    const sp = SURFACE_PROPS[surf] ?? SURFACE_PROPS[SURF_GROOMED];

    // smoothed tuck / compress
    const wantTuck = input.tuck && !this.crashed && this.gettingUp <= 0;
    this.tuckAmt += ((wantTuck ? 1 : 0) - this.tuckAmt) * Math.min(1, dt * 6);
    if (input.jumpHeld && this.grounded && !this.crashed) this.compress = Math.min(1, this.compress + dt * 2.2);

    if (this.crashed) {
      this.stepCrashed(dt, env, n);
      return;
    }
    if (this.gettingUp > 0) {
      this.gettingUp -= dt;
      this.vel.x *= 0.9;
      this.vel.z *= 0.9;
      this.vel.y *= 0.9;
      this.pos.y = env.height(this.pos.x, this.pos.z);
      this.speed = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
      return;
    }

    // steering with "hold longer for a tighter turn"
    const sgn = Math.sign(input.steer);
    if (sgn !== 0 && sgn === this.lastSteerSign) this.steerHold += dt;
    else this.steerHold = 0;
    this.lastSteerSign = sgn;
    const ramp = 0.38 + 0.62 * Math.min(1, this.steerHold / 0.55);
    const shaped = input.steer * ramp;
    this.steerShaped += (shaped - this.steerShaped) * Math.min(1, dt * 10);

    const speed0 = Math.hypot(this.vel.x, this.vel.y, this.vel.z);

    if (this.grounded) {
      this.stepGround(dt, input, env, n, sp, speed0);
    } else {
      this.stepAir(dt, input, env);
    }

    // obstacle collisions
    if (env.collide) {
      const hit = env.collide(this.pos.x, this.pos.z, this.pos.x - this.vel.x * dt, this.pos.z - this.vel.z * dt);
      if (hit) this.resolveHit(hit, env);
    }
    this.speed = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
  }

  private stepGround(dt: number, input: SkierInput, env: PhysicsEnv, n: V3, sp: SurfaceProps, speed0: number) {
    const tuck = this.tuckAmt;
    const grip = sp.grip * (1 - 0.22 * tuck) * (this.slush > 0.5 ? 0.95 : 1);
    this.grip = grip;

    // yaw rate: tighter at low speed, wider in a tuck
    const v = Math.max(speed0, 0.1);
    let maxYaw = Math.min(2.6, Math.max(0.42, 19 / Math.max(v, 7)));
    maxYaw *= 1 - 0.5 * tuck;
    this.yaw -= this.steerShaped * maxYaw * dt;

    // gravity (full; the ground constraint removes the normal part)
    this.vel.y -= G * dt;

    // decompose in the slope plane
    const f = this.skiDir(n);
    // left = n x f
    const lx = n.y * f.z - n.z * f.y;
    const ly = n.z * f.x - n.x * f.z;
    const lz = n.x * f.y - n.y * f.x;
    let vn = this.vel.x * n.x + this.vel.y * n.y + this.vel.z * n.z;
    let va = this.vel.x * f.x + this.vel.y * f.y + this.vel.z * f.z;
    let vl = this.vel.x * lx + this.vel.y * ly + this.vel.z * lz;
    if (vn < 0) vn = 0; // ground pushes back

    // skis realign with travel when not steering (stability)
    const planeSpeed = Math.hypot(va, vl);
    if (planeSpeed > 2) {
      const delta = Math.atan2(vl, Math.abs(va));
      const align = 1.6 * (1 - Math.min(1, Math.abs(this.steerShaped))) * (va >= 0 ? 1 : 0);
      this.yaw += Math.max(-align * dt, Math.min(align * dt, delta * Math.min(1, dt * 3)));
    }

    // braking
    const brake = input.brake;
    const fast = planeSpeed > 8;
    this.braking += ((brake ? 1 : 0) - this.braking) * Math.min(1, dt * 8);
    this.hockey += ((brake && fast ? 1 : 0) - this.hockey) * Math.min(1, dt * 7);
    let brakeDec = 0;
    if (brake) brakeDec = fast ? 7.2 * Math.max(0.55, grip) : 3.0 * Math.max(0.6, grip);

    // edge grip (carve vs skid)
    const gripAccel = grip * G * 1.05 + (brake && !fast ? 2 : 0);
    const before = Math.abs(vl);
    const g = applyGrip(va, vl, gripAccel, dt);
    va = g.vAlong;
    vl = g.vLat;
    this.skid += ((planeSpeed > 1.5 ? Math.min(1, (before / planeSpeed) * 2.2) : 0) - this.skid) * Math.min(1, dt * 10);
    if (brake && fast) this.skid = Math.max(this.skid, 0.9);
    const targetEdge = Math.min(68, (Math.atan(g.latAccel / G) * 180) / Math.PI);
    this.edgeDeg += (targetEdge - this.edgeDeg) * Math.min(1, dt * 8);
    const leanTarget = Math.sign(-this.steerShaped) * Math.min(1.0, Math.atan(g.latAccel / G)) * (planeSpeed > 3 ? 1 : 0);
    this.lean += (leanTarget - this.lean) * Math.min(1, dt * 8);

    // push / skate
    this.pushing += ((input.push && planeSpeed < PUSH_MAX_SPEED ? 1 : 0) - this.pushing) * Math.min(1, dt * 8);
    if (input.push && planeSpeed < PUSH_MAX_SPEED && !brake) va += 3.2 * dt;
    this.boosting = this.boostTime > 0 && !brake && planeSpeed < BOOST_MAX_SPEED;
    if (this.boosting) va += BOOST_ACCEL * dt;
    if (this.pushImpulse > 0) {
      if (planeSpeed < PUSH_MAX_SPEED && !brake) {
        va += this.pushImpulse;
        this.pushing = 1;
      }
      this.pushImpulse = 0;
    }

    // rebuild velocity
    this.vel.x = f.x * va + lx * vl + n.x * vn;
    this.vel.y = f.y * va + ly * vl + n.y * vn;
    this.vel.z = f.z * va + lz * vl + n.z * vn;

    // friction, drag, sink, skid scrub, brake (all opposing in-plane motion)
    const ps = Math.hypot(va, vl);
    if (ps > 1e-4) {
      const cda = CDA_STAND + (CDA_TUCK - CDA_STAND) * tuck + this.braking * 0.15;
      const dec =
        sp.friction * G * n.y +
        dragDecel(ps, cda) +
        sp.sink * ps +
        this.skid * 1.4 * sp.hardness +
        brakeDec;
      const k = Math.max(0, ps - dec * dt) / ps;
      // scale only in-plane part
      const ivx = this.vel.x - n.x * vn;
      const ivy = this.vel.y - n.y * vn;
      const ivz = this.vel.z - n.z * vn;
      this.vel.x = ivx * k + n.x * vn;
      this.vel.y = ivy * k + n.y * vn;
      this.vel.z = ivz * k + n.z * vn;
      // static friction: rest on gentle slopes
      if (ps < 0.25 && (this.slopeDeg < 9 || brake) && !input.push && !this.boosting && va < 0.3) {
        this.vel.x = 0;
        this.vel.y = 0;
        this.vel.z = 0;
      }
    }

    // jump pop on release
    if (!input.jumpHeld && this.compress > 0.08) {
      const pop = 2.0 + 2.6 * this.compress;
      this.vel.x += n.x * pop;
      this.vel.y += n.y * pop;
      this.vel.z += n.z * pop;
      this.compress = 0;
      this.integrate(dt);
      this.takeoff();
      return;
    }
    if (!input.jumpHeld) this.compress = Math.max(0, this.compress - dt * 4);

    this.integrate(dt);
    const gh = env.height(this.pos.x, this.pos.z);
    const gap = this.pos.y - gh;
    if (gap <= 0) {
      this.pos.y = gh;
      this.removeIntoGround(env);
      return;
    }
    // moving away from the new surface faster than gravity can pull us back -> airborne (rollers, lips)
    const n2 = env.normal(this.pos.x, this.pos.z, this.n);
    const vn2 = this.vel.x * n2.x + this.vel.y * n2.y + this.vel.z * n2.z;
    if (vn2 > 0.65 || gap > 0.3) {
      this.takeoff();
    } else {
      this.pos.y = gh; // glue over tiny kinks
    }
  }

  private takeoff() {
    this.grounded = false;
    this.airTime = 0;
    this.airPitch = 0;
    this.events.push({ type: 'takeoff' });
  }

  private removeIntoGround(env: PhysicsEnv) {
    const n = env.normal(this.pos.x, this.pos.z, this.n);
    const vn = this.vel.x * n.x + this.vel.y * n.y + this.vel.z * n.z;
    if (vn < 0) {
      this.vel.x -= vn * n.x;
      this.vel.y -= vn * n.y;
      this.vel.z -= vn * n.z;
    }
  }

  private stepAir(dt: number, input: SkierInput, env: PhysicsEnv) {
    this.airTime += dt;
    this.vel.y -= G * dt;
    const s = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
    const cda = CDA_STAND + (CDA_TUCK - CDA_STAND) * this.tuckAmt;
    const k = Math.max(0, s - dragDecel(s, cda) * dt) / (s || 1);
    this.vel.x *= k;
    this.vel.y *= k;
    this.vel.z *= k;
    // spin a little in the air
    this.yaw -= this.steerShaped * 0.55 * dt;
    // body pitch: drifts back, W leans forward, S leans back
    let rate = 0.24;
    if (input.push) rate -= 1.6;
    if (input.brake) rate += 1.1;
    this.airPitch = Math.max(-1.2, Math.min(1.4, this.airPitch + rate * dt));
    this.compress = Math.max(0, this.compress - dt * 3);
    this.edgeDeg *= 0.95;
    this.skid = 0;
    this.integrate(dt);
    const gh = env.height(this.pos.x, this.pos.z);
    if (this.pos.y <= gh) {
      this.pos.y = gh;
      this.land(env);
    }
  }

  private land(env: PhysicsEnv) {
    const n = env.normal(this.pos.x, this.pos.z, this.n);
    const vn = -(this.vel.x * n.x + this.vel.y * n.y + this.vel.z * n.z);
    const air = this.airTime;
    this.grounded = true;
    this.removeIntoGround(env);
    const f = this.skiDir(n);
    const sp = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
    const along = sp > 0.1 ? (this.vel.x * f.x + this.vel.y * f.y + this.vel.z * f.z) / sp : 1;
    const misalign = Math.acos(Math.max(-1, Math.min(1, along)));
    const meaningful = air > 0.3;
    const backSeat = this.airPitch;
    let crash = false;
    if (meaningful) {
      if (vn > 12) crash = true;
      if (backSeat > 0.62 || backSeat < -0.8) crash = true;
      if (misalign > 1.1 && sp > 9) crash = true;
    }
    if (crash) {
      this.events.push({ type: 'land', impact: vn, airTime: air, hard: true });
      this.crash('landing');
      return;
    }
    // absorb: hard landings cost speed
    if (vn > 6) {
      const k = Math.max(0.8, 1 - (vn - 6) * 0.03);
      this.vel.x *= k;
      this.vel.y *= k;
      this.vel.z *= k;
    }
    this.events.push({ type: 'land', impact: vn, airTime: air, hard: vn > 6 });
    this.airTime = 0;
    this.airPitch = 0;
  }

  crash(reason: 'landing' | 'tree' | 'rock' | 'wall') {
    if (this.crashed) return;
    this.crashed = true;
    this.crashTime = 0;
    this.grounded = true;
    this.tuckAmt = 0;
    this.compress = 0;
    this.events.push({ type: 'crash', reason });
  }

  private stepCrashed(dt: number, env: PhysicsEnv, n: V3) {
    this.crashTime += dt;
    // tumble-slide: gravity along slope, heavy friction
    const a = gravityAlongSlope(n);
    this.vel.x += a.x * dt;
    this.vel.y += a.y * dt;
    this.vel.z += a.z * dt;
    const s = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
    const k = Math.max(0, s - (0.55 * G + 0.02 * s * s) * dt) / (s || 1);
    this.vel.x *= k;
    this.vel.y *= k;
    this.vel.z *= k;
    this.integrate(dt);
    const gh = env.height(this.pos.x, this.pos.z);
    if (this.pos.y < gh) this.pos.y = gh;
    else this.pos.y = Math.max(gh, this.pos.y - 4 * dt);
    if (env.collide) {
      const hit = env.collide(this.pos.x, this.pos.z, this.pos.x, this.pos.z);
      if (hit) {
        this.pos.x += hit.nx * hit.depth;
        this.pos.z += hit.nz * hit.depth;
        this.vel.x *= 0.3;
        this.vel.z *= 0.3;
      }
    }
    this.speed = Math.hypot(this.vel.x, this.vel.y, this.vel.z);
  }

  /** called by the game once the tumble is over and the skier should stand up here */
  standUp(yaw: number) {
    this.crashed = false;
    this.gettingUp = 0.9;
    this.yaw = yaw;
    this.vel.x = 0;
    this.vel.y = 0;
    this.vel.z = 0;
    this.airTime = 0;
    this.airPitch = 0;
    this.events.push({ type: 'getup' });
  }

  private resolveHit(hit: CollisionResult, env: PhysicsEnv) {
    const vIn = -(this.vel.x * hit.nx + this.vel.z * hit.nz);
    this.pos.x += hit.nx * hit.depth;
    this.pos.z += hit.nz * hit.depth;
    if (this.grounded) this.pos.y = env.height(this.pos.x, this.pos.z);
    if (vIn <= 0) return;
    if (hit.hard && vIn > 7) {
      this.vel.x *= 0.25;
      this.vel.z *= 0.25;
      this.crash('tree');
      return;
    }
    // soft bounce (nets, slow tree touch)
    const e = hit.hard ? 0.1 : 0.35;
    this.vel.x += hit.nx * vIn * (1 + e);
    this.vel.z += hit.nz * vIn * (1 + e);
    const damp = hit.hard ? 0.5 : 0.82;
    this.vel.x *= damp;
    this.vel.z *= damp;
    this.vel.y *= damp;
    this.events.push({ type: 'bounce', strength: vIn });
  }

  private integrate(dt: number) {
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;
  }
}
