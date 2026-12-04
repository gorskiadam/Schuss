import { describe, it, expect } from 'vitest';
import { computeStandings, DEFAULT_ROOM_SETTINGS, type PlayerResult, type StartInfo } from '../src/net/room';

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
