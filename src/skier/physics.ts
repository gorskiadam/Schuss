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
  [SURF_POWDER]: { friction: 0.09, grip: 0.75, sink: 0.1, hardness: 0.1 },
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
  /** in the air: ←/→ arrows drift sideways (-1..1) to clear trees */
  airX?: number;
  /** in the air: ↑/↓ arrows keep a flip balanced (+1 = lean forward) */
  airBal?: number;
  /** in the air: A/D only (spins), when the arrows are used for drifting */
  airSpin?: number;
}

/** sideways drift in the air (m/s²), and the most it can add (m/s) */
export const AIR_DRIFT = 9;
export const AIR_DRIFT_MAX = 11;
/** triple-tap Space: the big launch (m/s up, m/s forward) */
export const SUPER_POP = 13.5;
export const SUPER_PUSH = 7;

export interface CollisionResult {
  /** push-out normal in xz */
  nx: number;
  nz: number;
  /** penetration to resolve */
  depth: number;
  /** true for trees / rocks (crash at speed), false for nets (soft bounce) */
  hard: boolean;
  /** what was hit (for the crash reason and sounds); 'gate' = soft slap through a gate panel */
  kind?: 'tree' | 'rock' | 'post' | 'building' | 'gate' | 'net' | 'bounds';
}

export interface PhysicsEnv {
  height(x: number, z: number): number;
  normal(x: number, z: number, out: V3): V3;
  surface(x: number, z: number): number;
  /** optional obstacle query */
  collide?(x: number, z: number, px: number, pz: number): CollisionResult | null;
}

export type CrashReason = 'landing' | 'tree' | 'rock' | 'wall' | 'wolf' | 'player';

/** what happened in the air, for the jump judge and trick scoring */
export interface JumpStats {
  airTime: number;
  /** peak height above the ground (m) */
  height: number;
  /** horizontal distance from take-off (m) */
  distance: number;
  /** total yaw turned in the air (rad, signed) */
  spin: number;
  /** full flips (signed: + = front flip) */
  flips: number;
  /** seconds spent grabbing */
  grab: number;
  /** charged (hold-Space) jump */
  charged: boolean;
  /** landing quality */
  impact: number;
  misalign: number;
  pitchError: number;
  switchLanding: boolean;
}

export type SkierEvent =
  | { type: 'land'; impact: number; airTime: number; hard: boolean; jump: JumpStats; wipeout?: boolean }
  | { type: 'takeoff' }
  | { type: 'superjump' }
  | { type: 'crash'; reason: CrashReason; jump?: JumpStats }
  | { type: 'bounce'; strength: number; kind?: string }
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
  /** seconds Space has been held on the ground: a long hold charges a huge jump */
  jumpHold = 0;
  /** 0..1 how charged the jump is (for the HUD) */
  jumpCharge = 0;
  /** trick controls in the air (Snow Park, or any charged jump) */
  tricksAlways = false;
  private trickJump = false;
  /** current flip rotation in the air (rad, + = forward) */
  flipAngle = 0;
  grabbing = 0;
  /** arrow-combo flip in progress: auto-rotation (rad/s) toward flipTarget */
  flipActive = false;
  private flipAuto = 0;
  private flipTarget = 0;
  /** balance while flipping: keep it near 0 with W (forward) / S (back); too far at landing = wipeout */
  balance = 0;
  private balanceVel = 0;
  /** how fast the flip balance is drifting (bots read it to keep a flip steady) */
  get balanceRate() {
    return this.balanceVel;
  }
  private balanceDrift = 0;
  private air = { spin: 0, grab: 0, height: 0, x0: 0, z0: 0, charged: false };
  /** extra drag above this speed (park speed check); 0 = off */
  softCap = 0;
  /** sideways drift used up this jump (m/s) */
  private airSide = 0;
  /** 0..1 slipstream behind another skier (multiplayer): cuts air drag by up to 40% */
  draft = 0;
  /** a lone burst of speed when crashing so the tumble direction can be animated */
  crashSpeed = 0;
  crashYaw = 0;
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

  /** landing assist: turn the skis toward the direction of travel (or switch, in trick mode) */
  private alignToTravel(dt: number, rate: number, allowSwitch: boolean) {
    const sp = Math.hypot(this.vel.x, this.vel.z);
    if (sp < 2) return;
    const travel = Math.atan2(this.vel.x, this.vel.z);
    let d = travel - this.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    if (allowSwitch && Math.abs(d) > Math.PI / 2) d = Math.atan2(Math.sin(d + Math.PI), Math.cos(d + Math.PI));
    this.yaw += Math.sign(d) * Math.min(Math.abs(d), rate * dt);
  }

  /**
   * Arrow-combo flip (↓↑ = backflip, ↑↓ = front flip). Works on any jump once airborne.
   * The rotation is paced to finish before the predicted landing; the rider balances it with W / S.
   */
  startFlip(dir: 1 | -1, env: PhysicsEnv): boolean {
    if (this.grounded || this.crashed || this.flipActive) return false;
    const h = Math.max(0, this.pos.y - env.height(this.pos.x, this.pos.z));
    const vy = this.vel.y;
    // time until the snow (flat-ground estimate), a little early so the skis come round in time
    const tLeft = (vy + Math.sqrt(vy * vy + 2 * G * h)) / G;
    const rate = Math.max(4.2, Math.min(9.5, (Math.PI * 2) / Math.max(0.2, tLeft * 0.8)));
    this.flipActive = true;
    this.flipAuto = dir * rate;
    this.flipTarget = Math.round(this.flipAngle / (Math.PI * 2)) * Math.PI * 2 + dir * Math.PI * 2;
    this.balance = 0;
    this.balanceVel = 0;
    this.balanceDrift = (Math.random() < 0.5 ? -1 : 1) * (0.6 + Math.random() * 0.6);
    this.airPitch = 0;
    // a flipping rider may spin too and land switch
    this.trickJump = true;
    return true;
  }

  /** triple-tap Space: a huge, fast launch (on the snow or just after a hop). Returns false if not possible */
  superJump(env: PhysicsEnv): boolean {
    if (this.crashed || this.gettingUp > 0) return false;
    const h = this.pos.y - env.height(this.pos.x, this.pos.z);
    if (!this.grounded && h > 3.5) return false;
    const hs = Math.hypot(this.vel.x, this.vel.z);
    const fx = hs > 1 ? this.vel.x / hs : Math.sin(this.yaw), fz = hs > 1 ? this.vel.z / hs : Math.cos(this.yaw);
    const add = Math.max(0, Math.min(SUPER_PUSH, BOOST_MAX_SPEED - hs));
    this.vel.x += fx * add;
    this.vel.z += fz * add;
    this.vel.y = Math.max(this.vel.y, SUPER_POP);
    this.compress = 0;
    this.jumpHold = 0;
    this.trickJump = true;
    this.air.charged = true;
    if (this.grounded) {
      this.pos.y += 0.05;
      this.takeoff();
    } else this.air.charged = true;
    this.events.push({ type: 'superjump' });
    return true;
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
    if (input.jumpHeld && this.grounded && !this.crashed) {
      this.compress = Math.min(1, this.compress + dt * 2.2);
      this.jumpHold += dt;
    }
    this.jumpCharge = Math.min(1, this.jumpHold / 2.0);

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
      const cda = (CDA_STAND + (CDA_TUCK - CDA_STAND) * tuck + this.braking * 0.15) * (1 - 0.4 * this.draft);
      const dec =
        sp.friction * G * n.y +
        dragDecel(ps, cda) +
        sp.sink * ps +
        this.skid * 1.4 * sp.hardness +
        brakeDec +
        (this.softCap > 0 && ps > this.softCap ? (ps - this.softCap) * 1.6 : 0);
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
      // tap = hop; hold for a couple of seconds = a huge jump that clears the safety nets
      const charge = Math.max(0, Math.min(1, (this.jumpHold - 0.5) / 1.5));
      const pop = 2.0 + 2.6 * this.compress + 8.5 * charge;
      this.trickJump = charge > 0.25;
      this.air.charged = charge > 0.25;
      this.jumpHold = 0;
      this.vel.x += n.x * pop;
      this.vel.y += n.y * pop;
      this.vel.z += n.z * pop;
      this.compress = 0;
      this.integrate(dt);
      this.takeoff();
      return;
    }
    if (!input.jumpHeld) {
      this.compress = Math.max(0, this.compress - dt * 4);
      this.jumpHold = 0;
    }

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
    this.airSide = 0;
    this.airTime = 0;
    this.airPitch = 0;
    this.flipAngle = 0;
    this.flipActive = false;
    this.flipAuto = 0;
    this.balance = 0;
    this.balanceVel = 0;
    this.grabbing = 0;
    this.air.spin = 0;
    this.air.grab = 0;
    this.air.height = 0;
    this.air.x0 = this.pos.x;
    this.air.z0 = this.pos.z;
    if (!this.air.charged) this.trickJump = false;
    this.air.charged = this.trickJump;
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
    const cda = (CDA_STAND + (CDA_TUCK - CDA_STAND) * this.tuckAmt) * (1 - 0.4 * this.draft);
    const k = Math.max(0, s - dragDecel(s, cda) * dt) / (s || 1);
    this.vel.x *= k;
    this.vel.y *= k;
    this.vel.z *= k;
    const tricks = this.tricksAlways || this.trickJump;
    // close to the snow and coming down: the landing assist kicks in
    const gNow = env.height(this.pos.x, this.pos.z);
    const nearSnow = this.vel.y < 0 && this.pos.y - gNow < 1.6 + Math.max(0, -this.vel.y) * 0.25;
    if (this.flipActive) {
      // arrow-combo flip: auto rotation, W / S keep the balance
      const left = this.flipTarget - this.flipAngle;
      const stepA = this.flipAuto * dt;
      if (Math.abs(stepA) >= Math.abs(left)) {
        this.flipAngle = this.flipTarget;
        this.flipAuto = 0;
      } else this.flipAngle += stepA;
      // ↑ leans forward, ↓ leans back (the arrows; W/S when there are no arrow keys, e.g. a bot)
      const bal = input.airBal ?? ((input.push ? 1 : 0) - (input.brake ? 1 : 0));
      const ctrl = -bal * 3.4;
      this.balanceVel += (this.balance * 2.4 + this.balanceDrift + ctrl - this.balanceVel * 0.6) * dt;
      this.balance = Math.max(-1.5, Math.min(1.5, this.balance + this.balanceVel * dt));
      // A/D spin freely (a 180 or 360 on top of the flip), no balancing needed for that
      const spin = (input.airSpin ?? input.steer) * 4.6;
      this.yaw -= spin * dt;
      this.air.spin += spin * dt;
      if (nearSnow && this.flipAuto === 0 && Math.abs(spin) < 0.5) this.alignToTravel(dt, 3.5, true);
    } else if (tricks) {
      // trick mode: A/D spin, W/S flip, Shift grab (big spins in the park, gentler on mega jumps elsewhere)
      const spinRate = (input.airSpin ?? input.steer) * (this.tricksAlways ? 5.2 : 3.6);
      this.yaw -= spinRate * dt;
      this.air.spin += spinRate * dt;
      let flipRate = 0;
      if (input.push) flipRate += 4.6;
      if (input.brake) flipRate -= 4.6;
      this.flipAngle += flipRate * dt;
      this.grabbing += ((input.tuck ? 1 : 0) - this.grabbing) * Math.min(1, dt * 10);
      if (input.tuck) this.air.grab += dt;
      this.airPitch *= 0.9;
      if (nearSnow) {
        // finish a nearly-complete flip
        if (flipRate === 0) {
          const target = Math.round(this.flipAngle / (Math.PI * 2)) * Math.PI * 2;
          const d = target - this.flipAngle;
          this.flipAngle += Math.sign(d) * Math.min(Math.abs(d), 3.5 * dt);
        }
        // swing the skis to the nearest clean landing (forward or switch) unless still spinning hard
        if (Math.abs(input.airSpin ?? input.steer) < 0.5) this.alignToTravel(dt, 4.5, true);
      }
    } else {
      // spin a little in the air
      this.yaw -= this.steerShaped * 0.55 * dt;
      // body pitch: drifts back a little, W leans forward, S leans back; recentres on its own otherwise
      let rate = 0.12;
      if (input.push) rate -= 1.6;
      if (input.brake) rate += 0.8;
      if (!input.push && !input.brake) rate -= this.airPitch * 0.9;
      this.airPitch = Math.max(-1.2, Math.min(1.4, this.airPitch + rate * dt));
      if (nearSnow) this.alignToTravel(dt, 3, false);
    }
    // ←/→ arrows: drift sideways (around the trees), keeping the speed you have
    const ax = input.airX ?? 0;
    if (ax !== 0) {
      const hs = Math.hypot(this.vel.x, this.vel.z);
      if (hs > 0.5) {
        const rx = this.vel.z / hs, rz = -this.vel.x / hs;
        const side = this.airSide + ax * AIR_DRIFT * dt;
        if (Math.abs(side) <= AIR_DRIFT_MAX) {
          this.airSide = side;
          this.vel.x -= rx * ax * AIR_DRIFT * dt;
          this.vel.z -= rz * ax * AIR_DRIFT * dt;
          // no free speed: back to the speed we had
          const h2 = Math.hypot(this.vel.x, this.vel.z) || 1;
          const k = hs > 4 ? hs / h2 : 1;
          this.vel.x *= k;
          this.vel.z *= k;
        }
      }
    }
    this.compress = Math.max(0, this.compress - dt * 3);
    this.edgeDeg *= 0.95;
    this.skid = 0;
    this.integrate(dt);
    const gh = env.height(this.pos.x, this.pos.z);
    this.air.height = Math.max(this.air.height, this.pos.y - gh);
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
    let misalign = Math.acos(Math.max(-1, Math.min(1, along)));
    const meaningful = air > 0.3;
    const tricks = this.tricksAlways || this.trickJump;
    // a 180 lands switch: allowed in trick mode, the skis swap ends
    let switchLanding = false;
    if (tricks && misalign > Math.PI - 1.1) {
      switchLanding = true;
      this.yaw += Math.PI;
      misalign = Math.PI - misalign;
    }
    // unfinished flip?
    let flipRes = this.flipAngle % (Math.PI * 2);
    if (flipRes > Math.PI) flipRes -= Math.PI * 2;
    if (flipRes < -Math.PI) flipRes += Math.PI * 2;
    const pitchError = Math.abs(flipRes) + Math.max(0, Math.abs(this.airPitch) - 0.3) + (this.flipActive ? Math.max(0, Math.abs(this.balance) - 0.3) : 0);
    const backSeat = this.airPitch;
    const jump: JumpStats = {
      airTime: air,
      height: this.air.height,
      distance: Math.hypot(this.pos.x - this.air.x0, this.pos.z - this.air.z0),
      spin: this.air.spin,
      flips: Math.round(this.flipAngle / (Math.PI * 2)),
      grab: this.air.grab,
      charged: this.air.charged,
      impact: vn,
      misalign,
      pitchError,
      switchLanding,
    };
    let crash = false;
    if (meaningful) {
      if (vn > (this.air.charged || tricks ? 21 : 17)) crash = true;
      if (backSeat > 0.95 || backSeat < -1.0) crash = true;
      if (Math.abs(flipRes) > 1.1) crash = true;
      if (this.flipActive && Math.abs(this.balance) > 0.65) crash = true;
      if (misalign > 1.35 && sp > 12) crash = true;
    }
    this.trickJump = false;
    this.air.charged = false;
    this.flipAngle = 0;
    this.flipActive = false;
    this.flipAuto = 0;
    this.balance = 0;
    this.balanceVel = 0;
    this.grabbing = 0;
    if (crash) {
      this.events.push({ type: 'land', impact: vn, airTime: air, hard: true, jump, wipeout: true });
      this.crash('landing', jump);
      return;
    }
    // sketchy but saved: a sideways landing scrubs speed and the skis snap round
    if (misalign > 0.6) {
      const k = 1 - Math.min(0.45, (misalign - 0.6) * 0.5);
      this.vel.x *= k;
      this.vel.z *= k;
      this.yaw = Math.atan2(this.vel.x, this.vel.z);
    }
    // absorb: hard landings cost speed
    if (vn > 6) {
      const k = Math.max(0.8, 1 - (vn - 6) * 0.03);
      this.vel.x *= k;
      this.vel.y *= k;
      this.vel.z *= k;
    }
    this.events.push({ type: 'land', impact: vn, airTime: air, hard: vn > 6, jump });
    this.airTime = 0;
    this.airPitch = 0;
  }

  crash(reason: CrashReason, jump?: JumpStats) {
    if (this.crashed) return;
    this.crashSpeed = Math.hypot(this.vel.x, this.vel.z);
    this.crashYaw = this.crashSpeed > 1 ? Math.atan2(this.vel.x, this.vel.z) : this.yaw;
    this.flipAngle = 0;
    this.flipActive = false;
    this.flipAuto = 0;
    this.balance = 0;
    this.balanceVel = 0;
    this.grabbing = 0;
    this.jumpHold = 0;
    this.crashed = true;
    this.crashTime = 0;
    this.grounded = true;
    this.tuckAmt = 0;
    this.compress = 0;
    this.events.push({ type: 'crash', reason, jump });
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
    if (hit.kind === 'gate') hit.depth = 0;
    this.pos.x += hit.nx * hit.depth;
    this.pos.z += hit.nz * hit.depth;
    if (this.grounded) this.pos.y = env.height(this.pos.x, this.pos.z);
    if (hit.kind === 'gate') {
      // slapping a gate panel: it costs a little speed, you go through
      if (vIn > 0.5) {
        this.vel.x *= 0.9;
        this.vel.z *= 0.9;
        this.events.push({ type: 'bounce', strength: 0.5, kind: 'gate' });
      }
      return;
    }
    if (vIn <= 0) return;
    const sp = Math.hypot(this.vel.x, this.vel.z) || 1;
    if (hit.hard && vIn > 10 && vIn / sp > 0.55) {
      this.vel.x *= 0.25;
      this.vel.z *= 0.25;
      this.crash(hit.kind === 'tree' ? 'tree' : hit.kind === 'rock' ? 'rock' : 'wall');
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
    this.events.push({ type: 'bounce', strength: vIn, kind: hit.kind });
  }

  private integrate(dt: number) {
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;
  }
}
