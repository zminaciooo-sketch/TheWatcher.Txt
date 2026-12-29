# Mobile game UI/UX: what the best strategy / RPG / management games do on phones (as of Dec 2026)

Research note on method and reliability:
- Fetched directly and read in full (highest confidence): Apple HIG "Designing for games", "Game controls", "Playing haptics", Apple "Onboarding for Games", Android vitals.
- Everything else comes from web-search result summaries of the linked pages. The review sites themselves (toucharcade.com, gamedeveloper.com, gameaccessibilityguidelines.com) could not be opened from this session (network allowlist), so quotes attributed to them are as relayed by search and were not checked against the full article.
- Anything in an "Inferences" list is my own reasoning or general web-platform knowledge and is NOT sourced. Treat as recommendations to verify, not as findings.

## 1. Which mobile strategy/RPG games are most praised for UI/UX, and what specifically is praised?

### Takeaway
The games praised for mobile UI were redesigned around touch (drag-to-play cards in Balatro, slow-time-on-select in Bad North, portrait one-finger play in Dawncaster, large tiles and text in Polytopia). The games criticised are the ones that shipped the desktop layout at phone scale (Slay the Spire, Civilization VI on small iPhones, Rome: Total War menus).

### Cited Findings
Praised:
- Balatro mobile: Engadget called it "an almost perfect mobile port" and said touch controls for moving cards feel more satisfying than keyboard, mouse or controller, to the point the author prefers the phone version — [Engadget](https://www.engadget.com/gaming/balatro-is-an-almost-perfect-mobile-port-163050971.html)
- Balatro mobile: Shacknews describes light force feedback when tapping cards, pressing buttons and receiving a hand, which makes the game feel "clicky and responsive"; instead of tap-then-choose-action, you grab a card and drag it to designated areas on screen — [Shacknews](https://shacknews.com/article/141549/balatro-mobile-impressions)
- Balatro mobile, dissent: 148Apps noted there is no portrait mode and the touch controls "seem to track your finger like a mouse cursor, but it works" — [148Apps](https://148apps.com/balatro/review)
- Dawncaster: 148Apps gave the User Interface category five stars and called it "perhaps the most mobile friendly way to deckbuild"; it "reads and plays beautifully and smoothly at 60 frames per second while also being easy on your phone's battery" — [148Apps](https://www.148apps.com/reviews/dawncaster-review)
- Dawncaster: Pocket Gamer praised the "convenient portrait mode" with enemies front and centre and cards deployed by swiping up from the deck; card descriptions "look clean and polished and nothing too cluttered" — [Pocket Gamer](https://www.pocketgamer.com/dawncaster/review/)
- Dawncaster: an AFB AccessWorld review (spring 2026) calls it fully accessible to screen-reader users because of its accessible interface: swipe left/right moves item by item, swipe up/down moves by section — [AFB](https://afb.org/aw/spring2026/dawncaster-review)
- The Battle of Polytopia: TouchArcade said "the text and UI size is basically perfect", which prevents mis-tapping map tiles, and noted a star-based counter that highlights your move/resource count each turn — [TouchArcade](https://toucharcade.com/?p=192080)
- Polytopia: the developer says the design principle is streamlining mechanics and interfaces to be intuitive on mobile without losing depth, keeping focus on gameplay rather than menus (developer's own statement, promotional) — [Mobidictum interview with Midjiwan CEO](https://mobidictum.com/christian-lovstedt-midjiwan-polytopia-minimalism/)
- Polytopia: store text says it simplifies complex things like tech trees to suit a phone screen — [App Store](https://apps.apple.com/app/id1006393168)
- Bad North: Jotunn Edition: time slows to a crawl whenever a unit is selected; this "doesn't completely alleviate the time pressure, but it makes the game much more manageable" — [Gamezebo](https://www.gamezebo.com/reviews/bad-north-jotunn-edition-mobile-review-the-strategy-roguelite-finds-a-comfortable-home-on-the-touchscreen/); [148Apps](https://www.148apps.com/reviews/bad-north-jotunn-edition-review)
- Bad North: swipe to rotate camera, pinch to zoom, tap to move troops; the touch scheme works so well that controller support "feels a bit unnecessary" — [Android Central](https://www.androidcentral.com/defend-your-homeland-against-viking-invaders-bad-north-jotunn-edition-android-game-week)
- Northgard mobile: Gamepressure's 2021 editors' choice called it "finally a good mobile RTS" with well-thought-out touch controls; store page advertises a revamped interface for mobile — [Gamepressure](https://www.gamepressure.com/editorials/the-best-mobile-games-2021-editors-choice/northgard-finally-a-good-mobile-rts/z14f7); [App Store](https://apps.apple.com/au/app/id1533979882?l=en-au)
- Total War: MEDIEVAL II mobile (Feral, April 2022): shipped with "a brand-new user interface and enhanced touch controls for fingertip control of the battlefield", described in coverage as an improved iteration of the Rome touch system aimed at streamlining unit control and command issuing — [App Store](https://apps.apple.com/app/id1477203766); [Pocket Gamer](https://www.pocketgamer.com/total-war-medieval-ii/out-now-for-ios-android-mobile)

Criticised:
- Slay the Spire iOS: TouchArcade said touch targets seem barely changed across devices, so iPhone users get much smaller targets than iPad; the real problems are the potion menu and anything at the top of the screen; map progression targets should be larger — [TouchArcade](https://toucharcade.com/2020/06/15/slay-the-spire-ios-review-iphone-ipad-performance-icloud-megacrit-humble-games/)
- Slay the Spire Android: headline "has a UI for ants but is otherwise excellent" — [Android Central](https://www.androidcentral.com/slay-spire-android-game-week)
- Slay the Spire: "extremely easy to accidentally play cards when trying to inspect them" — [148Apps](https://www.148apps.com/slay-the-spire/review/)
- Civilization VI iPhone: on an iPhone 7 it "felt cramped enough that I was frequently tapping the wrong buttons because they were so tiny"; smaller phones involve "squinting and very precise tiny-button pushing" — [Macworld](https://www.macworld.com/article/3310235/gaming/civilization-vi-iphone-review.html)
- Civilization VI iPhone, mitigations reviewers credited: UI elements sit along the edges and many are collapsible; tapping the minimap opens a fullscreen map — [Macworld](https://www.macworld.com/article/3310235/gaming/civilization-vi-iphone-review.html)
- Civilization VI: the tech tree is the weak spot; "viewing the convoluted menu on a tiny screen simply isn't the ideal way to play" — [Pocket Gamer](https://www.pocketgamer.com/articles/083887/civilization-vi-review/)
- ROME: Total War (iPad review, older, 2016): selecting and directing single units or the whole army is easy, but box-selecting with a touch drag is "near-useless", and mouse-driven menu structures carried over unchanged — [Pocket Gamer](https://www.pocketgamer.com/rome-total-war/rome-total-war-review-a-legion-inside-your-ipad/)
- ROME: Total War iPhone user reviews: interface "not really optimized for iPhones", with problems near the notch and home indicator — [App Store](https://apps.apple.com/us/app/id1106831630)
- Northgard mobile, dissent: controls glitch when moving across the map (Pocket Gamer); technical problems made it less enjoyable than PC (148Apps) — [Pocket Gamer](https://www.pocketgamer.com/northgard/review/); [148Apps](https://148apps.com/reviews/northgard-review)

### Inferences
- The closest models for The Watched World's three screen types: Polytopia (tap-to-move map with large targets), Dawncaster (portrait, text-heavy RPG with card-like panels, one-finger), Bad North plus Feral's Total War ports (real-time battle orders on touch).
- The strongest single pattern across praised titles is "direct manipulation of the thing itself" (drag the card, tap the tile, tap the squad) over "select then press a toolbar button".
- A text-heavy life-sim layer is closer to Dawncaster and to interactive-fiction apps than to an RTS; it probably wants a portrait-friendly layout even if battles are landscape.

### Gaps
- No usable sources found for Steel and Flesh 2, Rusted Warfare, Pocket City, Kingdom Two Crowns, Vampire Survivors, Marvel Snap, Genshin or Honkai Star Rail UI specifics. Not researched in depth due to the call budget; do not assume.
- No Feral developer write-up on the Total War touch UI was found; only press-release language. Specific gestures (e.g. how formations are drawn) are unconfirmed here.
- Game UI Database and Interface In Game were not consulted (they are screenshot libraries, best browsed by a human; recommended as reference boards for Polytopia, Dawncaster, Total War: Medieval II).

## 2. Touch ergonomics: target sizes, thumb zones, safe areas, gesture conflicts, orientation

### Takeaway
Use 44 pt / 48 dp (about 9 mm) as the default size for anything tapped often, never below 28 pt for minor controls, with about 8 dp between targets; keep frequent actions near the thumbs and menus at the top; keep controls out of notches, the home indicator and Android's edge back-swipe zones.

### Cited Findings
- Apple: "buttons in iOS must be at least 44x44 pt"; table gives default 44x44 pt and absolute minimum 28x28 pt for iOS/iPadOS — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Apple: frequently used controls minimum 44x44 pt; less important controls such as menus minimum 28x28 pt — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)
- Apple: "Place frequently used buttons near a player's thumb... Place secondary controls, like menus, at the top of the screen." Do not overlap the Home indicator or Dynamic Island — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)
- Apple: reduce virtual controls by attaching actions to in-game gestures, e.g. "tap objects to select them instead of adding a virtual selection button" — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)
- Apple: show and hide controls by context to reduce clutter; combine functions into one control using double tap and touch-and-hold — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)
- Apple: for camera, "opt to use direct touch to pan the camera instead of a virtual thumbstick" — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)
- Apple: in-game menus must stay legible and usable at aspect ratios such as 16:10, 19.5:9 and 4:3, and in both orientations if supported; prefer dynamic relative layouts over fixed layouts — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Apple: if controls sit in the lower part of the screen below the safe area, use matching insets top and bottom and "leave ample space around the Home indicator" — [Apple HIG, Layout](https://developer.apple.com/design/human-interface-guidelines/layout)
- Android: touch targets at least 48x48 dp, separated by 8 dp or more; 48 dp is about 9 mm physically regardless of screen; the visible icon can be 24 dp with padding making up the 48 dp target — [Google Android Accessibility Help](https://support.google.com/accessibility/android/answer/7101858); [Android Developers](https://developer.android.com/guide/topics/ui/accessibility/apps)
- Android gesture navigation: back is an inward swipe from the left or right screen edge and can interfere with controls there; games can move controls using system gesture insets or exclude regions with `Window.setSystemGestureExclusionRects()`, only when needed; mandatory gesture insets (home) cannot be overridden — [Android Developers, gesture navigation](https://developer.android.com/training/gestures/gesturenav)
- Grip data (older, 2013): Steven Hoober observed about 1,300 people: 49% one-handed, 36% cradled, 15% two-handed; of one-handed use, 67% right thumb and 33% left — [UXmatters](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php); [Smashing Magazine, 2020](https://smashingmagazine.com/2020/02/design-mobile-apps-one-hand-usage/)
- Hoober also found users prefer to bring content to the centre of the screen before tapping it; bottom and top-far corners are the least accurate thumb zones (Qian Fei study, as relayed) — [Addy Osmani, touch-friendly design](https://addyosmani.com/blog/touch-friendly-design/)
- Reviewer evidence of what happens when this is ignored: Slay the Spire's top-of-screen items and potion menu were the worst targets on iPhone — [TouchArcade](https://toucharcade.com/2020/06/15/slay-the-spire-ios-review-iphone-ipad-performance-icloud-megacrit-humble-games/)
- Orientation: Dawncaster is praised for portrait one-finger play; Balatro was criticised by one reviewer for lacking portrait — [Pocket Gamer](https://www.pocketgamer.com/dawncaster/review/); [148Apps](https://148apps.com/balatro/review)

### Inferences
- In CSS terms for a WebView: 1 CSS px is approximately 1 pt / 1 dp, so the rule is `min-width/min-height: 48px` on anything tappable, `gap: 8px` or more, and extend small icons with padding or a `::after` hit area rather than enlarging the art.
- Web-platform implementation (general knowledge, verify): `viewport-fit=cover` plus `padding: env(safe-area-inset-*)` on HUD containers; `touch-action: none` on the map/battle canvas and `touch-action: manipulation` on buttons to remove double-tap-zoom delay; `overscroll-behavior: none`; disable text selection and the long-press callout on game surfaces.
- Keep draggable or swipeable elements roughly 20-24 px away from the left/right edges in landscape and portrait on Android, or the back gesture will steal the swipe. Do not put a side drawer that opens by edge swipe.
- Portrait suits menus, town screens and long text (one-handed, thumb reach to bottom half); landscape suits the campaign map and battles (wider field, two thumbs). If only one orientation is affordable, the screen that is most time-critical (battle) should choose it. Supporting both with a responsive layout is feasible in HTML/CSS in a way it often is not in engine-built UIs.
- Put primary actions (Confirm, Travel, Attack, End deployment) bottom-right or bottom-centre; put Back/Close where the thumb can reach too (a bottom-left Back, not only a top-left X). Wire the Android hardware/gesture Back to "close the topmost panel".

### Gaps
- No source found giving measured thumb-zone accuracy by screen region for modern 6.5-inch-plus phones; Hoober's data is from 2013 and smaller devices.
- Apple's HIG heat-map image for landscape control placement could not be read (image only).

## 3. Dense information on small screens (stats, inventories, troop lists, long text)

### Takeaway
Hard floors: body text about 17 pt default and never below 11 pt (Apple); contrast 4.5:1 for normal text; let players scale text. Praised phone ports hide density behind collapsible edge panels and fullscreen takeovers rather than shrinking everything.

### Cited Findings
- Apple text sizes for iOS/iPadOS games: default 17 pt, minimum 11 pt — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Apple: "When game text is hard to read, people can struggle to follow the narrative, understand important instructions and information, and stay engaged" — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Xbox Accessibility Guideline 101: for mobile, minimum text body height 18 px at 100 DPI (scaling to 36 px at 200 DPI, 72 px at 400 DPI); players should be able to resize text up to 200% without losing content; letter spacing at least 0.12x font size, word spacing at least 0.16x — [Microsoft XAG 101](https://learn.microsoft.com/gaming/accessibility/xbox-accessibility-guidelines/101)
- Contrast: 4.5:1 for standard-size text or visual elements, 3:1 for large text; a high-contrast mode should aim for 7:1 or higher — [Microsoft XAG 102](https://devdocs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast.md); [Unity accessibility basics](https://unity.com/blog/video-game-accessibility-basics)
- Civilization VI on iPhone copes by scattering UI along the edges, making many elements collapsible, and opening the minimap as a fullscreen map; reviewers still found top-bar values "a bit small" and the tech tree poor on phones — [Macworld](https://www.macworld.com/article/3310235/gaming/civilization-vi-iphone-review.html); [AppleInsider](https://appleinsider.com/articles/18/10/04/hands-on-civilization-vi-in-its-entirety-has-made-its-way-to-the-iphone)
- Inspect vs act must be separate gestures: Slay the Spire players accidentally play cards while trying to read them, and some reported long-press / double-tap did not work for reading full card text — [148Apps](https://www.148apps.com/slay-the-spire/review/); [TouchArcade forum](https://toucharcade.com/community/threads/slay-the-spire-by-megacrit-humble-bundle.409572/page-4)
- Polytopia's "text and UI size is basically perfect" was tied directly to not mis-tapping — [TouchArcade](https://toucharcade.com/?p=192080)
- Dawncaster's card descriptions "look clean and polished and nothing too cluttered" — [Pocket Gamer](https://www.pocketgamer.com/dawncaster/review/)
- Apple: touch-and-hold and double tap are the sanctioned ways to add a second meaning to one control — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)

### Inferences
- Suggested type scale for a WebView game (derived from the Apple/Xbox floors, not itself sourced): body 16-17 px, secondary 14 px, never under 12 px for anything the player must read, headings 20-24 px; long narrative text at 17-18 px with line-height about 1.5 and line length capped around 60-70 characters in landscape (use a centred column rather than full-width text).
- Named patterns worth adopting for the troop list, inventory and character sheet: (a) summary row plus tap-to-expand detail (progressive disclosure); (b) bottom sheet for item/troop detail so the list stays visible behind and the close gesture is thumb-reachable; (c) tabs or segmented control at the bottom of a panel, max about 5; (d) long-press (about 400-500 ms) for a tooltip, with a visible "i" button as a discoverable fallback because long-press is invisible; (e) stat chips with icon plus number, with the label shown in the detail view; (f) fullscreen takeover for genuinely complex views (tech/skill trees, party management) instead of a shrunk desktop window.
- One-tap = inspect/select, explicit button or drag = commit. Never bind an irreversible action to the same single tap that selects.
- For the life-sim text: chunk into short paragraphs, reveal by tap-to-continue, keep choices as full-width buttons at least 48 px tall at the bottom of the screen, and provide a scroll-back log.
- A global "UI scale" slider (CSS `rem`-based sizing with one root font-size variable) is cheap in HTML/CSS and directly answers the most common port complaint.

### Gaps
- No source found with measured font sizes used by specific praised games (e.g. Dawncaster's body text size).
- gameaccessibilityguidelines.com could not be opened; its exact wording on text size and contrast is only partially relayed via search.
- No authoritative mobile-game-specific source on bottom sheets or long-press tooltips was found; those recommendations rest on general mobile UX practice.

## 4. Map interaction and real-time battle commands on touch

### Takeaway
The proven touch model is: one-finger drag pans, pinch zooms, tap selects/moves, and the game slows or pauses time while the player is issuing orders. Drag-box selection does not translate to touch.

### Cited Findings
- Bad North: selecting a unit slows time to a crawl, making real-time command manageable on touch — [Gamezebo](https://www.gamezebo.com/reviews/bad-north-jotunn-edition-mobile-review-the-strategy-roguelite-finds-a-comfortable-home-on-the-touchscreen/); [148Apps](https://www.148apps.com/reviews/bad-north-jotunn-edition-review)
- Bad North: swipe rotates the camera, pinch zooms, tap moves troops — [Android Central](https://www.androidcentral.com/defend-your-homeland-against-viking-invaders-bad-north-jotunn-edition-android-game-week)
- ROME: Total War on touch (2016, iPad): tapping single units or commanding the whole army works; box-select via drag is "near-useless" — [Pocket Gamer](https://www.pocketgamer.com/rome-total-war/rome-total-war-review-a-legion-inside-your-ipad/)
- Total War: MEDIEVAL II mobile was pitched on a new UI letting players manage units "with a swipe of their fingertips", iterating on Rome's scheme — [Pocket Gamer](https://www.pocketgamer.com/total-war-medieval-ii/out-now-for-ios-android-mobile)
- Northgard: touch suits isometric strategy, but reviewers reported glitchy map movement and taps that sometimes do nothing — [148Apps](https://148apps.com/reviews/northgard-review); [Pocket Gamer](https://www.pocketgamer.com/northgard/review/)
- Civilization VI: tapping the minimap opens a fullscreen map — [Macworld](https://www.macworld.com/article/3310235/gaming/civilization-vi-iphone-review.html)
- Polytopia: large tile targets so players do not mis-tap map tiles — [TouchArcade](https://toucharcade.com/?p=192080)
- Apple: pan the camera by direct touch; prefer tapping objects to a separate select button; make the camera/movement input area as large as possible — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)

### Inferences
- Campaign map: tap a destination shows a path preview and a confirm (or tap-again-to-go), so a stray tap while panning never commits a long journey. Distinguish tap from pan with a movement threshold (about 8-10 px) and a time threshold; ignore taps that end a pinch.
- Enlarge hit areas of towns/parties beyond their art (snap to nearest interactive object within about 24-32 px of the touch point); when two targets overlap, show a small chooser instead of guessing.
- Clamp zoom, add inertia to pan, and zoom around the pinch midpoint. Offer a "centre on my party" button in a thumb corner.
- Time controls: one large pause/play toggle plus speed steps in a bottom corner; auto-pause when any panel opens. For battles, add "slow time while a squad is selected" (Bad North) or a tactical pause, because issuing orders by touch is slower than by mouse.
- Battle orders: replace drag-box with tappable squad cards along the bottom edge (tap card = select, tap ground = move, tap enemy = attack), an "all" card, and a small radial or bottom-row order palette (hold, charge, follow, formation). Group cards also solve the "cannot find my unit under my finger" problem.
- Deployment phase: drag squads from a bottom tray onto the field; show valid zones; a single big "Begin battle" button bottom-right with a confirm.
- Unreliable taps were the main complaint against Northgard: budget time to test hit detection on real low-end Android devices, not only desktop emulation.

### Gaps
- No detailed primary description of Feral's Medieval II control scheme (formation drawing, group selection, camera gestures) could be retrieved; the Feral site and manuals were not reached.
- No sources found on Steel and Flesh 2 or other Bannerlord-like mobile games' control schemes.
- No sourced numeric thresholds for tap-vs-drag discrimination; the figures above are common practice, not cited.

## 5. Onboarding and tutorials for complex games on mobile

### Takeaway
Get the player into play immediately, teach by doing in several short tutorials delivered when each system first matters, order lessons by importance, always allow skip and replay, and keep written help as an optional reference.

### Cited Findings
- Apple: "Teach through play"; integrate onboarding into a playable tutorial that makes people feel successful right away; offer any written tutorial as a reference "instead of making it a prerequisite for gameplay" — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Apple: "Provide great default settings" so people can start without changing settings — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Apple: teach the core loop "one step at a time using short and clear instructions"; let players demonstrate competency before advanced objectives — [Apple, Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/)
- Apple: for games with multiple elements, deliver multiple short tutorials at relevant moments; Clash Royale splits onboarding into five short tutorials, with later ones asking players to demonstrate what they learned — [Apple, Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/)
- Apple: provide a way to skip; Carcassonne asks whether you want the rules explained ("Go ahead" / "Later") — [Apple, Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/)
- Apple: avoid splash screens, menus, agreements or disclaimers when a new player first opens the app; keep non-essentials (ratings prompts, notification opt-in) until after onboarding — [Apple, Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/)
- Apple: provide tutorial replay or a dedicated reference section; Super Fowlst has a "How to Play" button on its intro screen — [Apple, Onboarding for Games](https://developer.apple.com/app-store/onboarding-for-games/)
- Game Developer (Josh Bycer, older, about 2016): in multi-system games, explain "not by order of complexity, but order of importance"; never assume the player read a manual or played earlier games — [Game Developer](https://www.gamedeveloper.com/design/tutorial-design-for-multi-system-games)
- Game Maker's Toolkit, "Can We Make Better Tutorials for Complex Games?": complex games often start with every system switched on; Total War: Troy is cited because its UI expands as you play — [transcript via Amara](https://amara.org/subtitles/JcxvgxWY0awb/en/1/download/Can%20We%20Make%20Better%20Tutorials%20for%20Complex%20Games.en.txt)
- Game Developer: going too slowly hurts onboarding as much as going too fast — [Game Developer](https://gamedeveloper.com/design/how-onboarding-should-be-applied-to-tutorials)

### Inferences
- First-session flow for a Mount & Blade-like on a phone: launch straight to "New campaign" with a short or default character (deep creation optional or deferred), a 2-3 minute guided first fight with a tiny company, then first travel on the map, then first town menu. Recruiting, wages, food, deployment and the life-sim layers each get their own one-screen contextual tip the first time they appear.
- Unlock UI progressively (Total War: Troy pattern): hide panels for systems the player has not yet met, so the first map screen has perhaps 3-4 controls rather than 15.
- Tips should be one or two sentences anchored to the control they describe, dismissible by tapping anywhere, never blocking for more than one tap, and all collected in an in-game "Guide / Codex" for re-reading. Add a "Tutorial tips: on/off" setting and a skip for returning players.
- Because sessions on phones are short and interruptible, autosave constantly and show a "Where you were" recap line on resume.

### Gaps
- No sourced data on mobile session length or tutorial drop-off rates for premium strategy/RPG games.
- The gamedeveloper.com articles could not be opened directly; dates and details are as relayed by search.

## 6. Juice and feedback: transitions, micro-animations, haptics, sound, number pops

### Takeaway
Every tap needs an immediate visible press state plus, ideally, sound and a light haptic; UI transitions on mobile sit around 200-300 ms with fast-out/slow-in easing; haptics should be sparse, consistent in meaning and optional. Balatro is the reference case for how much this matters.

### Cited Findings
- Apple: "Always include visible and tactile press states. A virtual control feels unresponsive without a visual and physical press state." Use an effect such as a glow that is visible even when the finger covers the control, combined with sound and haptics — [Apple HIG, Game controls](https://developer.apple.com/design/human-interface-guidelines/game-controls)
- Balatro: light haptic feedback on tapping cards, pressing buttons and receiving a hand is what makes it feel "clicky and responsive"; App Store users praise the tactile controls and haptics — [Shacknews](https://shacknews.com/article/141549/balatro-mobile-impressions); [App Store](https://apps.apple.com/us/app/balatro/id6502453075)
- Apple haptics: use them consistently so each pattern has one meaning; complement visual and audio feedback, matching the haptic's intensity and sharpness to the animation; "Avoid overusing haptics... the best haptic experience is one that people may not be conscious of, but miss when it's turned off"; prefer short haptics on discrete events; "Make haptics optional" — [Apple HIG, Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
- Apple's standard vocabulary: notification (success, warning, error), impact (light, medium, heavy, rigid, soft), selection — [Apple HIG, Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
- Capacitor exposes this as `Haptics.impact({ style })` with `ImpactStyle` Light / Medium / Heavy; calls resolve silently on devices with no vibrator — [Capacitor Haptics docs](https://capacitorjs.com/docs/apis/haptics)
- Material Design (legacy M1/M2 guidance, older): mobile transitions typically about 300 ms; elements leaving the screen about 195 ms; tablets about 30% longer; avoid transitions that are jarringly fast or make users wait; use asymmetric easing that speeds up quickly and slows gently — [Material Design, duration and easing](https://m1.material.io/motion/duration-easing.html)
- Material 3 duration tokens run from Short1 = 50 ms to ExtraLong4 = 1000 ms; emphasized-decelerate curve `cubic-bezier(0.05, 0.7, 0.1, 1)` for entering elements and emphasized-accelerate `cubic-bezier(0.3, 0, 0.8, 0.15)` for exiting (values from third-party token references, not the official page) — [Material Components Android motion docs](https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md); [motion design tokens guide](https://camoa.github.io/dev-guides/css/css-craft/motion-design-tokens)
- Game feel: noticeable delay between input and response makes a game feel sluggish — [Wikipedia, Game feel](https://www.wikipedia.org/wiki/Game_feel)
- Juice is "excessive amounts of feedback in relation to user input"; research warns too much can obscure what matters — [Hicks et al., arXiv 2011.09201](https://arxiv.org/pdf/2011.09201)

### Inferences
- A practical timing table for this game (derived from the Material ranges; not itself sourced): press-state change 0-50 ms (on `pointerdown`, not on `click`); button release/scale-back 100-150 ms; tooltip/toast fade 150 ms; panel or bottom-sheet enter 200-250 ms ease-out; exit 150-200 ms ease-in; full-screen change 250-300 ms; damage/gold number pop: 100 ms scale-up overshoot then 400-600 ms float and fade; never block input for more than about 300 ms.
- Animate only `transform` and `opacity` in CSS so the WebView compositor handles it; avoid animating layout properties over the three.js canvas.
- Haptic map suggestion: selection tick for list scrolling/toggles; light impact for button presses and placing a unit; medium for confirming an order or purchase; heavy for a battle clash or level-up; success/warning/error notifications for quest complete, low food, invalid action. Settings toggle required.
- Sound: a short (under about 100 ms) UI tick on tap, distinct confirm/cancel/error sounds, and separate volume sliders for music, effects and UI.
- Count-up animation for gold/XP changes, a brief highlight on any stat that changed, and a small bounce on newly received items communicate consequences in a text-heavy game far better than a log line.

### Gaps
- Official Material 3 "easing and duration" page was not retrieved; exact M3 token bands are unconfirmed.
- How `@capacitor/haptics` maps Light/Medium/Heavy on Android (HapticFeedbackConstants vs vibration waveforms) was not confirmed; behaviour varies widely across Android devices. `navigator.vibrate` as a PWA fallback was not researched.
- No postmortem from LocalThunk/Playstack on Balatro's mobile feedback design was found; no source for Vlambeer's "Art of Screenshake" or "Juice it or lose it" was retrieved.

## 7. Accessibility basics

### Takeaway
The cheap, high-value set is: scalable text, 4.5:1 contrast, never colour alone, optional haptics and motion, remappable or at least simple one-finger controls, and separate volume controls.

### Cited Findings
- Apple: avoid relying solely on colour to convey important detail; let players customise type size, control mapping, motion intensity and sound balance — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Apple: use the player's device accessibility settings to pick good defaults — [Apple HIG, Designing for games](https://developer.apple.com/design/human-interface-guidelines/designing-for-games)
- Xbox XAG 101: mobile text minimums by DPI, with player scaling up to 200% without loss of content; platform magnifiers are not a substitute — [Microsoft XAG 101](https://learn.microsoft.com/gaming/accessibility/xbox-accessibility-guidelines/101)
- Contrast 4.5:1 normal, 3:1 large; high-contrast mode 7:1 or more — [Microsoft XAG 102](https://devdocs.xbox.com/build/game-principles/accessibility/xag-deep-dives/xag-102-contrast.md); [Unity](https://unity.com/blog/video-game-accessibility-basics)
- Game Accessibility Guidelines recommend offering a choice of text colour or at least a low/high contrast choice — [gameaccessibilityguidelines.com](https://gameaccessibilityguidelines.com/?p=3102)
- Check colour-blind experience with a simulator — [Unity](https://unity.com/blog/video-game-accessibility-basics)
- Haptics must be optional and the game fully playable without them — [Apple HIG, Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
- Dawncaster shows a text/card RPG can be fully screen-reader playable when its UI is structured as navigable items and sections — [AFB AccessWorld](https://afb.org/aw/spring2026/dawncaster-review)

### Inferences
- Faction/team identification on the map and in battle should pair colour with shape, icon or pattern (banners, outlines), and avoid red-vs-green as the only friend/foe cue.
- A DOM-based UI has an accessibility advantage over engine UIs: real buttons with labels, `prefers-reduced-motion` and `prefers-contrast` media queries, and root font-size scaling come nearly free. Honour `prefers-reduced-motion` by cutting screen shake, parallax and long transitions to simple fades.
- Minimum settings screen: text size (e.g. 85/100/115/130%), high contrast, reduce motion, haptics on/off, screen shake on/off, colour-blind-safe palette, left-handed layout mirror, hold-vs-toggle for any hold gestures.

### Gaps
- The Game Accessibility Guidelines "basic" list could not be fetched (host blocked), so its full itemised checklist is not reproduced here. Worth reading directly.
- No source located specific to reduced-motion handling in mobile games.

## 8. Common UI mistakes in ports and indie mobile releases that reviewers complain about

### Takeaway
The recurring complaints are few and consistent: desktop UI shipped at phone scale, small targets at the top of the screen, inspect-vs-act ambiguity, ignored notches and home indicators, mouse idioms that fail on touch, unreliable taps, and instability.

### Cited Findings
- Same UI scale on phone as tablet, giving tiny targets and text — [TouchArcade on Slay the Spire](https://toucharcade.com/2020/06/15/slay-the-spire-ios-review-iphone-ipad-performance-icloud-megacrit-humble-games/); [Android Central](https://www.androidcentral.com/slay-spire-android-game-week)
- Important controls in the top strip of the screen are the hardest to hit — [TouchArcade on Slay the Spire](https://toucharcade.com/2020/06/15/slay-the-spire-ios-review-iphone-ipad-performance-icloud-megacrit-humble-games/)
- Accidental commits when trying to inspect — [148Apps on Slay the Spire](https://www.148apps.com/slay-the-spire/review/)
- Tiny buttons causing wrong taps on smaller phones; top-bar values too small — [Macworld on Civilization VI](https://www.macworld.com/article/3310235/gaming/civilization-vi-iphone-review.html); [AppleInsider](https://appleinsider.com/articles/18/10/04/hands-on-civilization-vi-in-its-entirety-has-made-its-way-to-the-iphone)
- Complex tree/menu screens carried over unchanged — [Pocket Gamer on Civilization VI](https://www.pocketgamer.com/articles/083887/civilization-vi-review/); [Pocket Gamer on ROME: Total War](https://www.pocketgamer.com/rome-total-war/rome-total-war-review-a-legion-inside-your-ipad/)
- Mouse idioms such as drag-box selection do not work on touch — [Pocket Gamer on ROME: Total War](https://www.pocketgamer.com/rome-total-war/rome-total-war-review-a-legion-inside-your-ipad/)
- UI colliding with the notch and home indicator — [App Store user reviews, ROME: Total War](https://apps.apple.com/us/app/id1106831630)
- Taps that sometimes do nothing; glitchy map scrolling; crashes and audio cut-outs — [Pocket Gamer on Northgard](https://www.pocketgamer.com/northgard/review/); [148Apps on Northgard](https://148apps.com/reviews/northgard-review)
- Touch input that behaves like an emulated mouse cursor; no portrait mode — [148Apps on Balatro](https://148apps.com/balatro/review)
- Stability is a store-visibility issue on Android: Google Play's bad-behaviour thresholds are 1.09% user-perceived crash rate and 0.47% user-perceived ANR rate overall (8% per phone model); exceeding them can reduce visibility and show a store warning. For games, memory thresholds (e.g. 2.25 GB foreground on 4 GB devices) may affect visibility from 15 February 2027 — [Android Developers, Android vitals](https://developer.android.com/games/optimize/vitals)

### Inferences
- Pre-release checklist distilled from the above: (1) test on a small phone (about 5.5-6 inch, 360 px wide CSS viewport) and a notched phone; (2) no tappable element under 44-48 px; (3) nothing critical in the top 60 px or under the home indicator; (4) every screen reachable and dismissible with one thumb; (5) inspect and commit are different gestures; (6) no hover-dependent information; (7) no drag-box, right-click or scroll-wheel dependencies; (8) Back gesture always does something sensible; (9) autosave on `visibilitychange`/pause; (10) taps register on `pointerdown`/`pointerup` with no 300 ms delay.
- Web-wrapper tells that make a game "feel like a website" (my knowledge, unsourced): text selection highlights, rubber-band overscroll, blue tap highlight, pinch-zooming the whole page, visible scrollbars, system fonts, input lag from `click` handlers. All are removable with CSS/meta settings.
- For a three.js game in a WebView, long frames during battle are the likeliest source of "taps do nothing" complaints; keep input handling independent of render load and cap device pixel ratio on weak devices.

### Gaps
- No systematic survey of indie port reviews was found; this list is assembled from a handful of individual reviews, mostly 2018-2022.
- Android "slow sessions" frame-rate thresholds were not retrieved.
