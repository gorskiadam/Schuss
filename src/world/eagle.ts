// A golden eagle: once in a while (3% of games) it dives out of the sky, grabs you, climbs high and drops you.
// The game drives where it goes (Game.updateEagle); this is the bird and its wingbeat.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { paint, M } from './wildlife';

const BROWN = 0x4a3220;
const DARK = 0x2c1d12;
const GOLD = 0xb98a3e;
const YELLOW = 0xf2c230;
const HOOK = 0x2a2a2a;

export class Eagle {
  readonly root = new THREE.Group();
  private body = new THREE.Group();
  private head = new THREE.Group();
  private wingL = new THREE.Group();
  private wingR = new THREE.Group();
  private talons: THREE.Mesh;
  pos = new THREE.Vector3();
  vel = new THREE.Vector3();
  yaw = 0;
  flap = 0;
  /** 1 = gliding on spread wings, 0 = flapping hard */
  glide = 1;
  /** legs reaching forward to grab */
  reach = 0;

  constructor() {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
    // torpedo body, wedge tail, golden nape, yellow feet
    const prof = [[0.001, -0.55], [0.1, -0.45], [0.17, -0.2], [0.19, 0.05], [0.15, 0.28], [0.08, 0.4], [0.001, 0.44]].map(([r, y]) => new THREE.Vector2(r, y));
    const body = paint(new THREE.LatheGeometry(prof, 16), BROWN, M(0, 0, 0, Math.PI / 2, 0, 0, 1, 1, 0.85));
    const tail = paint(new THREE.BoxGeometry(0.34, 0.03, 0.42), DARK, M(0, 0.02, -0.68));
    const bm = new THREE.Mesh(mergeGeometries([body, tail])!, mat);
    bm.castShadow = true;
    this.body.add(bm);
    this.head.position.set(0, 0.06, 0.46);
    const head = mergeGeometries([
      paint(new THREE.SphereGeometry(0.14, 14, 10), GOLD, M(0, 0.02, 0, 0, 0, 0, 1, 0.92, 1.15)),
      paint(new THREE.SphereGeometry(0.1, 10, 8), BROWN, M(0, -0.03, 0.06, 0, 0, 0, 1, 0.8, 1)),
      // big hooked beak: yellow base, dark hook
      paint(new THREE.ConeGeometry(0.05, 0.16, 8), YELLOW, M(0, -0.01, 0.2, Math.PI / 2, 0, 0)),
      paint(new THREE.ConeGeometry(0.03, 0.08, 6), HOOK, M(0, -0.04, 0.28, Math.PI / 2 + 0.9, 0, 0)),
      // fierce eyes under a brow
      paint(new THREE.SphereGeometry(0.024, 8, 6), 0x8a5a10, M(-0.075, 0.035, 0.1)),
      paint(new THREE.SphereGeometry(0.024, 8, 6), 0x8a5a10, M(0.075, 0.035, 0.1)),
      paint(new THREE.SphereGeometry(0.013, 6, 4), 0x000000, M(-0.083, 0.037, 0.115)),
      paint(new THREE.SphereGeometry(0.013, 6, 4), 0x000000, M(0.083, 0.037, 0.115)),
      paint(new THREE.BoxGeometry(0.2, 0.025, 0.06), BROWN, M(0, 0.065, 0.1, 0.25)),
    ])!;
    this.head.add(new THREE.Mesh(head, mat));
    this.body.add(this.head);
    // legs and talons (they swing forward to grab)
    const legs: THREE.BufferGeometry[] = [];
    for (const sx of [-1, 1]) {
      legs.push(paint(new THREE.CylinderGeometry(0.04, 0.035, 0.28, 6), BROWN, M(sx * 0.08, -0.14, 0, 0, 0, 0)));
      legs.push(paint(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 6), YELLOW, M(sx * 0.08, -0.32, 0, 0, 0, 0)));
      for (const a of [-0.5, 0, 0.5, Math.PI]) {
        legs.push(paint(new THREE.ConeGeometry(0.014, 0.1, 5), HOOK, M(sx * 0.08 + Math.sin(a) * 0.04, -0.4, Math.cos(a) * 0.05, Math.cos(a) * 2, 0, -Math.sin(a) * 2)));
      }
    }
    this.talons = new THREE.Mesh(mergeGeometries(legs)!, mat);
    this.talons.position.set(0, -0.05, -0.1);
    this.body.add(this.talons);
    // long, broad wings with spread "fingers" at the tips
    for (const sx of [-1, 1]) {
      const parts: THREE.BufferGeometry[] = [
        paint(new THREE.BoxGeometry(0.9, 0.04, 0.42), BROWN, M(sx * 0.45, 0, 0)),
        paint(new THREE.BoxGeometry(0.5, 0.035, 0.36), DARK, M(sx * 1.12, 0, -0.03, 0, sx * 0.08, 0)),
        paint(new THREE.BoxGeometry(0.9, 0.02, 0.12), GOLD, M(sx * 0.45, 0.025, 0.17)),
      ];
      for (let k = 0; k < 5; k++) {
        parts.push(paint(new THREE.BoxGeometry(0.34, 0.02, 0.06), DARK, M(sx * 1.5, 0, 0.12 - k * 0.075, 0, sx * (0.32 - k * 0.15), 0)));
      }
      const w = new THREE.Mesh(mergeGeometries(parts)!, mat);
      w.castShadow = true;
      const pivot = sx < 0 ? this.wingL : this.wingR;
      pivot.position.set(sx * 0.12, 0.08, 0.1);
      pivot.add(w);
      this.body.add(pivot);
    }
    this.root.add(this.body);
    this.root.scale.setScalar(1.6);
    this.root.visible = false;
  }

  pose(dt: number) {
    this.root.position.copy(this.pos);
    const hs = Math.hypot(this.vel.x, this.vel.z);
    if (hs > 0.5) {
      const ty = Math.atan2(this.vel.x, this.vel.z);
      const dy = Math.atan2(Math.sin(ty - this.yaw), Math.cos(ty - this.yaw));
      this.yaw += dy * Math.min(1, dt * 5);
    }
    const pitch = -Math.atan2(this.vel.y, Math.max(1, hs)) * 0.8;
    this.root.rotation.set(pitch, this.yaw, 0, 'YXZ');
    this.flap += dt * (5 + (1 - this.glide) * 4);
    const beat = Math.sin(this.flap) * (0.15 + (1 - this.glide) * 0.75);
    this.wingL.rotation.z = -beat;
    this.wingR.rotation.z = beat;
    this.talons.rotation.x = -this.reach * 1.2;
    this.head.rotation.x = Math.max(-0.5, Math.min(0.5, -pitch * 0.6));
  }
}
