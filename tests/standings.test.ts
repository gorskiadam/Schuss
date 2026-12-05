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
  const caught = (dist: number): PlayerResult => ({ ...res('caught', Infinity), dist });
  const teamOf = new Map<string, 0 | 1>([['a', 0], ['b', 0], ['c', 1], ['d', 1]]);

  it('finishers by time first, then the caught by how far they got', () => {
    const r = new Map([['a', caught(400)], ['b', res('ok', 80)], ['c', caught(900)], ['d', res('ok', 75)]]);
    const st = computeStandings(pack(), ['a', 'b', 'c', 'd'], r, new Map(), teamOf);
    expect(st.map((s) => s.id)).toEqual(['d', 'b', 'c', 'a']);
    expect(st.map((s) => s.team)).toEqual([1, 0, 1, 0]);
  });

  it('the team with more skiers down safe wins', () => {
    const r = new Map([['a', res('ok', 90)], ['b', res('ok', 95)], ['c', res('ok', 70)], ['d', caught(1200)]]);
    const tm = computeTeams(computeStandings(pack(), ['a', 'b', 'c', 'd'], r, new Map(), teamOf));
    expect(tm[0].team).toBe(0);
    expect(tm[0].place).toBe(1);
    expect(tm[1].place).toBe(2);
    expect(tm[0].finished).toBe(2);
    expect(tm[1].caught).toBe(1);
  });

  it('same number down: the fastest skier decides; everyone caught: who got further', () => {
    const r = new Map([['a', res('ok', 90)], ['b', caught(100)], ['c', res('ok', 85)], ['d', caught(100)]]);
    const tm = computeTeams(computeStandings(pack(), ['a', 'b', 'c', 'd'], r, new Map(), teamOf));
    expect(tm[0].team).toBe(1);
    const r2 = new Map([['a', caught(300)], ['b', caught(300)], ['c', caught(800)], ['d', caught(100)]]);
    const tm2 = computeTeams(computeStandings(pack(), ['a', 'b', 'c', 'd'], r2, new Map(), teamOf));
    expect(tm2[0].team).toBe(1);
  });

  it('a dead heat is a draw', () => {
    const r = new Map([['a', caught(300)], ['c', caught(300)]]);
    const tm = computeTeams(computeStandings(pack(), ['a', 'c'], r, new Map(), teamOf));
    expect(tm[0].place).toBe(1);
    expect(tm[1].place).toBe(1);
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
