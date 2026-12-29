# R6 Readability on small screens

Research date: 2026-12-29. Scope: text, HUD, and combat readability for a landscape phone game with many menus and a survivors-style arena. No monetization.

Tags: [read] page fetched and read in this session. [summary] search summary only, host blocked. [recall] general knowledge not checked this session. [repo] seen in this repository.

## (a) Findings

### Text size

1. Android design guidance: specify text in scalable units and "Don't make the body size any smaller than 12 sp." [read]
2. Apple: default text size on iPhone 17 pt, minimum 11 pt. The same table is repeated in the games page with the line "Make sure text is always legible. When game text is hard to read, people can struggle to follow the narrative, understand important instructions and information, and stay engaged." [read]
3. Apple: thin font weights need to be larger than the recommended sizes. [read]
4. Apple: give people the option to enlarge text by at least 200%. [read] Android 14 raised system font scaling to 200% with a non-linear curve, and tells developers to test at the maximum setting. [read]
5. Xbox Accessibility Guideline 101 sets per-platform minimum default text sizes measured as full body height and says players should be able to scale up to 200%; platform magnifiers do not count. The table values did not come through in search results, so I cannot quote the mobile figure. A separate Xbox handheld guideline gives a floor of 9 px tall at 1280x720 and 14 px at 1920x1080 for essential text. [summary]
6. Game Accessibility Guidelines (basic level): "Use an easily readable default font size", simple clear language, simple clear text formatting, and high contrast between text and background. [summary]
7. About 37% of Android users and 34% of iOS users are reported to have changed their system font scale from the default (cited in the CSS env(preferred-text-scale) explainer). [summary]

### Contrast

8. Android: text smaller than 18 sp (or bold under 14 sp) needs a contrast ratio of at least 4.5:1; larger text at least 3:1. [read] Non-text elements such as icons need 3:1 against their surface. [read]
9. Apple uses the same WCAG AA figures: 4.5:1 up to 17 pt, 3:1 from 18 pt or for bold. [read]
10. Xbox guideline 102 (v3.2) raised the contrast for inactive (disabled) elements to 3:1 from 2.5:1. [summary]
11. Apple notes readers "may also be in situations where lighting conditions and screen brightness affect their ability to interact". [read] Phones are used outdoors and at low brightness, so desktop-adequate contrast is the floor, not the target. The second half of that sentence is my inference.

### HUD and information density

12. Apple: "Show and hide virtual controls to reflect gameplay... You can hide controls when an action isn't available or relevant, letting you reduce clutter and help players concentrate on what's important." [read]
13. Epic's Fortnite mobile guide: no more than 5 to 6 active controls visible at once. [summary]
14. Apple, cognitive accessibility: "Minimize use of time-boxed interface elements. Views and controls that auto-dismiss on a timer can be problematic for people who need longer to process information." [read] This applies to toasts and timed tips.
15. Apple: in-game menus must stay legible across aspect ratios (16:10, 19.5:9, 4:3); prefer relative layouts over fixed ones. [read]
16. Game Accessibility Guidelines (basic): include an option to hide non-interactive elements; (intermediate) avoid placing essential temporary information outside the player's eye-line. [summary, second item recall]

### Combat readability: value, shape, colour

17. Riot's League of Legends VFX style guide (2017) is the most concrete primary document found. Its goals, in priority order: visual clarity for gameplay, minimise visual clutter, promote theme, delight. "Gameplay readability will always prevail over thematic resonance." Tools: value, colour, shape, timing. [summary]
18. From the same guide: a higher value range draws more focus; contrast creates a clear area of effect; avoid 100% or 0% values because they are confused with environment or UI. [summary]
19. From the same guide: for projectiles, the leading edge must carry the highest brightness and sharpest edge, because that is the part the other player has to avoid. Secondary elements (embers, mist) add flavour and must not compete with the primary read. Hitbox indicators must match the real hitbox; fixing inaccurate indicators is the top priority of their VFX updates. [summary]
20. Valve's Team Fortress 2 work ("Illustrative Rendering in Team Fortress 2", 2007; "Stylization with a Purpose", GDC 2008): the nine classes were designed with distinct silhouettes so they can be identified quickly; value contrast and rim highlights (not dark outlines) are used to separate characters from the background. [summary]
21. Bullet-hell practice (community sources, not research): enemy shots in bright saturated colours, typically red or pink, clearly different in hue and shape from the player's shots and from pickups; player shots dimmer; the player's true hitbox shown and smaller than the sprite; bullet sprites that show their direction; options to dim the background. [summary]
22. Survivors-likes generate their own clutter. Players of Vampire Survivors report turning off damage numbers and impact flashes to reduce eye strain and late-run lag; one indie survivors developer shrank and muted damage numbers so they stop covering the action. [summary]

### Telegraphing

23. An enemy attack has three phases: anticipation, attack, recovery. The anticipation pose is the warning. (Game Developer analyses of enemy attacks and of Dark Souls 3.) [summary]
24. Timing and place are separate signals: a wind-up says when, a ground marker says where. Good boss attacks give both. [summary]
25. One design write-up makes a point that matters for survivors games: "telegraphs and screen-clearing combat are incompatible; if the enemy dies before the wind-up resolves, the telegraph is decorative." Telegraphs only matter for things that survive long enough to act: elites, bosses, hazards. [summary]

### Colour-blind safety

26. Apple: "Convey information with more than color alone... people who are color blind may have particular difficulty with pairings such as red-green and blue-orange. Offer visual indicators, like distinct shapes or icons, in addition to color." [read]
27. Android: "Use more than one visual affordance for actions." [read]
28. Roughly 8% of men have some form of colour vision deficiency (figure quoted by PocketGamer.biz; no primary source reached). [summary]
29. Game Accessibility Guidelines (basic): ensure no essential information is conveyed by colour alone. The site adds that colour-swap "colourblind modes" are harder to do well than they look and colour-blind players often dislike them. [summary]
30. Mark Brown (GMTK): use shapes, symbols, shading and animation; test with a simulator such as Color Oracle. Obsidian's Josh Sawyer said The Outer Worlds needed no colour-blind mode because it was designed to be playable without colour information. PC Gamer argues full-screen colour filters are mostly a mess and colour-agnostic design plus customisation is the real fix. [summary]

## (b) Disagreements among sources

- Minimum text size: Android says 12 sp for body, Apple 11 pt minimum with 17 pt default, Xbox has its own per-platform table. For a text-heavy game read at arm's length, the defaults (15 to 17) are the safer reading than the minimums.
- Colour-blind handling: filters and palette swaps (common in shipped games) versus designing so colour is never the only signal (Game Accessibility Guidelines, Sawyer, PC Gamer). The second position has the stronger backing.
- Outlines: Valve prefers rim highlights to dark outlines for 3D characters; bullet-hell developers disagree among themselves about outlines and glows, some finding them sloppy. For small 2D sprites on a busy floor there is no settled answer; it has to be tested on a phone.
- Damage numbers: a staple of the genre and a reward signal, yet players turn them off for clarity. The middle path found in sources is smaller, muted numbers plus a toggle.

## (c) Sources

Read directly:

- Android Developers, Accessibility (mobile design foundations). https://developer.android.com/design/ui/mobile/guides/foundations/accessibility (undated, current)
- Android Developers, Make apps more accessible. https://developer.android.com/guide/topics/ui/accessibility/apps (undated, current)
- Android Developers, Android 14 features: non-linear font scaling to 200%. https://developer.android.com/about/versions/14/features (2023)
- Apple, Human Interface Guidelines: Designing for games; Accessibility; Game controls. https://developer.apple.com/design/human-interface-guidelines/ (updated June 2025)

Search summary only:

- Riot Games, League of Legends VFX Style Guide. https://nexus.leagueoflegends.com/en-us/2017/10/dev-leagues-vfx-style-guide/ (Oct 2017); Riot, Clarity in League. https://www.leagueoflegends.com/en-us/news/dev/clarity-in-league/
- Jason Mitchell, Moby Francke, Dhabih Eng (Valve), Illustrative Rendering in Team Fortress 2. NPAR 2007. https://www.cs.princeton.edu/courses/archive/fall07/cos597B/papers/mitchell-team-fortress.pdf ; Stylization with a Purpose, GDC 2008. https://cdn.steamstatic.com/apps/valve/2008/GDC2008_StylizationWithAPurpose_TF2.pdf
- Game Accessibility Guidelines, full list and colour pages. https://gameaccessibilityguidelines.com/full-list/ (living document, first published 2012)
- Microsoft, Xbox Accessibility Guidelines 101 (Text display) and 102 (Contrast), v3.2. https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101 (June 2023)
- Microsoft, Xbox handheld guidelines and test cases. https://devdocs.xbox.com/build/gdk-and-engines/handheld/handheld-guidelines-and-testcases
- Epic Games, Designing for Mobile in Fortnite. https://dev.epicgames.com/documentation/fortnite/designing-for-mobile-in-fortnite
- Game Developer, Enemy attacks and telegraphing. https://gamedeveloper.com/design/enemy-attacks-and-telegraphing ; Anatomy of an Enemy Attack in Dark Souls 3. https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3
- Bugnet blog, How to design enemy attack telegraphs. https://bugnet.io/blog/how-to-design-enemy-attack-telegraphs (low authority)
- TV Tropes and itch.io bullet-hell jam threads on bullet readability. https://itch.io/jam/bullet-hell-v/topic/3751351/bullet-hell-tips (community)
- Steam community threads on Vampire Survivors damage numbers and flashes. https://steamcommunity.com/app/1794680/discussions/ (player anecdote)
- Game Developer, Game Maker's Toolkit explores how devs can design for colorblindness. https://gamedeveloper.com/design/game-maker-s-toolkit-explores-how-devs-can-design-for-colorblindness
- PC Gamer, Baldur's Gate 3's colour filters. https://www.pcgamer.com/baldurs-gate-3s-color-filters-are-a-sore-reminder-that-most-color-blind-accessibility-options-are-still-a-total-mess-in-games/
- GamesRadar, The Outer Worlds doesn't need a colorblind mode. https://www.gamesradar.com/the-outer-worlds-colorblind-mode
- CSS WG, Explainer: env(preferred-text-scale). https://drafts.csswg.org/css-env-1/explainers/env-preferred-text-scale.md (2024)

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Body text floor 12 sp Android, 11 pt Apple; defaults 15 to 17 | High | Read in platform docs |
| Contrast 4.5:1 small text, 3:1 large text and icons | High | Read in both platform docs |
| Never colour alone; add shape or icon | High | Read in Apple and Android; Game Accessibility Guidelines agree |
| Gameplay clarity outranks theme; brightest value on the dangerous part; indicator must match hitbox | Medium to high | One strong primary document (Riot), seen only in summary |
| Distinct silhouettes for fast identification | Medium to high | Valve paper, summary only, widely reproduced |
| Telegraph only what lives long enough to act; give both when and where | Medium | Practitioner articles, consistent with each other |
| Bullet-hell colour conventions | Medium | Community practice, no formal source |
| Damage numbers should be small and optional | Medium | Player reports and one developer note |
| Exact Xbox mobile text minimum | Unknown | Table not retrievable |

## (e) Implications for this game

1. Text scale for a text-heavy game. Set body text at 16 CSS px or more, never below 12 px for anything the player must read, and prefer 14 px as the practical floor for secondary labels. The main stylesheet currently uses 15 px in several places [repo], which is fine as a base. Check the serif or italic faces used for flavour text at small sizes; thin or italic weights need to be larger.
2. Add a text-size setting with three or four steps up to 200%, and build menus so they reflow rather than clip. One in three Android users changes system font size, so some players will arrive expecting large text. See R8 for how WebView text zoom behaves.
3. Run a contrast pass on the parchment-and-ink palette. Measure every text and icon colour against its background; fix anything under 4.5:1 for small text or 3:1 for large text and icons. Disabled buttons should still reach about 3:1.
4. Gate arena value plan, following Riot's ordering. Decide three brightness bands and keep them apart: floor and decoration darkest and least saturated; enemies mid; player, enemy projectiles and danger zones brightest. Never use pure white or pure black for effects; keep those for UI. Player weapon effects should be more transparent and less saturated than enemy threats, since late-run the player's own effects are the biggest source of clutter.
5. Enemy silhouettes over detail (and consistent with D-06, placeholders first). Each enemy type should be recognisable by outline alone at about 24 to 32 px tall: one type round, one tall, one wide, one spiky. Elites get a size step and a rim light or ring, not just a tint.
6. Enemy projectiles: one reserved hue used for nothing else, a bright core with a sharp leading edge, and a shape different from pickups. Pickups get their own hue and a rounder shape.
7. Boss at the 15-minute mark (D-04 requires dodgeable skills). Every boss skill needs both signals: a wind-up pose or sound for when, and a ground shape for where. The ground shape must match the real hit area exactly and should fill or shrink so the moment of impact can be read without sound. Suggested starting durations for a phone screen: 600 to 900 ms for standard skills, longer for full-arena ones. These numbers are my starting proposal, not sourced; tune with `tools/gate-sim.js` and on a device (D-13).
8. Do not spend effort telegraphing fodder enemies. They die before any wind-up finishes. Put that effort into elites, bosses and hazards.
9. Damage numbers: small, slightly muted, merged per enemy per short interval, and a settings toggle. Keep crits and player damage taken visually distinct by shape or size, not only by colour.
10. Colour-blind safety by construction: item rarities (D-07), factions, guilds, buffs and debuffs each get an icon, border shape or label as well as a colour. Health versus experience bars differ in position and shape. Then no "colour-blind mode" is needed. Check screenshots through a simulator for the red-green and blue-orange pairs Apple names.
11. HUD in gates: timer, health, level and pause only. Everything else waits for the level-up or pause screen. Nothing in the bottom corners (see R5).
12. Battles (orders only): the player reads state, then picks an order. Show at most 5 to 6 order buttons at once, each with an icon and a short word. Put unit state changes next to the unit, not in a log the eyes have to travel to.
13. Toasts and tips: do not rely on a timed toast for anything the player needs. Either keep it until dismissed or mirror it somewhere persistent such as a journal or log.
14. Squint test as a routine check: view a gate screenshot at phone size, blurred or at arm's length. If the player, the threats and the pickups cannot be told apart, the value bands are wrong. This is a standard art check [recall], cheap to add to the "what to test" list for the owner (D-16).

## Blocked hosts

Only developer.android.com and developer.apple.com could be read directly for this topic. Blocked: nexus.leagueoflegends.com and leagueoflegends.com (Riot guide), cdn.steamstatic.com and cs.princeton.edu (Valve paper), gameaccessibilityguidelines.com, learn.microsoft.com and devdocs.xbox.com (Xbox guidelines), gamedeveloper.com, dev.epicgames.com, pcgamer.com, steamcommunity.com, itch.io, drafts.csswg.org.
