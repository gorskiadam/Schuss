// A few AI skiers cruising the easier runs so the mountain feels alive.
import * as THREE from 'three';
import { SkierModel, DEFAULT_POSE, type Pose } from './model';
import type { Route } from '../world/routes';
import type { Heightfield } from '../world/heightfield';
import { mulberry32 } from '../core/noise';

const PALETTE = [
  { suit: 0x2a6ff0, accent: 0x15191b, helmet: 0xffffff, skis: 0xe63b2e },
  { suit: 0xf2c94c, accent: 0x2d2d2d, helmet: 0x15191b, skis: 0x2a6ff0 },
  { suit: 0x27ae60, accent: 0xf4f4f4, helmet: 0xe63b2e, skis: 0x111111 },
  { suit: 0x8e44ad, accent: 0x15191b, helmet: 0xf4f4f4, skis: 0xf2c94c },
  { suit: 0xff8a3d, accent: 0x15191b, helmet: 0x2a6ff0, skis: 0x15191b },
  { suit: 0xecf0f1, accent: 0xe63b2e, helmet: 0x15191b, skis: 0x2a6ff0 },
];

interface Bot {
  model: SkierModel;
  route: Route;
  s: number;
  speed: number;
  phase: number;
  amp: number;
  freq: number;
  yaw: number;
  lean: number;
  pose: Pose;
  prev: THREE.Vector3;
}

export class AISkiers {
  readonly group = new THREE.Group();
  private bots: Bot[] = [];
  private hf: Heightfield;

  constructor(hf: Heightfield, routes: Route[], count = 8) {
    this.hf = hf;
    const rnd = mulberry32(99);
    const pool = routes.filter((r) => r.def.id === 'red' || r.def.id === 'blue' || r.def.id === 'olimpia');
    for (let i = 0; i < count; i++) {
      const route = pool[i % pool.length];
      const model = new SkierModel(PALETTE[i % PALETTE.length]);
      model.root.scale.setScalar(0.95 + rnd() * 0.1);
      this.group.add(model.root);
      this.bots.push({
        model, route,
        // olimpia bots only on the lower half (not in the Schuss)
        s: route.def.id === 'olimpia' ? route.length * (0.4 + rnd() * 0.5) : rnd() * route.length,
        speed: route.def.difficulty === 'blue' ? 7 + rnd() * 3 : 10 + rnd() * 5,
        phase: rnd() * 10, amp: 4 + rnd() * 6, freq: 0.04 + rnd() * 0.03,
        yaw: 0, lean: 0, pose: { ...DEFAULT_POSE }, prev: new THREE.Vector3(),
      });
    }
  }

  update(dt: number, camPos: THREE.Vector3) {
    const n = new THREE.Vector3();
    const pos = new THREE.Vector3();
    for (const b of this.bots) {
      b.s += b.speed * dt;
      const end = b.route.length - 8;
      if (b.s > end) b.s = b.route.def.id === 'olimpia' ? b.route.length * 0.38 : 5;
      const p = b.route.pointAt(b.s);
      const [rx, rz] = b.route.rightAt(p.idx);
      const half = b.route.widthAt(b.s).width / 2 - 3;
      const off = Math.sin(b.s * b.freq + b.phase) * Math.min(b.amp, half);
      const offD = Math.cos(b.s * b.freq + b.phase) * Math.min(b.amp, half) * b.freq;
      pos.set(p.x + rx * off, 0, p.z + rz * off);
      pos.y = this.hf.height(pos.x, pos.z);
      const dx = p.tx + rx * offD;
      const dz = p.tz + rz * offD;
      const yaw = Math.atan2(dx, dz);
      let dy = yaw - b.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      b.yaw += dy * Math.min(1, dt * 8);
      const latAcc = -Math.sin(b.s * b.freq + b.phase) * Math.min(b.amp, half) * b.freq * b.freq * b.speed * b.speed;
      b.lean += (Math.atan(latAcc / 9.81) * 1.2 - b.lean) * Math.min(1, dt * 5);
      const far = pos.distanceToSquared(camPos) > 900 * 900;
      b.model.root.visible = !far;
      if (far) continue;
      this.hf.normal(pos.x, pos.z, n);
      b.model.place(pos, b.yaw, n);
      b.pose.lean = b.lean;
      b.pose.crouch = 0.3;
      b.model.pose(b.pose);
    }
  }

  setVisible(v: boolean) {
    this.group.visible = v;
  }
}
