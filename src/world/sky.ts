// Physically based sky, sun from the day clock, IBL, fog, enrosadira glow.
import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { WEATHER, type WeatherDef, type WeatherId } from '../data/course';
import { terrainUniforms } from './terrainMesh';

const LAT = (46.54 * Math.PI) / 180;
const DECL = (-11 * Math.PI) / 180;
const SOLAR_NOON = 12.42;

/** Sun direction for a clock time (minutes). Mapped so the evening sun lights the downhill-facing slopes. */
export function sunDirection(minutes: number, out = new THREE.Vector3()) {
  const hours = minutes / 60;
  const H = ((hours - SOLAR_NOON) * 15 * Math.PI) / 180;
  const sinAlt = Math.sin(LAT) * Math.sin(DECL) + Math.cos(LAT) * Math.cos(DECL) * Math.cos(H);
  const alt = Math.asin(sinAlt);
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(LAT) - Math.tan(DECL) * Math.cos(LAT)) + Math.PI;
  const c = Math.cos(alt);
  out.set(Math.cos(az) * c, Math.sin(alt), -Math.sin(az) * c);
  return out;
}

export class DayLight {
  readonly sky: Sky;
  readonly sun: THREE.DirectionalLight;
  readonly hemi: THREE.HemisphereLight;
  readonly fog: THREE.FogExp2;
  readonly sunDir = new THREE.Vector3();
  weather: WeatherDef = WEATHER.bluebird;
  minutes = 12 * 60;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private pmrem: THREE.PMREMGenerator;
  private envScene = new THREE.Scene();
  private envSky: Sky;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private lastEnvKey = '';
  shadowRange = 90;
  /** 0..1 how pink the peaks are */
  glow = 0;
  exposure = 0.55;

  constructor(renderer: THREE.WebGLRenderer, scene: THREE.Scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.sky = new Sky();
    this.sky.scale.setScalar(80000);
    this.sky.frustumCulled = false;
    scene.add(this.sky);
    this.envSky = new Sky();
    this.envSky.scale.setScalar(1000);
    this.envScene.add(this.envSky);
    this.pmrem = new THREE.PMREMGenerator(renderer);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.6;
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 900;
    scene.add(this.sun);
    scene.add(this.sun.target);

    this.hemi = new THREE.HemisphereLight(0xbfd4ff, 0xf2eee8, 0.6);
    scene.add(this.hemi);

    this.fog = new THREE.FogExp2(0xcfdcec, 0.00006);
    scene.fog = this.fog;
  }

  setShadows(enabled: boolean, size: number, range: number) {
    this.sun.castShadow = enabled;
    this.shadowRange = range;
    if (this.sun.shadow.mapSize.x !== size) {
      this.sun.shadow.mapSize.set(size, size);
      this.sun.shadow.map?.dispose();
      this.sun.shadow.map = null;
    }
    const c = this.sun.shadow.camera;
    c.left = -range;
    c.right = range;
    c.top = range;
    c.bottom = -range;
    c.updateProjectionMatrix();
  }

  setWeather(id: WeatherId) {
    this.weather = WEATHER[id];
    this.lastEnvKey = '';
    this.apply();
  }

  setTime(minutes: number) {
    this.minutes = minutes;
    this.apply();
  }

  private apply() {
    const w = this.weather;
    sunDirection(this.minutes, this.sunDir);
    const altDeg = (Math.asin(this.sunDir.y) * 180) / Math.PI;
    const u = this.sky.material.uniforms;
    for (const s of [this.sky, this.envSky]) {
      const uu = s.material.uniforms;
      uu.turbidity.value = w.turbidity + (altDeg < 12 ? (12 - altDeg) * 0.25 : 0);
      uu.rayleigh.value = w.rayleigh + (altDeg < 10 ? (10 - Math.max(altDeg, -2)) * 0.12 : 0);
      uu.mieCoefficient.value = 0.004 + (w.snowfall ? 0.06 : 0);
      uu.mieDirectionalG.value = 0.82;
      uu.sunPosition.value.copy(this.sunDir).multiplyScalar(1000);
      uu.cloudCoverage.value = w.cloudCoverage;
      uu.cloudDensity.value = w.cloudDensity;
      uu.cloudElevation.value = 0.55;
      uu.showSunDisc.value = w.snowfall ? 0 : 1;
    }
    void u;

    // sun colour / intensity from elevation
    const k = THREE.MathUtils.clamp(altDeg / 25, 0, 1);
    const warm = new THREE.Color(1.0, 0.52, 0.28);
    const noon = new THREE.Color(1.0, 0.97, 0.92);
    const col = warm.clone().lerp(noon, Math.pow(k, 0.6));
    const vis = THREE.MathUtils.smoothstep(altDeg, -1.5, 3);
    this.sun.color.copy(col);
    this.sun.intensity = w.sunIntensity * vis * (0.55 + 0.45 * k);
    terrainUniforms.uSunColor.value.copy(col).multiplyScalar(vis * (w.snowfall ? 0.2 : 1));
    terrainUniforms.uSunDir.value.copy(this.sunDir);

    // hemisphere: blue sky / bright snow bounce; dusk tints
    const dusk = 1 - THREE.MathUtils.smoothstep(altDeg, -4, 14);
    const skyCol = new THREE.Color(0.62, 0.74, 1.0).lerp(new THREE.Color(0.55, 0.5, 0.72), dusk * 0.7);
    if (w.snowfall) skyCol.lerp(new THREE.Color(0.72, 0.74, 0.78), 0.8);
    this.hemi.color.copy(skyCol);
    this.hemi.groundColor.set(0.95, 0.92, 0.9).lerp(new THREE.Color(0.6, 0.5, 0.55), dusk * 0.6);
    const dayAmt = THREE.MathUtils.smoothstep(altDeg, -8, 10);
    this.hemi.intensity = (0.25 + 0.4 * dayAmt) * (w.snowfall ? 2.0 : 1);

    // enrosadira: peaks glow after the sun drops low
    this.glow = THREE.MathUtils.smoothstep(altDeg, -5, -0.5) * (1 - THREE.MathUtils.smoothstep(altDeg, 3, 9));
    if (w.snowfall) this.glow *= 0.15;
    terrainUniforms.uGlow.value.setRGB(1.0, 0.42, 0.38).multiplyScalar(this.glow * 0.55);

    // fog colour follows the horizon
    const fogDay = new THREE.Color(0.80, 0.86, 0.93);
    const fogDusk = new THREE.Color(0.86, 0.62, 0.55);
    const fogNight = new THREE.Color(0.22, 0.24, 0.32);
    const fc = fogDay.clone().lerp(fogDusk, dusk * 0.8).lerp(fogNight, 1 - THREE.MathUtils.smoothstep(altDeg, -8, 0));
    if (w.snowfall) fc.lerp(new THREE.Color(0.7, 0.72, 0.75), 0.92);
    this.fog.color.copy(fc);
    this.fog.density = w.fogDensity;
    this.exposure = 0.42 + 0.3 * dusk + (w.snowfall ? 0.42 : 0) - 0.1 * (1 - THREE.MathUtils.smoothstep(altDeg, -6, 0));
    this.renderer.toneMappingExposure = this.exposure;

    // overcast: flat grey sky, no sky-based IBL (it would be far too bright)
    const overcast = w.snowfall > 0;
    this.sky.visible = !overcast;
    if (overcast) {
      this.scene.background = fc.clone().multiplyScalar(0.92);
      if (this.scene.environment) this.scene.environment = null;
      this.lastEnvKey = 'overcast';
    } else {
      this.scene.background = null;
      if (this.lastEnvKey === 'overcast') this.lastEnvKey = '';
      this.updateEnv(altDeg);
      if (!this.scene.environment && this.envRT) this.scene.environment = this.envRT.texture;
    }
  }

  private updateEnv(altDeg: number) {
    const key = `${this.weather.id}:${Math.round(altDeg * 2)}:${Math.round(Math.atan2(this.sunDir.z, this.sunDir.x) * 20)}`;
    if (key === this.lastEnvKey) return;
    this.lastEnvKey = key;
    const rt = this.pmrem.fromScene(this.envScene, 0, 1, 2000);
    if (this.envRT) this.envRT.dispose();
    this.envRT = rt;
    this.scene.environment = rt.texture;
    this.scene.environmentIntensity = this.weather.snowfall ? 0.32 : 0.3;
  }

  /** keep the shadow camera centred on the player */
  follow(target: THREE.Vector3) {
    const d = this.sunDir.y > 0.05 ? this.sunDir : new THREE.Vector3(this.sunDir.x, 0.05, this.sunDir.z).normalize();
    // snap to texel grid to avoid shimmering
    const texel = (this.shadowRange * 2) / this.sun.shadow.mapSize.x;
    const tx = Math.round(target.x / texel) * texel;
    const tz = Math.round(target.z / texel) * texel;
    this.sun.target.position.set(tx, target.y, tz);
    this.sun.position.set(tx + d.x * 400, target.y + d.y * 400, tz + d.z * 400);
    this.sun.target.updateMatrixWorld();
  }
}
