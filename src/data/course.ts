// The single typed config for the mountain: routes, features, timing, lifts, landmarks, weather.
// World units are metres. +Z is downhill toward Cortina, +X is (real) north, +Y up.

export type Difficulty = 'blue' | 'red' | 'black' | 'practice';
export type XZ = [number, number];

export interface FeatureDef {
  /** fraction along the route */
  t: number;
  kind: 'roller' | 'kicker';
  height: number;
  length: number;
}

export interface TimingDef {
  /** start / finish as fractions of route length */
  start: number;
  finish: number;
  /** split fractions (4 on the Olimpia, like on TV) */
  splits: number[];
  /** generate gates automatically every `gateSpacing` metres (0 = none) */
  gateSpacing: number;
  gateWidth: number;
  /** medal targets in seconds */
  medals: { bronze: number; silver: number; gold: number; record: number };
}

export interface RouteDef {
  id: 'olimpia' | 'red' | 'blue' | 'practice';
  nameKey: string;
  difficulty: Difficulty;
  /** groomed width in metres */
  width: number;
  /** bank (blend) width each side */
  bank: number;
  /** keep this fraction of the natural cross slope */
  tilt: number;
  /** cat-track: constant grade between the ends, cut into the hillside */
  uniformGrade?: boolean;
  /** gaussian smoothing sigma (m) of the piste profile */
  smooth: number;
  /** minimum downhill grade enforced along the route (dh/ds) */
  minGrade: number;
  control: XZ[];
  features: FeatureDef[];
  /** fractions [a,b] where the surface is hard-packed / icy */
  ice?: [number, number][];
  /** fractions [a,b] with safety nets on both sides */
  nets?: [number, number][];
  /** fractions [a,b] with rock walls (the Tofanaschuss) */
  walls?: [number, number][];
  /** sections (fractions) with their own width / bank: the narrow Schuss, the wide finish arena */
  pinch?: { from: number; to: number; width: number; bank: number }[];
  timing?: TimingDef;
  showOnMap: boolean;
}

export const ROUTES: RouteDef[] = [
  {
    id: 'olimpia',
    nameKey: 'run.olimpia',
    difficulty: 'black',
    width: 44,
    bank: 26,
    tilt: 0.25,
    smooth: 14,
    minGrade: 0.015,
    control: [
      [-470, -1172], [-400, -1150], [-310, -1105], [-215, -1052], [-140, -1004],
      // Tofanaschuss: straight down the gut between the rocks
      [-100, -965], [-82, -905], [-72, -840], [-62, -780],
      // compression + run-out near Duca d'Aosta
      [-40, -715], [10, -660], [70, -606], [110, -556],
      // flowing mid-mountain turns
      [105, -496], [55, -428], [-25, -360], [-70, -276], [-40, -188], [40, -108],
      [115, -32], [140, 52], [95, 136],
      // forested lower section
      [25, 216], [-5, 304], [40, 392], [130, 476], [195, 560],
      // finish arena at Rumerlo
      [215, 636], [212, 704], [208, 760], [205, 808],
    ],
    features: [
      { t: 0.125, kind: 'roller', height: 1.3, length: 34 },
      { t: 0.40, kind: 'roller', height: 1.6, length: 38 },
      { t: 0.585, kind: 'roller', height: 1.8, length: 40 },
      { t: 0.80, kind: 'roller', height: 1.5, length: 44 },
    ],
    ice: [[0.14, 0.32]],
    nets: [[0.03, 0.30], [0.37, 0.925]],
    walls: [[0.155, 0.30]],
    pinch: [
      { from: 0.15, to: 0.305, width: 30, bank: 12 },
      { from: 0.935, to: 1.05, width: 96, bank: 22 },
    ],
    timing: {
      start: 0.0,
      finish: 0.948,
      splits: [0.16, 0.33, 0.58, 0.82],
      gateSpacing: 72,
      gateWidth: 20,
      medals: { bronze: 132, silver: 118, gold: 109, record: 101 },
    },
    showOnMap: true,
  },
  {
    id: 'red',
    nameKey: 'run.red',
    difficulty: 'red',
    width: 36,
    bank: 22,
    tilt: 0.3,
    smooth: 18,
    minGrade: 0.04,
    control: [
      [260, -630], [330, -568], [400, -496], [430, -408], [400, -312], [430, -216],
      [470, -120], [455, -16], [410, 88], [430, 192], [470, 296], [440, 408],
      [390, 512], [350, 600], [320, 688], [300, 752],
    ],
    features: [{ t: 0.55, kind: 'roller', height: 1.0, length: 34 }],
    timing: {
      start: 0.0,
      finish: 0.97,
      splits: [0.35, 0.7],
      gateSpacing: 0,
      gateWidth: 30,
      medals: { bronze: 76, silver: 66, gold: 59.5, record: 54.5 },
    },
    showOnMap: true,
  },
  {
    id: 'blue',
    nameKey: 'run.blue',
    difficulty: 'blue',
    width: 16,
    bank: 18,
    tilt: 0.0,
    smooth: 22,
    minGrade: 0.045,
    uniformGrade: true,
    control: [
      [-430, -1205], [-330, -1218], [-180, -1222], [-20, -1215], [150, -1195], [320, -1160],
      [470, -1110], [560, -1040], [585, -960], [545, -880], [450, -830], [350, -790],
      [300, -740], [270, -690], [255, -650],
    ],
    features: [],
    timing: {
      start: 0.0,
      finish: 0.97,
      splits: [0.4, 0.75],
      gateSpacing: 0,
      gateWidth: 20,
      medals: { bronze: 110, silver: 97, gold: 89.5, record: 84 },
    },
    showOnMap: true,
  },
  {
    id: 'practice',
    nameKey: 'run.practice',
    difficulty: 'practice',
    width: 40,
    bank: 20,
    tilt: 0.0,
    smooth: 10,
    minGrade: 0.0,
    control: [[375, 584], [372, 632], [362, 680], [345, 728], [330, 764]],
    features: [{ t: 0.5, kind: 'kicker', height: 1.4, length: 14 }],
    showOnMap: false,
  },
];

export type LiftType = 'detachable' | 'fixed';

export interface LiftDef {
  id: 'lift1' | 'lift2';
  nameKey: string;
  typeKey: string;
  type: LiftType;
  seats: number;
  bottom: XZ;
  top: XZ;
  /** m/s on the line */
  lineSpeed: number;
  /** m/s through the stations (detachable only, else = lineSpeed) */
  stationSpeed: number;
  /** distance between chairs on the line (m) */
  spacing: number;
  towerSpacing: number;
  cableHeight: number;
  gauge: number;
  bullwheel: number;
  bottomStation: LandmarkId;
  topStation: LandmarkId;
  /** fraction of chairs carrying AI riders */
  occupancy: number;
}

export const LIFTS: LiftDef[] = [
  {
    id: 'lift1',
    nameKey: 'lift.lift1',
    typeKey: 'lift.type.detachable4',
    type: 'detachable',
    seats: 4,
    bottom: [292, 800],
    top: [252, -652],
    lineSpeed: 5.0,
    stationSpeed: 0.85,
    spacing: 48,
    towerSpacing: 135,
    cableHeight: 9.5,
    gauge: 5.4,
    bullwheel: 2.7,
    bottomStation: 'rumerlo',
    topStation: 'duca',
    occupancy: 0.35,
  },
  {
    id: 'lift2',
    nameKey: 'lift.lift2',
    typeKey: 'lift.type.fixed3',
    type: 'fixed',
    seats: 3,
    bottom: [205, -708],
    top: [-392, -1238],
    lineSpeed: 2.2,
    stationSpeed: 2.2,
    spacing: 17.6,
    towerSpacing: 105,
    cableHeight: 8,
    gauge: 4.4,
    bullwheel: 2.2,
    bottomStation: 'duca',
    topStation: 'pomedes',
    occupancy: 0.3,
  },
];

export type LandmarkId = 'pomedes' | 'duca' | 'rumerlo';

export interface LandmarkDef {
  id: LandmarkId;
  nameKey: string;
  /** rifugio / building position */
  pos: XZ;
  rotation: number;
  altitude: number;
}

export const LANDMARKS: LandmarkDef[] = [
  { id: 'pomedes', nameKey: 'place.pomedes', pos: [-480, -1262], rotation: 0.2, altitude: 2303 },
  { id: 'duca', nameKey: 'place.duca', pos: [150, -705], rotation: -0.4, altitude: 2098 },
  { id: 'rumerlo', nameKey: 'place.rumerlo', pos: [352, 822], rotation: 0.1, altitude: 1560 },
];

/** Labels drawn on the trail map and title flyover. */
export const MAP_LABELS: { key: string; pos: XZ }[] = [
  { key: 'place.schuss', pos: [-150, -860] },
  { key: 'place.cortina', pos: [-200, 2300] },
];

/** Day clock in minutes after midnight. */
export const DAY = {
  liftsOpen: 8 * 60 + 30,
  liftsClose: 16 * 60 + 30,
  freeRideStart: 8 * 60 + 50,
  hardEnd: 17 * 60 + 40,
};

export type WeatherId = 'bluebird' | 'snow' | 'fog';

export interface WeatherDef {
  id: WeatherId;
  nameKey: string;
  turbidity: number;
  rayleigh: number;
  cloudCoverage: number;
  cloudDensity: number;
  sunIntensity: number;
  fogDensity: number;
  snowfall: number;
  valleyFog: number;
}

export const WEATHER: Record<WeatherId, WeatherDef> = {
  bluebird: {
    id: 'bluebird', nameKey: 'weather.bluebird', turbidity: 2.2, rayleigh: 1.1, cloudCoverage: 0.06,
    cloudDensity: 0.35, sunIntensity: 3.2, fogDensity: 0.000055, snowfall: 0, valleyFog: 0,
  },
  snow: {
    id: 'snow', nameKey: 'weather.snow', turbidity: 18, rayleigh: 0.35, cloudCoverage: 1,
    cloudDensity: 1, sunIntensity: 0.55, fogDensity: 0.0009, snowfall: 1, valleyFog: 0,
  },
  fog: {
    id: 'fog', nameKey: 'weather.fog', turbidity: 4, rayleigh: 1.4, cloudCoverage: 0.3,
    cloudDensity: 0.4, sunIntensity: 2.7, fogDensity: 0.00008, snowfall: 0, valleyFog: 1,
  },
};

/** Fog bank altitude for the Valley Fog preset. */
export const VALLEY_FOG_TOP = 1760;

export const FACT_KEYS = [
  'fact.1', 'fact.2', 'fact.3', 'fact.4', 'fact.5', 'fact.6', 'fact.7', 'fact.8',
];

/** Massifs of the skyline: capsule (a->b) with plateau radius r, summit height h, base apron. */
export interface MassifDef {
  name: string;
  a: XZ;
  b: XZ;
  r: number;
  h: number;
  apron: number;
  /** distance over which the scree apron fades into the valley (m) */
  apronLen?: number;
  towers?: number;
}

export const MASSIFS: MassifDef[] = [
  // Tofane: Rozes - Mezzo - Dentro, a wall of pale limestone above Pomedes
  { name: 'Tofana di Rozes', a: [-2300, -2700], b: [-1500, -2600], r: 520, h: 3225, apron: 2550 },
  { name: 'Tofana di Mezzo', a: [-700, -2350], b: [700, -2300], r: 520, h: 3244, apron: 2600 },
  { name: 'Tofana di Dentro', a: [1300, -2400], b: [2200, -2700], r: 480, h: 3238, apron: 2550 },
  { name: 'Punta Anna', a: [-900, -1830], b: [-100, -1740], r: 170, h: 2731, apron: 2440 },
  // Cinque Torri: five towers on a grassy shoulder
  { name: 'Cinque Torri', a: [-3300, -2250], b: [-3300, -2250], r: 260, h: 2361, apron: 2150, towers: 5 },
  { name: 'Averau', a: [-4300, -2900], b: [-4000, -3100], r: 380, h: 2649, apron: 2250 },
  // Across the valley
  { name: 'Cristallo', a: [3600, 6400], b: [4600, 5600], r: 650, h: 3221, apron: 2300 },
  { name: 'Pomagagnon', a: [2900, 3300], b: [1900, 5200], r: 320, h: 2450, apron: 1900 },
  { name: 'Sorapiss', a: [-3600, 7800], b: [-5000, 7200], r: 700, h: 3205, apron: 2300 },
  { name: 'Croda da Lago', a: [-5600, 1200], b: [-6000, 2600], r: 360, h: 2701, apron: 2100 },
  { name: 'Faloria', a: [-1600, 5600], b: [-2600, 5200], r: 600, h: 2350, apron: 1850 },
  { name: 'Antelao', a: [-7600, 9800], b: [-7600, 9800], r: 800, h: 3264, apron: 2400 },
];

export const WORLD = {
  /** detailed heightfield extents */
  x0: -1600,
  z0: -2200,
  width: 3200,
  depth: 4000,
  cell: 4,
  /** far skyline extent (square half size) */
  farHalf: 14000,
  seed: 1956,
};
