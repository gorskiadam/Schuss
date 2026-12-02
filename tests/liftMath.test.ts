import { describe, it, expect } from 'vitest';
import { nextLiftSpeed, travelTime, wallTime, clockMinutesFor, speedAt, type SpeedProfile } from '../src/lifts/liftMath';

const fixed: SpeedProfile = { loop: 1800, lineSpeed: 2.2, stationSpeed: 2.2, slowZones: [], ramp: 0 };
const detach: SpeedProfile = { loop: 3200, lineSpeed: 5, stationSpeed: 0.85, slowZones: [[3180, 20], [1580, 1620]], ramp: 15 };

describe('lift timing', () => {
  it('cycles 1x -> 2x -> 4x -> 8x -> 1x', () => {
    expect(nextLiftSpeed(1)).toBe(2);
    expect(nextLiftSpeed(2)).toBe(4);
    expect(nextLiftSpeed(4)).toBe(8);
    expect(nextLiftSpeed(8)).toBe(1);
  });
  it('fixed-grip ride time is length / speed', () => {
    expect(travelTime(fixed, 0, 880)).toBeCloseTo(400, 6);
  });
  it('detachable chairs slow down in the stations', () => {
    expect(speedAt(detach, 0)).toBeCloseTo(0.85, 6);
    expect(speedAt(detach, 800)).toBeCloseTo(5, 6);
    expect(speedAt(detach, 30)).toBeGreaterThan(0.85);
    expect(speedAt(detach, 30)).toBeLessThan(5);
    const t = travelTime(detach, 30, 1570);
    expect(t).toBeGreaterThan(1540 / 5);
    expect(t).toBeLessThan(1540 / 5 + 30);
  });
  it('ride wall time at 1x / 2x / 4x / 8x', () => {
    const ride = 360;
    expect(wallTime(ride, 1)).toBe(360);
    expect(wallTime(ride, 2)).toBe(180);
    expect(wallTime(ride, 4)).toBe(90);
    expect(wallTime(ride, 8)).toBe(45);
  });
  it('skipping advances the day clock by the remaining ride time', () => {
    // 300 s of ride left at day pace 3 -> 15 clock minutes, no matter the fast-forward
    expect(clockMinutesFor(300, 3)).toBe(15);
    expect(clockMinutesFor(300, 1)).toBe(5);
  });
});
