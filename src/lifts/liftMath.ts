// Pure lift timing math (unit tested).

export const LIFT_SPEEDS = [1, 2, 4, 8] as const;
export type LiftSpeed = (typeof LIFT_SPEEDS)[number];

export function nextLiftSpeed(cur: number): LiftSpeed {
  const i = LIFT_SPEEDS.indexOf(cur as LiftSpeed);
  return LIFT_SPEEDS[(i + 1) % LIFT_SPEEDS.length];
}

export interface SpeedProfile {
  /** total loop length */
  loop: number;
  lineSpeed: number;
  stationSpeed: number;
  /** [from, to] loop distances where the chair is detached and slow */
  slowZones: [number, number][];
  /** length of accel / decel ramps at each slow zone boundary */
  ramp: number;
}

/** speed (m/s) of a chair at loop distance s */
export function speedAt(p: SpeedProfile, s: number): number {
  if (p.slowZones.length === 0 || p.stationSpeed >= p.lineSpeed) return p.lineSpeed;
  const ss = ((s % p.loop) + p.loop) % p.loop;
  let v = p.lineSpeed;
  for (const [a, b] of p.slowZones) {
    // distance into / out of the zone, wrapping around the loop
    const inside = a <= b ? ss >= a && ss <= b : ss >= a || ss <= b;
    if (inside) return p.stationSpeed;
    const da = wrapDist(ss, a, p.loop); // distance until zone start
    const db = wrapDist(b, ss, p.loop); // distance since zone end
    if (da < p.ramp) v = Math.min(v, lerp(p.stationSpeed, p.lineSpeed, da / p.ramp));
    if (db < p.ramp) v = Math.min(v, lerp(p.stationSpeed, p.lineSpeed, db / p.ramp));
  }
  return v;
}

function wrapDist(from: number, to: number, loop: number) {
  return (((to - from) % loop) + loop) % loop;
}
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** real seconds to travel from s0 to s1 (s1 > s0, along the loop) */
export function travelTime(p: SpeedProfile, s0: number, s1: number, step = 0.5): number {
  if (p.slowZones.length === 0) return (s1 - s0) / p.lineSpeed;
  let t = 0;
  for (let s = s0; s < s1; s += step) {
    const ds = Math.min(step, s1 - s);
    t += ds / speedAt(p, s + ds * 0.5);
  }
  return t;
}

/** wall-clock seconds for a remaining ride at a fast-forward multiplier */
export function wallTime(remainingRideSeconds: number, multiplier: number): number {
  return remainingRideSeconds / Math.max(1, multiplier);
}

/**
 * Minutes of day clock that pass for a stretch of ride time.
 * Fast-forwarding does not change how much day clock a ride consumes; skipping advances it by the remaining time.
 */
export function clockMinutesFor(rideSeconds: number, dayPace: number): number {
  return (rideSeconds * dayPace) / 60;
}

export function formatEta(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}
