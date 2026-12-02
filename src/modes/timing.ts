// Pure run timing: start / gates / splits / finish along a route's progress coordinate (unit tested).

export interface TimingGate {
  s: number;
  offset: number;
  width: number;
}

export interface CourseTiming {
  startS: number;
  finishS: number;
  /** split positions (metres along the route) */
  splits: number[];
  gates: TimingGate[];
}

export type TimingEvent =
  | { type: 'start'; time: number }
  | { type: 'split'; index: number; time: number }
  | { type: 'gate'; index: number; time: number }
  | { type: 'miss'; index: number; time: number }
  | { type: 'finish'; time: number; raw: number; penalty: number };

export const GATE_PENALTY = 5;

export class RunTimer {
  readonly course: CourseTiming;
  started = false;
  finished = false;
  startTime = 0;
  /** elapsed run time at each split (NaN until reached) */
  splitTimes: number[];
  gatesPassed = 0;
  missed: number[] = [];
  nextGate = 0;
  nextSplit = 0;
  finishTime = NaN;
  penaltyPerGate: number;

  constructor(course: CourseTiming, penaltyPerGate = GATE_PENALTY) {
    this.course = course;
    this.splitTimes = course.splits.map(() => NaN);
    this.penaltyPerGate = penaltyPerGate;
  }

  get penalty() {
    return this.missed.length * this.penaltyPerGate;
  }

  elapsed(now: number) {
    if (!this.started) return 0;
    if (this.finished) return this.finishTime;
    return now - this.startTime;
  }

  /** Start explicitly (time trial start gate). */
  start(now: number): TimingEvent {
    this.started = true;
    this.startTime = now;
    return { type: 'start', time: 0 };
  }

  /**
   * Feed progress along the route. prevS/s are metres along the centreline, prevD/d the signed lateral offsets.
   * `now` is the time of the current sample, `prevNow` the previous one (used to interpolate crossings).
   */
  update(prevS: number, s: number, prevD: number, d: number, prevNow: number, now: number): TimingEvent[] {
    const ev: TimingEvent[] = [];
    if (this.finished) return ev;
    if (s <= prevS) return ev;
    const crossT = (target: number) => {
      const u = (target - prevS) / (s - prevS);
      return { t: prevNow + (now - prevNow) * u, d: prevD + (d - prevD) * u };
    };
    const c = this.course;
    if (!this.started) {
      if (prevS < c.startS && s >= c.startS) {
        const x = crossT(c.startS);
        this.started = true;
        this.startTime = x.t;
        ev.push({ type: 'start', time: 0 });
      } else return ev;
    }
    while (this.nextGate < c.gates.length && s >= c.gates[this.nextGate].s) {
      const g = c.gates[this.nextGate];
      if (prevS < g.s || prevS === g.s) {
        const x = crossT(g.s);
        const t = x.t - this.startTime;
        if (Math.abs(x.d - g.offset) <= g.width / 2) {
          this.gatesPassed++;
          ev.push({ type: 'gate', index: this.nextGate, time: t });
        } else {
          this.missed.push(this.nextGate);
          ev.push({ type: 'miss', index: this.nextGate, time: t });
        }
      } else {
        // skipped (e.g. respawned past it)
        this.missed.push(this.nextGate);
        ev.push({ type: 'miss', index: this.nextGate, time: now - this.startTime });
      }
      this.nextGate++;
    }
    while (this.nextSplit < c.splits.length && s >= c.splits[this.nextSplit]) {
      const x = crossT(Math.max(prevS, c.splits[this.nextSplit]));
      const t = x.t - this.startTime;
      this.splitTimes[this.nextSplit] = t;
      ev.push({ type: 'split', index: this.nextSplit, time: t + this.penalty });
      this.nextSplit++;
    }
    if (s >= c.finishS) {
      // any remaining gates are missed
      while (this.nextGate < c.gates.length) {
        this.missed.push(this.nextGate);
        ev.push({ type: 'miss', index: this.nextGate, time: now - this.startTime });
        this.nextGate++;
      }
      const x = crossT(Math.max(prevS, c.finishS));
      const raw = x.t - this.startTime;
      this.finished = true;
      this.finishTime = raw + this.penalty;
      ev.push({ type: 'finish', time: this.finishTime, raw, penalty: this.penalty });
    }
    return ev;
  }
}

/** delta vs best split (negative = faster = green) */
export function splitDelta(time: number, best: number | undefined): number | null {
  if (best === undefined || !isFinite(best)) return null;
  return time - best;
}

export type Medal = 'record' | 'gold' | 'silver' | 'bronze' | null;

export function medalFor(time: number, m: { bronze: number; silver: number; gold: number; record: number }): Medal {
  if (!isFinite(time)) return null;
  if (time <= m.record) return 'record';
  if (time <= m.gold) return 'gold';
  if (time <= m.silver) return 'silver';
  if (time <= m.bronze) return 'bronze';
  return null;
}

export function formatTime(sec: number, withSign = false): string {
  if (!isFinite(sec)) return '--:--.--';
  const sign = sec < 0 ? '-' : withSign ? '+' : '';
  const a = Math.abs(sec);
  const m = Math.floor(a / 60);
  const s = a - m * 60;
  const ss = s.toFixed(2).padStart(5, '0');
  return m > 0 ? `${sign}${m}:${ss}` : `${sign}${s.toFixed(2)}`;
}
