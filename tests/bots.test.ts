import { describe, it, expect, beforeAll } from 'vitest';
import { generateWorld, type WorldData } from '../src/world/terrainGen';
import { BotDriver, BOT_STEP } from '../src/net/bots';
import { wolfSpots, PACK, PackSim, roamAt, makeWolves } from '../src/net/pack';
import { BOT_TIERS, type PlayerResult } from '../src/net/room';

let world: WorldData;
beforeAll(async () => {
  world = await generateWorld();
}, 60000);

function race(tier: (typeof BOT_TIERS)[number], routeId: string, boosts: number) {
  const r = world.routes.find((x) => x.def.id === routeId)!;
  const tm = r.def.timing!;
  const startS = tm.start * r.length, finishS = tm.finish * r.length;
  const gates = r.gates.filter((g) => g.s > startS + 20).map((g) => ({ s: g.s, offset: g.offset, width: g.width }));
  const b = new BotDriver({ id: 'b', tier, kind: 'race', route: r, hf: world.hf, hash: null, slot: 0, players: 1,
    startS, timing: { startS, finishS, splits: [], gates }, boosts, isWolf: false, seed: 3 });
  let t = 0, crashes = 0, was = false;
  while (!b.done && t < 400) {
    b.step({ raceTime: t, others: [] });
    t += BOT_STEP;
    if (b.body.crashed && !was) crashes++;
    was = b.body.crashed;
  }
  const f = b.events.find((e) => e.e === 'finish') as { e: 'finish'; r: PlayerResult } | undefined;
  return { r: f?.r, crashes };
}

describe('bots', () => {
  it('every level gets down the Olimpia cleanly, and each level is faster than the one below', () => {
    for (const boosts of [-1, 0]) {
      const times = BOT_TIERS.map((tier) => {
        const { r, crashes } = race(tier, 'olimpia', boosts);
        expect(r?.status).toBe('ok');
        expect(r?.penalty).toBe(0);
        expect(crashes).toBe(0);
        return r!.time;
      });
      for (let i = 1; i < times.length; i++) expect(times[i]).toBeLessThan(times[i - 1]);
    }
  }, 60000);

  it('the boss is very good but not out of reach (no E: around the gold time)', () => {
    const { r } = race('boss', 'olimpia', 0);
    const gold = world.routes[0].def.timing!.medals.gold;
    expect(r!.time).toBeGreaterThan(gold - 6);
    expect(r!.time).toBeLessThan(gold + 8);
  }, 30000);

  it('wolves roam the whole run, spread out, walking slowly', () => {
    for (const id of ['olimpia', 'red', 'blue']) {
      const r = world.routes.find((x) => x.def.id === id)!;
      const tm = r.def.timing!;
      const spots = wolfSpots(r, world.hf, 50, 7, tm.start * r.length, tm.finish * r.length);
      expect(spots.length).toBeGreaterThan(id === 'blue' ? 30 : 45);
      expect(spots.length).toBeLessThanOrEqual(50);
      for (let i = 1; i < spots.length; i++) expect(spots[i].s - spots[i - 1].s).toBeGreaterThan(PACK.minSpacing * 0.35);
      // a roaming wolf moves smoothly, never faster than a trot, and stays near its patch
      for (const w of makeWolves(spots).slice(0, 10)) {
        let prev = roamAt(w, 0), top = 0;
        for (let t = 0.05; t < 60; t += 0.05) {
          const p = roamAt(w, t);
          expect(Math.hypot(p.x - prev.x, p.z - prev.z)).toBeLessThan(0.2);
          expect(Math.hypot(p.x - w.hx, p.z - w.hz)).toBeLessThan(11);
          top = Math.max(top, p.speed);
          prev = p;
        }
        expect(top).toBeLessThan(3);
        expect(top).toBeGreaterThan(0.5);
      }
    }
  });

  it('a timed Wolf Pack round: bots lap the run, get caught now and then, the boss least', () => {
    const r = world.routes.find((x) => x.def.id === 'olimpia')!;
    const tm = r.def.timing!;
    const startS = tm.start * r.length, finishS = tm.finish * r.length;
    const timing = { startS, finishS, splits: [], gates: [] };
    const caught: Record<string, number> = {};
    const dist: Record<string, number> = {};
    for (let rep = 0; rep < 2; rep++) {
      const sim = new PackSim(wolfSpots(r, world.hf, 50, 11 + rep, startS, finishS));
      const bots = BOT_TIERS.map((tier, i) => new BotDriver({ id: tier, tier, kind: 'pack', route: r, hf: world.hf, hash: null, slot: i,
        players: 4, startS, timing, boosts: -1, isWolf: false, seed: 5 + i + rep * 31, packSeconds: 180 }));
      for (let t = 0; t < 182 && bots.some((b) => !b.done); t += BOT_STEP) {
        const ev = sim.step(BOT_STEP, bots.map((b) => ({ id: b.id, x: b.body.pos.x, z: b.body.pos.z, vx: b.body.vel.x, vz: b.body.vel.z,
          h: b.height(), out: b.done, immune: b.immune, local: true })), t);
        for (const c of ev.caught) bots.find((b) => b.id === c.id)!.catchMe('wolf');
        const charging = sim.wolves.flatMap((w, i) => (w.mood === 1 ? [{ w, i }] : []));
        for (const b of bots) {
          b.step({ raceTime: t, others: [],
            wolves: charging.map(({ w, i }) => ({ i, x: w.x, z: w.z, vx: Math.sin(w.yaw) * w.speed, vz: Math.cos(w.yaw) * w.speed, mine: w.target === b.id })),
            roamers: sim.wolves.filter((w) => w.mood === 0 && Math.abs(w.x - b.body.pos.x) < 45 && Math.abs(w.z - b.body.pos.z) < 45) });
        }
      }
      for (const b of bots) {
        const fin = b.events.find((e) => e.e === 'finish') as { e: 'finish'; r: PlayerResult } | undefined;
        expect(fin?.r.status).toBe('ok');
        caught[b.id] = (caught[b.id] ?? 0) + b.events.filter((e) => e.e === 'caught').length;
        dist[b.id] = (dist[b.id] ?? 0) + (fin?.r.dist ?? 0);
      }
    }
    // the boss skis further and gets caught less than the easy bot; nobody is caught all the time
    expect(dist.boss).toBeGreaterThan(dist.easy);
    expect(dist.boss).toBeGreaterThan(r.length);
    expect(caught.boss).toBeLessThan(caught.easy);
    // 2 rounds: the boss is caught only a few times, the easy bot often but not all the time
    expect(caught.boss).toBeLessThan(8);
    for (const k of BOT_TIERS) expect(caught[k]).toBeLessThan(30);
  }, 120000);

  it('Team Wolf Tag: a wolf bot hunts down a runner, and roles can swap', () => {
    const r = world.routes.find((x) => x.def.id === 'olimpia')!;
    const tm = r.def.timing!;
    const startS = tm.start * r.length, finishS = tm.finish * r.length;
    const timing = { startS, finishS, splits: [], gates: [] };
    const mk = (id: string, tier: (typeof BOT_TIERS)[number], slot: number, wolf: boolean) => new BotDriver({ id, tier, kind: 'teamtag', route: r,
      hf: world.hf, hash: null, slot, players: 2, startS, timing, boosts: 3, isWolf: wolf, seed: 9 + slot, packSeconds: 120 });
    const a = mk('a', 'hard', 0, true), b = mk('b', 'normal', 1, false);
    const view = (x: BotDriver) => ({ id: x.id, x: x.body.pos.x, z: x.body.pos.z, vx: x.body.vel.x, vz: x.body.vel.z, out: false });
    let tags = 0, last = -10;
    for (let t = 0; t < 121; t += BOT_STEP) {
      const wolf = a.isWolf ? a : b, run = a.isWolf ? b : a;
      wolf.step({ raceTime: t, others: [view(run)] });
      run.step({ raceTime: t, others: [view(wolf)], wolf: view(wolf) });
      const d = Math.hypot(wolf.body.pos.x - run.body.pos.x, wolf.body.pos.z - run.body.pos.z);
      if (d < 1.6 && t - last > 3 && wolf.went && !run.immune) {
        tags++;
        last = t;
        wolf.setWolf(false);
        run.setWolf(true);
      }
    }
    expect(tags).toBeGreaterThan(0);
    expect(a.done && b.done).toBe(true);
  }, 60000);
});

describe('bots in the Snow Park and on the lift', () => {
  function park(tier: (typeof BOT_TIERS)[number], liftPath?: (f: number, o: { x: number; y: number; z: number }) => number) {
    const r = world.routes.find((x) => x.def.id === 'park')!;
    const b = new BotDriver({ id: 'b', tier, kind: 'park', route: r, hf: world.hf, hash: null, slot: 0, players: 1, startS: 8, timing: null,
      boosts: 0, isWolf: false, seed: 5, liftPath, liftSeconds: 10 });
    let t = 0, rode = 0;
    while (!b.done && t < 200) {
      b.step({ raceTime: t, others: [] });
      if (b.riding) rode += BOT_STEP;
      t += BOT_STEP;
    }
    return { score: b.score, rode, b };
  }

  it('the better the bot, the bigger the tricks: the boss scores far more than easy', () => {
    const s = BOT_TIERS.map((tier) => park(tier).score);
    expect(s[3]).toBeGreaterThan(s[0] * 3);
    expect(s[3]).toBeGreaterThan(s[1]);
    expect(s[2]).toBeGreaterThan(s[0]);
  }, 60000);

  it('at the bottom of the park a bot rides the lift back up (seated, off the snow)', () => {
    const r = world.routes.find((x) => x.def.id === 'park')!;
    const top = r.pointAt(8), bottom = r.pointAt(r.length - 22);
    const path = (f: number, o: { x: number; y: number; z: number }) => {
      o.x = bottom.x + (top.x - bottom.x) * f;
      o.z = bottom.z + (top.z - bottom.z) * f;
      o.y = world.hf.height(o.x, o.z) + 9;
      return 0;
    };
    const { rode } = park('boss', path);
    expect(rode).toBeGreaterThan(0);
    expect(rode).toBeLessThanOrEqual(10.01);
  }, 60000);
});
