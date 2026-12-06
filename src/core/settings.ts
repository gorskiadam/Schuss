import { load, save } from './save';

export type Quality = 'low' | 'medium' | 'high' | 'ultra';
export type Lang = 'en' | 'pl' | 'it';

export interface Settings {
  quality: Quality;
  qualityAuto: boolean;
  fov: number;
  units: 'metric' | 'imperial';
  master: number;
  sfx: number;
  ambience: number;
  music: number;
  musicOn: boolean;
  reduceMotion: boolean;
  lang: Lang;
  autoSkipLifts: boolean;
  dayPace: number;
  boardCollapsed: boolean;
  bindings: Record<string, string[]>;
  playerName: string;
  weather: 'bluebird' | 'snow' | 'fog' | 'random';
  resort: string;
  build: 'slim' | 'classic' | 'big';
  /** skis or a snowboard */
  gear: 'ski' | 'board';
  /** jacket colour index (multiplayer look, used everywhere) */
  jacket: number;
  /** move the mouse to look around (no click needed) */
  mouseLook: boolean;
  mouseSens: number;
  invertY: boolean;
  /** the camera swings back behind you when you stop moving the mouse */
  camRecenter: boolean;
  /** time of day you see: -1 = follows the clock, else minutes after midnight */
  timeOfDay: number;
}

export const DEFAULT_SETTINGS: Settings = {
  quality: 'medium',
  qualityAuto: true,
  fov: 70,
  units: 'metric',
  master: 0.8,
  sfx: 0.9,
  ambience: 0.7,
  music: 0.45,
  musicOn: true,
  reduceMotion: false,
  lang: 'en',
  autoSkipLifts: false,
  dayPace: 3,
  boardCollapsed: false,
  bindings: {},
  playerName: '',
  weather: 'bluebird',
  resort: 'cortina',
  build: 'classic',
  gear: 'ski',
  jacket: 0,
  mouseLook: true,
  mouseSens: 1,
  invertY: false,
  camRecenter: true,
  timeOfDay: -1,
};

export interface QualityPreset {
  pixelRatio: number;
  shadows: boolean;
  shadowSize: number;
  shadowRange: number;
  terrainLod: [number, number, number];
  treeHiDist: number;
  treeDrawDist: number;
  bloom: boolean;
  farTrees: boolean;
  particles: number;
}

export const QUALITY: Record<Quality, QualityPreset> = {
  low: {
    pixelRatio: 0.75, shadows: false, shadowSize: 1024, shadowRange: 60, terrainLod: [220, 500, 1000],
    treeHiDist: 140, treeDrawDist: 1200, bloom: false, farTrees: false, particles: 0.4,
  },
  medium: {
    pixelRatio: 1, shadows: true, shadowSize: 2048, shadowRange: 90, terrainLod: [320, 700, 1400],
    treeHiDist: 260, treeDrawDist: 1900, bloom: false, farTrees: true, particles: 0.7,
  },
  high: {
    pixelRatio: 1.5, shadows: true, shadowSize: 2048, shadowRange: 120, terrainLod: [420, 900, 1800],
    treeHiDist: 380, treeDrawDist: 2600, bloom: true, farTrees: true, particles: 1,
  },
  ultra: {
    pixelRatio: 2, shadows: true, shadowSize: 4096, shadowRange: 150, terrainLod: [560, 1200, 2400],
    treeHiDist: 520, treeDrawDist: 3400, bloom: true, farTrees: true, particles: 1,
  },
};

export function detectQuality(): Quality {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2');
    if (!gl) return 'low';
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const r = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)).toLowerCase() : '';
    const cores = navigator.hardwareConcurrency || 4;
    if (/swiftshader|llvmpipe|software/.test(r)) return 'low';
    if (/rtx|radeon rx|apple m[2-9]|apple m1 (pro|max|ultra)/.test(r) && cores >= 8) return 'high';
    if (/intel.*(hd|uhd)/.test(r) || cores <= 4) return 'low';
    return 'medium';
  } catch {
    return 'medium';
  }
}

export function loadSettings(): Settings {
  const s = { ...DEFAULT_SETTINGS, ...load<Settings>('settings', { ...DEFAULT_SETTINGS }) };
  if (!s.bindings) s.bindings = {};
  if (!['en', 'pl', 'it'].includes(s.lang)) s.lang = 'en';
  return s;
}

export function saveSettings(s: Settings) {
  save('settings', s);
}

export function browserLang(): Lang {
  const l = (navigator.language || 'en').slice(0, 2);
  return l === 'pl' || l === 'it' ? l : 'en';
}
