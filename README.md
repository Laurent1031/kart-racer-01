# Lantern Kart GP — Night Market Grand Prix

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=kart-racer-01)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Laurent1031/kart-racer-01/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=kart-racer-01)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Laurent1031/kart-racer-01/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=kart-racer-01)

An original night-market kart racer in a single static page: a pseudo-3D
festival circuit at dusk, 8 karts on the grid, item boxes, drift boosts,
a wooden shortcut alley, 3 laps, and a chequered finish you can cross
first. Everything — road, karts, lanterns, stalls, pagoda, ferris wheel,
sound effects — is drawn and synthesized in code. No assets, no network,
no build step.

## How to play

Open `game/index.html` in desktop Chrome (or serve `game/` with any
static server). Press **ENTER** or click **START RACE**.

| Key | Action |
|---|---|
| ↑ / W | Accelerate |
| ↓ / S | Brake |
| ← → / A D | Steer |
| SHIFT (while steering) | Drift — hold to charge, release to boost |
| SPACE | Use item |
| P | Pause |
| R | Restart |
| M | Mute |

Mouse/touch also works: hold the left or right half of the screen to
steer and accelerate, tap the bottom strip to use your item.

## The race

You start 8th on the grid behind Momo, Bao, Suki, Ren, Aiko, Jun and Mei.
The Festival Loop is 3 laps of lantern-lined straights, the Mochi
Hairpin, Pagoda Rise, the Festival S-curves, the Dumpling Drop sweeper
and Firecracker Corner. Grass slows you down, lantern poles stop you
dead, and rivals drop mochi peels, fire boosts and take the shortcut
too — rubber-banding keeps the pack close but beatable.

**Item boxes** (the floating `?` cubes) hand out position-weighted
items, so trailing karts get the comeback tools:

- 🔥 **Lantern Flame** — burst of speed
- 🍡 **Mochi Peel** — dropped behind you; slips whoever touches it
- 🧨 **Firecracker** — homing shot that spins the kart ahead
- 🫧 **Bubble Shield** — blocks one hit
- 🏮 **Golden Lantern** — invincible and fast; ram rivals to spin them

**Shortcuts:** the wooden **Lantern Alley** boards beside the market
straight (watch for the SHORTCUT sign) skip the off-road slowdown and
cross two boost pads; a tighter alley hides on the inside of the final
sweeper. Cyan boost pads elsewhere give a short flame boost.

HUD shows lap, race clock, best lap, live position, a minimap with all
eight karts, live standings with gaps, your item slot, speedometer and
drift-charge meter. Finish all 3 laps for the full results table.

## Development

- `game/index.html` — the whole game (Canvas 2D pseudo-3D renderer,
  WebAudio-synthesized engine and effects). `?shot=1..4` stages the
  four screenshot scenes.
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to
  `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via
  `vendor/makefun-game.ts`.
- `screenshots/` — four real renders of the game at 1280×800.

MIT licensed — see `LICENSE`.
