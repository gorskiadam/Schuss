import { describe, it, expect } from 'vitest';
import { computeStandings, computeTeams, DEFAULT_ROOM_SETTINGS, type PlayerResult, type StartInfo } from '../src/net/room';
import { gridSlot } from '../src/net/bots';

const res = (status: PlayerResult['status'], time: number, score = 0): PlayerResult => ({
  status, time, raw: time, penalty: 0, score, topSpeed: 30, stars: 1, caught: 0,
});
const start = (kind: 'race' | 'park' | 'tag', wolfId = ''): StartInfo => ({
  round: 1, at: 0, wolfId, order: ['a', 'b', 'c'], settings: { ...DEFAULT_ROOM_SETTINGS('cortina'), kind },
});

describe('multiplayer standings', () => {
  it('race: fastest finisher wins, DNF last', () => {
    const r = new Map([['a', res('ok', 92.1)], ['b', res('ok', 88.4)]]);
    const st = computeStandings(start('race'), ['a', 'b', 'c'], r, new Map());
    expect(st.map((s) => s.id)).toEqual(['b', 'a', 'c']);
    expect(st[2].status).toBe('dnf');
    expect(st.map((s) => s.place)).toEqual([1, 2, 3]);
  });

  it('park: most points wins, live scores count for players without a result', () => {
    const r = new Map([['a', res('ok', 90, 1200)]]);
    const st = computeStandings(start('park'), ['a', 'b'], r, new Map([['b', 2400]]));
    expect(st[0].id).toBe('b');
    expect(st[0].score).toBe(2400);
  });

  it('wolf tag: the wolf wins only by catching everyone', () => {
    const all = new Map([['a', res('caught', Infinity)], ['b', res('caught', Infinity)]]);
    const st = computeStandings(start('tag', 'c'), ['a', 'b', 'c'], all, new Map());
    expect(st[0].id).toBe('c');
    expect(st[0].caught).toBe(2);

    const some = new Map([['a', res('ok', 95)], ['b', res('caught', Infinity)]]);
    const st2 = computeStandings(start('tag', 'c'), ['a', 'b', 'c'], some, new Map());
    expect(st2.map((s) => s.id)).toEqual(['a', 'c', 'b']);
    expect(st2[1].caught).toBe(1);
  });
});

describe('teams (Wolf Pack)', () => {
  const pack = (): StartInfo => ({
    round: 1, at: 0, wolfId: '', order: ['a', 'b', 'c', 'd'], settings: { ...DEFAULT_ROOM_SETTINGS('cortina'), kind: 'pack' },
  });
  const run = (caught: number, dist: number): PlayerResult => ({ ...res('ok', 180), caught, dist });
  const teamOf = new Map<string, 0 | 1>([['a', 0], ['b', 0], ['c', 1], ['d', 1]]);
  const ids = ['a', 'b', 'c', 'd'];

  it('players: fewest times caught first, then who skied furthest; quitters last', () => {
    const r = new Map([['a', run(2, 5000)], ['b', run(0, 3000)], ['c', run(2, 6000)], ['d', { ...res('dnf', Infinity), dist: 9000 }]]);
    const st = computeStandings(pack(), ids, r, new Map(), teamOf);
    expect(st.map((s) => s.id)).toEqual(['b', 'c', 'a', 'd']);
    expect(st.map((s) => s.team)).toEqual([0, 1, 0, 1]);
  });

  it('every catch is a point for the other team; more points wins', () => {
    // blue (a, b) were caught 3 times in all, red (c, d) once: red has 3 points, blue 1
    const r = new Map([['a', run(1, 4000)], ['b', run(2, 4000)], ['c', run(1, 4000)], ['d', run(0, 4000)]]);
    const tm = computeTeams(computeStandings(pack(), ids, r, new Map(), teamOf));
    expect(tm[0].team).toBe(1);
    expect(tm[0].points).toBe(3);
    expect(tm[1].points).toBe(1);
    expect(tm[0].place).toBe(1);
    expect(tm[1].place).toBe(2);
    expect(tm[1].caught).toBe(3);
  });

  it('catches seen live count even for someone who left early', () => {
    const r = new Map([['a', run(0, 4000)], ['c', run(0, 4000)], ['d', run(0, 4000)]]);
    const live = new Map([['b', 2]]);
    const tm = computeTeams(computeStandings(pack(), ids, r, new Map(), teamOf, live));
    expect(tm[0].team).toBe(1);
    expect(tm[0].points).toBe(2);
  });

  it('same points is a draw', () => {
    const r = new Map([['a', run(1, 3000)], ['b', run(0, 3000)], ['c', run(0, 9000)], ['d', run(1, 9000)]]);
    const tm = computeTeams(computeStandings(pack(), ids, r, new Map(), teamOf));
    expect(tm[0].place).toBe(1);
    expect(tm[1].place).toBe(1);
  });
});

describe('teams (Team Wolf Tag)', () => {
  const tt = (): StartInfo => ({
    round: 1, at: 0, wolfId: '', wolfTeam: 0, order: ['a', 'b', 'c', 'd'], settings: { ...DEFAULT_ROOM_SETTINGS('cortina'), kind: 'teamtag' },
  });
  const teamOf = new Map<string, 0 | 1>([['a', 0], ['b', 0], ['c', 1], ['d', 1]]);
  const ids = ['a', 'b', 'c', 'd'];
  const ok = () => ({ ...res('ok', 120), dist: 3000 });

  it('the team that are the wolves when time runs out loses, however many tags', () => {
    const r = new Map(ids.map((id) => [id, ok()]));
    const tags = new Map([['a', 4], ['b', 2], ['c', 1]]);
    const tagged = new Map([['c', 3], ['d', 3], ['a', 1]]);
    const st = computeStandings(tt(), ids, r, tags, teamOf, tagged);
    expect(st.map((s) => s.id)).toEqual(['a', 'b', 'c', 'd']);
    // blue made 6 tags but were the wolves at the end
    const tm = computeTeams(st, 0);
    expect(tm[0].team).toBe(1);
    expect(tm[0].place).toBe(1);
    expect(tm[1].place).toBe(2);
    expect(tm[1].wolf).toBe(true);
    expect(tm[1].points).toBe(6);
    expect(computeTeams(st, 1)[0].team).toBe(0);
  });
});

describe('start grid', () => {
  it('rows of four, centred, the second row 6 m back', () => {
    expect(gridSlot(0, 2).lateral).toBeCloseTo(-1.8);
    expect(gridSlot(1, 2).lateral).toBeCloseTo(1.8);
    expect(gridSlot(3, 8).lateral).toBeCloseTo(5.4);
    expect(gridSlot(3, 8).back).toBe(0);
    expect(gridSlot(4, 6).back).toBe(6);
    expect(gridSlot(4, 6).lateral).toBeCloseTo(-1.8);
  });
});
