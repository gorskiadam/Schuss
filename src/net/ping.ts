// "Find me" ping (M online): a trail of glowing chevrons drawn on the snow from you to the player who pinged,
// following them as they move, for a few seconds. Your teammates (or everyone, in free-for-all) see it.
import * as THREE from 'three';
import type { Heightfield } from '../world/heightfield';

export const PING_SECONDS = 15;
const MAX_MARKS = 160;
/** metres between chevrons (more spread out when the other player is far away) */
const GAP = 4;

function chevron(): THREE.BufferGeometry {
  // a flat arrow head pointing +z, lying on the snow
  const g = new THREE.BufferGeometry();
  const v = new Float32Array([
    -0.9, 0, -0.5, 0, 0, 0.6, 0, 0, 0.1,
    0.9, 0, -0.5, 0, 0, 0.1, 0, 0, 0.6,
  ]);
  g.setAttribute('position', new THREE.BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}

export class PingTrail {
  readonly mesh: THREE.InstancedMesh;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private s = new THREE.Vector3(1, 1, 1);
  private p = new THREE.Vector3();
  private up = new THREE.Vector3(0, 1, 0);
  until = 0;

  constructor(color: string) {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color), transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
    this.mesh = new THREE.InstancedMesh(chevron(), mat, MAX_MARKS);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.count = 0;
  }

  /** draw the trail from `from` (us) to `to` (them); time = seconds, for the little running pulse */
  update(from: THREE.Vector3, to: THREE.Vector3, hf: Heightfield, time: number, left: number) {
    const dx = to.x - from.x, dz = to.z - from.z;
    const d = Math.hypot(dx, dz);
    if (d < 6) {
      this.mesh.count = 0;
      return;
    }
    const gap = Math.max(GAP, d / MAX_MARKS);
    const n = Math.min(MAX_MARKS, Math.floor((d - 3) / gap));
    const yaw = Math.atan2(dx, dz);
    this.q.setFromAxisAngle(this.up, yaw);
    const pulse = (time * 18) % (gap * 6);
    for (let i = 0; i < n; i++) {
      const along = 3 + i * gap;
      const x = from.x + (dx / d) * along, z = from.z + (dz / d) * along;
      this.p.set(x, hf.height(x, z) + 0.12, z);
      // a brighter wave runs along the trail toward them
      const k = Math.abs(((along - pulse) % (gap * 6)) - gap * 3) < gap ? 1.35 : 1;
      this.s.setScalar(k);
      this.m.compose(this.p, this.q, this.s);
      this.mesh.setMatrixAt(i, this.m);
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    (this.mesh.material as THREE.MeshBasicMaterial).opacity = Math.min(0.85, left / 2);
  }

  dispose() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
  }
}
