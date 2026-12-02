// Daily Challenge: same weather, time of day, run and start gate for everyone on a date (seeded by date).
import { hashString, mulberry32 } from '../core/noise';
import type { WeatherId } from '../data/course';

export interface DailySpec {
  date: string;
  seed: number;
  weather: WeatherId;
  minutes: number;
  route: 'olimpia' | 'red';
  gate: 'top' | 'schuss' | 'duca';
  /** start fraction along the route */
  startT: number;
}

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function dailySpec(date: string): DailySpec {
  const seed = hashString('schuss-daily-' + date);
  const r = mulberry32(seed);
  const w = r();
  const weather: WeatherId = w < 0.55 ? 'bluebird' : w < 0.8 ? 'fog' : 'snow';
  const minutes = Math.round((9.5 + r() * 7.2) * 60);
  const route = r() < 0.75 ? 'olimpia' : 'red';
  let gate: DailySpec['gate'] = 'top';
  let startT = 0;
  if (route === 'olimpia') {
    const g = r();
    if (g < 0.5) gate = 'top';
    else if (g < 0.8) {
      gate = 'schuss';
      startT = 0.13;
    } else {
      gate = 'duca';
      startT = 0.36;
    }
  } else gate = 'duca';
  return { date, seed, weather, minutes, route, gate, startT };
}
