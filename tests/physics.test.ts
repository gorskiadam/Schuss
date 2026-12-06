import { describe, it, expect } from 'vitest';
import {
  gravityAlongSlope, dragDecel, terminalSpeed, applyGrip, SkierBody, G, CDA_STAND, CDA_TUCK,
  type PhysicsEnv, type V3,
} from '../src/skier/physics';
import { SURF_GROOMED } from '../src/world/heightfield';

const deg = (d: number) => (d * Math.PI) / 180;

function plane(angleDeg: number): PhysicsEnv {
  const t = Math.tan(deg(angleDeg));
  return {
    height: (_x, z) => -z * t,
    normal: (_x, _z, out: V3) => {
      const l = Math.sqrt(1 + t * t);
      out.x = 0; out.y = 1 / l; out.z = t / l;
      return out;
    },
    surface: () => SURF_GROOMED,
  };
}

describe('slope force', () => {
  it('gravity along the slope has magnitude g*sin(theta)', () => {
    for (const a of [5, 17, 33]) {
      const n = { x: 0, y: Math.cos(deg(a)), z: Math.sin(deg(a)) };
      const g = gravityAlongSlope(n);
      expect(Math.hypot(g.x, g.y, g.z)).toBeCloseTo(G * Math.sin(deg(a)), 5);
      // and lies in the plane
      expect(g.x * n.x + g.y * n.y + g.z * n.z).toBeCloseTo(0, 6);
    }
  });
  it('flat ground gives no in-plane gravity', () => {
    const g = gravityAlongSlope({ x: 0, y: 1, z: 0 });
    expect(Math.hypot(g.x, g.y, g.z)).toBeCloseTo(0, 6);
  });
});

describe('drag', () => {
  it('scales with v^2 and drag area', () => {
    expect(dragDecel(20, 0.5)).toBeCloseTo(4 * dragDecel(10, 0.5), 6);
    expect(dragDecel(20, CDA_TUCK)).toBeLessThan(dragDecel(20, CDA_STAND));
  });
  it('a tuck has a much higher terminal speed', () => {
    const stand = terminalSpeed(deg(25), 0.05, CDA_STAND);
    const tuck = terminalSpeed(deg(25), 0.05, CDA_TUCK);
    expect(tuck / stand).toBeGreaterThan(1.4);
    expect(terminalSpeed(deg(1), 0.05, CDA_TUCK)).toBe(0);
  });
});

describe('carve vs skid', () => {
  it('a carve (small angle) keeps nearly all speed, a skid scrubs it', () => {
    const v = 20;
    const carveAng = deg(2);
    const skidAng = deg(40);
    const c = applyGrip(v * Math.cos(carveAng), v * Math.sin(carveAng), G, 1 / 120);
    const s = applyGrip(v * Math.cos(skidAng), v * Math.sin(skidAng), G, 1 / 120);
    // simulate removing all lateral velocity over several steps
    let cl = c.vLat, sl = s.vLat;
    for (let i = 0; i < 400; i++) {
      cl = applyGrip(0, cl, G, 1 / 120).vLat;
      sl = applyGrip(0, sl, G, 1 / 120).vLat;
    }
    const carveSpeed = Math.hypot(c.vAlong, cl);
    const skidSpeed = Math.hypot(s.vAlong, sl);
    expect(carveSpeed / v).toBeGreaterThan(0.99);
    expect(skidSpeed / v).toBeLessThan(0.8);
  });
  it('grip removal is limited by available grip', () => {
    const r = applyGrip(10, 5, 2, 0.1);
    expect(r.vLat).toBeCloseTo(4.8, 6);
    expect(r.latAccel).toBeCloseTo(2, 6);
  });
});

describe('skier body', () => {
  it('accelerates down a slope and a tuck is faster than standing', () => {
    const run = (tuck: boolean) => {
      const env = plane(20);
      const b = new SkierBody();
      b.place(0, 0, 0, env, 5);
      for (let i = 0; i < 120 * 30; i++) b.step(1 / 120, { steer: 0, push: false, brake: false, tuck, jumpHeld: false }, env);
      return b.speed;
    };
    const stand = run(false);
    const tuck = run(true);
    expect(stand).toBeGreaterThan(15);
    expect(tuck).toBeGreaterThan(stand * 1.25);
    expect(tuck * 3.6).toBeLessThan(170);
  });
  it('braking stops the skier on a gentle slope', () => {
    const env = plane(8);
    const b = new SkierBody();
    b.place(0, 0, 0, env, 15);
    for (let i = 0; i < 120 * 8; i++) b.step(1 / 120, { steer: 0, push: false, brake: true, tuck: false, jumpHeld: false }, env);
    expect(b.speed).toBeLessThan(0.5);
  });
  it('a held hard turn skids and loses more speed than a gentle carve', () => {
    const go = (steer: number) => {
      const env = plane(15);
      const b = new SkierBody();
      b.place(0, 0, 0, env, 22);
      for (let i = 0; i < 120 * 1.2; i++) b.step(1 / 120, { steer, push: false, brake: false, tuck: false, jumpHeld: false }, env);
      return b.speed;
    };
    expect(go(1)).toBeLessThan(go(0.15));
  });
  it('pops a jump on space release', () => {
    const env = plane(10);
    const b = new SkierBody();
    b.place(0, 0, 0, env, 10);
    for (let i = 0; i < 40; i++) b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: true }, env);
    b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false }, env);
    expect(b.grounded).toBe(false);
  });
});

describe('speed burst', () => {
  const ride = (taps: number[], sec: number, start = 5) => {
    const env = plane(6);
    const b = new SkierBody();
    b.place(0, 0, 0, env, start);
    const steps = Math.round(120 * sec);
    for (let i = 0; i < steps; i++) {
      if (taps.includes(i)) b.burst();
      b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false }, env);
    }
    return b;
  };
  it('each tap adds a burst of speed, and taps can be repeated without limit', () => {
    const none = ride([], 2).speed;
    const one = ride([0], 2).speed;
    const many = ride([0, 60, 120, 180], 2).speed;
    expect(one - none).toBeGreaterThan(4);
    expect(many - one).toBeGreaterThan(10);
  });
  it('a burst fades out after a moment and stops pushing at the cap', () => {
    const b = ride([0], 1);
    expect(b.boostTime).toBe(0);
    expect(b.boosting).toBe(false);
    const fast = ride([0], 0.05, 52);
    expect(fast.boosting).toBe(false);
  });
});

describe('speed burst from a standstill', () => {
  it('gets the skier moving out of a flat start gate', () => {
    const t = Math.tan((2 * Math.PI) / 180);
    const env: PhysicsEnv = {
      height: (_x, z) => -z * t,
      normal: (_x, _z, out: V3) => { const l = Math.sqrt(1 + t * t); out.x = 0; out.y = 1 / l; out.z = t / l; return out; },
      surface: () => SURF_GROOMED,
    };
    const b = new SkierBody();
    b.place(0, 0, 0, env, 0);
    b.burst();
    for (let i = 0; i < 60; i++) b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false }, env);
    expect(b.speed).toBeGreaterThan(4);
  });
});

describe('charged mega jump', () => {
  const jumpApex = (holdSec: number) => {
    const env = plane(5);
    const b = new SkierBody();
    b.place(0, 0, 0, env, 8);
    const held = Math.round(holdSec * 120);
    let apex = 0;
    for (let i = 0; i < 120 * 5; i++) {
      b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: i < held }, env);
      apex = Math.max(apex, b.pos.y - env.height(b.pos.x, b.pos.z));
      if (i > held + 10 && b.grounded) break;
    }
    return apex;
  };
  it('holding Space for ~2 s jumps high enough to clear a 2 m safety net', () => {
    const tap = jumpApex(0.3);
    const mega = jumpApex(2.0);
    expect(tap).toBeLessThan(1.5);
    expect(mega).toBeGreaterThan(3);
  });
  it('tricks: a half spin lands switch instead of crashing', () => {
    const env = plane(5);
    const b = new SkierBody();
    b.tricksAlways = true;
    b.place(0, 0, 0, env, 8);
    const inp = (i: number) => ({ steer: i > 60 && i < 60 + 72 ? 1 : 0, push: false, brake: false, tuck: false, jumpHeld: i < 50 });
    let landed: { switchLanding: boolean; spin: number } | null = null;
    for (let i = 0; i < 120 * 4; i++) {
      b.step(1 / 120, inp(i), env);
      for (const e of b.events) if (e.type === 'land' && e.airTime > 0.3) landed = e.jump;
      b.events.length = 0;
    }
    expect(landed).not.toBeNull();
    expect(b.crashed).toBe(false);
  });
});

describe('arrow-combo flips', () => {
  const flipRun = (balanceWithWS: boolean, dir: 1 | -1) => {
    const env = plane(5);
    const b = new SkierBody();
    b.place(0, 0, 0, env, 10);
    // charge a big jump (1.6 s) and release
    for (let i = 0; i < 192; i++) b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: true }, env);
    b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false }, env);
    for (let i = 0; i < 6; i++) b.step(1 / 120, { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false }, env);
    const started = b.startFlip(dir, env);
    let jump: { flips: number } | null = null;
    for (let i = 0; i < 120 * 5 && !jump; i++) {
      const push = balanceWithWS && b.balance > 0.05; // W leans forward
      const brake = balanceWithWS && b.balance < -0.05; // S leans back
      b.step(1 / 120, { steer: 0, push, brake, tuck: false, jumpHeld: false }, env);
      for (const e of b.events) if (e.type === 'land' && e.airTime > 0.3) jump = e.jump;
      b.events.length = 0;
    }
    return { started, jump, crashed: b.crashed };
  };
  it('a balanced backflip lands clean and counts as a backflip', () => {
    const r = flipRun(true, -1);
    expect(r.started).toBe(true);
    expect(r.crashed).toBe(false);
    expect(r.jump?.flips).toBe(-1);
  });
  it('a front flip works the same way', () => {
    const r = flipRun(true, 1);
    expect(r.crashed).toBe(false);
    expect(r.jump?.flips).toBe(1);
  });
  it('no balancing needed: a flip with no other keys lands clean', () => {
    const r = flipRun(false, -1);
    expect(r.started).toBe(true);
    expect(r.crashed).toBe(false);
    expect(r.jump?.flips).toBe(-1);
  });
  it('cannot start a flip on the ground', () => {
    const env = plane(5);
    const b = new SkierBody();
    b.place(0, 0, 0, env, 5);
    expect(b.startFlip(-1, env)).toBe(false);
  });
});

describe('super jump and air drift', () => {
  const idle = { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false };
  function ride(speed: number) {
    const env = plane(15);
    const b = new SkierBody();
    b.place(0, 0, 0, env, speed);
    for (let i = 0; i < 60; i++) b.step(1 / 120, idle, env);
    return { b, env };
  }
  it('triple-space launches much higher than a normal jump, and faster', () => {
    const { b, env } = ride(12);
    const sp0 = Math.hypot(b.vel.x, b.vel.z);
    expect(b.superJump(env)).toBe(true);
    expect(b.grounded).toBe(false);
    expect(Math.hypot(b.vel.x, b.vel.z)).toBeGreaterThan(sp0 + 3);
    let maxH = 0;
    for (let i = 0; i < 600 && !b.grounded; i++) {
      b.step(1 / 120, idle, env);
      maxH = Math.max(maxH, b.pos.y - env.height(b.pos.x, b.pos.z));
    }
    expect(maxH).toBeGreaterThan(6);
  });
  it('← / → move you sideways in the air without adding speed', () => {
    const { b, env } = ride(12);
    b.superJump(env);
    const x0 = b.pos.x;
    const sp0 = Math.hypot(b.vel.x, b.vel.y, b.vel.z);
    for (let i = 0; i < 90; i++) b.step(1 / 120, { ...idle, airX: 1 }, env);
    expect(Math.abs(b.pos.x - x0)).toBeGreaterThan(1.5);
    expect(Math.hypot(b.vel.x, b.vel.z)).toBeLessThan(sp0 + 0.5);
  });
});

describe('forgiving landings', () => {
  const idle = { steer: 0, push: false, brake: false, tuck: false, jumpHeld: false };
  it('a straight super jump lands clean, even onto flatter snow and holding ↑ / W', () => {
    for (const a of [5, 15, 25]) {
      const env = plane(a);
      const b = new SkierBody();
      b.place(0, 0, 0, env, 15);
      for (let i = 0; i < 30; i++) b.step(1 / 120, idle, env);
      b.superJump(env);
      for (let i = 0; i < 1200 && !(b.grounded && i > 30); i++) b.step(1 / 120, { ...idle, push: i % 50 < 25 }, env);
      expect(b.crashed).toBe(false);
    }
  });
  it('a roughly balanced backflip off a super jump lands', () => {
    const env = plane(12);
    const b = new SkierBody();
    b.place(0, 0, 0, env, 14);
    for (let i = 0; i < 30; i++) b.step(1 / 120, idle, env);
    b.superJump(env);
    for (let i = 0; i < 10; i++) b.step(1 / 120, idle, env);
    b.startFlip(-1, env);
    for (let i = 0; i < 1200 && !b.grounded; i++) {
      // a sloppy player: only reacts when it's already well off
      const airBal = Math.abs(b.balance) > 0.35 ? Math.sign(b.balance) : 0;
      b.step(1 / 120, { ...idle, airBal }, env);
    }
    expect(b.crashed).toBe(false);
  });
});
