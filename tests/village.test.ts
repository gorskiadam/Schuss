import { describe, it, expect } from 'vitest';
import { VillageSolids, type SolidBox } from '../src/world/village';

const house = (yaw: number): SolidBox => ({ x: 100, z: 50, c: Math.cos(yaw), s: Math.sin(yaw), hw: 8, hd: 5, y0: 1000, top: 1012, door: true, color: 0xffffff });

describe('village solids', () => {
  it('a point inside the walls is inside, one outside is not', () => {
    const v = new VillageSolids();
    v.add(house(0));
    expect(v.inside(100, 1003, 50)).not.toBeNull();
    expect(v.inside(100, 1003, 57)).toBeNull();
    // flying over the roof
    expect(v.inside(100, 1020, 50)).toBeNull();
  });

  it('pushes a skier out through the nearest wall, even when the house is rotated', () => {
    for (const yaw of [0, 0.7, Math.PI / 2, 2.4]) {
      const v = new VillageSolids();
      const b = house(yaw);
      v.add(b);
      // just inside the long wall (local z = 4.6)
      const lx = 1, lz = 4.6;
      const x = b.x + lx * b.c + lz * b.s, z = b.z - lx * b.s + lz * b.c;
      const hit = v.hit(x, 1002, z, 0.4)!;
      expect(hit).not.toBeNull();
      const ox = x + hit.nx * hit.depth, oz = z + hit.nz * hit.depth;
      expect(v.hit(ox + hit.nx * 0.01, 1002, oz + hit.nz * 0.01, 0.4)).toBeNull();
      // it went out the near side, not across the house
      expect(Math.hypot(ox - x, oz - z)).toBeLessThan(1.5);
    }
  });

  it('finds a door when you stand next to a house', () => {
    const v = new VillageSolids();
    v.add(house(0.3));
    const b = v.boxes[0];
    const x = b.x + 0 * b.c + (b.hd + 1.5) * b.s, z = b.z + (b.hd + 1.5) * b.c;
    expect(v.doorNear(x, z, 3)).toBe(b);
    expect(v.doorNear(x + 40, z, 3)).toBeNull();
  });
});
