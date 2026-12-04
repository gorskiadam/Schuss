# SCHUSS: Cortina

A browser ski game on the **Olimpia delle Tofane** above Cortina d'Ampezzo. Ski the 1956 Olympic downhill through the Tofanaschuss, ride the real two-chairlift loop back up, and do it again until the lifts close at 16:30.

Three.js + TypeScript + Vite. Everything (terrain, trees, skier, lifts, sky, sound, music) is generated procedurally. There are no asset downloads and no backend.

> Fan-made game. Not affiliated with Cortina d'Ampezzo, FIS, or any resort.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Type-checks (`tsc --noEmit`) and builds a static site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm test` | Vitest unit tests (physics, lift timing, split timing) |
| `npm run typecheck` | TypeScript only |
| `npx tsx scripts/courseStats.ts` | Prints run length, vertical drop and steepness for every route |

Requires a browser with WebGL 2 (any current Chrome, Edge, Firefox or Safari).

## Deploy (Vercel)

The game builds to a static site, and `vercel.json` is included.

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```

Or import the repo in the Vercel dashboard: framework **Vite**, build command `npm run build`, output directory `dist`. Any static host works as well (Netlify, GitHub Pages, S3). Asset paths are relative.

## Resorts

Pick the resort on the title screen (the mountain is rebuilt when you switch):

| Resort | Black | Red | Blue |
| --- | --- | --- | --- |
| 🇮🇹 Cortina d'Ampezzo | Olimpia delle Tofane | Rumerlo Red | Strada del Rifugio |
| 🇦🇹 Sölden | Rettenbach Weltcup | Gaislachkogl Rot | Giggijoch Panorama |
| 🇦🇹 Salzburg | Nordabfahrt | Hochalm Rot | Almweg |
| 🇦🇹 Saalbach Hinterglemm | Schneekristall Weltcup | Schattberg Rot | Bernkogel |
| 🇮🇹 Madonna di Campiglio | Canalone Miramonti | Spinale Direttissima | Pradalago |
| 🇫🇷 Val d'Isère | Face de Bellevarde | Bellevarde Rouge | Solaise Bleue |

Every resort also has a Snow Park and the two-chairlift loop. Layouts are stylized; each has its own altitude, steepness, treeline, rock colour and skyline. Best times, ghosts and daily boards are saved per resort.

## Game modes

- **Free Ride Day**: starts at Rifugio Pomedes at 08:50. Ski any run, ride the lifts, watch the day clock. Lifts close at 16:30. You get one last run, then a Day Summary.
- **Olimpia Time Trial**: gated downhill with 4 TV-style splits (green/red against your best), a ghost of your best run, and Bronze / Silver / Gold / Course Record targets. The red and blue runs can be raced too.
- **Daily Challenge**: same weather, time of day, run and start gate for everyone on a given date (date-seeded). There's a local best-times board (this device only).
- **Ski School**: runs on your first Free Ride. Five short lessons (carve, tuck, jump, brake, skate) on the practice slope, then the lift. Skippable, and replayable from the title screen.
- **Snow Park**: a line of kickers with a speed check. Spin, flip and grab, land clean, and stack up points (best score saved per resort).
- **Free riding everywhere**: in any mode you can mega-jump the safety nets and ski the forest (trees, rocks, lift towers and buildings are solid). Watch for the white fox (friendly) and the white wolf: sometimes it just says hello, usually it chases you. The only escape is back onto the piste, which on the Olimpia means jumping the net again.
- **Jump judge**: every real jump gets 1–3 stars for air, height, tricks and landing; a wipeout gets a single red star.
- **Skier**: choose Slim racer, Classic or Big puffy coat on the title screen.
- **Photo Mode**: free camera, depth of field, time-of-day and weather controls, PNG export.

## Controls

A frosted-glass **Shortcut Board** in the bottom-left always lists the keys for the current context. Keycaps light up when pressed. `H` collapses it to a `? Keys` chip. All gameplay keys can be rebound in **Settings → Controls**.

### Skiing

| Key | Action |
| --- | --- |
| `A` / `D` or `←` / `→` | Carve left / right (hold longer for a tighter turn) |
| `W` / `↑` | Skate / pole push (below ~25 km/h). Tap to push, hold to keep skating |
| `S` / `↓` | Brake: snowplow when slow, hockey stop at speed. In the air: lean back |
| `Shift` (hold) | Tuck: less drag, higher speed, wider turns, less grip |
| `Space` | Tap to hop. Hold for about 2 s (watch the JUMP bar) for a mega jump that clears the safety nets into the forest |
| `↓` then `↑` (in the air) | **Backflip**. `↑` then `↓` = front flip. Works on any jump; a balance bar appears, keep the dot in the green with `W` (lean forward) / `S` (lean back) or you wipe out on landing. Bigger jumps give more time. Gamepad: flick the right stick down-up / up-down |
| In the air | `A`/`D` spin, `W`/`S` front/back flip, `Shift` grab. Always on in the Snow Park, and on any charged mega jump |
| `E` (tap) | Speed burst: each tap gives a quick push (about +20 km/h). Tap as often as you like, taps stack. Works in every mode, up to 180 km/h |
| `W` in the air | Lean forward (avoid landing in the back seat) |
| `R` | Respawn at the last checkpoint |
| `Shift` + `R` | Restart the run from the top |
| `C` | Cycle cameras: chase, close chase, helmet cam, TV trackside |
| `M` | Trail map |
| `V` | Photo mode |
| `Esc` / `P` | Pause |
| `N` | Music on / off |
| `F3` | Debug overlay (fps, speed, slope, edge angle, surface, grip) |
| `H` | Hide / show the Shortcut Board |

### On the lift

| Key | Action |
| --- | --- |
| `F` | Lift speed 1× → 2× → 4× → 8× |
| `Tab` | Skip the lift (the day clock advances by the remaining ride time) |
| `Enter` | Get off at the Duca d'Aosta mid-station (on the Rumerlo chair) |
| `C` | Lift cameras: in the chair, valley view, side view |
| Mouse drag | Look around |
| `M`, `V`, `Esc`/`P`, `N`, `H` | Same as skiing |

The lift HUD also has clickable **Skip lift**, speed and **Get off** buttons. **Settings → Gameplay → Auto-skip lifts** skips every ride automatically.

### Menus

`↑` / `↓` navigate, `Enter` / `Space` select, `Esc` back. On the results screen `Enter` or `Shift+R` retries.

### Photo mode

| Key | Action |
| --- | --- |
| `W A S D` | Move camera (`Shift` = faster) |
| `E` / `Q` | Up / down |
| Mouse drag (click for pointer lock) | Look |
| `Enter` | Save PNG |
| `V` / `Esc` | Exit |

### Gamepad (standard mapping)

Left stick carves. `A` jumps (hold/release), `LB` gives a speed burst, `X` skates, `B` or `LT` brakes, `RT` or `RB` tucks, `Y` changes camera. D-pad ↓ respawns, D-pad ↑ restarts, View opens the map, Menu pauses, `RS` opens photo mode, `LS` toggles the board, and D-pad → toggles music. On the lift: `A` changes speed, `X` skips, `B` gets off, right stick looks around. On-screen prompts switch to gamepad glyphs automatically.

## The mountain

| Run | Difficulty | Notes |
| --- | --- | --- |
| Olimpia delle Tofane | Black | Pomedes → Tofanaschuss → Duca d'Aosta → forest → Rumerlo finish. ~2.5 km, ~760 m vertical, max ~33° |
| Rumerlo Red | Red | Duca d'Aosta → Rumerlo, east of the race course |
| Strada del Rifugio | Blue | Cat-track traverse from Pomedes to Duca d'Aosta, avoiding the Schuss |

The real loop has two lifts:
1. **Rumerlo – Duca d'Aosta**: 4-seat detachable. Chairs slow right down in the stations, so you sit on a slow chair.
2. **Duca d'Aosta – Pomedes**: older 3-seat fixed-grip. The chair scoops you up at line speed.

The layout is stylized. Coordinates, profiles, gates, splits, medals and lift data all live in [`src/data/course.ts`](src/data/course.ts).

## Architecture

See [PLAN.md](PLAN.md) for the module map and phase checklist. In short:

- `src/core/`: fixed-timestep loop (120 Hz physics, interpolated rendering), input and bindings, state machine, versioned localStorage saves, settings and quality presets
- `src/world/`: heightfield generation (macro mountain, Dolomite massifs, Schuss walls, piste carving), chunked LOD terrain + snow/limestone shader, far skyline, instanced forest, course props, physical sky + day clock, weather, ski tracks, particles
- `src/skier/`: arcade-realistic physics (gravity on the fall line, drag, snow friction, carve vs skid, airtime, crashes), procedural skier model, ghost, AI skiers
- `src/lifts/`: cable loop, towers, detachable stations, chair timing, boarding/riding/skipping
- `src/modes/`: split / gate / finish timing, daily-challenge seeding
- `src/ui/`: HUD, lift HUD, Shortcut Board, trail map, menus, i18n (EN / PL / IT)
- `src/audio/`: procedural Web Audio (wind, scrape, landings, gate clacks, lift clunks, bell, birds, rifugio chatter, generative ambient soundtrack)

## Saved data

Saved in `localStorage` under `schuss.cortina.*`: settings, best times, ghosts, lifetime stats, last-run profile, and daily boards. **Journal → Reset all progress** clears everything except settings.
