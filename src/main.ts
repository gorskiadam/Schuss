import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/800.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/800.css';
import './ui/styles.css';
import { generateWorld } from './world/terrainGen';
import { Game } from './core/game';
import { loadSettings, browserLang, saveSettings } from './core/settings';
import { t, setLang } from './ui/i18n';
import { FACT_KEYS, selectResort } from './data/course';
import { load } from './core/save';
import { savedSession, cleanCode } from './net/room';

async function boot() {
  const settings = loadSettings();
  // first launch: pick the browser language
  if (!load<boolean>('launched', false)) {
    settings.lang = browserLang();
    saveSettings(settings);
    try {
      localStorage.setItem('schuss.cortina.launched', JSON.stringify({ v: 1, data: true }));
    } catch {
      /* ignore */
    }
  }
  setLang(settings.lang);
  const resort = selectResort(settings.resort);
  document.title = `SCHUSS: ${resort.name}`;
  const sub = document.querySelector('#loading .logo .small');
  if (sub) sub.textContent = resort.name;
  const bar = document.getElementById('loadBar')!;
  const label = document.getElementById('loadLabel')!;
  const factText = document.getElementById('factText')!;
  const factHead = document.getElementById('factHead')!;
  factHead.textContent = t('loading.didyouknow');
  let fi = Math.floor(Math.random() * FACT_KEYS.length);
  const showFact = () => {
    factText.style.opacity = '0';
    setTimeout(() => {
      factText.textContent = t(FACT_KEYS[fi % FACT_KEYS.length]);
      factText.style.opacity = '1';
      fi++;
    }, 300);
  };
  showFact();
  const factTimer = setInterval(showFact, 4500);
  const progress = (f: number, key: string) => {
    bar.style.width = `${Math.round(f * 100)}%`;
    label.textContent = t(key);
  };
  progress(0.02, 'loading.title');
  try {
    const world = await generateWorld(progress);
    const canvas = document.getElementById('game') as HTMLCanvasElement;
    const ui = document.getElementById('ui')!;
    const game = new Game(canvas, ui, world, settings);
    await game.build(progress);
    if (import.meta.env.DEV) {
      (window as unknown as { __game: Game }).__game = game;
      const dev = await import('./dev');
      dev.installDevHelpers(game);
    }
    game.start();
    // multiplayer: an invite link (?room=ABCD) or a room we were in before a resort reload
    const roomParam = new URLSearchParams(location.search).get('room');
    if (roomParam || savedSession()) game.mp?.open(cleanCode(roomParam ?? ''));
    // keep the fact up briefly so the bar reaches 100%
    setTimeout(() => {
      document.getElementById('loading')!.classList.add('done');
      clearInterval(factTimer);
      setTimeout(() => document.getElementById('loading')?.remove(), 900);
    }, 350);
  } catch (e) {
    console.error(e);
    label.textContent = 'Something went wrong while building the mountain. Please reload. (WebGL 2 required)';
    clearInterval(factTimer);
  }
}

void boot();
