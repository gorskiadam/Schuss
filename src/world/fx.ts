// Ski tracks, snow spray particles, snowfall, speed streaks, valley fog bank.
import * as THREE from 'three';
import type { Heightfield } from './heightfield';
import { VALLEY_FOG_TOP } from '../data/course';

// ---------------- ski tracks ----------------
export class SkiTracks {
  readonly mesh: THREE.Mesh;
  private max = 9000;
  private pos: Float32Array;
  private alpha: Float32Array;
  private head = 0;
  private last: { l: THREE.Vector3; r: THREE.Vector3 } | null = null;
  private lastDrop = new THREE.Vector3();
  private hf: Heightfield;

  constructor(hf: Heightfield) {
    this.hf = hf;
    this.pos = new Float32Array(this.max * 4 * 3);
    this.alpha = new Float32Array(this.max * 4);
    const idx = new Uint32Array(this.max * 6);
    for (let i = 0; i < this.max; i++) {
      const v = i * 4;
      idx.set([v, v + 2, v + 1, v + 1, v + 2, v + 3], i * 6);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      uniforms: { uColor: { value: new THREE.Color(0.48, 0.55, 0.7) } },
      vertexShader: `attribute float alpha; varying float vA;
        void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uColor; varying float vA;
        void main(){ gl_FragColor = vec4(uColor, vA * 0.42); }`,
    });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
  }

  break() {
    this.last = null;
  }

  add(pos: THREE.Vector3, yaw: number, width: number, strength: number) {
    if (this.last && pos.distanceTo(this.lastDrop) < 0.7) return;
    this.lastDrop.copy(pos);
    const rx = Math.cos(yaw);
    const rz = -Math.sin(yaw);
    const mk = (side: number) => {
      const x = pos.x + rx * side * 0.14;
      const z = pos.z + rz * side * 0.14;
      return new THREE.Vector3(x, this.hf.height(x, z) + 0.03, z);
    };
    const cur = { l: mk(-1), r: mk(1) };
    if (this.last) {
      for (const side of ['l', 'r'] as const) {
        const a = this.last[side];
        const b = cur[side];
        const i = this.head;
        const hw = width / 2;
        const v = i * 12;
        this.pos.set([a.x - rx * hw, a.y, a.z - rz * hw, a.x + rx * hw, a.y, a.z + rz * hw, b.x - rx * hw, b.y, b.z - rz * hw, b.x + rx * hw, b.y, b.z + rz * hw], v);
        this.alpha.set([strength, strength, strength, strength], i * 4);
        this.head = (this.head + 1) % this.max;
      }
      const g = this.mesh.geometry;
      (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      (g.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
    }
    this.last = cur;
  }

  clear() {
    this.pos.fill(0);
    this.alpha.fill(0);
    this.head = 0;
    this.last = null;
    const g = this.mesh.geometry;
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
  }
}

// ---------------- spray / puffs ----------------
export class Particles {
  readonly points: THREE.Points;
  private n = 1600;
  private pos: Float32Array;
  private vel: Float32Array;
  private life: Float32Array;
  private size: Float32Array;
  private alpha: Float32Array;
  private next = 0;
  scale = 1;

  constructor() {
    this.pos = new Float32Array(this.n * 3);
    this.vel = new Float32Array(this.n * 3);
    this.life = new Float32Array(this.n);
    this.size = new Float32Array(this.n);
    this.alpha = new Float32Array(this.n);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uScale: { value: 600 }, uColor: { value: new THREE.Color(1, 1, 1) } },
      vertexShader: `attribute float size; attribute float alpha; varying float vA; uniform float uScale;
        void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = size * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying float vA; uniform vec3 uColor;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c,c); if (d > 0.25) discard;
          gl_FragColor = vec4(uColor, vA * smoothstep(0.25, 0.0, d)); }`,
    });
    this.points = new THREE.Points(g, mat);
    this.points.frustumCulled = false;
  }

  setViewport(h: number) {
    (this.points.material as THREE.ShaderMaterial).uniforms.uScale.value = h * 0.9;
  }

  setColor(c: THREE.Color) {
    (this.points.material as THREE.ShaderMaterial).uniforms.uColor.value.copy(c);
  }

  emit(p: THREE.Vector3, v: THREE.Vector3, spread: number, count: number, size: number, life = 0.8) {
    count = Math.round(count * this.scale);
    for (let k = 0; k < count; k++) {
      const i = this.next;
      this.next = (this.next + 1) % this.n;
      this.pos[i * 3] = p.x + (Math.random() - 0.5) * 0.4;
      this.pos[i * 3 + 1] = p.y + Math.random() * 0.2;
      this.pos[i * 3 + 2] = p.z + (Math.random() - 0.5) * 0.4;
      this.vel[i * 3] = v.x + (Math.random() - 0.5) * spread;
      this.vel[i * 3 + 1] = v.y + Math.random() * spread * 0.8;
      this.vel[i * 3 + 2] = v.z + (Math.random() - 0.5) * spread;
      this.life[i] = life * (0.6 + Math.random() * 0.8);
      this.size[i] = size * (0.5 + Math.random());
      this.alpha[i] = 0.9;
    }
  }

  update(dt: number) {
    for (let i = 0; i < this.n; i++) {
      if (this.life[i] <= 0) {
        if (this.alpha[i] !== 0) this.alpha[i] = 0;
        continue;
      }
      this.life[i] -= dt;
      this.vel[i * 3 + 1] -= 4.5 * dt;
      const drag = 1 - Math.min(1, dt * 2.2);
      this.vel[i * 3] *= drag;
      this.vel[i * 3 + 1] *= drag;
      this.vel[i * 3 + 2] *= drag;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      this.size[i] += dt * 0.6;
      this.alpha[i] = Math.max(0, Math.min(0.85, this.life[i] * 1.4));
    }
    const g = this.points.geometry;
    (g.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.size as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.alpha as THREE.BufferAttribute).needsUpdate = true;
  }
}

// ---------------- snowfall ----------------
export class Snowfall {
  readonly points: THREE.Points;
  private n = 5000;
  private box = 60;
  private pos: Float32Array;
  intensity = 0;

  constructor() {
    this.pos = new Float32Array(this.n * 3);
    for (let i = 0; i < this.n; i++) {
      this.pos[i * 3] = (Math.random() - 0.5) * this.box * 2;
      this.pos[i * 3 + 1] = (Math.random() - 0.5) * this.box;
      this.pos[i * 3 + 2] = (Math.random() - 0.5) * this.box * 2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.16, transparent: true, opacity: 0.85, depthWrite: false });
    this.points = new THREE.Points(g, mat);
    this.points.frustumCulled = false;
    this.points.visible = false;
  }

  update(dt: number, cam: THREE.Vector3, wind: THREE.Vector3, t: number) {
    this.points.visible = this.intensity > 0.01;
    if (!this.points.visible) return;
    const b = this.box;
    for (let i = 0; i < this.n; i++) {
      const k = i * 3;
      this.pos[k] += (wind.x * 0.2 + Math.sin(t * 0.7 + i) * 0.4) * dt;
      this.pos[k + 1] -= (1.1 + (i % 7) * 0.08) * dt;
      this.pos[k + 2] += (wind.z * 0.2 + Math.cos(t * 0.5 + i * 0.3) * 0.4) * dt;
      // wrap around the camera
      let x = this.pos[k] - cam.x, y = this.pos[k + 1] - cam.y, z = this.pos[k + 2] - cam.z;
      if (x > b) x -= 2 * b; else if (x < -b) x += 2 * b;
      if (y > b / 2) y -= b; else if (y < -b / 2) y += b;
      if (z > b) z -= 2 * b; else if (z < -b) z += 2 * b;
      this.pos[k] = cam.x + x;
      this.pos[k + 1] = cam.y + y;
      this.pos[k + 2] = cam.z + z;
    }
    (this.points.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.points.material as THREE.PointsMaterial).opacity = 0.85 * this.intensity;
  }
}

// ---------------- speed streaks (camera space) ----------------
export class Streaks {
  readonly lines: THREE.LineSegments;
  private n = 70;
  private seeds: { x: number; y: number; z: number }[] = [];
  private pos: Float32Array;
  amount = 0;

  constructor() {
    this.pos = new Float32Array(this.n * 6);
    for (let i = 0; i < this.n; i++) this.seeds.push(this.seed());
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    const mat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
    this.lines = new THREE.LineSegments(g, mat);
    this.lines.frustumCulled = false;
    this.lines.renderOrder = 10;
  }

  private seed(z = -30 - Math.random() * 20) {
    const a = Math.random() * Math.PI * 2;
    const r = 2.5 + Math.random() * 5;
    return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.65, z };
  }

  update(dt: number, speed: number) {
    const mat = this.lines.material as THREE.LineBasicMaterial;
    mat.opacity = this.amount * 0.35;
    this.lines.visible = this.amount > 0.02;
    if (!this.lines.visible) return;
    const len = 1 + speed * 0.12;
    for (let i = 0; i < this.n; i++) {
      const s = this.seeds[i];
      s.z += speed * 1.4 * dt;
      if (s.z > -1) this.seeds[i] = this.seed();
      const q = this.seeds[i];
      this.pos.set([q.x, q.y, q.z, q.x, q.y, q.z - len], i * 6);
    }
    (this.lines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  }
}

// ---------------- valley fog bank ----------------
export class FogBank {
  readonly group = new THREE.Group();
  private mats: THREE.ShaderMaterial[] = [];
  amount = 0;

  constructor() {
    const layers = 4;
    for (let i = 0; i < layers; i++) {
      const mat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        uniforms: {
          uTime: { value: 0 },
          uAmount: { value: 0 },
          uColor: { value: new THREE.Color(0.9, 0.92, 0.95) },
          uSeed: { value: i * 17.3 },
        },
        vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
        fragmentShader: `uniform float uTime; uniform float uAmount; uniform vec3 uColor; uniform float uSeed; varying vec3 vW;
          float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
            return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
          void main(){
            vec2 p = vW.xz * 0.0016 + vec2(uTime * 0.004, uTime * 0.002) + uSeed;
            float f = n(p) * 0.55 + n(p * 2.3) * 0.3 + n(p * 5.1) * 0.15;
            float d = length(vW - cameraPosition);
            float fade = smoothstep(20.0, 160.0, d) * (1.0 - smoothstep(9000.0, 15000.0, d));
            float a = smoothstep(0.25, 0.75, f) * uAmount * fade * 0.5;
            gl_FragColor = vec4(uColor, a);
          }`,
      });
      this.mats.push(mat);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(30000, 30000, 1, 1), mat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(0, VALLEY_FOG_TOP - 110 + i * 32, 3000);
      m.renderOrder = 2;
      this.group.add(m);
    }
    this.group.visible = false;
  }

  update(t: number, sunCol: THREE.Color) {
    this.group.visible = this.amount > 0.01;
    for (const m of this.mats) {
      m.uniforms.uTime.value = t;
      m.uniforms.uAmount.value = this.amount;
      m.uniforms.uColor.value.setRGB(0.88, 0.9, 0.94).lerp(sunCol, 0.15);
    }
  }
}
