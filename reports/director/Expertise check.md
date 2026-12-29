# Expertise check

Written 29 December 2026, before any change to the game. Its job is to show where my knowledge is solid, where it is thin, and what would prove me wrong.

## How good the evidence is

The research network let the readers open only a handful of hosts (Android and Apple developer sites, GitHub, npm). Most design sources (GDC Vault, gamedeveloper.com, YouTube, developer blogs, academic libraries) were blocked. So:

- **Read directly:** Apple and Android platform guidance; WCAG text; the Capacitor haptics source; about 14 GDC talks as machine transcripts from a public GitHub archive (George Fan on Plants vs. Zombies, Ben Brode on Marvel Snap, Matthew Davis on Into the Breach, Anthony Giovannetti on Slay the Spire, Sebastien Benard on Dead Cells, and others; see R1 to R4). I also read the transcript of Squirrel Eiserloh's camera talk myself for the shake model.
- **Search summaries only:** nearly everything in R5 to R15 that is not platform guidance, including every survivors-genre source, the life-sim and emergent-narrative sources, and the performance write-ups. These are tagged `[summary]` in the files. Direction is consistent across many of them; exact quotes and numbers are unverified.
- **Not found at all:** any measured thumb-reach study for landscape phones; any primary account of why a survivors run is the length it is; any primary source on feeding a full persistent RPG character into a survivors run; any measured frame budget for this kind of game in an Android WebView.

I am therefore well read, with a sound map of the field and its disagreements, and not yet "absolutely expert" by the strictest reading: on survivors design and emergent narrative I have not read the makers' own words. I am proceeding because the decisions below rest on points where many independent sources agree, because each is cheap to reverse, and because the remaining uncertainty is of the kind only a phone in a hand resolves. Where a decision would rest on one unverified quote, I say so and do not lean on it.

## The strongest disagreement in each topic, and my side

**1. Core loops and session length (R1).** Decree the session length up front (Brode: six turns, five minutes) or let it emerge (Davis)? And is a 15 to 30 minute continuous run acceptable on a phone? *My side:* decree it, per activity, and show it before the player commits. A long run is acceptable only if it survives interruption exactly. The game today has one unit (the gate) that is long and not resumable. That is the defect, not the length itself.

**2. Onboarding (R2).** Hodent's testing says players without tutorials leave; Andersen's measurement found no benefit in simple games; Auro's 31-mission tutorial drove players away; Fan wants teaching nobody recognises as a tutorial. *My side:* Fan. This game is not simple, so it needs teaching, and the teaching should be the first scenes of the life itself, one system at a time, with most systems hidden until they matter. I reject both the current design (a long form, then an open map) and a labelled tutorial.

**3. Teaching depth (R3).** Cut for clarity every time (Into the Breach) or keep volume and make rules consistent (Slay the Spire)? *My side:* this game sits with Slay the Spire by volume and by the owner's directions, which add systems on purpose. So clarity must come from disclosure order and consistent rules, not from deletion. I will hide and fold before I cut.

**4. Playtesting (R4).** Analytics "invaluable" (Giovannetti) or "evil data" (de Jongh)? *My side:* they answer different questions. Simulators and pick-rate tables for balance; a silent watched session for comprehension. I can do the first. I cannot do the second at all: I have no hands and no stranger. This is my largest limit, and the owner's phone is the only instrument that fixes it.

**5. Touch controls in landscape (R5).** Virtual stick or design around direct touch (Fireproof's position)? *My side:* a floating stick for the two modes that are about moving (gates, walking), started anywhere on screen in gates; direct taps everywhere else. No second stick, ever.

**6. Readability (R6).** Colour-blind filters or colour-independent design; outlines or not. *My side:* shape plus colour from the start, three brightness bands in the arena (floor dark, enemies middle, threats and player brightest), enemy types told apart by silhouette. This matters more while art is placeholder (D-06), not less.

**7. Game feel (R7).** "Add more juice" (the 2012 and 2013 talks) against Kao's study (no juice and extreme juice both worse than the middle) and the nausea reports about shake. *My side:* the middle, with shake on the trauma model, capped, and wired to the reduced-motion setting. In a horde game per-kill effects must be local and cheap; camera effects are for the player being hit and for the boss.

**8. Accessibility (R8).** Assist options plainly (Apple, the guidelines) against designers of hard games who hesitate. *My side:* offer them, neutrally named, off by default. I have not decided whether top-rarity rewards (D-07, "hard" by the owner's word) stay available with assists on; that is the owner's call and I will ask in the journal when I build them.

**9. Survivors design (R9).** Is a telegraphed boss a betrayal of the genre (Klein: "borderline") or a fitting end (Survivor.io, Halls of Torment, DRG Survivor ship one)? And one continuous ramp or a run cut into pieces? *My side:* keep the boss (D-04), keep it short, and let the run's build decide most of it. Cut the run into acts with lulls. This is the mobile-native shape in every shipped example.

**10. Roguelite and meta-progression (R10).** Permanent power replaces skill (Crooks, Slay the Spire) or softens failure (Hades, Dead Cells, Rogue Legacy). *My side:* the game's existing rule (enemy strength is gate power over character power) already resolves this the way the successful games do: permanent power moves you up a ladder; it does not flatten the rung you are on. The persistent character should shape *what kind* of run it is (kit and upgrade pool), not add raw damage.

**11. Pacing and difficulty (R11).** Hidden adjustment (Resident Evil 4, praised) against "players feel cheated" (Chen) and "it flattened the game" (Hopoo). *My side:* adjust pacing only, never strength, and leave difficulty in choices the player makes knowingly (which gate, which risk inside it).

**12. Progression and builds (R12).** Is breaking the game the goal or the failure? *My side:* many different ways to break one run is the goal; one way that works every run is the failure. So: scarce steering (a reroll or two), slot limits, pick-rate logging in the simulator.

**13. Life-sim and emergent narrative (R13).** Simulate deeply (Adams) or generate outcomes and invent causes (Qud), or simulate only what the player can perceive (Sylvester)? And does backstory create attachment, or only shared events? *My side:* Sylvester and Austin. The cast is already written; the problem is that the player sees a small part of it. Attachment comes from things that happen *with* a person. So every piece of thumb play should start from a named person and end on them.

**14. RPG compression for phones (R14).** Cut to the core (Polytopia, Reigns) or keep the depth and reveal it slowly (Shattered Pixel Dungeon, Siralim, Vampire's Fall)? Meier's Covert Action rule says two games in one box hurt each other. *My side:* reveal slowly, and make one layer clearly serve the other. The life among people is the centre; the gate, the battle and the walk are how you act in it. A mode that makes the player forget who they were doing it for is failing.

**15. WebView performance (R15).** Is localStorage safe for the only copy of a life? Capacitor says treat it as transient; Chrome's research says eviction is rare. *My side:* Capacitor's. The save code already has a retry that trims the log when the write fails, which means it has met the size limit. I rank save safety above rendering speed. On rendering I hold no position I can defend without a device.

## Three predictions playtesting could prove wrong

1. **The first fight.** In the current build a new player handed the phone with no explanation will not reach any combat within five minutes, and after ten minutes will not be able to name one character other than their own. After my opening is built, a new player reaches thumb play within 90 seconds and can name the family member who sent them. *Wrong if:* the owner or a fresh tester gets into a fight in the current build quickly and unprompted, or still cannot name anyone after the new opening.
2. **The short gate.** Given the choice, the owner will finish more gates and choose to enter the next one more often when a low-rank gate lasts about five to six minutes in three acts with banked loot, than with a single fifteen-minute run that returns nothing on death. *Wrong if:* the owner finds the short gate thin (no power arc; the build never "comes online") and prefers the long one. The research's warning is that below about five minutes the arc dies.
3. **Feel before content.** With placeholder circles still on screen, adding hit flashes, knock-back, pickup pull, a faster opening and a level-up every 20 to 30 seconds will be enough for the owner to describe the gate as fun to move in. *Wrong if:* the owner's reaction is still about how it looks. That would mean D-06 (graphics later) is costing more than the research suggests and art should move up.

## What I still cannot answer

- How any of this runs and feels on a real mid-range Android phone: frame rate in a late gate, stick comfort over a full run, whether the back-swipe steals the thumb, whether text is large enough. Everything here is headless Chromium.
- Whether fifteen minutes is right for the long gate. Sources defend it; none is primary.
- How strongly the persistent character should carry into a gate. No source covers a full RPG character feeding a survivors run; R10's advice is reasoning.
- Whether a player will care about written characters they meet in a game whose moment-to-moment play is abstract shapes. The attachment literature assumes the events are seen.
- Telegraph lengths for the lord on a phone. The 600 to 900 ms starting range is a proposal, not a finding.
- How the Android WebView treats the system font-size setting, safe-area insets under Capacitor 9, and `storage.persist()`. Sources conflict; a device test settles each in a minute.
- What the owner meant by the message that was cut off at "And the dungeons should be in" (noted in HANDOFF).

## What would make me go back to research

Any decision about the life layer's structure (a card-per-season rhythm, storylets bound to cast roles), about battles becoming round-limited, or about moving saves to native files. I have read enough to know these matter and not enough to design them. I will research each again, narrowly, in the cycle before I touch it.
