// Dev-only test helpers (never included in production builds). Exposed as window.T.
import type { Game } from './core/game';
import * as THREE from 'three';

export function installDevHelpers(g: Game) {
  const key = (type: 'keydown' | 'keyup', code: string, shift = false) => window.dispatchEvent(new KeyboardEvent(type, { code, shiftKey: shift }));
  const step = () => {
    (g as unknown as { last: number }).last = performance.now() - 1000 / 60;
    (g as unknown as { frame: () => void }).frame();
  };
  const info = () => ({
    state: g.state, mode: g.mode, kmh: +(g.body.speed * 3.6).toFixed(1),
    pos: [g.body.pos.x | 0, g.body.pos.y | 0, g.body.pos.z | 0], route: g.curRoute,
    clock: (g as unknown as { clockText: () => string }).clockText(),
  });
  const T = {
    g,
    info,
    sim(sec: number, hold: string[] = []) {
      hold.forEach((c) => key('keydown', c));
      for (let i = 0; i < Math.round(sec * 60); i++) step();
      hold.forEach((c) => key('keyup', c));
      return info();
    },
    press(code: string, shift = false) {
      key('keydown', code, shift);
      step();
      key('keyup', code, shift);
    },
    /** follow a route centreline with a simple steering controller */
    auto(routeId: string, maxSec: number, opts: { tuck?: boolean; look?: number } = {}) {
      const r = g.world.routes.find((x) => x.def.id === routeId)!;
      const inp = g.input;
      const oS = inp.steer;
      const oH = inp.held;
      let steer = 0;
      inp.steer = () => steer;
      inp.held = (a) => (a === 'tuck' ? (opts.tuck ?? true) && g.body.speed > 5 : a === 'push' ? g.body.speed < 6.5 : false);
      let maxKmh = 0, crashes = 0, wc = false;
      for (let i = 0; i < maxSec * 60; i++) {
        const b = g.body;
        const p = r.project(b.pos.x, b.pos.z, -1);
        const tgt = r.pointAt(Math.min(r.length, p.s + (opts.look ?? 28) + b.speed * 0.6));
        const want = Math.atan2(tgt.x - b.pos.x, tgt.z - b.pos.z);
        const vy = b.speed > 2 ? Math.atan2(b.vel.x, b.vel.z) : b.yaw;
        let d = want - vy;
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        steer = Math.max(-1, Math.min(1, -d * 2.2));
        step();
        maxKmh = Math.max(maxKmh, b.speed * 3.6);
        if (b.crashed && !wc) crashes++;
        wc = b.crashed;
        if (g.state !== 'skiing' || p.s > r.length - 6) break;
      }
      inp.steer = oS;
      inp.held = oH;
      return { ...info(), maxKmh: maxKmh | 0, crashes };
    },
    at(s: number, clock: number, route = 0, yawOff = 0) {
      const r = g.world.routes[route];
      const p = r.pointAt(s);
      g.startFreeRide(true);
      g.clock = clock;
      (g as unknown as { spawn: (x: number, z: number, y: number, s: number) => void }).spawn(p.x, p.z, Math.atan2(p.tx, p.tz) + yawOff, 0);
      document.querySelectorAll('.toast').forEach((e) => e.remove());
      return T.sim(1);
    },
    view(x: number, y: number, z: number, lx: number, ly: number, lz: number, clock: number) {
      g.clock = clock;
      g.day.setTime(clock);
      g.rig.set(new THREE.Vector3(x, y, z), new THREE.Vector3(lx, ly, lz), 60);
      (g as unknown as { render: () => void }).render();
    },
  };
  (window as unknown as { T: typeof T }).T = T;
}
