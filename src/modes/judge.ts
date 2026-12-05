// Jump judge (pure): 1–3 stars for a landed jump, and Snow Park trick points. Players and bots share it.
import type { JumpStats } from '../skier/physics';

/** a jump worth judging (short hops are ignored) */
export const judged = (j: JumpStats) => j.airTime >= 0.5;

export function spinDegrees(j: JumpStats) {
  return Math.abs((j.spin * 180) / Math.PI);
}

/** style: air + height + distance, tricks on top, then landing quality */
export function jumpStars(j: JumpStats): number {
  const spinDeg = spinDegrees(j);
  const score = j.airTime * 1.1 + j.height * 0.22 + j.distance * 0.015
    + Math.floor(spinDeg / 170) * 0.7 + Math.abs(j.flips) * 1.1 + (j.grab > 0.25 ? 0.5 : 0);
  let stars = score < 1.2 ? 1 : score < 2.3 ? 2 : 3;
  if (j.impact > 9) stars--;
  if (j.misalign > 0.45 || j.pitchError > 0.35) stars--;
  return Math.max(1, Math.min(3, stars));
}

export function trickPoints(j: JumpStats, stars: number): number {
  const spinDeg = spinDegrees(j);
  return Math.round((j.airTime * 120 + j.height * 30 + Math.floor(spinDeg / 170) * 250 + Math.abs(j.flips) * 600
    + (j.grab > 0.25 ? 150 : 0) + (j.switchLanding ? 100 : 0)) * (0.5 + stars * 0.5));
}
