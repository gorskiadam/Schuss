// Camera modes: chase / close chase / helmet / TV trackside, lift cams, title flyover, photo free cam.
import * as THREE from 'three';
import type { Heightfield } from '../world/heightfield';
import type { Route } from '../world/routes';

export type SkiCam = 'chase' | 'close' | 'helmet' | 'tv';
export const SKI_CAMS: SkiCam[] = ['chase', 'close', 'helmet', 'tv'];
export type LiftCam = 'chair' | 'back' | 'side';
export const LIFT_CAMS: LiftCam[] = ['chair', 'back', 'side'];

export interface SkierView {
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  yaw: number;
  speed: number;
  tuck: number;
  grounded: boolean;
  crashed: boolean;
}

export class CameraRig {
  readonly camera: THREE.PerspectiveCamera;
  private hf: Heightfield;
  baseFov = 70;
  reduceMotion = false;
  skiCam: SkiCam = 'chase';
  liftCam: LiftCam = 'chair';
  private pos = new THREE.Vector3();
  private tmpHead = new THREE.Vector3();
  private look = new THREE.Vector3();
  private smYaw = 0;
  private shakeT = 0;
  shakeAmp = 0;
  private tvAnchor = new THREE.Vector3();
  private tvValid = false;
  lookYaw = 0;
  lookPitch = 0;
  /** mouse look while skiing / flying: swing the camera round you (rad) */
  freeYaw = 0;
  freePitch = 0;
  bump = 0;
  private camOffset = new THREE.Vector3(0, 2, -5);
  private lookOffset = new THREE.Vector3(0, 1, 3);
  /** 0..1 boost amount: widens the FOV */
  boost = 0;
  private initialized = false;

  constructor(hf: Heightfield, aspect: number) {
    this.hf = hf;
    this.camera = new THREE.PerspectiveCamera(70, aspect, 0.15, 90000);
  }

  reset() {
    this.initialized = false;
    this.tvValid = false;
    this.lookYaw = 0;
    this.lookPitch = 0;
    this.freeYaw = 0;
    this.freePitch = 0;
  }

  /**
   * Mouse look: orbit the camera round the head by freeYaw, and tilt the view by freePitch
   * (up: the camera drops and you see the sky; down: it rises and you look at the snow).
   */
  applyFreeLook(pos: THREE.Vector3, look: THREE.Vector3, head: THREE.Vector3) {
    if (Math.abs(this.freeYaw) < 1e-3 && Math.abs(this.freePitch) < 1e-3) return;
    const Y = new THREE.Vector3(0, 1, 0);
    const off = pos.clone().sub(head);
    const d = off.length();
    if (d < 0.6) {
      // first person: just turn the head
      const dir = look.clone().sub(pos);
      const dl = dir.length() || 1;
      dir.applyAxisAngle(Y, this.freeYaw);
      const hd = Math.hypot(dir.x, dir.z) || 1;
      const el = THREE.MathUtils.clamp(Math.atan2(dir.y, hd) + this.freePitch, -1.4, 1.4);
      look.set(pos.x + (dir.x / hd) * Math.cos(el) * dl, pos.y + Math.sin(el) * dl, pos.z + (dir.z / hd) * Math.cos(el) * dl);
      return;
    }
    off.applyAxisAngle(Y, this.freeYaw);
    const hd = Math.hypot(off.x, off.z) || 1;
    const el = THREE.MathUtils.clamp(Math.atan2(off.y, hd) - this.freePitch * 0.55, -0.12, 1.4);
    pos.set(head.x + (off.x / hd) * Math.cos(el) * d, head.y + Math.sin(el) * d, head.z + (off.z / hd) * Math.cos(el) * d);
    this.groundClamp(pos, 0.7);
    const lo = look.clone().sub(head).applyAxisAngle(Y, this.freeYaw);
    look.copy(head).add(lo);
    // tilt the view itself too, so you can look right up at the sky or down at your skis
    look.y += Math.tan(THREE.MathUtils.clamp(this.freePitch, -1.2, 1.2)) * Math.max(3, pos.distanceTo(look)) * 0.7;
  }

  addShake(a: number) {
    if (!this.reduceMotion) this.shakeAmp = Math.min(1.5, this.shakeAmp + a);
  }

  /** solid buildings: the camera never goes inside one */
  solid: ((x: number, y: number, z: number) => boolean) | null = null;

  /** pull the camera toward the target until it is out of any building */
  private keepOutOfSolids(p: THREE.Vector3, target: THREE.Vector3) {
    if (!this.solid || !this.solid(p.x, p.y, p.z)) return;
    const d = p.clone().sub(target);
    for (let k = 1; k <= 12; k++) {
      const f = 1 - k / 12;
      const x = target.x + d.x * f, y = target.y + d.y * f, z = target.z + d.z * f;
      if (!this.solid(x, y, z) || k === 12) {
        p.set(x, y, z);
        return;
      }
    }
  }

  private groundClamp(p: THREE.Vector3, min = 1.2) {
    const g = this.hf.height(p.x, p.z);
    if (p.y < g + min) p.y = g + min;
  }

  skiing(dt: number, s: SkierView, route: Route | null, progressS: number) {
    const cam = this.camera;
    const speedKmh = s.speed * 3.6;
    const velYaw = s.speed > 2 ? Math.atan2(s.vel.x, s.vel.z) : s.yaw;
    if (!this.initialized) this.smYaw = velYaw;
    let dy = velYaw - this.smYaw;
    while (dy > Math.PI) dy -= Math.PI * 2;
    while (dy < -Math.PI) dy += Math.PI * 2;
    this.smYaw += dy * Math.min(1, dt * (this.skiCam === 'helmet' ? 9 : 3.2));
    const fwd = new THREE.Vector3(Math.sin(this.smYaw), 0, Math.cos(this.smYaw));
    const tuckDrop = s.tuck * 0.55;
    let desired = new THREE.Vector3();
    const target = s.pos.clone();
    // a little FOV kick for speed, but keep the skier big on screen at 180 km/h
    let fov = this.baseFov + Math.min(12, Math.max(0, speedKmh - 30) * 0.1) + this.boost * 5;
    if (this.skiCam === 'chase') {
      const back = 4.9 + Math.min(0.8, s.speed * 0.015);
      desired.copy(s.pos).addScaledVector(fwd, -back);
      desired.y = Math.max(desired.y, s.pos.y) + 2.2 - tuckDrop;
      this.groundClamp(desired, 1.6);
      target.y += 1.1 - tuckDrop * 0.5;
      target.addScaledVector(fwd, 3);
    } else if (this.skiCam === 'close') {
      desired.copy(s.pos).addScaledVector(fwd, -3.3);
      desired.y = Math.max(desired.y, s.pos.y) + 1.6 - tuckDrop;
      this.groundClamp(desired, 1.0);
      target.y += 0.9 - tuckDrop * 0.5;
      target.addScaledVector(fwd, 3);
    } else if (this.skiCam === 'helmet') {
      const skiF = new THREE.Vector3(Math.sin(s.yaw), 0, Math.cos(s.yaw));
      desired.copy(s.pos);
      desired.y += 1.62 - s.tuck * 0.75;
      desired.addScaledVector(skiF, 0.15 + s.tuck * 0.3);
      target.copy(desired).addScaledVector(fwd, 10);
      target.y = this.hf.height(target.x, target.z) + 1.2;
      fov += 6;
    } else {
      // TV trackside: fixed points beside the course, cut when the skier passes
      if (!this.tvValid || this.tvAnchor.distanceTo(s.pos) > 70 || this.passed(s)) {
        this.placeTv(s, route, progressS);
      }
      desired.copy(this.tvAnchor);
      target.copy(s.pos);
      target.y += 0.9;
      const d = this.tvAnchor.distanceTo(s.pos);
      fov = THREE.MathUtils.clamp(2 * Math.atan(5.5 / Math.max(d, 1)) * (180 / Math.PI), 9, 55);
      cam.position.copy(desired);
      this.look.lerp(target, this.initialized ? Math.min(1, dt * 12) : 1);
      cam.lookAt(this.look);
      this.applyFov(fov, dt);
      this.initialized = true;
      return;
    }
    if (s.crashed) {
      desired = s.pos.clone().add(new THREE.Vector3(4, 3, -4));
      this.groundClamp(desired, 2);
    }
    // smooth the camera's offset from the skier, not its absolute position: no lag at 180 km/h
    const k = this.initialized ? Math.min(1, dt * (this.skiCam === 'helmet' ? 30 : 7)) : 1;
    this.camOffset.lerp(desired.clone().sub(s.pos), k);
    this.lookOffset.lerp(target.clone().sub(s.pos), this.initialized ? Math.min(1, dt * 12) : 1);
    this.pos.copy(s.pos).add(this.camOffset);
    this.groundClamp(this.pos, 1.0);
    this.keepOutOfSolids(this.pos, this.tmpHead.copy(s.pos).setY(s.pos.y + 1.4));
    this.look.copy(s.pos).add(this.lookOffset);
    this.applyFreeLook(this.pos, this.look, this.tmpHead.copy(s.pos).setY(s.pos.y + 1.4));
    cam.position.copy(this.pos);
    // shake at high speed
    const shake = this.reduceMotion ? 0 : Math.max(0, speedKmh - 70) / 90 * 0.05 + this.shakeAmp * 0.18;
    this.shakeT += dt * 30;
    cam.position.x += Math.sin(this.shakeT * 1.3) * shake;
    cam.position.y += Math.sin(this.shakeT * 1.7 + 1) * shake;
    this.shakeAmp = Math.max(0, this.shakeAmp - dt * 2.5);
    cam.lookAt(this.look);
    if (this.skiCam === 'helmet') cam.rotateZ(-0.0);
    this.applyFov(fov, dt);
    this.initialized = true;
  }

  private passed(s: SkierView) {
    const to = this.tvAnchor.clone().sub(s.pos);
    const v = s.vel.clone();
    v.y = 0;
    to.y = 0;
    return v.lengthSq() > 4 && to.dot(v) < -to.length() * v.length() * 0.6 && to.length() > 25;
  }

  private placeTv(s: SkierView, route: Route | null, progressS: number) {
    const ahead = 55;
    let x: number, z: number;
    if (route) {
      const p = route.pointAt(Math.min(route.length, progressS + ahead));
      const [rx, rz] = route.rightAt(p.idx);
      const side = Math.floor(progressS / 150) % 2 ? 1 : -1;
      const off = route.widthAt(progressS + ahead).width / 2 + 6;
      x = p.x + rx * off * side;
      z = p.z + rz * off * side;
    } else {
      const f = new THREE.Vector3(s.vel.x, 0, s.vel.z).normalize();
      x = s.pos.x + f.x * ahead + f.z * 15;
      z = s.pos.z + f.z * ahead - f.x * 15;
    }
    this.tvAnchor.set(x, this.hf.height(x, z) + 3.2, z);
    this.tvValid = true;
  }

  private applyFov(fov: number, dt: number) {
    const cam = this.camera;
    cam.fov += (fov - cam.fov) * Math.min(1, dt * 3);
    cam.updateProjectionMatrix();
  }

  /** riding a chair: seat position + chair orientation (yaw) */
  lift(dt: number, seat: THREE.Vector3, chairYaw: number, liftDir: THREE.Vector2, dragX: number, dragY: number) {
    const cam = this.camera;
    this.lookYaw -= dragX * 0.004;
    this.lookPitch = THREE.MathUtils.clamp(this.lookPitch - dragY * 0.004, -1.2, 1.0);
    this.lookYaw *= 1 - Math.min(1, dt * 0.15);
    const fwd = new THREE.Vector3(Math.sin(chairYaw), 0, Math.cos(chairYaw));
    const side = new THREE.Vector3(fwd.z, 0, -fwd.x);
    let pos: THREE.Vector3;
    let baseYaw = chairYaw;
    let basePitch = 0.08;
    if (this.liftCam === 'chair') {
      pos = seat.clone().add(new THREE.Vector3(0, 1.15, 0)).addScaledVector(fwd, 0.1);
      basePitch = 0.05;
    } else if (this.liftCam === 'back') {
      pos = seat.clone().add(new THREE.Vector3(0, 1.7, 0)).addScaledVector(fwd, 1.4);
      baseYaw = chairYaw + Math.PI;
      basePitch = -0.25;
    } else {
      pos = seat.clone().add(new THREE.Vector3(0, 0.8, 0)).addScaledVector(side, 9).addScaledVector(fwd, -4);
      baseYaw = Math.atan2(-side.x, -side.z) - 0.35;
      basePitch = 0.05;
    }
    void liftDir;
    // bump at towers
    pos.y += Math.sin(this.bump * 25) * this.bump * 0.12;
    this.bump = Math.max(0, this.bump - dt * 1.5);
    this.pos.copy(pos);
    cam.position.copy(pos);
    const yaw = baseYaw + this.lookYaw;
    const pitch = basePitch + this.lookPitch;
    const dir = new THREE.Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
    this.look.copy(pos).add(dir.multiplyScalar(10));
    cam.lookAt(this.look);
    this.applyFov(this.baseFov, dt);
    this.initialized = true;
  }

  /** third person while boarding / waiting */
  orbit(dt: number, target: THREE.Vector3, yaw: number, dist = 9, height = 3.5) {
    const desired = target.clone().add(new THREE.Vector3(-Math.sin(yaw) * dist + Math.cos(yaw) * 3, height, -Math.cos(yaw) * dist - Math.sin(yaw) * 3));
    this.groundClamp(desired, 1.5);
    this.pos.lerp(desired, this.initialized ? Math.min(1, dt * 3) : 1);
    this.look.lerp(target.clone().add(new THREE.Vector3(0, 1.2, 0)), this.initialized ? Math.min(1, dt * 5) : 1);
    this.camera.position.copy(this.pos);
    this.camera.lookAt(this.look);
    this.applyFov(this.baseFov, dt);
    this.initialized = true;
  }

  /** scripted camera (flyover / photo free cam) */
  set(pos: THREE.Vector3, look: THREE.Vector3, fov?: number) {
    this.pos.copy(pos);
    this.look.copy(look);
    this.camera.position.copy(pos);
    this.camera.lookAt(look);
    if (fov) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
    this.initialized = true;
  }
}
