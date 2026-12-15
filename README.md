# SECOND SIGHT — the forger learns from every mark

An original spot-the-difference game for the [make.fun bounty "Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400): 12 twin paintings, 147 differences, 6 forgery kinds, and one Forger's Eye that fades every forgery you have not found yet.

Casimir the Twin has repainted one panel of every pair in the Gallery of Almosts — the Harbor at First Bell, the Observatory Roof, the Aquarium of Glass Eels, the Night Fair of the Twin Moon, and eight more. You are the inspector. Mark each difference on either picture: a colour swapped, a thing unpainted, nudged, grown or shrunk, mirrored, or doubled.

The twist is that marking teaches him. Every find raises the Forger's Eye, and the forgeries still hidden shrink toward the original — colours drift back, shifts shorten, resizes settle. A lens hint (14 per campaign, Odette's own) circles one forgery but teaches him faster. Wrong marks splatter ink: −120 points, −5 seconds. Streaks build a ×5 combo, scenes are graded S/A/B/C, and the counter of how many remain never leaves the top of the frame.

## Play

```sh
node serve.ts            # serves game/ on http://localhost:8080
```

Desktop browser, mouse and keyboard: click either picture to mark, move the mouse for the magnifier lens, `H` for a lens hint, `P` pause, arrow keys + `Enter` to inspect by keyboard (`Tab` switches panel). Seeds repaint the whole gallery: `?seed=ALMOSTS-7`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # copies game/ + screenshots/, writes dossier.json
```

Node 22+, standard library only; `main.ts` also runs under bun. The four screenshots are real renders of the game's own code, staged by `?shot=hunt|deep|hint|gallery` scenes that play the real rules forward (`game/src/shots.js`). `node tools/sim.mjs` checks every painting hides exactly its promised number of forgeries across seeds.

## Source layout

- `game/src/rng.js` — seeded PRNG; one seed repaints one whole gallery
- `game/src/scenes.js` — the 12 twin paintings, their painters, crowds and promised counts
- `game/src/paint.js` — every object kind drawn from shapes (houses, boats, cats, clocks, eels…)
- `game/src/differences.js` — Casimir's six forgery kinds and the Eye that fades them
- `game/src/state.js` — campaign, marking, ink, lenses, streaks, grades
- `game/src/render.js` — gilt frames, the remaining counter, markers, the Eye meter, the gallery wall
- `game/src/input.js` — mouse marks, magnifier lens, keyboard inspector
- `game/src/audio.js` — synthesised chimes, ink thud, lens shimmer, fanfare
- `game/src/shots.js` — the four screenshot scenes
- `game/src/main.js` — boot and loop
- `tools/sim.mjs` — headless fairness check across seeds

Art: original shapes drawn in code — no external art packs. Code: vanilla JS, no libraries. An original game, not a fork or port of an existing one.

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/emasinves0-commits/second-sight-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/emasinves0-commits/second-sight-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
