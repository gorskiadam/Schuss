// The single typed config for the mountain: routes, features, timing, lifts, landmarks, weather.
// World units are metres. +Z is downhill toward Cortina, +X is (real) north, +Y up.

export type Difficulty = 'blue' | 'red' | 'black' | 'practice' | 'park';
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
  id: 'olimpia' | 'red' | 'blue' | 'practice' | 'park';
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

const CORTINA_ROUTES: RouteDef[] = [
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
  {
    // Snow park: a wide line of kickers on the gentle east side, with a speed check
    id: 'park',
    nameKey: 'run.park',
    difficulty: 'park',
    width: 46,
    bank: 18,
    tilt: 0.0,
    smooth: 30,
    minGrade: 0.02,
    control: [
      [590, -540], [612, -420], [622, -300], [616, -180], [622, -60], [626, 60], [616, 180],
      [604, 300], [588, 420], [556, 520], [484, 598], [404, 652],
    ],
    features: [
      { t: 0.1, kind: 'kicker', height: 1.4, length: 10 },
      { t: 0.2, kind: 'kicker', height: 1.9, length: 12 },
      { t: 0.31, kind: 'roller', height: 1.2, length: 22 },
      { t: 0.41, kind: 'kicker', height: 2.4, length: 13 },
      { t: 0.53, kind: 'kicker', height: 2.9, length: 14 },
      { t: 0.65, kind: 'kicker', height: 3.4, length: 16 },
      { t: 0.77, kind: 'roller', height: 1.4, length: 24 },
      { t: 0.86, kind: 'kicker', height: 2.2, length: 12 },
    ],
    showOnMap: true,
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

const CORTINA_LIFTS: LiftDef[] = [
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

const CORTINA_LANDMARKS: LandmarkDef[] = [
  { id: 'pomedes', nameKey: 'place.pomedes', pos: [-480, -1262], rotation: 0.2, altitude: 2303 },
  { id: 'duca', nameKey: 'place.duca', pos: [150, -705], rotation: -0.4, altitude: 2098 },
  { id: 'rumerlo', nameKey: 'place.rumerlo', pos: [352, 822], rotation: 0.1, altitude: 1560 },
];

/** Labels drawn on the trail map and title flyover. */
const CORTINA_LABELS: { key: string; pos: XZ }[] = [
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
  /** mesa = Dolomite table mountain (default), peak = sharp granite pyramid, dome = rounded grassy hill */
  shape?: 'mesa' | 'peak' | 'dome';
}

const CORTINA_MASSIFS: MassifDef[] = [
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

// ============================================================================ resorts
export type ResortId = 'cortina' | 'solden' | 'salzburg' | 'saalbach' | 'madonna' | 'valdisere';

export interface ResortTerrain {
  /** +1 = layout as designed, -1 = mirrored east-west */
  mirror: 1 | -1;
  /** altitude shift (m) and vertical scale of the fall-line profile around the finish */
  dh: number;
  vs: number;
  /** multiplies the limestone colour (Dolomites pale, granite / gneiss darker) */
  rockTint: [number, number, number];
  /** forest stops around this altitude */
  treeline: number;
  /** lateral wiggle of the run shapes so every resort skis differently */
  wiggle: number;
  wave: number;
  phase: number;
}

export interface ResortDef {
  id: ResortId;
  name: string;
  country: string;
  flag: string;
  region: string;
  routes: RouteDef[];
  lifts: LiftDef[];
  landmarks: LandmarkDef[];
  mapLabels: { key: string; pos: XZ }[];
  massifs: MassifDef[];
  terrain: ResortTerrain;
  banners: string[];
  finishBanner: string;
}

const CORTINA: ResortDef = {
  id: 'cortina',
  name: 'Cortina d’Ampezzo',
  country: 'Italy',
  flag: '🇮🇹',
  region: 'Olimpia delle Tofane · Cortina d’Ampezzo',
  routes: CORTINA_ROUTES,
  lifts: CORTINA_LIFTS,
  landmarks: CORTINA_LANDMARKS,
  mapLabels: CORTINA_LABELS,
  massifs: CORTINA_MASSIFS,
  terrain: { mirror: 1, dh: 0, vs: 1, rockTint: [1, 1, 1], treeline: 2100, wiggle: 0, wave: 300, phase: 0 },
  banners: ['OLIMPIA', 'CORTINA', 'TOFANE', '1956', 'DOLOMITI', 'SCHUSS'],
  finishBanner: 'OLIMPIA DELLE TOFANE',
};

interface DeriveOpts {
  id: ResortId;
  name: string;
  country: string;
  flag: string;
  region: string;
  terrain: ResortTerrain;
  /** route id -> display name */
  runs: Record<'olimpia' | 'red' | 'blue', string>;
  /** landmark role -> display name */
  places: Record<LandmarkId, string>;
  lifts: [string, string];
  steepLabel: string;
  townLabel: string;
  massifs: MassifDef[];
  banners: string[];
  finishBanner: string;
}

/** Build a resort from the proven Cortina template: mirrored / wiggled runs, its own names, peaks and terrain. */
function derive(o: DeriveOpts): ResortDef {
  const m = o.terrain.mirror;
  const mx = (p: XZ): XZ => [p[0] * m, p[1]];
  const wig = (pts: XZ[], amp: number): XZ[] =>
    pts.map((p, i) => {
      const t = pts.length > 1 ? i / (pts.length - 1) : 0;
      const taper = Math.sin(Math.PI * t); // ends stay put so runs still meet the lifts
      const x = p[0] + amp * taper * Math.sin(p[1] / o.terrain.wave + o.terrain.phase);
      return [x * m, p[1]];
    });
  const timeScale = 1 / Math.sqrt(o.terrain.vs);
  const routes: RouteDef[] = CORTINA_ROUTES.map((r) => {
    const amp = r.id === 'practice' ? 0 : r.id === 'park' ? o.terrain.wiggle * 0.4 : o.terrain.wiggle;
    const copy: RouteDef = { ...r, control: wig(r.control, amp) };
    if (r.id === 'olimpia' || r.id === 'red' || r.id === 'blue') copy.nameKey = o.runs[r.id];
    if (r.timing) {
      const md = r.timing.medals;
      copy.timing = {
        ...r.timing,
        medals: {
          bronze: Math.round(md.bronze * timeScale * 2) / 2,
          silver: Math.round(md.silver * timeScale * 2) / 2,
          gold: Math.round(md.gold * timeScale * 2) / 2,
          record: Math.round(md.record * timeScale * 2) / 2,
        },
      };
    }
    return copy;
  });
  return {
    id: o.id,
    name: o.name,
    country: o.country,
    flag: o.flag,
    region: o.region,
    routes,
    lifts: CORTINA_LIFTS.map((l, i) => ({ ...l, nameKey: o.lifts[i], bottom: mx(l.bottom), top: mx(l.top) })),
    landmarks: CORTINA_LANDMARKS.map((l) => ({ ...l, nameKey: o.places[l.id], pos: mx(l.pos), rotation: l.rotation * m })),
    mapLabels: [
      { key: o.steepLabel, pos: mx([-150, -860]) },
      { key: o.townLabel, pos: mx([-200, 2300]) },
    ],
    massifs: o.massifs,
    terrain: o.terrain,
    banners: o.banners,
    finishBanner: o.finishBanner,
  };
}

const SOLDEN = derive({
  id: 'solden',
  name: 'Sölden',
  country: 'Austria',
  flag: '🇦🇹',
  region: 'Ötztal · Tirol, Austria',
  terrain: { mirror: -1, dh: 250, vs: 1.15, rockTint: [0.62, 0.62, 0.66], treeline: 2050, wiggle: 70, wave: 260, phase: 1.1 },
  runs: { olimpia: 'Rettenbach Weltcup', red: 'Gaislachkogl Rot', blue: 'Giggijoch Panorama' },
  places: { pomedes: 'Gaislachkogl', duca: 'Giggijoch', rumerlo: 'Sölden' },
  lifts: ['Giggijochbahn', 'Gaislachkogl Sessel'],
  steepLabel: 'Rettenbach Wand',
  townLabel: 'Sölden',
  massifs: [
    { name: 'Gaislachkogl', a: [-600, -2400], b: [600, -2350], r: 380, h: 3058, apron: 2650, shape: 'peak' },
    { name: 'Wildspitze', a: [1600, -3200], b: [2400, -3300], r: 600, h: 3768, apron: 2900, shape: 'peak' },
    { name: 'Schwarze Schneid', a: [-2400, -2700], b: [-1600, -2500], r: 420, h: 3370, apron: 2700, shape: 'peak' },
    { name: 'Tiefenbachkogl', a: [800, -1900], b: [200, -1800], r: 180, h: 2900, apron: 2600, shape: 'peak' },
    { name: 'Hochfirst', a: [4000, 6200], b: [5000, 5400], r: 650, h: 3400, apron: 2400, shape: 'peak' },
    { name: 'Nederkogel', a: [-3800, 7400], b: [-5000, 7000], r: 700, h: 3163, apron: 2300, shape: 'peak' },
    { name: 'Hohe Mut', a: [-5600, 1400], b: [-6000, 2600], r: 380, h: 2760, apron: 2200, shape: 'peak' },
    { name: 'Ötztal Ridge', a: [-1800, 5600], b: [-2600, 5200], r: 600, h: 2900, apron: 2100, shape: 'peak' },
  ],
  banners: ['SÖLDEN', 'ÖTZTAL', 'TIROL', 'RETTENBACH', 'WELTCUP', 'GAISLACHKOGL'],
  finishBanner: 'RETTENBACH WELTCUP',
});

const SALZBURG = derive({
  id: 'salzburg',
  name: 'Salzburg',
  country: 'Austria',
  flag: '🇦🇹',
  region: 'Salzburger Land, Austria',
  terrain: { mirror: 1, dh: -560, vs: 0.9, rockTint: [0.92, 0.92, 0.95], treeline: 1760, wiggle: 55, wave: 330, phase: 2.3 },
  runs: { olimpia: 'Nordabfahrt', red: 'Hochalm Rot', blue: 'Almweg' },
  places: { pomedes: 'Kogelalm', duca: 'Hochalm', rumerlo: 'Talstation' },
  lifts: ['Hochalmbahn', 'Kogel Sessel'],
  steepLabel: 'Nordwand',
  townLabel: 'Salzburg',
  massifs: [
    { name: 'Kogel', a: [-700, -2350], b: [700, -2300], r: 600, h: 2150, apron: 1850, shape: 'dome' },
    { name: 'Hochkönig', a: [-2600, -2900], b: [-1500, -2700], r: 600, h: 2941, apron: 2100, shape: 'mesa' },
    { name: 'Tennengebirge', a: [1300, -2600], b: [2600, -2900], r: 560, h: 2431, apron: 1900, shape: 'mesa' },
    { name: 'Schmittenhöhe', a: [3000, 3300], b: [2000, 5200], r: 500, h: 1965, apron: 1500, shape: 'dome' },
    { name: 'Untersberg', a: [-3600, 7800], b: [-5000, 7200], r: 700, h: 1973, apron: 1300, shape: 'mesa' },
    { name: 'Gaisberg', a: [-5600, 1200], b: [-6000, 2600], r: 500, h: 1700, apron: 1250, shape: 'dome' },
    { name: 'Dachstein', a: [-7600, 9800], b: [-7600, 9800], r: 900, h: 2995, apron: 2100, shape: 'mesa' },
  ],
  banners: ['SALZBURG', 'SALZBURGER LAND', 'NORDABFAHRT', 'HOCHALM', 'TAUERN', 'AUSTRIA'],
  finishBanner: 'NORDABFAHRT SALZBURG',
});

const SAALBACH = derive({
  id: 'saalbach',
  name: 'Saalbach',
  country: 'Austria',
  flag: '🇦🇹',
  region: 'Saalbach Hinterglemm · Salzburger Land, Austria',
  terrain: { mirror: -1, dh: -555, vs: 1.02, rockTint: [0.78, 0.74, 0.7], treeline: 1820, wiggle: 65, wave: 290, phase: 5.1 },
  runs: { olimpia: 'Schneekristall Weltcup', red: 'Schattberg Rot', blue: 'Bernkogel' },
  places: { pomedes: 'Zwölferkogel', duca: 'Panoramaalm', rumerlo: 'Hinterglemm' },
  lifts: ['Panorama Sessel', 'Zwölferkogel Sessel'],
  steepLabel: 'Zwölfer Steilhang',
  townLabel: 'Saalbach',
  massifs: [
    // grassy Kitzbühel Alps all round, with the limestone Leoganger Steinberge and the Hohe Tauern on the skyline
    { name: 'Zwölferkogel', a: [-700, -2350], b: [700, -2300], r: 620, h: 2100, apron: 1800, shape: 'dome' },
    { name: 'Schattberg', a: [-2600, -2800], b: [-1500, -2600], r: 620, h: 2097, apron: 1750, shape: 'dome' },
    { name: 'Kohlmaiskopf', a: [1300, -2500], b: [2500, -2800], r: 560, h: 1950, apron: 1650, shape: 'dome' },
    { name: 'Leoganger Steinberge', a: [3600, 6400], b: [4700, 5500], r: 650, h: 2634, apron: 1900 },
    { name: 'Hohe Tauern', a: [-3600, 7800], b: [-5000, 7200], r: 760, h: 3200, apron: 2300, shape: 'peak' },
    { name: 'Spieleckkogel', a: [-5600, 1200], b: [-6000, 2600], r: 520, h: 2000, apron: 1500, shape: 'dome' },
    { name: 'Bernkogel', a: [-1600, 5600], b: [-2600, 5200], r: 560, h: 1700, apron: 1300, shape: 'dome' },
  ],
  banners: ['SAALBACH', 'HINTERGLEMM', 'ZWÖLFERKOGEL', 'SCHNEEKRISTALL', 'SALZBURGER LAND', 'AUSTRIA'],
  finishBanner: 'SCHNEEKRISTALL SAALBACH',
});

const MADONNA = derive({
  id: 'madonna',
  name: 'Madonna di Campiglio',
  country: 'Italy',
  flag: '🇮🇹',
  region: 'Dolomiti di Brenta · Trentino, Italy',
  terrain: { mirror: -1, dh: -80, vs: 1.05, rockTint: [1.04, 0.95, 0.84], treeline: 2000, wiggle: 45, wave: 240, phase: 0.4 },
  runs: { olimpia: 'Canalone Miramonti', red: 'Spinale Direttissima', blue: 'Pradalago' },
  places: { pomedes: 'Monte Spinale', duca: 'Rifugio Boch', rumerlo: 'Campiglio' },
  lifts: ['Seggiovia Boch', 'Seggiovia Spinale'],
  steepLabel: 'Canalone',
  townLabel: 'Madonna di Campiglio',
  massifs: [
    { name: 'Brenta Centrale', a: [-800, -2400], b: [800, -2300], r: 480, h: 3173, apron: 2450 },
    { name: 'Campanile Basso', a: [-2300, -2600], b: [-2300, -2600], r: 240, h: 2883, apron: 2250, towers: 5 },
    { name: 'Cima Tosa', a: [1300, -2500], b: [2200, -2800], r: 500, h: 3136, apron: 2400 },
    { name: 'Presanella', a: [3600, 6400], b: [4600, 5600], r: 650, h: 3558, apron: 2400, shape: 'peak' },
    { name: 'Adamello', a: [-3600, 7800], b: [-5000, 7200], r: 760, h: 3539, apron: 2300, shape: 'peak' },
    { name: 'Grostè', a: [-5600, 1200], b: [-6000, 2600], r: 380, h: 2901, apron: 2100 },
    { name: 'Pradalago', a: [-1600, 5600], b: [-2600, 5200], r: 560, h: 2100, apron: 1700, shape: 'dome' },
  ],
  banners: ['CAMPIGLIO', 'MIRAMONTI', 'BRENTA', 'TRENTINO', 'DOLOMITI', 'SPINALE'],
  finishBanner: 'CANALONE MIRAMONTI',
});

const VALDISERE = derive({
  id: 'valdisere',
  name: 'Val d’Isère',
  country: 'France',
  flag: '🇫🇷',
  region: 'Tarentaise · Savoie, France',
  terrain: { mirror: 1, dh: 300, vs: 1.2, rockTint: [0.72, 0.66, 0.6], treeline: 2150, wiggle: 60, wave: 280, phase: 3.4 },
  runs: { olimpia: 'Face de Bellevarde', red: 'Bellevarde Rouge', blue: 'Solaise Bleue' },
  places: { pomedes: 'Rocher de Bellevarde', duca: 'Solaise', rumerlo: 'Val d’Isère' },
  lifts: ['Télésiège Solaise', 'Télésiège Bellevarde'],
  steepLabel: 'La Face',
  townLabel: 'Val d’Isère',
  massifs: [
    { name: 'Rocher de Bellevarde', a: [-700, -2350], b: [700, -2300], r: 420, h: 2827, apron: 2600, shape: 'peak' },
    { name: 'Grande Motte', a: [-2600, -2900], b: [-1500, -2700], r: 700, h: 3653, apron: 2800, shape: 'peak' },
    { name: 'Pointe de la Sana', a: [1300, -2500], b: [2400, -2900], r: 560, h: 3436, apron: 2700, shape: 'peak' },
    { name: 'Tsanteleina', a: [3600, 6400], b: [4600, 5600], r: 650, h: 3602, apron: 2500, shape: 'peak' },
    { name: 'Mont Pourri', a: [-3600, 7800], b: [-5000, 7200], r: 760, h: 3779, apron: 2600, shape: 'peak' },
    { name: 'Rocher du Charvet', a: [-5600, 1200], b: [-6000, 2600], r: 380, h: 2836, apron: 2300, shape: 'peak' },
    { name: 'Solaise', a: [-1600, 5600], b: [-2600, 5200], r: 560, h: 2551, apron: 2100, shape: 'dome' },
  ],
  banners: ['VAL D’ISÈRE', 'LA FACE', 'BELLEVARDE', 'SAVOIE', 'TARENTAISE', '1992'],
  finishBanner: 'FACE DE BELLEVARDE',
});

export const RESORTS: ResortDef[] = [CORTINA, SOLDEN, SALZBURG, SAALBACH, MADONNA, VALDISERE];

// The active resort. These are live ES-module bindings: every importer sees the selected resort.
export let RESORT: ResortDef = CORTINA;
export let ROUTES: RouteDef[] = CORTINA.routes;
export let LIFTS: LiftDef[] = CORTINA.lifts;
export let LANDMARKS: LandmarkDef[] = CORTINA.landmarks;
export let MAP_LABELS: { key: string; pos: XZ }[] = CORTINA.mapLabels;
export let MASSIFS: MassifDef[] = CORTINA.massifs;

/** Select the resort to build. Call before generating the world. */
export function selectResort(id: string): ResortDef {
  const r = RESORTS.find((x) => x.id === id) ?? CORTINA;
  RESORT = r;
  ROUTES = r.routes;
  LIFTS = r.lifts;
  LANDMARKS = r.landmarks;
  MAP_LABELS = r.mapLabels;
  MASSIFS = r.massifs;
  return r;
}

/** altitude offset of the active resort (thresholds tuned for Cortina shift with it) */
export function altShift(): number {
  return RESORT.terrain.dh;
}

export function valleyFogTop(): number {
  return VALLEY_FOG_TOP + RESORT.terrain.dh;
}

/** save keys: Cortina keeps its original keys, other resorts are namespaced */
export function resortKey(key: string): string {
  return RESORT.id === 'cortina' ? key : `${RESORT.id}.${key}`;
}
