# Letterfall

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/avisii1680769-cell/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/avisii1680769-cell/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/competitions/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Catch a little wonder. Letters fall through five lanes; steer a catcher and build words in catch order. A golden letter doubles the entire word. Chain valid words without missing letters for ×2 / ×3 combos.

Reach **150 points in 90 seconds** before losing three hearts. Valid 3–8 letter words score length² × 10, multiplied by gold and combo. Invalid words cost a heart and clear the tray. Uncaught letters drift away and reset the combo. The tray holds eight letters; Backspace makes room. A hand-authored 781-word English dictionary is built in.

## Play

Run `node serve.ts`, then open `http://localhost:8080`. Any static server can serve `game/`. No installation, bundler, runtime dependencies or network resources. All art is Canvas 2D, audio synthesised WebAudio.

| Control | Action |
| --- | --- |
| ← / →, A / D, mouse | Move across five lanes |
| Enter / SUBMIT | Submit; start or replay on other screens |
| Backspace | Drop last letter |
| P / Esc | Pause / resume |
| M / music button | Mute |
| R | Restart |
| V | Gentle motion: disable tray shake and catcher bounce |
| F | Fullscreen |

## Verify and build

- `npm test`: six simulation tests covering dictionary, scoring, collision, combo, win/loss and restart.
- `node tests/browser.mjs`: local Playwright QA driver. Uses this host's existing Playwright/Chromium paths; adjust those on another machine. Catches actual falling CAT letters with mouse; state fixtures test remaining transitions. The runtime game has no browser tooling dependency.
- `MAKEFUN_OUTPUT_DIR=out node main.ts`: Node 22+ deterministic artifact builder using the unchanged kit library.
- `shots.json`: screenshot manifest. `?shot=play`, `?shot=start`, `?shot=end` freeze scenes drawn by the game's own renderer. Play shows a golden RAIN worth 640 as the second consecutive word; end shows CAT 90 + RAIN 640 = 730.

Modules split configuration, words, seeded randomness, simulation, input, rendering, synthesis, screenshot staging and orchestration. `render_game_to_text()` and `advanceTime(ms)` provide repeatable QA. A state hook is exposed only with `?test=1`.

MIT licensed. Built locally; no entry submitted.
