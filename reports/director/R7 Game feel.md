# R7 Game feel: feedback, juice, latency, haptics, audio

Research date: 2026-12-29. Scope: how the game responds to the player's input, moment to moment. No monetization.

Tags: [read] page or file fetched and read in this session. [summary] search summary only, host blocked. [recall] general knowledge of a well-known talk or book, not checked against the source in this session. [repo] seen in this repository.

Important limit: the canonical talks are videos (YouTube, GDC Vault) and both hosts were blocked. Nothing below about the talks was verified by watching them. Where I describe their content it is [summary] of write-ups or [recall].

## (a) Findings

### The canon

1. "Juice it or lose it" (Martin Jonasson and Petri Purho, 2012). A plain Breakout clone is made to feel alive without changing its rules, by layering: tweened and eased motion instead of linear, squash and stretch on impact, colour, sound on every event with pitch variation, particles, trails, screen shake, and small character touches such as eyes on the paddle. Their definition: a juicy game gives a lot of cascading response for minimal input. [recall] The demo source is public at github.com/grapefrukt/juicy-breakout. Search turned up no transcript.
2. "The art of screenshake" (Jan Willem Nijman, Vlambeer, 2013). A dull shooter is improved by about 30 small tweaks, each making it a bit better. [summary] A step-by-step recreation lists: lower enemy health (time to kill), higher rate of fire, bigger bullets, muzzle flash, faster bullets, less accuracy (spread), impact effects, enemy hit reaction, enemy knockback, permanence (corpses, shells, smoke stay), camera lerp, screen shake, player knockback, hit pause, weapon recoil, bigger and random explosions. Other notes add basic animation and sound, slow motion, and "meaning" such as a game-over screen. [summary]
3. Half of Nijman's list is not cosmetic. Time to kill, rate of fire, bullet size, speed and spread are tuning numbers. The talk's lesson is that feel comes from tuning plus feedback together. [summary, reading mine]
4. Nuclear Throne numbers from a feel study: bullet speed 16 px per frame, 0 to 4 degrees of random spread, camera kicked back 6 px from the aim point per shot, plus 4 added to the screenshake value. [summary, from a blog not the talk]
5. Steve Swink, Game Feel (2008): game feel is "real-time control of virtual objects in a simulated space, with interactions emphasized by polish". Three building blocks: real-time control, simulated space, polish. Remove the polish and the function is unchanged but the experience is less convincing. [summary] Swink's response-time threshold is widely quoted as about 100 ms for control to feel continuous; the only source that surfaced for the 50, 100 and 240 ms figures was a third-party page, so treat them as unverified. [summary, weak]
6. Squirrel Eiserloh, "Math for Game Programmers: Juicing Your Cameras With Math" (GDC 2016): keep a "trauma" value from 0 to 1; gameplay adds to it; it decays linearly; the visible shake is trauma squared (or cubed), so small hits barely move the camera and big hits are distinct; drive the offsets from smooth noise (Perlin) rather than random jumps; cap by a maximum offset and maximum angle. This model is now the default in engine examples (Bevy, Godot recipes, Unity components). [summary]
7. Hit-stop (freeze frames on impact). Fighting-game values: Street Fighter's official seminar uses 8 frames as its example; community data puts light, medium and heavy attacks near 9, 11 and 13 frames in many games; one game-feel article gives 2 frames for a jab and 12 for a perfect parry, and says beyond about 20 frames it reads as a bug. A Godot tutorial defaults to 0.08 s at 0.05 time scale. The freeze must be timed in real time, not scaled game time. [summary]
8. Celeste's forgiveness tricks (Maddy Thorson's own write-up): coyote time (you can still jump for a few frames after leaving a ledge, reported as 5 frames) and jump buffering (a press just before landing still counts). The creators stress they did not invent these but that they matter to the moment-to-moment experience. [summary] The general principle: honour the player's intent when their timing is slightly off.
9. Mark Brown's GMTK video "Secrets of Game Feel and Juice" is a commonly recommended summary of the above; search returned no usable write-up of its specific points. [summary, nothing verified]

### Evidence that juice helps, and that too much hurts

10. Kao (2020), "The effects of juiciness in an action RPG on player experience and motivation", N = 3018, four versions of the same game: None, Medium, High, Extreme. Both None and Extreme produced significantly lower play time, player experience, intrinsic motivation and performance than Medium and High. [summary] This is the best quantitative evidence found: some juice beats none, and extreme juice is as bad as none.
11. Hicks, Gerling, Dickinson and Vanden Abeele (CHI PLAY 2019), "Juicy Game Design": visual embellishments are defined as elements that support information already conveyed by other means; a 40-participant study compared embellished and plain versions. I could not retrieve the results. [summary]
12. Singhal and Schneider (CHI 2021), "Juicy Haptic Design", tested on phones with a Breakout game, 38 participants, six versions: adding vibrotactile feedback improved player experience whether "low juicy" or "high juicy"; haptic and visual embellishments should be synchronised exactly; haptics should vary in intensity and sharpness between events. [summary]
13. A 2024 CHI paper by Kao and colleagues argues amplified feedback can be "too much of a good thing" when it hides the link between action and result. [summary]
14. Practitioner critiques agree on the failure modes: shake that is too strong or lasts too long is the most common error and can be worse than none; effects stacked on every event turn into noise the player tunes out; juice can be used to cover shallow design; players need calm moments to think. Itch.io player comments report dizziness and headaches from shake and ask for toggles. [summary, opinion pieces]
15. Apple's own guidance lines up with the critiques: "Add motion purposefully... Gratuitous or excessive animation can distract people and may make them feel disconnected or physically uncomfortable." "Aim for brevity and precision in feedback animations... when a game displays a succinct animation that's precisely tied to a successful action, players can instantly get the message without being distracted." "Let people cancel motion... don't make people wait for an animation to complete before they can do anything." "Make motion optional." [read]

### Responsiveness and latency

16. Jota, Ng, Dietz and Wigdor (CHI 2013), "How fast is fast enough?": commercial touch devices showed latencies up to about 125 ms; dragging performance suffers above about 25 ms. Secondary citations give just-noticeable differences near 11 ms for dragging and 69 ms for tapping, and a figure that tap latency under about 24 ms is not perceived. [summary, figures conflict between citing sources]
17. The practical reading: a dragged object (a joystick knob, a scrolled list) exposes latency far more than a tapped button. The stick knob must track the finger every frame; a button can afford a frame or two. [inference from 16]
18. Apple: "In most games, maintaining a consistent frame rate of 30 to 60 fps typically results in a smooth, visually appealing experience." [read] Consistency is the word that matters.
19. Web specifics: modern mobile browsers drop the old 300 ms tap delay when the page declares a mobile viewport. [summary] This game's page has width=device-width in its viewport tag [repo]. Using pointer events with touch-action: none on the play surface, and acting on pointerdown rather than click, removes further delay. [recall]
20. Apple: every virtual control needs a press state visible around the finger, combined with sound and haptics, because "a virtual control feels unresponsive without a visual and physical press state". [read]

### Haptics on Android

21. Android haptics principles: "less is more. Too much vibration can be annoying and even numbing to the hands... which may lead the user to quickly turn off all haptics." [read]
22. Three classes: clear (crisp, for discrete events), rich (needs better actuators; have a fallback), buzzy (long, ringing). "Given the choice of buzzy haptics or no haptics for touch feedback, choose no haptics." [read]
23. "Correlate event importance and frequency with strength": very frequent events get very subtle effects, important events stronger ones. Be consistent so players learn what each effect means. [read]
24. "Avoid legacy one-shot vibrations"; "A good keyclick haptic feedback signal should last between 10 to 20 milliseconds. However, the actuator may continue to ring for another 20 to 50 milliseconds after a 20-millisecond input." [read]
25. Co-design haptics with picture and sound; out-of-sync haptics feel unsettling and "the user may perceive the haptic actuator to be broken". [read]
26. Most Android phones use linear resonant actuators, with resonance either around 200 to 300 Hz (sharp) or around 150 Hz (softer); output varies widely between devices. [read]
27. Apple agrees: use haptics consistently with a clear cause and effect; "Avoid overusing haptics... Often, the best haptic experience is one that people may not be conscious of, but miss when it's turned off"; prefer short haptics for discrete events; "Make haptics optional." [read]
28. What Capacitor Haptics actually does on Android (read from the 8.0.3 package source): `impact` plays a single waveform step, Light = 50 ms at amplitude 110 of 255, Medium = 43 ms at 180, Heavy = 60 ms at 255. `notification` Success = 35 ms, 65 ms gap, 21 ms; Warning = 30, gap 40, 30, gap 50, 60 ms; Error = 27 ms, gap 45, 50 ms. `vibrate()` is a legacy one-shot at default amplitude, default 300 ms. The plugin declares the VIBRATE permission itself. On devices without a vibrator the calls resolve and do nothing. [read]
29. So even the lightest Capacitor impact is 50 ms of drive, two to five times Android's recommended click length, and `vibrate()` with no arguments is exactly the long buzz Android says to avoid. [read plus arithmetic]
30. `navigator.vibrate` (MDN): takes a duration or an on/off pattern in ms; a new call replaces the pattern in progress; needs prior user interaction; "Some devices may not vibrate if they are in Silent mode or Do Not Disturb"; no amplitude control. [read]

### Audio

31. Many mobile players have sound off, but the figures disagree badly: a TapResearch survey of 2,400 people found only 8% play with sound on; older Appington data said 73% play with volume at 10% or more; a summary of a King talk at GDC 2024 says up to about 50% of casual players have audio off. The TapResearch survey also found simulation and adventure players keep sound on more than puzzle players. [summary]
32. Apple: "If your interface conveys information through audio cues, such as a success chime, error sound, or game feedback, consider pairing that sound with matching haptics for people who can't perceive the audio or have their audio turned off", and "Augment audio cues with visual cues. This is especially important for games... where important content might be taking place off screen." [read]
33. Game Accessibility Guidelines (basic): no essential information by sound alone; separate volume controls for effects, speech and music. [summary]
34. From the two talks: sound on every interaction, with small random pitch changes so repeats do not grate, and rising pitch on chained events. [recall]

## (b) Disagreements among sources

- How much juice. The 2012 and 2013 talks say add more, at least while exploring. Kao's large study and Apple's guidance say the useful range is the middle, and extreme juice performs like none. Both can be true: the talks are about discovering what is possible, the study is about what to ship.
- Screen shake. Vlambeer made it a signature; players report nausea and ask for toggles; Xbox guidance says avoid it or let players turn it off (see R8). The trauma model with a cap and a slider satisfies both sides.
- Latency thresholds. Sources citing the same papers give 2 ms, 6 ms, 11 ms and 25 ms for dragging and 24 to 69 ms for tapping. The order of magnitude is agreed; the exact figures are not.
- Mute rate. 8% sound on versus 73% with some volume. The surveys asked different questions. Safe conclusion: design so the game plays fully without sound, and reward those who have it on.
- Haptic strength. Android says frequent events must be very subtle and short; the haptics study found even "high juicy" vibration improved experience in a short lab session. Lab sessions are minutes long; a 15-minute gate run is not. I weight the platform guidance higher for this game.

## (c) Sources

Read directly:

- Android Developers, Haptics design principles. https://developer.android.com/develop/ui/views/haptics/haptics-principles (undated, current)
- Android Developers, Analyze vibration waveforms (actuators). https://developer.android.com/develop/ui/views/haptics/actuators (undated, current)
- Apple, Human Interface Guidelines: Playing haptics; Motion; Game controls; Accessibility. https://developer.apple.com/design/human-interface-guidelines/ (2023 to June 2025)
- Ionic, @capacitor/haptics 8.0.3, README and Android source (Haptics.java, HapticsImpactType.java, HapticsNotificationType.java), read from the npm package. https://www.npmjs.com/package/@capacitor/haptics (2025 to 2026)
- MDN, Navigator.vibrate() and Vibration API, read from the mdn/content GitHub repository. https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate (current)

Search summary only:

- Martin Jonasson and Petri Purho, Juice it or lose it (talk, 2012). https://www.youtube.com/watch?v=Fy0aCDmgnxg (video address from recall, not checked) ; source https://github.com/grapefrukt/juicy-breakout
- Jan Willem Nijman, The art of screenshake (talk, 2013). https://www.youtube.com/watch?v=AJdEqssNZ-U ; Game Developer write-up https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games ; DK Liao, Quick breakdown of all the effects. https://dkliao.itch.io/the-art-of-screenshake-recreation/devlog/451576/quick-breakdown-of-all-the-effects (2022)
- Steve Swink, Game Feel: A Game Designer's Guide to Virtual Sensation (book, 2008); article "Game Feel: The Secret Ingredient", Gamasutra, 2007. https://www.gamedeveloper.com/design/game-feel-the-secret-ingredient
- Squirrel Eiserloh, Math for Game Programmers: Juicing Your Cameras With Math (GDC 2016). https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing ; Bevy example that follows it https://bevy.org/examples/camera/2d-screen-shake/
- Dominic Kao, The effects of juiciness in an action RPG on player experience and motivation. Entertainment Computing 34, 2020.
- Kieran Hicks, Kathrin Gerling, Patrick Dickinson, Vero Vanden Abeele, Juicy Game Design: Understanding the Impact of Visual Embellishments on Player Experience. CHI PLAY 2019, doi 10.1145/3311350.3347171
- Tanay Singhal and Oliver Schneider, Juicy Haptic Design: Vibrotactile Embellishments Can Improve Player Experience in Games. CHI 2021. https://uwaterloo.ca/haptic-experience-lab/projects/juicy-haptic-design-vibrotactile-embellishments-can-improve
- Martin Pichlmair and Mads Johansen, Designing Game Feel: A Survey. arXiv 2011.09201 (2020). Located, not read.
- Ricardo Jota, Albert Ng, Paul Dietz, Daniel Wigdor, How fast is fast enough? CHI 2013, doi 10.1145/2470654.2481317 ; Ng et al., Designing for low-latency direct-touch input, UIST 2012.
- Maddy Thorson, Celeste and Forgiveness. https://maddymakesgames.com/articles/celeste_and_forgiveness/ (2020)
- Capcom, Street Fighter seminar on hit stop. https://game.capcom.com/cfn/sfv/column/131545 ; Masahiro Sakurai on hitstop, Famitsu column vol. 490, translated by Source Gaming. https://sourcegaming.info/2015/11/11/thoughts-on-hitstop-sakurais-famitsu-column-vol-490-1/ (2015)
- Wayline, The Juice Problem; Juice Overload; The Perils of Over-Juicing. https://www.wayline.io/blog/ (2025, opinion)
- Problem Machine, Juice, Crunch, and Clarity. https://www.patreon.com/ProblemMachine/posts/juice-crunch-and-81485657 (2023, opinion)
- TapResearch, How Sound Preferences Impact Player Engagement. https://blog.tapresearch.com/how-sound-preferences-impact-player-engagement (2022) ; TouchArcade and Destructoid on Appington data (about 2012)

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Haptics: short, clear, rare, consistent, optional; no long buzzes | High | Read in Android and Apple docs |
| Capacitor impact durations and amplitudes on Android | High | Read in the package source (8.0.3; this project is on 9.x, so re-check) |
| Motion: brief, precise, cancellable, optional | High | Read in Apple docs |
| Game must work with sound off; pair sound with visual and haptic | High | Apple (read) and Game Accessibility Guidelines; mute surveys disagree on size but not direction |
| Moderate juice beats none and beats extreme | Medium to high | One large study (N = 3018), abstract only |
| Trauma-squared shake with cap | Medium | Widely reimplemented; talk itself not seen |
| Content of "Juice it or lose it" and "The art of screenshake" | Medium | From recall and secondary lists; videos not watched |
| Hit-stop ranges (2 to 13 frames typical, 20 is too long) | Medium | Community and vendor sources, fighting-game context |
| Latency thresholds in ms | Low to medium | Citing sources conflict |
| Swink's 100 ms and 240 ms figures | Low | Not confirmed against the book |

## (e) Implications for this game

Haptics first, because the code already has a hook.

1. `buzz(ms)` in `www/core.js` maps a millisecond value to Capacitor impact Light, Medium or Heavy on device and falls back to `navigator.vibrate(ms)` in a browser [repo]. On Android every one of those impacts is 43 to 60 ms long. That is acceptable for rare events and too much for frequent ones.
2. Set a haptic budget and write it down:
   - No haptic for enemy kills, pickups, footsteps, list scrolling, or anything that can happen more than about twice a second.
   - Light: confirming an order in battle, opening a chest, selecting a level-up card.
   - Medium: player takes damage in a gate (rate-limited to once per 250 ms or so), a companion skill firing in battle.
   - Heavy or the Success pattern: level up, boss defeated, a life milestone.
   - Error pattern: an action refused (not enough food to train, for example).
   - Never call `Haptics.vibrate()` without a duration; its default is a 300 ms buzz.
   The thresholds above are my proposal built on findings 21 to 29; tune on real phones, including a cheap one, since actuators differ a lot.
3. Keep the existing haptics setting [repo] and make sure it is in the first screen of settings. If a shorter click is wanted for UI taps later, it needs a small native call to Android's predefined click effect; the stock plugin has nothing shorter than 43 ms.

Gates (survivors arena).

4. With hundreds of kills per minute, per-kill hit-stop or shake would be continuous. Use cheap, local feedback per kill (a 1 to 2 frame white flash on the enemy, a small knockback, a short pop of 3 to 5 particles, a quiet sound with pitch variation) and keep camera-level effects for rare events.
5. Use the trauma model for shake: one value 0 to 1, add about 0.15 when the player is hit, 0.4 to 0.6 for a boss slam, decay to zero in roughly 0.4 to 0.6 s, offset = max offset x trauma squared x smooth noise. Start with a max offset near 1% of screen height (about 4 CSS px on a 400 px tall landscape viewport) and no rotation. Expose a 0 to 100% slider and set it to zero when reduced motion is on. Numbers are starting points, not sourced.
6. Hit-stop only when the player is hit (about 50 to 80 ms, with brief invulnerability so the freeze helps rather than hurts) and on boss phase changes and boss death (100 to 150 ms). Time it with real time. Offer "reduce screen effects" to turn it off.
7. Apply Nijman's non-cosmetic half through the balance tools (D-13): early-wave time to kill should be short, pickups should fly to the player with an eased curve rather than snap, and the first weapon should visibly hit something within the first seconds of a run.
8. Forgiveness, in the Celeste spirit: make the player's hurt box smaller than the sprite, give a short grace period after a hit, let pickup magnet range be generous, and do not punish the frame where the thumb lifts to re-plant the floating stick (keep the last direction for about 100 ms).
9. Level-up is the main reward beat and it pauses play anyway. Put the celebration there: a brief eased card entrance (150 to 250 ms), one fanfare sound, one Success haptic, and accept taps immediately so the animation can be skipped.

Towns, map, menus, battles.

10. Press state on pointerdown, within a frame, for every button: a scale or brightness change that shows around the finger. Trigger the action on release inside the button so a slip can be cancelled.
11. Transitions between screens 100 to 200 ms, eased, and interruptible. The game is menu-heavy; a 400 ms transition repeated a thousand times is a cost. Apple's "avoid adding motion to UI interactions that occur frequently" applies.
12. Orders-only battles depend on feedback because the player does not act directly. Each order needs an immediate acknowledgement (unit flash or short bark, light haptic), a visible consequence (floating number, health bar change with a brief lag bar), and a clear turn or round boundary. Companions using skills on their own (D-08) should announce them with an icon and name pop so the player can follow what happened.
13. Aim for the middle of Kao's range. Ship with moderate effects on by default and one setting to reduce them.

Latency.

14. Stick knob and player movement must update in the same frame as the pointer event. Use pointer events on the canvas with touch-action: none, read movement in the pointermove handler, and render with requestAnimationFrame. Avoid doing layout work or large DOM updates during a gate; HUD text changes should be batched to a few times per second.
15. Hold frame pacing steady rather than chasing peak rate. A steady 30 or 60 is better than a wobble between them; watch late-run entity counts and damage-number spam, which players of the genre report as the cause of slowdowns.

Audio.

16. Assume a large share of sessions are muted. Every audio cue that carries information (boss wind-up, low health, level-up ready, order refused) needs a visual twin, and the important ones a haptic twin.
17. For players with sound on: one sound per event type with slight random pitch, a rising pitch run on chained experience pickups capped at a few steps, voices limited so a horde does not become noise, and separate music and effects volumes.
18. In a WebView, audio generally cannot start before the first touch; start or resume the audio context on the first tap of the title screen. [recall; verify on device]

What to ask the owner to test (D-16): whether vibration ever feels annoying over a full gate run; whether shake at default is comfortable; whether any menu animation makes them wait; whether a gate is fully playable with the phone muted.

## Blocked hosts

Readable: developer.android.com, developer.apple.com, raw.githubusercontent.com (MDN source), registry.npmjs.org (Capacitor package). Blocked: youtube.com and gdcvault.com (all four canonical talks), gamedeveloper.com, itch.io, arxiv.org, dl.acm.org, uwaterloo.ca, maddymakesgames.com, capcom.com, sourcegaming.info, wayline.io, patreon.com, tapresearch.com, capacitorjs.com, developer.mozilla.org, web.dev.
