# SCHUSS: Cortina — Build Plan

A browser ski simulator on the Olimpia delle Tofane (Cortina d'Ampezzo). Vite + TypeScript (strict) + Three.js, DOM overlay UI, Web Audio, Vitest. Static build, no backend.

## Architecture

```
index.html                 loading screen markup, root containers
src/main.ts                boot: loading steps -> Game
src/core/
  loop.ts                  fixed-timestep (120 Hz) physics + interpolated rendering
  input.ts                 actions, rebindable keyboard bindings, gamepad, pressed/held/released, last device
  game.ts                  orchestrator + state machine (Title -> Skiing <-> Boarding/Lift -> Summary/Results)
  save.ts                  versioned localStorage (settings, best times, ghosts, lifetime stats, daily boards)
  settings.ts              settings model + quality presets + auto-detect
  clock.ts                 day clock (08:30-16:30 lifts), day pace
  rng.ts / noise.ts        seeded RNG, simplex noise
src/data/
  course.ts                ONE typed config: routes (black/red/blue/practice), features, timing, medals,
                           lifts, landmarks, day hours, weather presets, loading-screen facts
src/world/
  terrainGen.ts            pure heightfield generation (macro mountain + noise + Schuss walls + piste carving)
  heightfield.ts           sampling: height, normal, surface type, piste info
  routes.ts                route splines (arc length, projection, gates)
  terrainMesh.ts           chunked terrain with 4 LODs + skirts, snow/rock/corduroy/sparkle shader
  farTerrain.ts            30 km skyline: Tofane, Cinque Torri, Cristallo, Sorapiss, Pomagagnon
  trees.ts                 instanced larch + spruce per chunk, hi/lo LOD, collision hash
  props.ts                 nets, gates, banners, start house, finish arch w/ live clock, rifugi, rocks
  sky.ts                   physical sky, sun from day clock, IBL, fog, enrosadira glow
  weather.ts               Bluebird / Light Snow / Valley Fog
  tracks.ts                persistent ski-track ribbons
  particles.ts             spray, landing puffs, speed streaks
src/skier/
  physics.ts               arcade-realistic skier physics (pure math functions are unit tested)
  model.ts                 procedural skier + pose blending (carve, tuck, plow, hockey stop, air, tumble, get up, seated)
  ghost.ts                 record / playback
  ai.ts                    AI skiers on red/blue + riders on chairs
src/lifts/
  liftMath.ts              pure ride-time / ETA / skip math (unit tested)
  lift.ts                  cable loop, towers, sheaves, chairs, detachable stations, boarding / riding / unloading
src/camera/rig.ts          chase / close / helmet / TV cams, lift cams, flyover, photo free cam
src/modes/
  timing.ts                pure split / gate / finish logic (unit tested)
  freeRide.ts timeTrial.ts skiSchool.ts daily.ts
src/ui/                    i18n (EN/PL/IT dictionary), HUD, lift HUD, Shortcut Board, trail map,
                           menus (title, run select, daily, pause, settings, stats, summary, results), photo UI, debug F3
src/audio/audio.ts         procedural Web Audio: wind, scrape, hiss, crunch, clacks, beeps, clunks, bell, ambience, music
tests/                     physics, liftMath, timing
```

## Phase checklist

- [x] 1. Skiable terrain prototype: heightfield mountain, skier physics, chase camera, speed HUD, F3 debug overlay
- [x] 2. Olimpia course: full layout with Tofanaschuss, rocks, trees, nets, finish arena, checkpoints, respawn
- [x] 3. Lifts and the loop: both chairlifts end to end, boarding, riding, 1x-8x, Tab skip, mid-station exit, Shortcut Board everywhere
- [x] 4. Game modes: Free Ride Day (clock + summary), Time Trial (gates, splits, ghost, medals), Ski School
- [x] 5. Beauty pass: sky/time of day, enrosadira, weather, snow shader, ski tracks, particles, audio
- [x] 6. Menus and meta: title flyover, trail map, stats/journal, settings, rebinding, gamepad, i18n, Daily Challenge, Photo Mode
- [x] 7. Polish and QA: perf, console errors, every control in every context, save/load, edge cases

## Key design decisions

- World units are metres. +Z points downhill (south-east toward Cortina), +Y up.
- Heightfield 4 m grid over 3.2 x 4.0 km; physics samples the same grid (bilinear) the mesh is built from.
- Day clock runs at a "day pace" (default 3x real time) so a full day is ~11 runs. Lift rides take their real
  duration in clock time regardless of the 1x-8x fast-forward; Tab skip advances the clock by the remaining ride time.
- Lifts close at 16:30: no new boardings; riders already on a chair are carried up; next arrival at the bottom ends the day.
- Missed gates in Time Trial cost +5 s rather than a DSQ (arcade friendly).

## QA log (Phase 7)

- `npm test`: 20 unit tests (slope force, drag, carve vs skid, body integration, lift ride / ETA / skip-clock math, splits / gates / finish / medals).
- `npm run build`: clean `tsc --noEmit` + Vite build, 1.3 MB on disk (225 KB gzipped JS), no runtime asset downloads.
- Scripted browser runs (dev-only `window.T` helpers in `src/dev.ts`, excluded from production):
  full Olimpia / red / blue time trials with an autopilot (used to calibrate medal targets), Ski School end to end,
  boarding both lifts, 1×–8×, Tab skip while riding and while boarding, get-off at Duca d'Aosta, pause on the lift,
  lifts closing mid-ride (dropped at Duca with a last-run toast), crash right before the finish line,
  ghost save + playback, free-ride auto-timing, key rebinding + persistence + reset, EN/PL/IT switching,
  photo mode with DOF and weather, all three weather presets. Zero console errors in dev and production preview.
- Perf: a full frame costs ~2 ms CPU on an M4 Pro at High (≈240 draw calls, ≈550k triangles); auto quality steps down
  if the average stays under 38 fps.
