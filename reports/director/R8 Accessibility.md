# R8 Accessibility for mobile games

Research date: 2026-12-29. Scope: what the main guideline sets ask of a touch game, and what that means for this one. No monetization.

Tags: [read] page or file fetched and read in this session. [summary] search summary only, host blocked. [recall] general knowledge not checked this session. [repo] seen in this repository.

Important limit: gameaccessibilityguidelines.com and Microsoft's Xbox guideline pages were both blocked. Their content below comes from search summaries, with a few items from recall. Apple, Android, WCAG and MDN text was read directly.

## (a) Findings

### The guideline sets and how they fit a touch game

1. Game Accessibility Guidelines (gameaccessibilityguidelines.com). A living list sorted into Basic, Intermediate and Advanced, and into Motor, Cognitive, Vision, Hearing, Speech and General. The tiers are a prioritisation aid: Basic items reach the most players for the least work. [summary]
2. Basic items confirmed in summaries:
   - Motor: allow controls to be remapped or reconfigured; ensure controls are as simple as possible or provide a simpler alternative; "Ensure interactive elements / virtual controls are large and well spaced, particularly on small or touch screens"; include an option to adjust the sensitivity of controls; make sure all menus work with the same input method as gameplay. [summary]
   - Cognitive: use an easily readable default font size; simple clear language; avoid flickering images and repetitive patterns; include an option to hide non-interactive elements. [summary]
   - Vision: no essential information by colour alone; high contrast between text and background. [summary]
   - Hearing: no essential information by sound alone; subtitles for important speech; separate volume controls. [summary, last item recall]
   - General: offer a wide choice of difficulty levels; state accessibility features on the store page or site; (recall) make settings save and be reachable from the pause menu. [summary and recall]
   - Other Basic or Intermediate motor items mentioned: adjustable game speed, and not making precise timing essential. [summary]
3. Xbox Accessibility Guidelines v3.2 (June 2023), the ones that transfer to touch: 101 text display (minimum default sizes, scalable to 200%, magnifier does not count); 102 contrast; 103 additional channels for visual and audio cues; 107 input; 112 UI navigation; 117 visual distractions and motion settings; 118 photosensitivity. [summary]
4. Xbox 107: platform-level remapping is not enough, provide it in the game; for touch layouts the customisation interface itself should be accessible, including resizing, moving and reassigning controls. [summary]
5. Xbox 117: let players pause or stop content that moves, blinks or auto-updates; avoid camera shake, camera bob and motion blur or let players turn them off. Halo Infinite is the cited example, with 0 to 100% sliders for screen shake, radial blur, full-screen effects and speed lines. [summary]
6. Xbox 118: reduce the risk of photosensitive seizures and migraines; points to the Epilepsy Foundation and the Harding test. [summary]
7. Apple's accessibility guidance frames an accessible interface as intuitive, perceivable and adaptable, and includes a games-specific line: "Consider offering difficulty accommodations in games... options for people to reduce the criteria for successfully completing a level, adjust reaction time, or enable control assistance." [read]
8. Apple, Designing for games: "give players the ability to customize parameters like type size, game control mapping, motion intensity, and sound balance", and use the player's existing accessibility settings to choose good defaults. [read]
9. Android design guidance: about 15% of people experience a disability; text in scalable units, body no smaller than 12 sp, 4.5:1 text contrast, 3:1 for non-text; "Don't rely on gestures to complete all actions"; touch targets at least 48 dp; "Consider haptic feedback to help inform the user". [read]

### Motor: touch, one hand, timing

10. Targets: 48 x 48 dp (Android), 44 x 44 pt for frequent game controls and 28 x 28 pt for minor ones (Apple), 24 x 24 CSS px minimum and 44 x 44 enhanced (WCAG 2.2). Apple adds spacing: about 12 pt around bezelled elements, 24 pt around unbezelled ones. [read]
11. WCAG explains who small close targets exclude: people with tremor, spasticity or limited fine motor control, and anyone using a less precise pointer. [read]
12. Apple: "Support simple gestures for common interactions... avoid custom multifinger and multihand gestures", and "Offer alternatives to gestures... if you use a swipe gesture to dismiss a view, also make a button available." [read]
13. Apple: "Minimize use of time-boxed interface elements... Prefer dismissing views with an explicit action." [read]
14. One-thumb play is both an ergonomic and an accessibility feature. The genre's touch leaders are playable with one thumb (see R5). [summary]

### Vision: text scaling and contrast

15. Apple: "give people the option to enlarge text by at least 200 percent", through system text size or custom UI. [read]
16. Android 14: system font scale goes to 200% with a non-linear curve; "perform UI testing with the maximum font size enabled (200%)". [read]
17. In a WebView the text zoom setting defaults to 100. [read, Android WebSettings reference] A Chromium developer thread says WebView has always applied the OS font size to text. [summary] Third-party guidance says a Capacitor app can read the device's preferred zoom and set the WebView zoom with a text-zoom plugin. [summary] These do not fully agree with each other; what the game's text does when the system font is set to maximum has to be checked on a device.
18. About 37% of Android users are reported to have changed their font scale from the default. [summary]
19. Contrast: 4.5:1 for small text, 3:1 for large text and for icons (Android and Apple, both WCAG AA). [read]
20. Screen readers: both platforms ask for labelled elements. Apple also lists Switch Control and Voice Control. [read] A canvas-drawn arena cannot be read by TalkBack, but DOM menus can be, if buttons are real buttons with text or labels. [recall]

### Hearing

21. Apple: no dialogue or crucial information by audio alone; pair audio cues with haptics and with visual cues, "especially important for games... where important content might be taking place off screen". [read]

### Motion and reduced motion

22. WCAG 2.3.3 (Animation from Interactions): motion can cause dizziness, nausea and headaches in people with vestibular disorders, sometimes severe enough to need bed rest; provide a way to turn off non-essential animation, or honour the system's reduce-motion setting. Parallax is named as a common non-essential trigger. [read]
23. Apple, when Reduce Motion is on: reduce automatic and repetitive animations including zooming, scaling and peripheral motion; tighten springs to cut bounce; avoid animating depth; replace slides with fades; avoid animating into and out of blurs. [read]
24. Apple, Motion: "Make motion optional... avoid using it as the only way to communicate important information." [read]
25. On Android 9 and later the CSS media query prefers-reduced-motion follows Settings > Accessibility > Remove animations. [read, MDN] So a WebView game can detect the player's system preference with one media query.

### Photosensitivity

26. WCAG 2.3.1: content must not flash more than three times in any one second unless the flashes are below the general and red flash thresholds. Red flashing is more dangerous than other colours. The size threshold corresponds to a block of about 341 x 256 CSS px (roughly 10 degrees of central vision); on a phone "the image may take up most or all of the screen", so full-screen flashes on a phone count. One of WCAG's own passing examples is machine-gun muzzle flash confined to a small part of the screen. [read]
27. Apple: "Be cautious with fast-moving and blinking animations. When you use these effects in excess, it can be distracting, cause dizziness, and in some cases even result in epileptic episodes." [read]
28. Game Accessibility Guidelines Basic: avoid flickering images and repetitive patterns. Unity's guide adds that flashing can trigger migraines and is hard for players with sensory processing differences. [summary]
29. Genre practice: Vampire Survivors players report turning off damage numbers and impact flashes to reduce eye strain. [summary]

### Difficulty and assist options

30. Hades God Mode: when on, damage taken is reduced by 20%, and each death adds 2% more, up to 80%. It can be toggled at any time. Supergiant said a traditional easy mode "was not compatible with our game's design". [summary]
31. Celeste Assist Mode: change game speed, stamina, number of air dashes, invincibility. Presented as an option, with a note that the game is meant to be hard. Maddy Thorson has said "Assist Mode breaks the game" and also that it does not ruin authorial intent; the response was "overwhelmingly positive", and it was a late addition they were glad to have made. [summary]
32. Apple lists exactly these kinds of accommodations: reduce success criteria, adjust reaction time, enable control assistance. [read]
33. Dead Cells mobile's Auto-Hit mode is a control assist of the same family: the game does the attacking so the player can concentrate on movement. [summary]

### Cognitive

34. Apple: keep actions simple and consistent; let people control audio and video playback; ask for confirmation before actions that are hard to undo. [read]
35. Apple, Designing for games: "Teach through play... If you also have a written tutorial, consider offering it as a resource players can refer to." [read]
36. Game Accessibility Guidelines: simple language, readable default font, option to hide non-interactive elements; (recall) reminders of current objectives and controls, and a way to replay tutorials or review past text. [summary and recall]

## (b) Disagreements among sources

- Difficulty options. Apple and the Game Accessibility Guidelines recommend them plainly. Developers of deliberately hard games are more hesitant: Celeste's designer says assist "breaks the game" yet shipped it and stands by it; Supergiant rejected a classic easy mode and built a self-adjusting one instead. The shared ground is that the option should exist, be the player's choice, and not be labelled in a shaming way.
- Flashing. WCAG permits up to three flashes per second and small-area flashes; the Game Accessibility Guidelines' Basic wording is simply "avoid flickering images". For a phone game where effects fill the screen, the stricter reading costs little.
- Text scaling. Platform guidance says follow the system font setting; many games ignore it and offer an in-game size option instead, because game layouts are tighter than app layouts. Xbox asks for an in-game control and says the system magnifier does not count. Doing both (seed the in-game setting from the system value) satisfies everyone.
- Colour-blind modes versus colour-independent design: covered in R6. The guideline authors prefer the second.
- WebView font behaviour: the reference says default zoom is 100, a Chromium thread says WebView applies OS font size, plugin vendors say you must set it yourself. Unresolved without a device test.

## (c) Sources

Read directly:

- Apple, Human Interface Guidelines: Accessibility. https://developer.apple.com/design/human-interface-guidelines/accessibility (rewritten March 2025, updated June 9, 2025)
- Apple, Human Interface Guidelines: Designing for games; Game controls; Motion; Playing haptics. https://developer.apple.com/design/human-interface-guidelines/ (2024 to June 2025)
- Android Developers, Accessibility (mobile design foundations). https://developer.android.com/design/ui/mobile/guides/foundations/accessibility (current)
- Android Developers, Make apps more accessible. https://developer.android.com/guide/topics/ui/accessibility/apps (current)
- Android Developers, Android 14 features, non-linear font scaling to 200%. https://developer.android.com/about/versions/14/features (2023)
- Android Developers, WebSettings reference (setTextZoom). https://developer.android.com/reference/android/webkit/WebSettings (current)
- Android Developers, Haptics design principles. https://developer.android.com/develop/ui/views/haptics/haptics-principles (current)
- W3C, Understanding SC 2.3.1 Three Flashes or Below Threshold; 2.3.3 Animation from Interactions; 2.5.8 Target Size (Minimum). Read from the w3c/wcag GitHub repository. https://www.w3.org/WAI/WCAG22/Understanding/ (WCAG 2.2, 2023)
- MDN, prefers-reduced-motion. Read from the mdn/content GitHub repository. https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion (current)

Search summary only:

- Game Accessibility Guidelines, Basic, Intermediate and full list. https://gameaccessibilityguidelines.com/basic/ and https://gameaccessibilityguidelines.com/full-list/ (Ian Hamilton, Barrie Ellis and others; first published 2012, living document)
- Microsoft, Xbox Accessibility Guidelines v3.2: overview https://learn.microsoft.com/en-us/gaming/accessibility/guidelines ; 101 ; 102 ; 107 https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/107 ; 117 https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/117 ; 118 https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/118 (June 2023)
- Unity, Accessibility basics: How to make your game more accessible. https://unity.com/blog/video-game-accessibility-basics
- Inverse, Hades God Mode interview with Supergiant. https://inverse.com/gaming/hades-god-mode-interview (2020)
- Vice (Waypoint), Celeste's Assist Mode. https://www.vice.com/en/article/celeste-difficulty-assist-mode (2018) ; Game Developer, Celeste's remarkably granular assist options. https://gamedeveloper.com/design/check-out-i-celeste-s-i-remarkably-granular-assist-options ; Game Accessibility Guidelines case note https://gameaccessibilityguidelines.com/celeste-assist-mode
- Chromium blink-dev, PSA: Browser text zoom on Android. https://groups.google.com/a/chromium.org/g/blink-dev/c/rTNCw0lHmZk
- Capawesome, Capacitor Text Zoom plugin. https://capawesome.io/docs/sdks/capacitor/text-zoom/
- CSS WG, Explainer: env(preferred-text-scale). https://drafts.csswg.org/css-env-1/explainers/env-preferred-text-scale.md (2024)
- TouchArcade, Dead Cells mobile coverage (Auto-Hit). https://toucharcade.com/2019/05/07/dead-cells-mobile-blog-post/ (2019)

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Targets 48 dp, contrast 4.5:1 and 3:1, never colour or sound alone | High | Read in Apple and Android docs |
| Honour reduce-motion; detectable in a WebView via prefers-reduced-motion on Android 9+ | High | Read in WCAG, Apple, MDN |
| No more than three flashes per second; full-screen flashes on a phone count; red is worst | High | Read in WCAG |
| Text enlargeable to 200% | High | Read in Apple and Android 14 docs |
| Difficulty or assist options are recommended, with Hades and Celeste as models | High for the recommendation, medium for the exact numbers | Apple read; game details from press summaries |
| Game Accessibility Guidelines Basic list as given | Medium | Wording from summaries and recall; check the site before quoting |
| Xbox guideline details (117 sliders, 107 touch customisation) | Medium | Summaries only |
| How system font size reaches a Capacitor WebView | Low | Sources disagree; needs a device test |

## (e) Implications for this game

A settings screen that covers the Basic tier. Most of these are small in an HTML game. Suggested groups and defaults:

1. Text size: four steps (100, 125, 150, 200%). Seed it from the system font scale on first launch if that can be read; otherwise default 100%. Implement by scaling the root font size and using relative units in menus so they reflow. Then test every screen at 200% in landscape, because height is the scarce dimension. Find out on a real phone what happens today when the system font is set to maximum: either the WebView already scales the text (and layouts may break) or it ignores the setting (and large-text users get small text). Both need handling.
2. Screen shake: slider 0 to 100%. Screen flashes: on, reduced, off. Damage numbers: on or off. "Reduce motion" master switch that sets shake to 0, flashes to reduced, swaps slides for fades and shortens bounces. On first launch, turn the master switch on if `matchMedia('(prefers-reduced-motion: reduce)')` matches. The stylesheet already disables CSS animations and hides the flash layer under that media query [repo]; the canvas effects in gates and walking need the same check in script.
3. Vibration: on or off (exists [repo]); consider off, light, full.
4. Sound: separate music and effects volumes; a mute that persists.
5. Controls: joystick floating or fixed, stick size, left-handed layout that mirrors battle and HUD buttons. In gates, because movement is the only input, accept the stick anywhere on screen so either hand works without a setting.
6. Assist options, off by default, changeable at any time, described neutrally:
   - Gate speed 100, 85, 70%. Slower enemies and projectiles help reaction time directly and are one multiplier in the simulation.
   - Sturdier: a God Mode style damage reduction that starts modest and grows a little with each failed gate, capped. This fits a roguelike run structure and D-05 (effects last for the dungeon).
   - Longer boss warnings: stretch telegraph durations by 50%. D-04 already requires boss skills to be dodgeable; this makes "dodgeable" true for more players.
   - Auto-collect: larger pickup radius.
   Run each through `tools/gate-sim.js` so the numbers are known (D-13). Decide deliberately whether the rarest rewards (D-07: earned through hard quests, dungeons and trials) remain available with assists on. The sources lean towards not locking content behind difficulty, but that is a design decision for the director and owner; if anything is gated, say so on the option.

Design rules that cost nothing if followed from the start.

7. Flash budget: no full-screen flash more than three times per second, ever; prefer one soft flash of 100 ms or more; never flash saturated red full-screen. Use a brief vignette or border pulse for "player hurt" instead of a full-screen red flash. Enemy hit flashes are small-area and fine. Late-run weapon effects that strobe across the whole arena need a cap.
8. Every cue in two channels. Boss wind-up: pose and ground marker, plus sound, plus optional haptic. Low health: bar colour and a shape or icon change, plus sound. Level-up ready: the pause itself.
9. Rarity, faction, guild and status are never colour alone (see R6).
10. No hold-to-confirm, no double-tap, no multi-finger gesture as the only way to do something. Where a swipe exists (closing a sheet), keep the close button.
11. No timed prompts in menus or story events. Toasts must not carry information the player cannot find again; mirror them in a log. Story text advances on tap, never on a timer.
12. Confirm before irreversible life choices, and say they are irreversible.
13. Pause anywhere in a gate, including during the boss, and pause automatically when the app loses focus or a call comes in.
14. Menus are DOM, so make them real: use button elements with text, give icon-only buttons an aria-label, and keep focus order sensible. That gives TalkBack and Switch Access users the life-sim and menu side of the game even though the arena canvas is out of reach.
15. Saving: settings persist and are reachable from the pause menu inside gates and battles, not only from the title screen.
16. Onboarding: teach by playing the first gate and the first town walk, and keep a written help page the player can reopen (`guide.js` appears to exist for this [repo]).

Order of work, cheapest and widest first: (a) target sizes and spacing, contrast, two-channel cues; (b) reduce-motion wiring and shake and flash settings; (c) text size setting and 200% layout test; (d) control options; (e) assist options with balance numbers.

What to ask the owner to test (D-16): set the phone's font size to maximum and open every screen; turn on "Remove animations" in Android accessibility and play a gate; play one gate with the left thumb only and one with the right; play with sound off and vibration off and note anything missed.

## Blocked hosts

Readable: developer.apple.com, developer.android.com, raw.githubusercontent.com (WCAG and MDN sources). Blocked: gameaccessibilityguidelines.com, learn.microsoft.com and devdocs.xbox.com (Xbox Accessibility Guidelines), w3.org, developer.mozilla.org, unity.com, vice.com, inverse.com, gamedeveloper.com, groups.google.com, capawesome.io, drafts.csswg.org, ablegamers.org.
