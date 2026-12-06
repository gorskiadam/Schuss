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
| `npm test` | Vitest unit tests (physics, lift timing, split timing, multiplayer standings) |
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

Every resort also has a Snow Park and the two-chairlift loop. Layouts are stylized; each has its own altitude, steepness, treeline, rock colour and skyline, and its own **village at the bottom**: the race run ends between the houses, with the church right by the finish. The Austrian resorts are Tyrolean (white plaster, timber balconies, wide roofs; Salzburg's church has an onion dome), Cortina and Madonna are Dolomite towns (pastel plaster, stone; Cortina has its tall campanile), and Val d'Isère is Savoyard stone and larch. They are impressions of the real places, not exact maps. Best times, ghosts and daily boards are saved per resort.

## Game modes

- **Free Ride Day**: starts at Rifugio Pomedes at 08:50. Ski any run, ride the lifts, watch the day clock. Lifts close at 16:30. You get one last run, then a Day Summary.
- **Olimpia Time Trial**: gated downhill with 4 TV-style splits (green/red against your best), a ghost of your best run, and Bronze / Silver / Gold / Course Record targets. The red and blue runs can be raced too.
- **Daily Challenge**: same weather, time of day, run and start gate for everyone on a given date (date-seeded). There's a local best-times board (this device only).
- **Ski School**: runs on your first Free Ride. Five short lessons (carve, tuck, jump, brake, skate) on the practice slope, then the lift. Skippable, and replayable from the title screen.
- **Snow Park**: a line of kickers with a speed check. Spin, flip and grab, land clean, and stack up points (best score saved per resort).
- **Free riding everywhere**: in any mode you can mega-jump the safety nets and ski the forest (trees, rocks, lift towers and buildings are solid). Watch for the white fox (friendly) and the white wolf: it shadows you through the trees (sometimes it says hello), and it only hunts you if you dare it with **`E` `E` `E`**. The only escape is back onto the piste, which on the Olimpia means jumping the net again.
- **Jump judge**: every real jump gets 1–3 stars for air, height, tricks and landing; a wipeout gets a single red star.
- **Skier**: choose Slim racer, Classic or Big puffy coat, and **⛷ Ski or 🏂 Snowboard**, on the title screen (and in the online lobby).
- **Photo Mode**: free camera, depth of field, time-of-day and weather controls, PNG export.
- **Race a Friend (online, up to 8 players, with bots)**: see below.

## Multiplayer

**Race a Friend** on the title screen. One player types a name and clicks **Create room**, which gives a 4-letter code and a **Copy invite link** button. The others open the link, or enter the code and click **Join**.

- **Lobby**: the host picks the mode, resort, run, weather, time of day, contact on/off, E bursts (∞ / 3 / 5 / 10 / off), **super jumps** (∞ / 10 / 5 / off per round), whether **respawn (`R` / `Shift`+`R`)** is allowed, your own best-time ghost, and single race or best of 3 / 5. Everyone picks their own skier, ski or snowboard, and jacket colour. The round starts with a 3-2-1 once everyone presses **Ready**. When the host switches resort, every player's game reloads into it and rejoins the room by itself.
- **Up to 8 players** in every mode. Free slots show four bot buttons; the host clicks one and a bot takes the seat:
  - 🟢 **Easy**: takes it easy, brakes into turns, wanders.
  - 🟡 **Normal**: skis like a regular player.
  - 🔴 **Hard**: fast and clean, but beatable.
  - ⚫ **Boss**: normal-sized skier, almost perfect lines, tucks, E bursts and tricks. Beatable by a pro.

  Bots use the same physics as players. They race, play wolf tag (as runner or wolf) and ride the chairlift with you. In the Snow Park the better bots carry more speed and go bigger: Easy does 180s and grabs, Normal 360s, Hard flips and 540s, the Boss flips with 720s and grabs on almost every kicker. Some bots ride snowboards. They are simulated on the host's computer. If a human joins a full room, a bot gives up its seat. The host can remove any player or bot with **✕**; a removed player can't rejoin that room.
- **Tabs**: **Free for all** (everyone for themselves, up to 8) or **Teams** (Blue vs Red, up to 4 per side: 4v4, 2v2, 2 players vs 2 bots, and so on). The host moves players between teams with **⇄**. Team members wear the team colour.
- **Free-for-all modes**: **Race** (same start line, same gates, missed gates cost 5 s, first to the finish wins), **Snow Park battle** (90 s, most trick points wins), **Wolf tag** (one player is the white wolf, starts 1.5 s late and has to touch the others before they reach the finish; the role rotates every round).
- **Team mode: Wolf Pack**. A timed round (host picks 2 / 3 / 5 min) on a run full of roaming wolves (host picks 30 / 50 / 80 / 120; 50 by default), the same wolves you meet in the woods. They wander up and down the piste edges and into the trees, sit down now and then, and charge anyone who skis close (a short crouch first, so you see it coming). There is no finish line: at the bottom you **ride the chairlift** back to the top. **Jump over a wolf** and it misses. If a wolf gets you (or you ski right into one), you go down and **the other team gets a point**, then you get up and carry on (a few seconds of protection). The team with more points when the time runs out wins; equal points is a draw.
- **Team mode: Team Wolf Tag**. Two teams, on the clock (2 / 3 / 5 min; 2 by default). One team starts as the wolves (the teams take turns round by round) and wear the wolf suit. Touch anyone on the other team and their whole team become the wolves; nobody can tag for 3 s after a tag, so there are no instant tag-backs. Wolves get unlimited E bursts, and at the bottom everybody rides the chairlift back up. **The team that are the wolves when time runs out loses.** The panel shows who the wolves are; the results show tags made and times tagged.
- **Chairlift laps**: in every mode the way back up is the chairlift. When your run (or lap) is over, blue arrows on the snow lead you to the nearest bottom station; ski in slowly, wait for your chair to come round, sit down and ride up with everyone else (and change chairs at the mid-station if the run starts higher up). You can also **jump into a passing chair** anywhere along the line: a super jump (or a big mega jump) near a tower, land in a seat and it takes you up from there. In a race the lift only opens once you've finished. Online the lifts are sped up so a ride takes about 26 s; **double-tap `D`** (or `F`) for 2×. You can't be caught or tagged on the chair, and the round clock keeps running. Other players and bots are shown in their chairs.
- **In the race**: opponents' skiers move smoothly (prediction plus error smoothing, not frame-by-frame snapping) and show every flip, grab, tuck and wipeout. Name tags show the live time gap; off-screen players get an edge arrow. A panel shows your position, the standings, E bursts left and slipstream. Splits compare you with your opponents.
- **Contact**: a light side bump shoves you apart. Getting hit much faster, or someone landing on you from a jump, wipes you out. Each player's own computer decides their own wipeout, so it's fair despite lag. You can't be hit for 3 s after a respawn or getting up. Tucking right behind someone puts you in their **slipstream** (up to 40% less air drag).
- **Everything else still works**: backflips and front flips, spins, grabs, mega jumps over the nets, forest shortcuts, the wolf in the woods, E speed bursts.
- **After the finish** the camera follows whoever is still racing. Others get 45 s after the first finisher. The results card shows times, gaps, medals, top speed and best jump (and team points in team modes), plus **Rematch** (starts when everyone presses it) and **Back to lobby** (host).
- `1`–`8` send emotes: 😂, 😭, GG, Catch me!, 😍 *I love you (because I just overtook you)*, 🐢 Too slow!, 🔥 On fire!, 👋 Bye!. **`M`** pings your position straight away (no accepting needed): your teammates (everyone, in free-for-all) see a glowing trail of arrows on the snow leading to you for 15 s. A **minimap** in the bottom-left, above the keys, shows the runs, lifts, you and the other players; a ping shows there as a moving dashed line (to your teammates when you ping, to the pinger when they do) and a pulsing dot. Pausing doesn't stop an online race. Map and photo mode are off during one.

How it connects: peer-to-peer WebRTC data channels via [PeerJS](https://peerjs.com). The free public PeerJS server only introduces the players, then the host's browser relays positions (30 per second) to everyone. No game server and nothing to deploy. Home networks usually work. Some school, office or mobile (hotspot / carrier) networks block peer-to-peer WebRTC; if a friend can't connect, try a different network.

Testing locally without the internet: open `http://localhost:5173/?net=local` in two tabs of the same browser (the second one with `&room=CODE`). Rooms then run over `BroadcastChannel`.

## Controls

**Top-left corner** (everywhere: title, lobby, in a run): the **gear** opens Settings (a single-player run pauses meanwhile) and the **mouse** button turns mouse look on and off.

**Mouse look** (on by default, like most games): move the mouse right to look right, up to see the sky, down to see the snow; the arrow keys still do what they always did. Click the slope to lock the mouse pointer, `Esc` frees it. The camera drifts back behind you a moment after you stop moving the mouse (can be turned off).

**Settings → View & world**: mouse look, sensitivity, invert up/down, camera re-centre, camera (chase / close / helmet / TV), **time of day** (follow the clock, or fix it at 07:30–17:30) and **weather now** (bluebird / snow / fog, changes the sky right away).

A frosted-glass **Shortcut Board** in the bottom-left always lists the keys for the current context. Keycaps light up when pressed. `H` collapses it to a `? Keys` chip. All gameplay keys can be rebound in **Settings → Controls**.

### Skiing

| Key | Action |
| --- | --- |
| `A` / `D` or `←` / `→` | Carve left / right (hold longer for a tighter turn) |
| `W` / `↑` | Skate / pole push (below ~25 km/h). Tap to push, hold to keep skating |
| `S` / `↓` | Brake: snowplow when slow, hockey stop at speed. In the air: lean back |
| `Shift` (hold) | Tuck: less drag, higher speed, wider turns, less grip |
| `Space` | Tap to hop. Hold for about 2 s (watch the JUMP bar) for a mega jump that clears the safety nets into the forest |
| `↓` then `↑` (in the air) | **Backflip**. `↑` then `↓` = front flip. Works on any jump, one tap is enough: the flip comes round on its own and lands clean (no balancing). On a small jump you get a little extra pop so it finishes. `A`/`D` add a 180 or 360 on top. Gamepad: flick the right stick down-up / up-down |
| `Space` ×2 (fast) | **Big jump**: the same pop as holding `Space` for 2 s, straight away |
| `Space` ×3 (fast) | **Super jump**: a huge, fast launch, faster than tapping `E`. Land it straight on even snow and you ride away; a crooked landing still wipes you out (online the host sets how many per round) |
| `Enter` | Whatever the on-screen button offers: **Ride up** / **Ride down** next to a lift line, **Grab the chair** in the air, **Get out of the tree** when you're stuck (`G` when the owl button is first), **Play with the owl** next to a tree (also `O`), **Go inside** next to a village house, **Let go** of an owl |
| `←` / `→` (in the air) | Drift sideways in flight, round the trees (any jump, flips and super jumps too) |
| In the air | `A`/`D` spin, `W`/`S` front/back flip, `Shift` grab. Always on in the Snow Park, and on any charged mega jump |
| `E` (tap) | Speed burst: each tap gives a quick push (about +20 km/h). Tap as often as you like, taps stack. Works in every mode, up to 180 km/h |
| `W` in the air | Lean forward (avoid landing in the back seat) |
| `R` | Respawn at the last checkpoint |
| `Shift` + `R` | Restart the run from the top |
| `C` | Cycle cameras: chase, close chase, helmet cam, TV trackside |
| `M` | Trail map |
| `V` | Photo mode |
| `Esc` / `P` | Pause (`Esc` also drops you from an owl's talons) |
| `N` | Music on / off |
| `F3` | Debug overlay (fps, speed, slope, edge angle, surface, grip) |
| `1` … `8` | Emotes in an online race |
| `M` (online) | Ping: a trail on the snow leads your teammates to you, and you see a trail to each of them too (team modes: never to the other team). The minimap shows the people you play with as big lettered dots, bots as small faded ones |
| `H` | Hide / show the Shortcut Board |

### Inside a house

Stop next to any house or hotel in the village and press `Enter` (**Go inside**). You walk around a warm Stube kitchen in first person: `W`/`S` walk, `A`/`D` turn, `Q`/`E` step aside. At the stove press `Enter` to **make tea**, at the machine to **make coffee**, then `Enter` again to drink it. `Enter` by the door takes you back outside.

### Owls

A brown owl sits on top of almost every tree: it breathes, shuffles and snaps its head round to watch you go by. Ski up to a tree (or crash into one) and press **Play with the owl** (`Enter` or `O`; the button stays a few seconds after you pass the tree). When you're stuck, **Get out of the tree** is the second button (`G`). Then choose:

- **Fly me to the lift** (`1`): it picks you up and drops you into a chair on the nearest lift (online, your teammates get flown to the same chair). When no lift is open to you (in the middle of a race), it's **Pick me up and fly me somewhere** instead: it carries you a couple of hundred metres down the mountain.
- **Fly around me** (`2`): it grows big and circles round you a couple of times, smiling, then flies off home.

When an owl carries you, you hang under it holding its talons, legs kicking and skis dangling; it flies higher where the mountain gets steeper so you never drag through the snow. When you fly it yourself (`W W W`) it goes wild: puffed up, wide-eyed, wings snapping through frame-by-frame beats.

When you fly (a big jump), the owls on the nearest trees take off and fly with you, and 30% of the time one swoops right over your head and smiles. **Really high up** (a super jump off a hill, or jumping off a high chair) there's a 10% chance an owl catches you and sets you down a bit further on. Try to land on a **roof** and an owl grabs you and throws you off it. `Esc` makes any owl let go of you where you are (high up, that's a wipeout).

### The eagle

In 3% of games a golden eagle dives out of the sky, grabs you, climbs high and drops you. You will wipe out.

### On the lift

| Key | Action |
| --- | --- |
| `F` | Lift speed 1× → 2× → 4× → 8× (online: `D` `D` or `F` toggles 1× / 2×) |
| `Tab` | Skip the lift (the day clock advances by the remaining ride time) |
| `Enter` | Get off at the Duca d'Aosta mid-station (on the Rumerlo chair) |
| `C` | Lift cameras: in the chair, valley view, side view |
| Mouse (mouse look on) / mouse drag | Look around |
| `Esc` | Jump off right here: low down you land it, high up you wipe out |
| `M`, `V`, `P`, `N`, `H` | Same as skiing |

Stop on the **blue board** at a bottom station and the next chair takes you up by itself; stop on the blue board under the down-going chairs at the top and it takes you down. You can also press `Enter` (or click **Ride up**) there or anywhere along a lift line; near the top station you can **Ride down** instead. Jumping at a passing chair offers **Grab the chair**.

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

The village houses are solid (you bounce off the walls, the camera never goes inside one), and you can walk into them. The forest has white foxes, wolves (they crouch and pounce; if one lands on you, you go down) and owls. Other skiers carve down the runs on a free day and below the chairlifts. Wipe out and your skis pop off, and you end up covered in snow (it shakes off after you get up).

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
- `src/net/`: multiplayer (PeerJS / BroadcastChannel transports, room state and clock sync, remote skiers, race controller, bot drivers, Wolf Pack simulation)
- `src/audio/`: procedural Web Audio (wind, scrape, landings, gate clacks, lift clunks, bell, birds, rifugio chatter, generative ambient soundtrack)

## Saved data

Saved in `localStorage` under `schuss.cortina.*`: settings, best times, ghosts, lifetime stats, last-run profile, and daily boards. **Journal → Reset all progress** clears everything except settings.
