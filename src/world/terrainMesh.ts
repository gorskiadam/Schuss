// Chunked terrain with LODs + skirts, and the shared snow / limestone shader.
import * as THREE from 'three';
import type { Heightfield } from './heightfield';
import { macroHeight } from './terrainGen';
import { WORLD } from '../data/course';

export const terrainUniforms = {
  uTime: { value: 0 },
  uSunDir: { value: new THREE.Vector3(0, 1, 0) },
  uSunColor: { value: new THREE.Color(1, 1, 1) },
  uGlow: { value: new THREE.Color(0, 0, 0) },
  uSlush: { value: 0 },
  uSparkle: { value: 1 },
  uSnowCover: { value: 0 },
  uAltShift: { value: 0 },
  uRockTint: { value: new THREE.Color(1, 1, 1) },
};

export function createTerrainMaterial(): THREE.MeshStandardMaterial {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0, side: THREE.DoubleSide });
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, terrainUniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 aData;
        varying vec4 vData;
        varying vec3 vWPos;
        varying vec3 vWNormal;`,
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vData = aData;
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vWNormal = normalize(mat3(modelMatrix) * objectNormal);`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uGlow;
        uniform float uSlush;
        uniform float uSparkle;
        uniform float uSnowCover;
        uniform float uAltShift;
        uniform vec3 uRockTint;
        varying vec4 vData;
        varying vec3 vWPos;
        varying vec3 vWNormal;
        float th(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float tn(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(th(i), th(i+vec2(1,0)), f.x), mix(th(i+vec2(0,1)), th(i+vec2(1,1)), f.x), f.y); }
        float tfbm(vec2 p){ return tn(p)*0.5 + tn(p*2.07)*0.25 + tn(p*4.13)*0.125 + tn(p*8.3)*0.0625; }
        float gRock; float gPiste; float gIce; float gStripe; vec2 gPerp; float gDist;`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        {
          vec3 N = normalize(vWNormal);
          float slope = 1.0 - N.y;
          gDist = length(vWPos - cameraPosition);
          gPiste = vData.x;
          float surfCode = vData.w * 4.0;
          gIce = smoothstep(1.5, 2.0, surfCode) * (1.0 - step(2.5, surfCode)) * gPiste;
          float isFar = step(4.5, surfCode);
          float n1 = tfbm(vWPos.xz * 0.02);
          float n2 = tfbm(vWPos.xz * 0.15);
          float rockEdge = mix(0.26, 0.12, isFar) + (n1 - 0.5) * 0.12 - uSnowCover * 0.05;
          float bankSnow = smoothstep(0.004, 0.02, gPiste);
          gRock = smoothstep(rockEdge, rockEdge + 0.1, slope) * (1.0 - bankSnow);
          gPiste = smoothstep(0.05, 1.0, gPiste);
          // ledges keep snow on dolomite cliffs
          gRock *= mix(1.0, smoothstep(0.35, 0.6, tn(vec2(vWPos.y * 0.09, n1 * 6.0)) + slope * 0.4), 0.6);
          // pale limestone with strata
          float strataF = mix(0.55, 0.11, isFar);
          float strata = (sin(vWPos.y * strataF + n1 * 9.0 + tn(vWPos.xz * 0.004) * 6.0) * 0.5 + 0.5) * mix(1.0, 0.45, isFar);
          vec3 rock = mix(vec3(0.50, 0.46, 0.41), vec3(0.76, 0.70, 0.62), strata * 0.6 + n2 * 0.4);
          rock *= mix(0.78, 1.05, tn(vWPos.xz * 0.05 + vWPos.y * 0.02));
          rock = mix(rock, vec3(0.42, 0.38, 0.35), smoothstep(0.6, 0.9, n2) * 0.45);
          // vertical weathering streaks on the walls
          rock *= 0.85 + 0.15 * tn(vec2(dot(vWPos.xz, vec2(0.7, 0.7)) * 0.35, vWPos.y * 0.02));
          // snow: cool in shade, warm in sun (lighting handles), a touch of variation
          vec3 snow = vec3(0.93, 0.95, 0.99) * mix(0.94, 1.0, n2);
          // forest floor / wind-blown snow off piste
          snow = mix(snow, vec3(0.86, 0.89, 0.95), (1.0 - gPiste) * smoothstep(0.45, 0.75, n1) * 0.5);
          // groomed corduroy
          vec2 dir = normalize(vData.yz + vec2(1e-4));
          gPerp = vec2(-dir.y, dir.x);
          float c = dot(vWPos.xz, gPerp) * 11.0;
          float fw = fwidth(c);
          gStripe = sin(c) * (1.0 - smoothstep(0.12, 0.5, fw)) * (1.0 - smoothstep(18.0, 35.0, gDist));
          vec3 groomed = vec3(0.97, 0.98, 1.0) * (0.98 + 0.02 * gStripe);
          vec3 ice = vec3(0.80, 0.86, 0.92);
          snow = mix(snow, groomed, gPiste);
          snow = mix(snow, ice, gIce * (0.55 + 0.25 * n2));
          // slush late in the day, low on the mountain
          float slushMask = uSlush * smoothstep(1780.0, 1640.0, vWPos.y - uAltShift) * gPiste;
          snow = mix(snow, vec3(0.80, 0.80, 0.80), slushMask * 0.55);
          diffuseColor.rgb = mix(snow, rock * uRockTint, gRock);
        }`,
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(0.78, 0.92, gRock);
        roughnessFactor = mix(roughnessFactor, 0.42, gIce * 0.8);
        roughnessFactor = mix(roughnessFactor, 0.55, uSlush * smoothstep(1780.0, 1640.0, vWPos.y - uAltShift) * gPiste);`,
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        {
          // corduroy ridges bend the normal a little
          vec3 perpV = normalize((viewMatrix * vec4(gPerp.x, 0.0, gPerp.y, 0.0)).xyz);
          normal = normalize(normal + perpV * gStripe * 0.03 * gPiste);
        }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        {
          // enrosadira: pale rock high up glows pink-orange at sunset
          float high = smoothstep(2250.0, 2900.0, vWPos.y - uAltShift);
          totalEmissiveRadiance += uGlow * (gRock * 0.9 + 0.25) * high;
          // snow sparkle: tiny glints facing the sun
          vec2 cellP = floor(vWPos.xz * 6.0);
          float h = th(cellP + floor(vWPos.y * 6.0));
          vec3 V = normalize(cameraPosition - vWPos);
          vec3 H = normalize(V + uSunDir);
          float facing = pow(max(dot(normalize(vWNormal), H), 0.0), 12.0);
          float tw = step(0.992, fract(h * 13.7 + dot(V, vec3(3.1, 5.7, 2.3)) * 2.0));
          float near = 1.0 - smoothstep(15.0, 60.0, gDist);
          totalEmissiveRadiance += uSunColor * tw * facing * near * (1.0 - gRock) * uSparkle * 1.6;
        }`,
      );
  };
  mat.customProgramCacheKey = () => 'terrain-v1';
  return mat;
}

const CHUNK = 64;
const LOD_STEPS = [1, 2, 4, 8];

interface Chunk {
  cx: number;
  cz: number;
  cells: [number, number];
  center: THREE.Vector3;
  radius: number;
  meshes: (THREE.Mesh | null)[];
  current: number;
}

export class TerrainRenderer {
  readonly group = new THREE.Group();
  readonly material: THREE.MeshStandardMaterial;
  private hf: Heightfield;
  private chunks: Chunk[] = [];
  lodDistances: [number, number, number] = [320, 700, 1400];
  private normals: Float32Array;

  constructor(hf: Heightfield, material: THREE.MeshStandardMaterial) {
    this.hf = hf;
    this.material = material;
    this.normals = this.computeNormals();
    const cellsX = hf.nx - 1;
    const cellsZ = hf.nz - 1;
    for (let cz = 0; cz < cellsZ; cz += CHUNK) {
      for (let cx = 0; cx < cellsX; cx += CHUNK) {
        const w = Math.min(CHUNK, cellsX - cx);
        const d = Math.min(CHUNK, cellsZ - cz);
        const x = hf.x0 + (cx + w / 2) * hf.cell;
        const z = hf.z0 + (cz + d / 2) * hf.cell;
        const y = hf.height(x, z);
        this.chunks.push({
          cx, cz, cells: [w, d],
          center: new THREE.Vector3(x, y, z),
          radius: Math.hypot(w, d) * hf.cell * 0.5,
          meshes: [null, null, null, null],
          current: -1,
        });
      }
    }
  }

  private computeNormals(): Float32Array {
    const hf = this.hf;
    const out = new Float32Array(hf.nx * hf.nz * 3);
    const c2 = hf.cell * 2;
    for (let iz = 0; iz < hf.nz; iz++) {
      for (let ix = 0; ix < hf.nx; ix++) {
        const k = iz * hf.nx + ix;
        const hl = hf.h[iz * hf.nx + Math.max(0, ix - 1)];
        const hr = hf.h[iz * hf.nx + Math.min(hf.nx - 1, ix + 1)];
        const hd = hf.h[Math.max(0, iz - 1) * hf.nx + ix];
        const hu = hf.h[Math.min(hf.nz - 1, iz + 1) * hf.nx + ix];
        const gx = (hr - hl) / c2;
        const gz = (hu - hd) / c2;
        const l = Math.sqrt(gx * gx + 1 + gz * gz);
        out[k * 3] = -gx / l;
        out[k * 3 + 1] = 1 / l;
        out[k * 3 + 2] = -gz / l;
      }
    }
    return out;
  }

  private build(ch: Chunk, lod: number): THREE.Mesh {
    const hf = this.hf;
    const step = LOD_STEPS[lod];
    const [w, d] = ch.cells;
    const vx = Math.floor(w / step) + 1;
    const vz = Math.floor(d / step) + 1;
    const skirt = 2 * (vx + vz);
    const count = vx * vz + skirt;
    const pos = new Float32Array(count * 3);
    const nor = new Float32Array(count * 3);
    const dat = new Float32Array(count * 4);
    const put = (vi: number, gx: number, gz: number, drop: number) => {
      const k = gz * hf.nx + gx;
      pos[vi * 3] = hf.x0 + gx * hf.cell;
      pos[vi * 3 + 1] = hf.h[k] - drop;
      pos[vi * 3 + 2] = hf.z0 + gz * hf.cell;
      nor[vi * 3] = this.normals[k * 3];
      nor[vi * 3 + 1] = this.normals[k * 3 + 1];
      nor[vi * 3 + 2] = this.normals[k * 3 + 2];
      dat[vi * 4] = hf.piste[k] / 255;
      dat[vi * 4 + 1] = hf.dir[k * 2] / 127;
      dat[vi * 4 + 2] = hf.dir[k * 2 + 1] / 127;
      dat[vi * 4 + 3] = hf.surf[k] / 4;
    };
    for (let j = 0; j < vz; j++) for (let i = 0; i < vx; i++) put(j * vx + i, ch.cx + i * step, ch.cz + j * step, 0);
    const idx: number[] = [];
    for (let j = 0; j < vz - 1; j++) {
      for (let i = 0; i < vx - 1; i++) {
        const a = j * vx + i;
        const b = a + 1;
        const c = a + vx;
        const e = c + 1;
        idx.push(a, c, e, a, e, b);
      }
    }
    // skirts
    let si = vx * vz;
    const drop = 10 + step * 6;
    const edge = (list: number[], reverse: boolean) => {
      const start = si;
      for (const vi of list) {
        const gx = ch.cx + (vi % vx) * step;
        const gz = ch.cz + Math.floor(vi / vx) * step;
        put(si++, gx, gz, drop);
      }
      for (let k = 0; k < list.length - 1; k++) {
        const t0 = list[k], t1 = list[k + 1], b0 = start + k, b1 = start + k + 1;
        if (reverse) idx.push(t0, b1, b0, t0, t1, b1);
        else idx.push(t0, b0, b1, t0, b1, t1);
      }
    };
    const top: number[] = [], bottom: number[] = [], left: number[] = [], right: number[] = [];
    for (let i = 0; i < vx; i++) {
      top.push(i);
      bottom.push((vz - 1) * vx + i);
    }
    for (let j = 0; j < vz; j++) {
      left.push(j * vx);
      right.push(j * vx + vx - 1);
    }
    edge(top, true);
    edge(bottom, false);
    edge(left, false);
    edge(right, true);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setAttribute('aData', new THREE.BufferAttribute(dat, 4));
    g.setIndex(idx);
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, this.material);
    m.receiveShadow = true;
    m.castShadow = lod <= 1;
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    return m;
  }

  /** prebuild coarse LODs so the first frames don't hitch */
  prebuild() {
    for (const ch of this.chunks) {
      ch.meshes[3] = this.build(ch, 3);
      this.group.add(ch.meshes[3]);
      ch.meshes[3].visible = false;
    }
  }

  update(cam: THREE.Vector3, budget = 3) {
    let built = 0;
    for (const ch of this.chunks) {
      const dist = Math.max(0, Math.hypot(cam.x - ch.center.x, cam.z - ch.center.z) - ch.radius);
      const [a, b, c] = this.lodDistances;
      let want = dist < a ? 0 : dist < b ? 1 : dist < c ? 2 : 3;
      // hysteresis
      if (ch.current >= 0 && want !== ch.current) {
        const bounds = [a, b, c];
        const edgeD = bounds[Math.min(want, ch.current)];
        if (Math.abs(dist - edgeD) < 25) want = ch.current;
      }
      if (!ch.meshes[want]) {
        if (built >= budget) {
          // keep showing whatever we have, coarser is fine
          let have = -1;
          for (let l = want; l < 4; l++) if (ch.meshes[l]) {
            have = l;
            break;
          }
          if (have < 0) continue;
          want = have;
        } else {
          ch.meshes[want] = this.build(ch, want);
          this.group.add(ch.meshes[want]!);
          built++;
        }
      }
      if (ch.current !== want) {
        for (let l = 0; l < 4; l++) if (ch.meshes[l]) ch.meshes[l]!.visible = l === want;
        ch.current = want;
      }
    }
  }

  /** build everything near a point immediately (spawn / teleport) */
  warm(cam: THREE.Vector3) {
    this.update(cam, 1000);
  }
}

export function buildFarTerrain(material: THREE.MeshStandardMaterial): THREE.Mesh {
  const half = WORLD.farHalf;
  const step = 110;
  const n = Math.floor((half * 2) / step) + 1;
  const pos = new Float32Array(n * n * 3);
  const dat = new Float32Array(n * n * 4);
  const x0 = -half + 0;
  const z0 = -half + 1500;
  const inner = {
    x0: WORLD.x0 + 30, x1: WORLD.x0 + WORLD.width - 30,
    z0: WORLD.z0 + 30, z1: WORLD.z0 + WORLD.depth - 30,
  };
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * step;
      const z = z0 + j * step;
      let h = macroHeight(x, z);
      if (x > inner.x0 && x < inner.x1 && z > inner.z0 && z < inner.z1) h -= 90;
      // curvature of the earth for the far rim keeps the horizon soft
      const r = Math.hypot(x, z - 1500);
      h -= (r * r) / (2 * 6371000);
      const k = j * n + i;
      pos[k * 3] = x;
      pos[k * 3 + 1] = h;
      pos[k * 3 + 2] = z;
      dat[k * 4 + 3] = 5 / 4; // far skyline: coarser mesh, show rock earlier
    }
  }
  const idx: number[] = [];
  for (let j = 0; j < n - 1; j++) {
    for (let i = 0; i < n - 1; i++) {
      const a = j * n + i, b = a + 1, c = a + n, e = c + 1;
      idx.push(a, c, e, a, e, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aData', new THREE.BufferAttribute(dat, 4));
  g.setIndex(idx);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  const m = new THREE.Mesh(g, material);
  m.receiveShadow = false;
  m.matrixAutoUpdate = false;
  return m;
}
