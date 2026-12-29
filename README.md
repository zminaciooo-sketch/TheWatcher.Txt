# The Watched World

An offline fantasy life simulator and strategy RPG. Watch a living island as a god, or live in it with an SSS skill.

Everything the game needs is in `www/`. There is no build step: the files are plain JavaScript.

## Play it locally

Open `www/index.html` in a browser, or run `npm run serve`.

## Put it on your phone (works on iPhone and Android)

1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repository: Settings, Pages, set Source to "GitHub Actions".
3. The "Web app" workflow publishes the game. Open the page address on your phone.
4. Use "Add to Home Screen". After the first load it runs offline, full screen, like an app.

## Build an Android APK

Run the "Android APK" workflow from the Actions tab (or push a tag such as `v0.1.0`). It wraps `www/` with Capacitor and uploads a debug APK you can install. This workflow has not been run yet, so expect to adjust versions on the first attempt.

An iPhone App Store build needs a Mac, Xcode and an Apple developer account. The Home Screen route above is the practical option on iPhone.

## Where things live

| File | What it holds |
| --- | --- |
| `core.js` | Helpers, colours, saves, sound |
| `data.js` | Ranks, classes, skills, items, feats |
| `portrait.js` | Character portraits and full-body figures |
| `sim.js` | The world simulation: people, factions, wars, calamities |
| `events.js` | Written scenes and Watcher crossroads |
| `player.js` | The player's life: actions, gates, tower, duels, legacy |
| `depth.js` | Paths, conversations, requests, rivals, courts, omens |
| `ui.js`, `depthui.js` | Screens and input |
| `arena.js`, `ar3.js` | The auto-battler and its 3D field (three.js) |

Saves are kept in the browser's local storage. Use "Copy save code" in the menu to back one up.
