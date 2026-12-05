import { describe, it, expect, beforeAll } from 'vitest';
import { generateWorld, type WorldData } from '../src/world/terrainGen';
import { BotDriver, BOT_STEP } from '../src/net/bots';
import { wolfSpots, PACK } from '../src/net/pack';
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

  it('wolf spots are spread out along the run', () => {
    for (const id of ['olimpia', 'red', 'blue']) {
      const r = world.routes.find((x) => x.def.id === id)!;
      const tm = r.def.timing!;
      const spots = wolfSpots(r, world.hf, 50, 7, tm.start * r.length, tm.finish * r.length);
      expect(spots.length).toBeGreaterThan(20);
      expect(spots.length).toBeLessThanOrEqual(50);
      for (let i = 1; i < spots.length; i++) expect(spots[i].s - spots[i - 1].s).toBeGreaterThan(PACK.minSpacing * 0.45);
    }
  });
});
