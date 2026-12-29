# R5 Touch controls and ergonomics in landscape

Research date: 2026-12-29. Scope: gameplay-side control design for a landscape, touch-first phone game. No monetization.

How to read the tags:

- [read] I fetched the page or file in this session and read the text myself.
- [summary] I only saw a search-engine summary or snippet of the page. The host was blocked from this session (see "Blocked hosts" at the end). Treat numbers as needing a check before they are quoted anywhere.
- [recall] General knowledge from training, not checked against a source in this session. Used rarely and marked.
- [repo] Something I saw in this repository's own code.

## (a) Findings

### Grip and reach

1. Hoober's street study (1,333 observations, 2013) found 49% one-handed, 36% cradled, 15% two-handed among people touching their phone. [summary] These are general phone-use figures, mostly portrait. I found no landscape split in what I could reach, so the often-repeated "thumb zone" diagrams do not come from landscape data.
2. Hoober's later work says accuracy is worse at screen edges and corners than in the centre, and a secondary source attributes to him target sizes of about 7 mm in the centre, 9 mm along edges, 12 mm in corners. [summary] A separate Hoober slide deck gives 6 mm minimum, 8 mm preferred. [summary] The two sets disagree; both point the same way: targets near the bezel need to be bigger, and landscape game buttons live near the bezel.
3. Bergstrom-Lehtovirta and Oulasvirta (CHI 2014) model the thumb's "functional area" as a function of surface size, hand size and where the index finger sits on the back of the device; fit was high across 20 participants. [summary] The practical reading: reach is not a fixed zone. It moves with grip, so any fixed-position control will be wrong for some hands.
4. For two-thumb landscape play, three platform or vendor guides agree on the layout: primary actions in the bottom corners where thumbs rest, secondary items and menus along the top. Apple: "Place frequently used buttons near a player's thumb, avoiding the circular regions where players expect movement and camera input to happen. Place secondary controls, like menus, at the top of the screen." [read] Epic's Fortnite mobile guide: primary actions in the bottom corners, no more than 5 to 6 active controls visible at once. [summary] Roblox: default controls occupy the bottom-left and bottom-right corners, so keep important information out of those zones. [summary]
5. Reach depends on device size: one guide notes a button 40% below the top edge is reachable on a phone and almost unreachable on a tablet. [summary]

### Floating versus fixed joystick

6. Apple's Human Interface Guidelines (touch controls section, updated June 2025) state the preference outright: "For movement control, opt to show a virtual thumbstick wherever the player lands their thumb instead of a static thumbstick position." Also: "Maximize the amount of space that players can control both movement and the camera direction by using as large of an input area as possible", and players expect movement on the left side of the screen. [read]
7. Apple also suggests hiding the stick until touched: "consider hiding movement controls until a player touches the screen to reduce the amount of UI overlapping your game content." [read]
8. Epic's Fortnite mobile guide says the same: joysticks are dynamic and appear where the thumb lands. [summary]
9. Dead Cells mobile (Playdigious, 2019): the stick floats on the left by default, players can pin it instead; every button can be moved and resized; swipe-to-dodge is an alternative to a button; an Auto-Hit mode attacks for the player so they only move and dodge. The studio said there was no perfect solution for everyone, so they made the layout adjustable from early on. [summary]
10. Archero (Habby, 2019): one thumb. The joystick spawns wherever the thumb lands. The hero only fires when standing still, so "move or shoot" is the whole decision. Analysts credit this split of control between player and game for the game's feel. [summary]
11. Vampire Survivors mobile (poncle, 2022): one virtual stick, no attack input, portrait by default with landscape available, visible joystick is optional. Pocket Gamer criticised the touch response as "not the most responsive" and said unreliable controls become the main enemy when threading crowds. [summary]
12. Survivor.io: a round joystick appears under the finger when dragging along the lower screen. Some players of survivors-likes on itch.io ask for a fixed-stick option. [summary]
13. Brawl Stars: started landscape with tap-to-move, tested many schemes, shipped a period in portrait, and ended up landscape with left joystick to move and right stick to aim. Both "tap to move" and "joystick move" remained as options. This history comes from third-party analysis, not from Supercell. [summary]
14. HCI lab studies of soft joysticks are small (for example 12 participants) and consistently find virtual controls perform worse than physical ones because there is no tactile feedback; a 2025 Tsukuba short paper found players cannot feel where the stick centre is, and that a haptic tick at the centre improved centre perception. [summary] I found no head-to-head lab measurement of floating versus fixed sticks.

### Dead zones and stick maths

15. "Doing Thumbstick Dead Zones Right" (Game Developer blog): a plain clipped dead zone throws away all precision inside the zone and makes output jump at its edge; a scaled radial dead zone rescales the remaining travel so output starts at zero. For games where only direction matters (twin-stick style), a simple radial dead zone is enough. [summary]
16. A commonly quoted starting value for touch sticks is a dead zone of 10 to 15% of the base radius, with the activation area limited to a region such as the left 40% of the screen. This is from a low-authority tutorial site; treat it as a tuning start, not a standard. [summary]
17. Implementation points repeated across tutorials: track one finger by its pointer id, clamp displacement to a maximum radius, normalise output to -1..1, and reset on both pointerup and pointercancel because mobile browsers can fire cancel instead of up. [summary]

### Occlusion and feedback under the thumb

18. Apple: "Always include visible and tactile press states... a visual press state effect, such as a glow, that they can see even when their finger is covering the control. Combine this press state with sound and haptics." [read]
19. Apple: use symbols that show the action (a weapon for attack), not controller letters like A or X. [read]
20. Apple: "Combine functionality into a single control... Consider redesigning game mechanics that require players to press multiple buttons at the same time or in a sequence." Use double tap or touch-and-hold for variants. [read]
21. Apple: where it makes sense, replace virtual buttons with direct touch on the object ("consider letting players tap objects to select them instead of adding a virtual selection button"). [read]

### Tap-target sizes

22. Android: each interactive element should have a touch target of at least 48 x 48 dp, "Larger is even better", and the target can extend past the visible graphic. [read] In a WebView with width=device-width, 1 CSS px equals 1 dp [recall], so 48 CSS px is the floor. 48 dp is 7.6 mm by arithmetic (160 dp per inch).
23. Apple: frequently used game controls at least 44 x 44 pt, less important ones such as menus at least 28 x 28 pt. [read] About 12 pt of padding around bezelled elements and 24 pt around unbezelled ones. [read]
24. WCAG 2.2: 24 x 24 CSS px is the minimum (AA) and 44 x 44 the enhanced level; the working group chose 24 only because the rule also covers mouse input, and notes touch research "suggests relatively large minimum sizes". [read]
25. MIT Touch Lab, via Nielsen Norman Group: average fingertip width 1.6 to 2 cm. [summary] A thumb pad covers much more than a 48 px square, which is why spacing matters as much as size.

### Android system gestures, cutouts, safe areas

26. Gesture navigation (Android 10+): back is an inward swipe from the left or right edge. In landscape those are the short edges, exactly where the thumbs rest. [read]
27. Games "can use Window.setSystemGestureExclusionRects() to exclude areas that overlap with areas reserved for system gestures", and "must make sure to only exclude these areas when necessary, such as during gameplay". [read] The system caps exclusions at 200 dp of vertical extent per edge; the cap does not apply while the navigation bar is stickily hidden. [summary]
28. Home and quick-switch gestures at the bottom edge cannot be excluded. The documented answer for games is immersive mode, which "disables the system gestures while the user is interacting with the game, but lets the user re-enable the system gestures by swiping from the bottom". [read]
29. Android's immersive-mode page: "Immersive mode helps users avoid accidental exits during a game", with the transient-bars-by-swipe behaviour as the standard pattern. [read]
30. Display cutouts: targeting SDK 35 on Android 15, content always extends into the cutout (the other modes are interpreted as ALWAYS). "Don't let the cutout area obscure any important text, controls, or other information" and "Don't place or extend any interactive elements that require fine-touch recognition into the cutout area. Touch sensitivity might be lower in the cutout area." Cutouts are on the short edge, which in landscape is the left or right side. [read]
31. Capacitor specifics: Android WebView versions below 140 are reported to return wrong or zero values for env(safe-area-inset-*); Capacitor 8 added a SystemBars core plugin that injects --safe-area-inset-* CSS variables; one source says Capacitor 9 changed the default inset handling to native padding. viewport-fit=cover is required for env() to work. All of this is from third-party guides. [summary]
32. The AOSP default width of the back-gesture edge zone could not be confirmed; commits show values of 24 dp and 30 dp and user-selectable scale factors of 0.75, 1.0, 1.33, 1.66. [summary]

### One-handed versus two-handed

33. The acclaimed touch-native action games in this genre mostly reduce input to one thumb: Archero and Vampire Survivors need one, Dead Cells offers Auto-Hit to get close to one. [summary]
34. Apple and Android accessibility guidance both ask for simple gestures and alternatives to complex ones ("avoid custom multifinger and multihand gestures"). [read]

## (b) Disagreements among sources

- Floating sticks: Apple and Epic recommend them, and the successful one-thumb games use them. Fireproof Games (The Room) took the opposite position, "no floating d-pads", arguing virtual sticks "don't really work" and feel "awkward and stilted" next to console games; their answer was to design around direct touch instead. [summary] The disagreement is about whether to use a virtual stick at all, not about floating versus fixed. Among games that do use a stick, the only push for fixed sticks I found was from some players asking for the option.
- Target size numbers differ (Android 48 dp, Apple 44 pt, WCAG 24/44 px, Hoober 6 to 12 mm depending on position). All agree larger near edges and corners.
- Vampire Survivors mobile was praised for one-thumb play (TouchArcade) and criticised for touch response (Pocket Gamer). [summary]
- Thumb-zone diagrams circulate as if they were measured for landscape games. The measured studies I could trace are portrait or generic.

## (c) Sources

Read directly:

- Apple, Human Interface Guidelines: Game controls. https://developer.apple.com/design/human-interface-guidelines/game-controls (touch section added June 2024, updated June 9, 2025)
- Apple, Human Interface Guidelines: Designing for games. https://developer.apple.com/design/human-interface-guidelines/designing-for-games (June 2024, updated June 2025)
- Apple, Human Interface Guidelines: Accessibility. https://developer.apple.com/design/human-interface-guidelines/accessibility (updated June 9, 2025)
- Android Developers, Ensure compatibility with gesture navigation. https://developer.android.com/develop/ui/views/touch-and-input/gestures/gesturenav (undated, current)
- Android Developers, Support display cutouts. https://developer.android.com/develop/ui/views/layout/display-cutout (undated, current)
- Android Developers, Hide system bars for immersive mode. https://developer.android.com/develop/ui/views/layout/immersive (undated, current)
- Android Developers, Make apps more accessible. https://developer.android.com/guide/topics/ui/accessibility/apps (undated, current)
- W3C, Understanding SC 2.5.8 Target Size (Minimum), read from the w3c/wcag GitHub repository. https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html (WCAG 2.2, 2023)

Search summary only:

- Steven Hoober, How Do Users Really Hold Mobile Devices? UXmatters. https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php (Feb 2013)
- Steven Hoober, Design for Fingers, Touch, and People, part 3. UXmatters. https://www.uxmatters.com/mt/archives/2017/07/design-for-fingers-touch-and-people-part-3.php (Jul 2017)
- Joanna Bergstrom-Lehtovirta, Antti Oulasvirta, Modeling the Functional Area of the Thumb on Mobile Touchscreen Surfaces. CHI 2014, doi 10.1145/2556288.2557354
- Epic Games, Designing for Mobile in Fortnite. https://dev.epicgames.com/documentation/fortnite/designing-for-mobile-in-fortnite (undated)
- Roblox, Position and size UI objects (cross-platform design). https://create.roblox.com/docs/ui/cross-platform-design (undated)
- TouchArcade, Dead Cells mobile blog post coverage. https://toucharcade.com/2019/05/07/dead-cells-mobile-blog-post/ (May 2019)
- Pocket Gamer, Interview: Playdigious on porting games to mobile. https://www.pocketgamer.com/next-level-gaming/playdigious-interview (undated in snippet)
- Deconstructor of Fun, How Archero Shot to the Top. https://www.deconstructoroffun.com/blog/2019/8/9/why-archero-banked-25m-but-leaves-25m-hanging-hlx9n (Aug 2019). Only the control-design paragraphs were used.
- Deconstructor of Fun, What Happened to Brawl Stars? https://deconstructoroffun.com/blog/2018/5/11/bs (May 2018). Only the control-scheme history was used.
- TouchArcade, Vampire Survivors mobile review. https://toucharcade.com/2022/12/09/vampire-survivors-mobile-review-controller-cloud-save-sync-dlc-unlock-iphone-ipad-pro/ (Dec 2022); Pocket Gamer review https://www.pocketgamer.com/vampire-survivors/review
- Josh Sutphin, Doing Thumbstick Dead Zones Right. Game Developer. https://www.gamedeveloper.com/disciplines/doing-thumbstick-dead-zones-right (2013)
- Game Developer, Designing better controls for the touchscreen experience (Fireproof quote). https://www.gamedeveloper.com/game-platforms/designing-better-controls-for-the-touchscreen-experience
- Abratabia, Virtual joystick guide. https://www.abratabia.com/game-controls/virtual-joystick.php (low authority)
- Bestard Lorigados, MacKenzie, Baljko, soft joystick comparison study. https://www.yorku.ca/mack/hcii2022a.html (2022)
- University of Tsukuba, centre tactile feedback for virtual joysticks (ACM short paper). https://www.iplab.cs.tsukuba.ac.jp/~thonda/paper/3764687.3769934.pdf (2025)
- Capawesome, Capacitor edge-to-edge and safe areas guide. https://capawesome.io/blog/capacitor-edge-to-edge-and-safe-areas-guide/ (2025)
- Nielsen Norman Group, Touch target size. https://www.nngroup.com/articles/touch-target-size/

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Floating stick that appears under the thumb, hidden until touched, left side | High | Stated in Apple HIG (read), matched by Epic and by Archero, Dead Cells, Survivor.io |
| Minimum targets 48 dp (Android), 44 pt primary and 28 pt secondary (Apple) | High | Read in both platform docs |
| Primary actions bottom corners, menus top | High | Apple (read), Epic and Roblox (summary) agree |
| Back gesture and home gesture conflict with thumb positions in landscape; immersive mode and exclusion rects are the documented fixes | High | Read in Android docs |
| No fine-touch controls in the cutout area | High | Read in Android docs |
| Bigger targets at edges and corners (7/9/12 mm) | Medium | Direction is well supported; exact figures are secondary |
| Dead zone 10 to 15% of radius, rescaled | Low to medium | Method is from a respected blog (summary); the percentage is from a weak source |
| Landscape two-thumb reach map | Low | No measured landscape data found |
| Capacitor 9 safe-area behaviour | Low | Third-party guides only, and they conflict; must be tested on a device |

## (e) Implications for this game

1. Keep the floating joystick in towns and gates. It matches the strongest guidance available. Make its activation area the whole left half or more, not a small pad. In gates, where there is no second input, let the stick start anywhere on the screen, as Archero and Survivor.io do; that also gives left-handed play for free.
2. Add an explicit radial dead zone with rescaling to both `surv.js` and `walk.js`. I saw a 14 px drag threshold in the walk code and stick rings of 50 and 55 px [repo]; I did not see a rescaled dead zone in the gate stick. Start at roughly 8 px (about 15% of a 50 px radius), rescale so speed ramps from zero at the dead-zone edge, and tune on a phone. Handle pointercancel the same as pointerup.
3. Decide whether gate movement is analog or digital. For a move-only arena, direction matters far more than magnitude. Reaching full speed at a short throw (for example 60% of the ring) reduces thumb travel and fatigue over a 15-minute run. This is an inference from finding 15, not a sourced rule; test both.
4. Offer three stick options in settings: floating (default), fixed, and stick size. Dead Cells did this because no one layout suited everyone, and players of survivors-likes ask for it.
5. Raise every in-run button to at least 48 CSS px in both dimensions with 8 to 12 px gaps. The gate top bar currently sets min-height 40 px [repo]. Pause is the one button that must be hit under stress; make it 48 px or more and keep it away from the corner cutout.
6. Reserve both bottom corners for thumbs in gates and towns: no text, no health bar, no pickups counter there. Status goes top centre or top corners. Anything under the stick thumb is invisible for the whole run.
7. Protect the short edges. In landscape the back swipe starts where the thumbs sit. Run gates and town walking in immersive (sticky) mode and add gesture-exclusion rects over the stick area during gameplay only. This needs a few lines of native code or a plugin in the Capacitor Android project; `capacitor.config.json` has no such setting today [repo]. Also make sure the Android back action during a gate pauses rather than exits.
8. Keep interactive elements out of the cutout side. `index.html` and `surv.js` already pad with env(safe-area-inset-*) [repo]. Because WebView and Capacitor 9 inset behaviour is reported inconsistently, test on a notched phone in both landscape rotations and add a fallback minimum side padding (for example max(env(...), 12px)).
9. Orders-only battles: order buttons are the primary control, so they belong within thumb arcs at the bottom-left and bottom-right, at 56 px or larger, with a visible pressed state that extends beyond the finger (glow or ring) plus a light haptic.
10. Town interaction: prefer "walk up and tap the person" over a separate interact button, in line with Apple's direct-touch advice, and keep the menu route the owner asked for (D-03) as the alternative path.
11. Do not add a second stick or multi-button chords anywhere. Every acclaimed reference in this genre went the other way.
12. Ask the owner to test: stick comfort over a full 15-minute gate, accidental back or home swipes, whether any button is hidden under a thumb, and reach of the top-row buttons without regripping.

## Blocked hosts

This session could fetch developer.android.com, developer.apple.com, raw.githubusercontent.com and registry.npmjs.org. Everything else failed at the proxy, including uxmatters.com, gamedeveloper.com, toucharcade.com, deconstructoroffun.com, pocketgamer.com, dev.epicgames.com, create.roblox.com, nngroup.com, dl.acm.org, arxiv.org, yorku.ca, capacitorjs.com, capawesome.io, youtube.com, gdcvault.com and web.archive.org. Where a blocked page mattered, I used the search summary and tagged it. W3C text was read from the w3c/wcag GitHub repository instead of w3.org.
