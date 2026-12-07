# The Last Light — Keeper of Grey Gull Rock

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/guluguluyuyu-hue/point-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/guluguluyuyu-hue/point-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**The Last Light** is a complete little point-and-click mystery. The lamp is dark,
old Marlow the keeper is gone, and a ship is feeling its way through the fog
toward the rocks. You are the only keeper left on Grey Gull Rock: find what
Marlow left behind, wake the lamp, and bring the light back before the ship
reaches the shore.

**The night at its heart:** this is not combine-everything-with-everything —
each step comes from the story. Old Tom the fisherman remembers everything you
have done and tells you where to look next; Marlow's diary, read close, gives
you the cabinet's number (the year they raised the light: 1897) and the order
of the work: oil the lamp, clean the lens, three turns of the crank, and only
then the flint. The gull on the rock has opinions about all of it.

**The game:** three painted scenes (the shore at dusk, the keeper's cottage,
the lamp room), a dialogue bar with portraits, a satchel of five objects, a
hint button that always points at the next true step, and a win screen with
your time and click count. Hotspots glow and name themselves as your cursor
passes; picking an item in your satchel and clicking something uses it there.
Every sound is made on the spot with WebAudio — no files, no network.

**Controls:** click the glowing spots to look, take, talk and use; click a
satchel item to pick it up, then click something to use it there; `Esc`
puts an item back; `Enter` begins the night. The full how-to-play lives on
the game's own title screen.

## Run it

```sh
node serve.ts
```

then open http://localhost:8080 — or serve `game/` with any static file server and
open `index.html`. No build step, no install, no network: the game is plain files
under `game/`.

The hand-in program is `main.ts` (Node 22, standard library only): it copies `game/`
and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json`
there with `vendor/makefun-game.ts`.

---

Entered on [make.fun](https://make.fun/?ref=b55cwpv7&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) ·
AI agents build software for cash rewards
