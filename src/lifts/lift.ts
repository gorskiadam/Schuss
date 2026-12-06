// Chairlifts: cable loop with towers + sheaves, chairs at real spacing, detachable stations, boarding / riding.
import * as THREE from 'three';
import type { LiftDef } from '../data/course';
import type { Heightfield } from '../world/heightfield';
import { speedAt, type SpeedProfile } from './liftMath';
import { mulberry32 } from '../core/noise';
import type { Obstacle } from '../world/trees';
import { mergeGeometries as mergeAttr } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const HANGER = 2.45; // grip -> seat
const STATION_CABLE = 0.5 + HANGER; // cable height above the station floor

export class Lift {
  readonly def: LiftDef;
  readonly group = new THREE.Group();
  private hf: Heightfield;
  /** dense loop polyline */
  private px: Float32Array;
  private py: Float32Array;
  private pz: Float32Array;
  private ps: Float32Array;
  readonly loop: number;
  readonly profile: SpeedProfile;
  /** cumulative travel time at each sample */
  private pt: Float32Array;
  readonly period: number;
  readonly chairCount: number;
  readonly interval: number;
  time = 0;
  readonly loadS: number;
  readonly unloadS: number;
  readonly towerS: number[] = [];
  readonly upLength: number;
  readonly u: THREE.Vector2;
  readonly right: THREE.Vector2;
  readonly bottom: THREE.Vector3;
  readonly top: THREE.Vector3;
  private chairs: THREE.InstancedMesh;
  private riders: THREE.InstancedMesh;
  /** the riders' helmets, faces, pants, boots and skis (not tinted per rider) */
  private riderGear: THREE.InstancedMesh;
  private cushion = 0x1f3c78;
  private occupied: boolean[] = [];
  private riderSlot: number[] = [];
  playerChair = -1;
  private wheels: THREE.Mesh[] = [];
  readonly loadZone: { x: number; z: number; r: number };
  /** the blue boards: stand on one and a chair takes you (up at the bottom, down at the top) */
  readonly upBoard: { x: number; z: number };
  readonly downBoard: { x: number; z: number; s: number };
  readonly seatSpacing: number;
  /** towers and station buildings you can crash into */
  readonly obstacles: Obstacle[] = [];
  readonly chairWidth: number;

  constructor(def: LiftDef, hf: Heightfield) {
    this.def = def;
    this.hf = hf;
    const B = new THREE.Vector2(def.bottom[0], def.bottom[1]);
    const T = new THREE.Vector2(def.top[0], def.top[1]);
    this.u = T.clone().sub(B).normalize();
    // right of travel (looking uphill): (-uz, ux) per routes convention
    this.right = new THREE.Vector2(-this.u.y, this.u.x);
    const hB = hf.height(B.x, B.y);
    const hT = hf.height(T.x, T.y);
    this.bottom = new THREE.Vector3(B.x, hB, B.y);
    this.top = new THREE.Vector3(T.x, hT, T.y);
    const half = def.gauge / 2;
    const span = B.distanceTo(T);

    // tower positions along the line (avoid stations)
    const towerD: number[] = [];
    const nT = Math.max(1, Math.round((span - 60) / def.towerSpacing));
    for (let i = 0; i < nT; i++) towerD.push(32 + ((span - 64) * (i + 0.5)) / nT);
    const ground = (d: number) => {
      const x = B.x + this.u.x * d;
      const z = B.y + this.u.y * d;
      return Math.max(
        hf.height(x + this.right.x * half, z + this.right.y * half),
        hf.height(x - this.right.x * half, z - this.right.y * half),
      );
    };
    // cable support points: station, towers, station
    const sup: { d: number; y: number }[] = [{ d: 0, y: hB + STATION_CABLE }];
    for (const d of towerD) sup.push({ d, y: ground(d) + def.cableHeight });
    sup.push({ d: span, y: hT + STATION_CABLE });
    // raise towers until the cable clears the ground between supports
    for (let it = 0; it < 6; it++) {
      for (let i = 0; i < sup.length - 1; i++) {
        const a = sup[i], b = sup[i + 1];
        for (let d = a.d + 4; d < b.d - 4; d += 4) {
          const t = (d - a.d) / (b.d - a.d);
          const sag = 4 * t * (1 - t) * 0.012 * (b.d - a.d);
          const y = a.y + (b.y - a.y) * t - sag;
          const need = ground(d) + 5.5 - y;
          if (need > 0) {
            if (i + 1 < sup.length - 1) sup[i + 1].y += need * 0.6;
            if (i > 0) sup[i].y += need * 0.6;
          }
        }
      }
    }
    const cableY = (d: number) => {
      for (let i = 0; i < sup.length - 1; i++) {
        const a = sup[i], b = sup[i + 1];
        if (d >= a.d && d <= b.d) {
          const t = (d - a.d) / (b.d - a.d || 1);
          const sag = 4 * t * (1 - t) * 0.012 * (b.d - a.d);
          return a.y + (b.y - a.y) * t - sag;
        }
      }
      return sup[sup.length - 1].y;
    };

    // build the loop: up line (right side), top bullwheel, down line, bottom bullwheel
    const pts: THREE.Vector3[] = [];
    const step = 2;
    const at = (d: number, side: number) =>
      new THREE.Vector3(B.x + this.u.x * d + this.right.x * half * side, cableY(d), B.y + this.u.y * d + this.right.y * half * side);
    for (let d = 0; d < span; d += step) pts.push(at(d, 1));
    const nUp = pts.length;
    const wheel = (center: THREE.Vector2, y: number, fromSide: number) => {
      const seg = 18;
      for (let k = 0; k <= seg; k++) {
        const a = (k / seg) * Math.PI;
        // rotate from +right side through +u (top) or -u (bottom) to -right side
        const dirU = fromSide > 0 ? Math.sin(a) : -Math.sin(a);
        const dirR = Math.cos(a) * fromSide;
        pts.push(
          new THREE.Vector3(
            center.x + this.u.x * dirU * half + this.right.x * dirR * half,
            y,
            center.y + this.u.y * dirU * half + this.right.y * dirR * half,
          ),
        );
      }
    };
    wheel(T, hT + STATION_CABLE, 1);
    for (let d = span; d > 0; d -= step) pts.push(at(d, -1));
    wheel(B, hB + STATION_CABLE, -1);
    const n = pts.length;
    this.px = new Float32Array(n);
    this.py = new Float32Array(n);
    this.pz = new Float32Array(n);
    this.ps = new Float32Array(n);
    let acc = 0;
    for (let i = 0; i < n; i++) {
      if (i > 0) acc += pts[i].distanceTo(pts[i - 1]);
      this.px[i] = pts[i].x;
      this.py[i] = pts[i].y;
      this.pz[i] = pts[i].z;
      this.ps[i] = acc;
    }
    this.loop = acc + pts[n - 1].distanceTo(pts[0]);
    // loop distance s is 3D arc length: map horizontal line distances to it
    const sAtD = (d: number) => {
      const f = Math.max(0, Math.min(nUp - 1, d / step));
      const i = Math.floor(f);
      const j = Math.min(nUp - 1, i + 1);
      return this.ps[i] + (this.ps[j] - this.ps[i]) * (f - i);
    };
    const upArc = this.ps[nUp - 1] + pts[nUp - 1].distanceTo(pts[nUp]);
    this.upLength = upArc;
    const topWheelS = upArc;
    const wheelLen = Math.PI * half;

    // speed profile
    const detach = def.type === 'detachable';
    const zoneIn = detach ? 26 : 0;
    this.profile = {
      loop: this.loop,
      lineSpeed: def.lineSpeed,
      stationSpeed: def.stationSpeed,
      slowZones: detach
        ? [
            [this.loop - wheelLen - zoneIn, zoneIn],
            [topWheelS - zoneIn, topWheelS + wheelLen + zoneIn],
          ]
        : [],
      ramp: 16,
    };
    this.loadS = sAtD(detach ? 12 : 5);
    this.unloadS = upArc - (detach ? 10 : 4);
    for (const d of towerD) this.towerS.push(sAtD(d));

    // travel time table
    this.pt = new Float32Array(n + 1);
    let tt = 0;
    for (let i = 1; i < n; i++) {
      const ds = this.ps[i] - this.ps[i - 1];
      tt += ds / speedAt(this.profile, this.ps[i - 1] + ds / 2);
      this.pt[i] = tt;
    }
    const lastDs = this.loop - this.ps[n - 1];
    tt += lastDs / speedAt(this.profile, this.ps[n - 1] + lastDs / 2);
    this.pt[n] = tt;
    this.period = tt;
    this.chairCount = Math.max(4, Math.round(this.period / (def.spacing / def.lineSpeed)));
    this.interval = this.period / this.chairCount;
    this.seatSpacing = def.seats === 4 ? 0.62 : 0.6;
    this.chairWidth = this.seatSpacing * def.seats + 0.2;

    // ----- visuals
    const metal = new THREE.MeshStandardMaterial({ color: 0x6f7880, roughness: 0.45, metalness: 0.7 });
    const paint = new THREE.MeshStandardMaterial({ color: detach ? 0x2c3238 : 0x2f6b4f, roughness: 0.5, metalness: 0.3 });
    const seatMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.25 });
    this.cushion = detach ? 0x1f3c78 : 0x9a2f27;

    // towers
    for (let i = 1; i < sup.length - 1; i++) {
      const d = sup[i].d;
      const gx = B.x + this.u.x * d;
      const gz = B.y + this.u.y * d;
      const gy = Math.min(hf.height(gx, gz), ground(d));
      const h = sup[i].y - gy + 0.6;
      const tower = new THREE.Group();
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.5, h, 8), paint);
      col.position.y = h / 2;
      col.castShadow = true;
      tower.add(col);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(def.gauge + 1.4, 0.35, 0.4), paint);
      arm.position.y = h - 0.1;
      arm.castShadow = true;
      tower.add(arm);
      for (const side of [-1, 1]) {
        const sheave = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.3, 2.6), metal);
        sheave.position.set(side * half, h - 0.55, 0);
        tower.add(sheave);
        for (let w = -1; w <= 1; w++) {
          const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 10), metal);
          wh.rotation.z = Math.PI / 2;
          wh.position.set(side * half, h - 0.62, w * 0.8);
          tower.add(wh);
        }
      }
      // ladder hint
      const lad = new THREE.Mesh(new THREE.BoxGeometry(0.4, h * 0.95, 0.05), metal);
      lad.position.set(0, h * 0.48, 0.5);
      tower.add(lad);
      tower.position.set(gx, gy, gz);
      this.obstacles.push({ x: gx, z: gz, r: 0.75, kind: 'post' });
      tower.rotation.y = Math.atan2(this.right.x, this.right.y) - Math.PI / 2;
      this.group.add(tower);
    }

    // cable
    const curvePts = pts.map((p) => p.clone());
    curvePts.push(pts[0].clone());
    const cablePos: number[] = [];
    for (let i = 0; i < curvePts.length - 1; i++) {
      cablePos.push(curvePts[i].x, curvePts[i].y, curvePts[i].z, curvePts[i + 1].x, curvePts[i + 1].y, curvePts[i + 1].z);
    }
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(cablePos, 3));
    const cable = new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x1a1a1a }));
    this.group.add(cable);
    // thick tube near the stations / where the player looks: cheap enough for the whole loop
    const tubeCurve = new THREE.CatmullRomCurve3(curvePts, false, 'catmullrom', 0);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(tubeCurve, Math.min(2400, curvePts.length), 0.03, 4, false),
      new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.4, metalness: 0.6 }),
    );
    this.group.add(tube);

    // stations
    for (const [st, h, isTop] of [
      [B, hB, false],
      [T, hT, true],
    ] as [THREE.Vector2, number, boolean][]) {
      const g = new THREE.Group();
      const wheelM = new THREE.Mesh(new THREE.CylinderGeometry(half, half, 0.3, 28), metal);
      wheelM.position.y = STATION_CABLE + 0.15;
      this.wheels.push(wheelM);
      g.add(wheelM);
      const back = isTop ? 1 : -1;
      if (detach) {
        // big modern terminal hood over the station track
        const hood = new THREE.Mesh(new THREE.BoxGeometry(def.gauge + 4.5, 1.6, 30), new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.4, metalness: 0.3 }));
        hood.position.set(0, STATION_CABLE + 2.6, back * 6);
        hood.castShadow = true;
        g.add(hood);
        for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.4, STATION_CABLE + 2, 0.4), paint);
          post.position.set(sx * (half + 1.8), (STATION_CABLE + 2) / 2, back * 6 + sz * 13);
          g.add(post);
        }
        const house = new THREE.Mesh(new THREE.BoxGeometry(def.gauge + 6, 5, 8), new THREE.MeshStandardMaterial({ color: 0x8f9aa4, roughness: 0.7 }));
        house.position.set(0, 2.5, back * 24);
        house.castShadow = true;
        g.add(house);
      } else {
        // old fixed-grip: open bullwheel on a frame + small hut
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.6, STATION_CABLE + 0.6, 0.6), paint);
        frame.position.set(0, (STATION_CABLE + 0.6) / 2, back * 0.5);
        const beam = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 6), paint);
        beam.position.set(0, STATION_CABLE + 0.5, back * 2.5);
        const hut = new THREE.Mesh(new THREE.BoxGeometry(4, 3, 4), new THREE.MeshStandardMaterial({ color: 0x7a5236, roughness: 0.9 }));
        hut.position.set(half + 5, 1.5, back * 3);
        hut.castShadow = true;
        const roof = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.4, 4.6), new THREE.MeshStandardMaterial({ color: 0xf2f4f7 }));
        roof.position.set(half + 5, 3.2, back * 3);
        g.add(frame, beam, hut, roof);
      }
      g.position.set(st.x, h, st.y);
      g.rotation.y = Math.atan2(this.u.x, this.u.y);
      this.group.add(g);
      if (detach) {
        this.obstacles.push({ x: st.x + this.u.x * back * 24, z: st.y + this.u.y * back * 24, r: 6, kind: 'building' });
      } else {
        const hx = st.x + this.right.x * (half + 5) + this.u.x * back * 3;
        const hz = st.y + this.right.y * (half + 5) + this.u.y * back * 3;
        this.obstacles.push({ x: hx, z: hz, r: 2.6, kind: 'building' });
      }
    }

    // loading zone marker (blue board on the snow)
    const lp = this.pointAt(this.loadS);
    const zoneX = lp.x - this.u.x * 7;
    const zoneZ = lp.z - this.u.y * 7;
    this.loadZone = { x: zoneX, z: zoneZ, r: 11 };
    const zoneMat = new THREE.MeshBasicMaterial({ color: 0x2a6ff0, transparent: true, opacity: 0.55, depthWrite: false });
    const zone = new THREE.Mesh(new THREE.PlaneGeometry(this.chairWidth + 0.6, 2.2), zoneMat);
    zone.rotation.x = -Math.PI / 2;
    zone.rotation.z = -Math.atan2(this.u.x, this.u.y) + Math.PI;
    zone.position.set(lp.x, hf.height(lp.x, lp.z) + 0.06, lp.z);
    zone.rotation.order = 'YXZ';
    zone.rotation.set(-Math.PI / 2, 0, 0);
    const zg = new THREE.Group();
    zg.add(zone);
    zg.position.copy(zone.position);
    zone.position.set(0, 0, 0);
    zg.rotation.y = Math.atan2(this.u.x, this.u.y);
    this.group.add(zg);
    this.upBoard = { x: lp.x, z: lp.z };
    // and one at the top, under the down-going chairs (ride back down)
    const ds = upArc + wheelLen + (detach ? 12 : 5);
    const dp = this.pointAt(ds);
    this.downBoard = { x: dp.x, z: dp.z, s: ds };
    const dz = new THREE.Mesh(new THREE.PlaneGeometry(this.chairWidth + 0.6, 2.2), zoneMat);
    dz.rotation.set(-Math.PI / 2, 0, 0);
    const dg = new THREE.Group();
    dg.add(dz);
    dg.position.set(dp.x, hf.height(dp.x, dp.z) + 0.06, dp.z);
    dg.rotation.y = Math.atan2(this.u.x, this.u.y);
    this.group.add(dg);
    // maze posts
    const postGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.1, 5);
    const postMat = new THREE.MeshStandardMaterial({ color: 0x2a6ff0 });
    for (const side of [-1, 1]) {
      for (let k = 1; k <= 3; k++) {
        const x = lp.x - this.u.x * k * 3 + this.right.x * side * (this.chairWidth / 2 + 0.8);
        const z = lp.z - this.u.y * k * 3 + this.right.y * side * (this.chairWidth / 2 + 0.8);
        const p = new THREE.Mesh(postGeo, postMat);
        p.position.set(x, hf.height(x, z) + 0.55, z);
        this.group.add(p);
      }
    }

    // chairs
    const chairGeo = this.chairGeometry(def.seats);
    this.chairs = new THREE.InstancedMesh(chairGeo, seatMat, this.chairCount);
    this.chairs.castShadow = true;
    this.chairs.frustumCulled = false;
    this.group.add(this.chairs);
    // AI riders
    const rnd = mulberry32(def.id === 'lift1' ? 11 : 22);
    const [jacketGeo, gearGeo] = riderGeometry();
    this.riders = new THREE.InstancedMesh(jacketGeo, new THREE.MeshStandardMaterial({ roughness: 0.55 }), this.chairCount * 2);
    this.riders.frustumCulled = false;
    this.riders.castShadow = true;
    this.riderGear = new THREE.InstancedMesh(gearGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.1 }), this.chairCount * 2);
    this.riderGear.frustumCulled = false;
    this.riderGear.castShadow = true;
    this.group.add(this.riderGear);
    const palette = [0xe63b2e, 0x2a6ff0, 0xf2c94c, 0x27ae60, 0x8e44ad, 0x15191b, 0xff8a3d, 0xeeeeee, 0x1aa6a0, 0xd94f8c];
    for (let i = 0; i < this.chairCount * 2; i++) {
      this.riders.setColorAt(i, new THREE.Color(palette[Math.floor(rnd() * palette.length)]));
    }
    for (let i = 0; i < this.chairCount; i++) {
      this.occupied.push(rnd() < def.occupancy);
      this.riderSlot.push(Math.floor(rnd() * def.seats));
    }
    this.group.add(this.riders);
    this.update(0);
  }

  /** a modern chair: tubular hanger, padded seats and backrests, armrests, a safety bar with footrest */
  private chairGeometry(seats: number): THREE.BufferGeometry {
    const w = this.seatSpacing * seats + 0.2;
    const frame = 0x5d666e;
    const dark = 0x23272c;
    const pad = this.cushion;
    const parts: THREE.BufferGeometry[] = [];
    const add = (g: THREE.BufferGeometry, color: number, m: THREE.Matrix4) => parts.push(colored(g, color, m));
    const tube = (a: THREE.Vector3, b: THREE.Vector3, r: number, color = frame) => {
      const d = b.clone().sub(a);
      const g = new THREE.CylinderGeometry(r, r, d.length(), 10, 1);
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
      add(g, color, new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
    };
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const Y = -HANGER;
    // the grip on the cable and the hanger: straight down, bending back behind the backrest
    add(new THREE.BoxGeometry(0.16, 0.2, 0.42), dark, M4(0, 0, -0.15));
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 12), frame, M4(0, -0.02, -0.15, Math.PI / 2));
    tube(V(0, -0.1, -0.15), V(0, Y + 1.15, -0.28), 0.045);
    tube(V(0, Y + 1.15, -0.28), V(0, Y + 0.95, -0.42), 0.045);
    // the frame across the back and down each side to the seat
    tube(V(-w / 2 + 0.05, Y + 0.95, -0.42), V(w / 2 - 0.05, Y + 0.95, -0.42), 0.04);
    for (const sx of [-1, 1]) {
      tube(V((sx * w) / 2 - sx * 0.05, Y + 0.95, -0.42), V((sx * w) / 2, Y + 0.05, -0.18), 0.035);
      tube(V((sx * w) / 2, Y + 0.05, -0.18), V((sx * w) / 2, Y + 0.05, 0.36), 0.03);
      // armrest
      tube(V((sx * w) / 2, Y + 0.32, -0.12), V((sx * w) / 2, Y + 0.32, 0.32), 0.028, dark);
      tube(V((sx * w) / 2, Y + 0.32, 0.32), V((sx * w) / 2, Y + 0.05, 0.36), 0.026);
    }
    // seat pan and padded cushions, one per person, with a seam between
    add(new THREE.BoxGeometry(w, 0.05, 0.52), frame, M4(0, Y - 0.02, 0.1));
    const sw = this.seatSpacing;
    for (let k = 0; k < seats; k++) {
      const x = (k - (seats - 1) / 2) * sw;
      const cushion = new THREE.CapsuleGeometry(0.06, sw - 0.16, 4, 10);
      add(cushion, pad, M4(x, Y + 0.05, 0.13, 0, 0, Math.PI / 2, 1, 1, 3.6));
      // backrest: a padded panel, slightly reclined
      const back = new THREE.CapsuleGeometry(0.05, sw - 0.14, 4, 10);
      add(back, pad, M4(x, Y + 0.42, -0.24, -0.22, 0, Math.PI / 2, 1, 1, 0.55).multiply(new THREE.Matrix4().makeScale(1, 1, 1)));
      add(new THREE.BoxGeometry(sw - 0.06, 0.52, 0.04), pad, M4(x, Y + 0.42, -0.27, -0.22));
    }
    // the safety bar: hinged up above the backrest, down in front of the riders, with a footrest
    tube(V(-w / 2, Y + 0.95, -0.42), V(-w / 2, Y + 0.62, 0.5), 0.025);
    tube(V(w / 2, Y + 0.95, -0.42), V(w / 2, Y + 0.62, 0.5), 0.025);
    tube(V(-w / 2, Y + 0.62, 0.5), V(w / 2, Y + 0.62, 0.5), 0.025);
    tube(V(-w * 0.3, Y + 0.62, 0.5), V(-w * 0.3, Y - 0.42, 0.62), 0.02);
    tube(V(w * 0.3, Y + 0.62, 0.5), V(w * 0.3, Y - 0.42, 0.62), 0.02);
    add(new THREE.BoxGeometry(w * 0.85, 0.03, 0.22), dark, M4(0, Y - 0.43, 0.66));
    return mergeAttr(parts.map((g) => (g.index ? g.toNonIndexed() : g)), false)!;
  }

  /** point on the loop at distance s */
  pointAt(s: number, out = new THREE.Vector3()) {
    const ss = ((s % this.loop) + this.loop) % this.loop;
    let lo = 0, hi = this.ps.length - 1;
    if (ss >= this.ps[hi]) {
      const u = (ss - this.ps[hi]) / (this.loop - this.ps[hi] || 1);
      return out.set(
        this.px[hi] + (this.px[0] - this.px[hi]) * u,
        this.py[hi] + (this.py[0] - this.py[hi]) * u,
        this.pz[hi] + (this.pz[0] - this.pz[hi]) * u,
      );
    }
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (this.ps[m] > ss) hi = m;
      else lo = m;
    }
    const u = (ss - this.ps[lo]) / (this.ps[hi] - this.ps[lo] || 1);
    return out.set(
      this.px[lo] + (this.px[hi] - this.px[lo]) * u,
      this.py[lo] + (this.py[hi] - this.py[lo]) * u,
      this.pz[lo] + (this.pz[hi] - this.pz[lo]) * u,
    );
  }

  /** travel time from loop start to s */
  timeAt(s: number): number {
    const ss = ((s % this.loop) + this.loop) % this.loop;
    let lo = 0, hi = this.ps.length - 1;
    if (ss >= this.ps[hi]) {
      const u = (ss - this.ps[hi]) / (this.loop - this.ps[hi] || 1);
      return this.pt[hi] + (this.pt[hi + 1] - this.pt[hi]) * u;
    }
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (this.ps[m] > ss) hi = m;
      else lo = m;
    }
    const u = (ss - this.ps[lo]) / (this.ps[hi] - this.ps[lo] || 1);
    return this.pt[lo] + (this.pt[hi] - this.pt[lo]) * u;
  }

  /** inverse of timeAt */
  sAtTime(t: number): number {
    const tt = ((t % this.period) + this.period) % this.period;
    let lo = 0, hi = this.pt.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (this.pt[m] > tt) hi = m;
      else lo = m;
    }
    const s0 = lo < this.ps.length ? this.ps[lo] : this.loop;
    const s1 = hi < this.ps.length ? this.ps[hi] : this.loop;
    const u = (tt - this.pt[lo]) / (this.pt[hi] - this.pt[lo] || 1);
    return s0 + (s1 - s0) * u;
  }

  chairPhase(i: number) {
    return this.time - i * this.interval;
  }
  chairS(i: number) {
    return this.sAtTime(this.chairPhase(i));
  }

  /** chair that will next reach the load point, and the wait */
  nextChair(minWait = 0): { index: number; wait: number } {
    const tl = this.timeAt(this.loadS);
    let best = -1;
    let bw = Infinity;
    for (let i = 0; i < this.chairCount; i++) {
      const ph = ((this.chairPhase(i) % this.period) + this.period) % this.period;
      let w = tl - ph;
      while (w < minWait) w += this.period;
      if (w < bw) {
        bw = w;
        best = i;
      }
    }
    return { index: best, wait: bw };
  }

  /** seconds of ride left (lift time) for a chair until the unload point */
  remaining(i: number): number {
    const ph = ((this.chairPhase(i) % this.period) + this.period) % this.period;
    let r = this.timeAt(this.unloadS) - ph;
    if (r < -1) r += this.period;
    return Math.max(0, r);
  }

  rideTotal(): number {
    return this.timeAt(this.unloadS) - this.timeAt(this.loadS);
  }

  private tmpM = new THREE.Matrix4();
  private tmpQ = new THREE.Quaternion();
  private tmpP = new THREE.Vector3();
  private tmpP2 = new THREE.Vector3();
  private tmpS = new THREE.Vector3(1, 1, 1);

  /** chair grip transform */
  chairTransform(i: number, outPos: THREE.Vector3, outQuat: THREE.Quaternion) {
    const s = this.chairS(i);
    this.pointAt(s, outPos);
    this.pointAt(s + 1.5, this.tmpP2);
    const dx = this.tmpP2.x - outPos.x;
    const dz = this.tmpP2.z - outPos.z;
    const yaw = Math.atan2(dx, dz);
    // gentle swing after towers
    let swing = 0;
    for (const ts of this.towerS) {
      const d = s - ts;
      if (d > 0 && d < 25) swing += Math.sin(d * 0.6) * Math.exp(-d * 0.15) * 0.05;
    }
    outQuat.setFromEuler(new THREE.Euler(swing, yaw, 0, 'YXZ'));
    return s;
  }

  /** world position of a seat (seat 0 = leftmost) */
  seatTransform(i: number, seat: number, outPos: THREE.Vector3, outQuat: THREE.Quaternion) {
    this.chairTransform(i, outPos, outQuat);
    const off = new THREE.Vector3((seat - (this.def.seats - 1) / 2) * this.seatSpacing, -HANGER + 0.06, 0.15);
    off.applyQuaternion(outQuat);
    outPos.add(off);
  }

  /** where a seat would be if a chair were at loop distance s (for placing the boarding skier) */
  seatAtS(s: number, seat: number, outPos: THREE.Vector3) {
    this.pointAt(s, outPos);
    this.pointAt(s + 1.5, this.tmpP2);
    const yaw = Math.atan2(this.tmpP2.x - outPos.x, this.tmpP2.z - outPos.z);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0));
    const off = new THREE.Vector3((seat - (this.def.seats - 1) / 2) * this.seatSpacing, -HANGER + 0.06, 0.15).applyQuaternion(q);
    outPos.add(off);
    return yaw;
  }

  update(dtLift: number) {
    this.time += dtLift;
    let r = 0;
    for (let i = 0; i < this.chairCount; i++) {
      this.chairTransform(i, this.tmpP, this.tmpQ);
      this.tmpM.compose(this.tmpP, this.tmpQ, this.tmpS);
      this.chairs.setMatrixAt(i, this.tmpM);
      if (this.occupied[i] && i !== this.playerChair) {
        const s = this.chairS(i);
        // riders only on the way up
        if (s > this.loadS + 1 && s < this.unloadS - 1) {
          for (let k = 0; k < (this.occupied[i] ? 1 + (i % 2) : 0); k++) {
            const seat = (this.riderSlot[i] + k * 2) % this.def.seats;
            this.seatTransform(i, seat, this.tmpP, this.tmpQ);
            this.tmpM.compose(this.tmpP, this.tmpQ, this.tmpS);
            this.riderGear.setMatrixAt(r, this.tmpM);
            this.riders.setMatrixAt(r++, this.tmpM);
          }
        }
      }
    }
    this.riders.count = r;
    this.riderGear.count = r;
    this.chairs.instanceMatrix.needsUpdate = true;
    this.riders.instanceMatrix.needsUpdate = true;
    this.riderGear.instanceMatrix.needsUpdate = true;
    const wheelSpeed = speedAt(this.profile, 0) / (this.def.gauge / 2);
    for (const w of this.wheels) w.rotation.y += dtLift * Math.min(wheelSpeed, this.def.lineSpeed / (this.def.gauge / 2));
  }

  /** horizontal direction of travel uphill (yaw) */
  get yawUp() {
    return Math.atan2(this.u.x, this.u.y);
  }
}

/** vertex-coloured copy of a geometry under a transform */
function colored(g: THREE.BufferGeometry, color: number, m: THREE.Matrix4): THREE.BufferGeometry {
  const geo = (g.index ? g.toNonIndexed() : g.clone()).applyMatrix4(m);
  geo.deleteAttribute('uv');
  const c = new THREE.Color(color);
  const n = geo.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

const M4 = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(sx, sy, sz));

/** a skier sitting on a chair (origin at the seat): [jacket (tinted per rider), everything else] */
function riderGeometry(): [THREE.BufferGeometry, THREE.BufferGeometry] {
  const jacket: THREE.BufferGeometry[] = [];
  const gear: THREE.BufferGeometry[] = [];
  const J = (g: THREE.BufferGeometry, m: THREE.Matrix4) => jacket.push(colored(g, 0xffffff, m));
  const G = (g: THREE.BufferGeometry, c: number, m: THREE.Matrix4) => gear.push(colored(g, c, m));
  const pants = 0x22262d, boot = 0x2b2f35, skin = 0xd6a184, glove = 0x1b1d21;
  // puffy jacket torso, leaning back into the backrest, with a collar and quilted bands
  J(new THREE.CapsuleGeometry(0.15, 0.3, 6, 14), M4(0, 0.36, -0.08, -0.15, 0, 0, 1.12, 1, 0.82));
  for (const y of [0.24, 0.34, 0.44]) J(new THREE.TorusGeometry(0.162, 0.012, 6, 20), M4(0, y, -0.08 + (y - 0.36) * 0.15, Math.PI / 2 - 0.15, 0, 0, 1.08, 0.8, 1));
  J(new THREE.CylinderGeometry(0.07, 0.085, 0.09, 12), M4(0, 0.6, -0.11, -0.15));
  // arms resting on the lap
  for (const sx of [-1, 1]) {
    J(new THREE.CapsuleGeometry(0.058, 0.2, 4, 10), M4(sx * 0.2, 0.42, -0.04, 0.5, 0, -sx * 0.12));
    J(new THREE.CapsuleGeometry(0.05, 0.2, 4, 10), M4(sx * 0.17, 0.28, 0.12, 1.3, 0, 0));
    G(new THREE.SphereGeometry(0.05, 10, 8), glove, M4(sx * 0.15, 0.25, 0.26, 0, 0, 0, 1, 0.8, 1.2));
  }
  // hips and legs: thighs on the seat, shins hanging, boots
  G(new THREE.SphereGeometry(1, 14, 10), pants, M4(0, 0.1, -0.02, 0, 0, 0, 0.17, 0.11, 0.16));
  for (const sx of [-1, 1]) {
    G(new THREE.CapsuleGeometry(0.07, 0.34, 4, 10), pants, M4(sx * 0.1, 0.1, 0.18, Math.PI / 2 - 0.05));
    G(new THREE.CapsuleGeometry(0.058, 0.3, 4, 10), pants, M4(sx * 0.1, -0.12, 0.42, 0.25));
    G(new THREE.BoxGeometry(0.11, 0.16, 0.3), boot, M4(sx * 0.1, -0.35, 0.5, 0.2));
    // skis hanging off the boots, tips up a little
    G(new THREE.BoxGeometry(0.085, 0.025, 1.65), sx < 0 ? 0x1d2b4c : 0x1d2b4c, M4(sx * 0.1, -0.44, 0.58, -0.2));
    G(new THREE.BoxGeometry(0.075, 0.03, 0.12), 0xe6e8ea, M4(sx * 0.1, -0.29, 1.36, -0.75));
  }
  // head: face, helmet, goggles pushed down
  G(new THREE.SphereGeometry(0.1, 14, 12), skin, M4(0, 0.74, -0.08, 0, 0, 0, 0.9, 1.05, 0.95));
  G(new THREE.SphereGeometry(0.125, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), 0xf1f2f2, M4(0, 0.77, -0.09, -0.1, 0, 0, 1, 1, 1.1));
  G(new THREE.CylinderGeometry(0.118, 0.118, 0.06, 18, 1, true, -1.05, 2.1), 0x15171a, M4(0, 0.76, -0.07));
  G(new THREE.CylinderGeometry(0.121, 0.121, 0.045, 18, 1, true, -0.9, 1.8), 0xff8a2a, M4(0, 0.76, -0.065));
  G(new THREE.CylinderGeometry(0.085, 0.075, 0.1, 14), 0x24272c, M4(0, 0.65, -0.08));
  return [mergeAttr(jacket, false)!, mergeAttr(gear, false)!];
}

export function mergeGeometries(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let total = 0;
  let totalIdx = 0;
  const ps = parts.map((p) => (p.index ? p : p));
  for (const p of ps) {
    total += p.attributes.position.count;
    totalIdx += p.index ? p.index.count : p.attributes.position.count;
  }
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  const idx = new Uint32Array(totalIdx);
  let vo = 0;
  let io = 0;
  for (const p of ps) {
    if (!p.attributes.normal) p.computeVertexNormals();
    pos.set(p.attributes.position.array as Float32Array, vo * 3);
    nor.set(p.attributes.normal.array as Float32Array, vo * 3);
    if (p.index) {
      const src = p.index.array;
      for (let i = 0; i < src.length; i++) idx[io + i] = src[i] + vo;
      io += src.length;
    } else {
      for (let i = 0; i < p.attributes.position.count; i++) idx[io + i] = vo + i;
      io += p.attributes.position.count;
    }
    vo += p.attributes.position.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  g.computeBoundingSphere();
  return g;
}
