# The Watched World

An offline fantasy campaign RPG in the Mount & Blade mould, with a deep character system on top.
Raise a company, ride a living island of lords, caravans and bandits, deploy your line before every battle and command it while it fights.
Or watch the whole island as a god and change anything.

## How it plays

- **The campaign map.** Tap to ride. Time passes only while you travel or wait. Lords march, besiege and raid; bandits and gate-spawn hunt weak parties; caravans carry wealth between towns.
- **Your company.** Recruit volunteers in villages and hired swords in taverns. Each culture has its own troop tree. Soldiers who survive fights earn promotions. They need wages every week, food every day, and victories to keep their morale.
- **Places.** Towns have a tavern, market, guild board, arena, temple, lord's hall and back alleys. Castles have a keep and a yard. Villages give recruits and supplies, and can be raided.
- **Battles.** Before the fighting there is a deployment phase: place infantry, ranged, cavalry and companions, pick formations and opening orders, or use a ready-made plan. During the fight you give orders (hold, advance, charge, flank, skirmish, fall back), use your own skills, and watch morale. Spears stop horse, horse rides down archers, shield walls shrug off arrows, hills and woods matter.
- **Sieges.** Surround a town or castle, build ladders, storm the walls and gate. Take one with no banner and you found your own realm; take one for your liege and it becomes your fief.
- **Lords and realms.** Swear to a faction, rise in standing, challenge for the banner, or rule your own court. Beaten lords can be ransomed, released, or worse.
- **The character system.** Stats, tiers, an SSS skill, paths and classes, bonds, rivals, written scenes, gates, the Tower of Trials, tribulations, the calamity and the gods are all still here. They now happen on the map.

Everything the game needs is in `www/`. There is no build step: the files are plain JavaScript.

## Play it locally

Open `www/index.html` in a browser, or run `npm run serve`.

## Put it on your phone (works on iPhone and Android)

1. Create a GitHub repository and push this folder to the `main` branch.
2. In the repository: Settings, Pages, set Source to "GitHub Actions".
3. The "Web app" workflow publishes the game. Open the page address on your phone.
4. Use "Add to Home Screen". After the first load it runs offline, full screen, like an app.

## Build an Android APK

Run the "Android APK" workflow from the Actions tab (or push a tag such as `v0.1.0`). It wraps `www/` with Capacitor and uploads a debug APK you can install.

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
| `troops.js` | Troop trees, wages, food, morale, promotions |
| `camp.js` | The campaign: places, travelling parties, lord AI, sieges, days |
| `mapview.js` | The campaign map on screen |
| `town.js` | Town, castle and village menus, encounters, the company, camp |
| `realm.js` | Lands: wealth, walls, buildings |
| `battle.js`, `battle3d.js` | Deployment, orders and the battle simulation, and its 3D field (three.js) |
| `art.js` | Optional artwork loader |

## Artwork

All pictures are optional and have drawn fallbacks. `ART.md` lists every slot, its size, and a prompt for generating it.

Saves are kept in the browser's local storage. Use "Copy save code" in the menu to back one up.
