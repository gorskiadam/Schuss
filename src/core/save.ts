// Versioned localStorage persistence. Everything is wrapped in try/catch so private mode etc. never breaks the game.

const PREFIX = 'schuss.cortina.';
const VERSION = 1;

interface Envelope<T> {
  v: number;
  data: T;
}

export function load<T>(key: string, fallback: T, migrate?: (old: unknown, v: number) => T | null): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    const env = JSON.parse(raw) as Envelope<T>;
    if (env.v !== VERSION) {
      const m = migrate ? migrate(env.data, env.v) : null;
      return m ?? fallback;
    }
    if (fallback && typeof fallback === 'object' && !Array.isArray(fallback)) {
      return { ...fallback, ...env.data };
    }
    return env.data;
  } catch {
    return fallback;
  }
}

export function save<T>(key: string, data: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ v: VERSION, data } satisfies Envelope<T>));
  } catch {
    /* storage full or unavailable */
  }
}

export function remove(key: string) {
  try {
    localStorage.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}

// ---- domain records ----

export interface LifetimeStats {
  runs: number;
  vertical: number;
  distance: number;
  topSpeed: number;
  skiTime: number;
  liftTime: number;
  crashes: number;
  days: number;
  airTime: number;
}

export const EMPTY_STATS: LifetimeStats = {
  runs: 0, vertical: 0, distance: 0, topSpeed: 0, skiTime: 0, liftTime: 0, crashes: 0, days: 0, airTime: 0,
};

export interface BestRecord {
  time: number;
  splits: number[];
  date: string;
}

export interface GhostFrame {
  t: number;
  x: number;
  y: number;
  z: number;
  yaw: number;
  tuck: number;
  lean: number;
}

export interface ProfileSample {
  /** distance along run (m) */
  d: number;
  alt: number;
  speed: number;
}

export interface DailyEntry {
  time: number;
  name: string;
  at: number;
}

export const store = {
  stats: () => load<LifetimeStats>('stats', { ...EMPTY_STATS }),
  saveStats: (s: LifetimeStats) => save('stats', s),
  bests: () => load<Record<string, BestRecord>>('bests', {}),
  saveBests: (b: Record<string, BestRecord>) => save('bests', b),
  ghost: (route: string) => load<GhostFrame[] | null>('ghost.' + route, null),
  saveGhost: (route: string, g: GhostFrame[]) => save('ghost.' + route, g),
  lastProfile: () => load<ProfileSample[]>('lastProfile', []),
  saveLastProfile: (p: ProfileSample[]) => save('lastProfile', p),
  daily: (date: string) => load<DailyEntry[]>('daily.' + date, []),
  saveDaily: (date: string, e: DailyEntry[]) => save('daily.' + date, e),
  flags: () => load<{ schoolDone: boolean; seenBoard: boolean }>('flags', { schoolDone: false, seenBoard: false }),
  saveFlags: (f: { schoolDone: boolean; seenBoard: boolean }) => save('flags', f),
};
