// Heightfield sampling shared by physics, rendering, trees, lifts and the trail map.

export const SURF_POWDER = 0;
export const SURF_GROOMED = 1;
export const SURF_ICE = 2;
export const SURF_ROCK = 3;
export const SURF_SLUSH = 4;

export type SurfaceName = 'powder' | 'groomed' | 'ice' | 'rock' | 'slush';
export const SURFACE_NAMES: SurfaceName[] = ['powder', 'groomed', 'ice', 'rock', 'slush'];

export class Heightfield {
  readonly x0: number;
  readonly z0: number;
  readonly cell: number;
  /** vertex counts */
  readonly nx: number;
  readonly nz: number;
  readonly h: Float32Array;
  /** groomed weight 0..255 */
  readonly piste: Uint8Array;
  /** surface code per vertex */
  readonly surf: Uint8Array;
  /** groomer direction per vertex (x,z) * 127 */
  readonly dir: Int8Array;
  /** index of dominant route, 255 = none */
  readonly route: Uint8Array;
  private fallback: (x: number, z: number) => number;

  constructor(x0: number, z0: number, cell: number, nx: number, nz: number, fallback: (x: number, z: number) => number) {
    this.x0 = x0;
    this.z0 = z0;
    this.cell = cell;
    this.nx = nx;
    this.nz = nz;
    const n = nx * nz;
    this.h = new Float32Array(n);
    this.piste = new Uint8Array(n);
    this.surf = new Uint8Array(n);
    this.dir = new Int8Array(n * 2);
    this.route = new Uint8Array(n).fill(255);
    this.fallback = fallback;
  }

  get x1() {
    return this.x0 + (this.nx - 1) * this.cell;
  }
  get z1() {
    return this.z0 + (this.nz - 1) * this.cell;
  }

  inside(x: number, z: number, margin = 0): boolean {
    return x >= this.x0 + margin && z >= this.z0 + margin && x <= this.x1 - margin && z <= this.z1 - margin;
  }

  height(x: number, z: number): number {
    const fx = (x - this.x0) / this.cell;
    const fz = (z - this.z0) / this.cell;
    if (fx < 0 || fz < 0 || fx >= this.nx - 1 || fz >= this.nz - 1) return this.fallback(x, z);
    const ix = fx | 0;
    const iz = fz | 0;
    const u = fx - ix;
    const v = fz - iz;
    const i = iz * this.nx + ix;
    const h = this.h;
    // match the triangle split used by the mesh (diagonal from (0,0) to (1,1))
    if (u > v) {
      return h[i] + (h[i + 1] - h[i]) * u + (h[i + this.nx + 1] - h[i + 1]) * v;
    }
    return h[i] + (h[i + this.nx] - h[i]) * v + (h[i + this.nx + 1] - h[i + this.nx]) * u;
  }

  /** smooth gradient (central differences over e metres) */
  gradient(x: number, z: number, e = 1.5): [number, number] {
    const gx = (this.height(x + e, z) - this.height(x - e, z)) / (2 * e);
    const gz = (this.height(x, z + e) - this.height(x, z - e)) / (2 * e);
    return [gx, gz];
  }

  normal(x: number, z: number, out: { x: number; y: number; z: number }, e = 1.5) {
    const [gx, gz] = this.gradient(x, z, e);
    const l = Math.sqrt(gx * gx + 1 + gz * gz);
    out.x = -gx / l;
    out.y = 1 / l;
    out.z = -gz / l;
    return out;
  }

  slopeDeg(x: number, z: number): number {
    const [gx, gz] = this.gradient(x, z);
    return (Math.atan(Math.hypot(gx, gz)) * 180) / Math.PI;
  }

  private nearestIndex(x: number, z: number): number {
    const ix = Math.round((x - this.x0) / this.cell);
    const iz = Math.round((z - this.z0) / this.cell);
    if (ix < 0 || iz < 0 || ix >= this.nx || iz >= this.nz) return -1;
    return iz * this.nx + ix;
  }

  surfaceAt(x: number, z: number): number {
    const i = this.nearestIndex(x, z);
    if (i < 0) return SURF_POWDER;
    return this.surf[i];
  }

  pisteAt(x: number, z: number): number {
    const fx = (x - this.x0) / this.cell;
    const fz = (z - this.z0) / this.cell;
    if (fx < 0 || fz < 0 || fx >= this.nx - 1 || fz >= this.nz - 1) return 0;
    const ix = fx | 0;
    const iz = fz | 0;
    const u = fx - ix;
    const v = fz - iz;
    const i = iz * this.nx + ix;
    const p = this.piste;
    const a = p[i] + (p[i + 1] - p[i]) * u;
    const b = p[i + this.nx] + (p[i + this.nx + 1] - p[i + this.nx]) * u;
    return (a + (b - a) * v) / 255;
  }

  routeAt(x: number, z: number): number {
    const i = this.nearestIndex(x, z);
    return i < 0 ? 255 : this.route[i];
  }
}
