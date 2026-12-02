// Ghost record / playback (time-sampled poses).
import type { GhostFrame } from '../core/save';

export class GhostRecorder {
  frames: GhostFrame[] = [];
  private next = 0;
  readonly hz = 15;

  reset() {
    this.frames = [];
    this.next = 0;
  }

  sample(t: number, x: number, y: number, z: number, yaw: number, tuck: number, lean: number) {
    if (t < this.next) return;
    this.next = t + 1 / this.hz;
    this.frames.push({
      t: +t.toFixed(3), x: +x.toFixed(2), y: +y.toFixed(2), z: +z.toFixed(2),
      yaw: +yaw.toFixed(3), tuck: +tuck.toFixed(2), lean: +lean.toFixed(2),
    });
  }
}

export function ghostAt(frames: GhostFrame[], t: number): GhostFrame | null {
  if (!frames.length || t < 0) return null;
  if (t >= frames[frames.length - 1].t) return null;
  let lo = 0, hi = frames.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (frames[m].t > t) hi = m;
    else lo = m;
  }
  const a = frames[lo], b = frames[hi];
  const u = (t - a.t) / (b.t - a.t || 1);
  let dy = b.yaw - a.yaw;
  while (dy > Math.PI) dy -= Math.PI * 2;
  while (dy < -Math.PI) dy += Math.PI * 2;
  return {
    t,
    x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u,
    z: a.z + (b.z - a.z) * u,
    yaw: a.yaw + dy * u,
    tuck: a.tuck + (b.tuck - a.tuck) * u,
    lean: a.lean + (b.lean - a.lean) * u,
  };
}
