import { describe, it, expect } from 'vitest';
import { RunTimer, medalFor, formatTime, splitDelta, GATE_PENALTY } from '../src/modes/timing';

const course = {
  startS: 0,
  finishS: 1000,
  splits: [250, 500, 750, 900],
  gates: [
    { s: 100, offset: 0, width: 16 },
    { s: 300, offset: 4, width: 16 },
  ],
};

function ride(timer: RunTimer, lateral: (s: number) => number, speed = 25) {
  const ev = [];
  let s = 0, t = 0, d = lateral(0);
  timer.start(0);
  while (!timer.finished && t < 200) {
    const ns = s + speed / 10;
    const nd = lateral(ns);
    ev.push(...timer.update(s, ns, d, nd, t, t + 0.1));
    s = ns; d = nd; t += 0.1;
  }
  return ev;
}

describe('split timing', () => {
  it('records 4 splits and a finish at constant speed', () => {
    const timer = new RunTimer(course);
    const ev = ride(timer, () => 0);
    const splits = ev.filter((e) => e.type === 'split');
    expect(splits.length).toBe(4);
    expect(timer.splitTimes[0]).toBeCloseTo(10, 5);
    expect(timer.splitTimes[3]).toBeCloseTo(36, 5);
    expect(timer.finishTime).toBeCloseTo(40, 5);
    expect(timer.gatesPassed).toBe(2);
  });
  it('a missed gate adds a penalty', () => {
    const timer = new RunTimer(course);
    ride(timer, (s) => (s > 280 && s < 320 ? -20 : 0));
    expect(timer.missed).toEqual([1]);
    expect(timer.finishTime).toBeCloseTo(40 + GATE_PENALTY, 5);
  });
  it('starts on crossing the start line when not started explicitly', () => {
    const timer = new RunTimer({ ...course, startS: 50 });
    const ev = timer.update(40, 60, 0, 0, 0, 1);
    expect(ev[0].type).toBe('start');
    expect(timer.startTime).toBeCloseTo(0.5, 6);
  });
  it('split deltas: negative is faster', () => {
    expect(splitDelta(30, 31)).toBeCloseTo(-1, 6);
    expect(splitDelta(30, undefined)).toBeNull();
  });
  it('medals and formatting', () => {
    const m = { bronze: 150, silver: 132, gold: 118, record: 108 };
    expect(medalFor(100, m)).toBe('record');
    expect(medalFor(120, m)).toBe('silver');
    expect(medalFor(200, m)).toBeNull();
    expect(formatTime(95.456)).toBe('1:35.46');
    expect(formatTime(-0.42, true)).toBe('-0.42');
    expect(formatTime(1.5, true)).toBe('+1.50');
  });
});
