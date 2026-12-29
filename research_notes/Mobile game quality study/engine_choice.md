# Engine choice: rebuild "The Watched World" in a game engine, or stay on web tech (JS + three.js + Capacitor)?

Research date: 29 December 2026. Pricing, policy and version facts are stated as found on that date.

Method caveat for the report writer: in this session, direct page fetches to godotengine.org, capacitorjs.com, game.ci and news.xbox.com were blocked by the network allowlist. Every web finding below therefore comes from search-result extracts of the cited pages, not from a full read of the page. Where an extract was ambiguous or second-hand, it is flagged. Facts marked "(repo)" were read directly from the project's own files (`package.json`, `.github/workflows/android.yml`, `HANDOFF.md`) and have no URL.

## Unity in 2026: licensing, size, UI tooling, and headless/CI workability

### Takeaway
Unity is free and affordable for this project (Personal tier up to $200k, no runtime fee, splash screen optional in Unity 6), but it is the worst fit for the workflow: Unity's own docs say Personal licences can only be activated by logging in through Unity Hub, which breaks the standard CI licence route, and scene/prefab/meta files are not safe for an agent to hand-edit without a running editor.

### Cited Findings
- Unity Personal is free and available to customers with up to $200,000 in revenue and funding; "Splash screen optional with Unity 6" is listed as a Personal feature. — [Unity pricing updates](https://unity.com/products/pricing-updates)
- Unity Pro is required above $200,000 total annual revenue and funding, at $2,310/yr per seat; Pro and Enterprise get a 5% price increase from 12 January 2026; Enterprise is required above $25 million. — [Unity pricing updates](https://unity.com/products/pricing-updates)
- The runtime fee is described as cancelled, and the raised Personal threshold as taking effect with Unity 6 on 17 October 2024. The search extract found this wording only on Unity's Chinese-language pricing page, not the English one. — [Unity pricing updates (CN)](https://unity.com/cn/products/pricing-updates)
- Unity's manual (Unity 6.2 version) says the manual activation method works only with plans other than Unity Personal; to activate Unity Personal you log in to the Unity Hub. — [Unity Manual: manual activation](https://docs.unity3d.com/Manual/ManualActivationHub.html)
- Unity support states it no longer supports manual activation of Personal seats, which require online sign-in. — [Unity Support](https://support.unity.com/hc/en-us/articles/4401914348436-How-do-I-manually-activate-my-Unity-license)
- A developer following the GameCI manual for GitHub Actions reported being blocked because Unity stopped accepting Personal licences for manual activation; GameCI has an open issue on it. — [Unity Discussions](https://discussions.unity.com/t/unity-no-longer-supports-manual-activation-of-personal-licenses/926760)
- GameCI's `unity-request-activation-file` action is marked no longer maintained; users are pointed at the newer activation steps for Unity Actions v4+. — [game-ci/unity-request-activation-file](https://www.github.com/game-ci/unity-request-activation-file)
- Empty Android builds, as reported by forum users (anecdotal, settings differ): 31.8 MB for an empty Unity 6000.0.38f1 project, ARM64 only, engine stripping on; another user reported 60 MB for an empty Unity 6 APK; another measured 33.4 MB on 2022.3 versus 37.1 MB on Unity 6 LTS for the same content. The search extract did not attribute each figure to a specific thread; they come from these Unity Discussions threads. — [libil2cpp.so is too big?](https://discussions.unity.com/t/libil2cpp-so-is-too-big/1603857); [Android package size increased with Unity 6](https://discussions.unity.com/t/android-the-package-size-increased-by-10-when-using-unity-6/1539185)
- Unity's issue tracker records that building the player with IL2CPP takes 25–50% more time in Unity 6 than in 2022.3. — [Unity Issue Tracker](https://issuetracker.unity3d.com/issues/building-the-player-takes-25-50-percent-more-time-in-unity-6-compared-to-2022-dot-3-when-the-il2cpp-scripting-backend-is-selected)
- Forum threads report Unity 6 problems in exactly the areas this workflow depends on: Google Play rejecting a Unity 6000.3.0f1 AAB over 16 KB page size, batch mode not generating Android symbols on a clean build, and "APK builds broken in Unity 6 and above". Titles only; thread contents were not read. — [16 KB rejection](https://discussions.unity.com/t/unity-6000-3-0f1-google-play-rejects-aab-due-to-16-kb-memory-page-size-agp-8-5-already-in-use/1707589); [batchmode symbols](https://discussions.unity.com/t/batchmode-not-generating-android-symbols-on-clean-build-in-unity-6/1557470); [APK builds broken](https://discussions.unity.com/t/apk-builds-broken-in-unity-6-and-above/1650973)
- UI tooling: the Unity 6.1 comparison page recommends uGUI for runtime UI, with UI Toolkit as the alternative for screen-overlay UI across many resolutions. Later 6.x pages are inconsistent with each other on world-space UI and custom shaders. UI Toolkit has flexible layout, global style sheets, transitions and SVG; uGUI has Animation Clip/Timeline integration and needs the TextMesh Pro package for rich text. UI Toolkit is "in active development"; uGUI is "production-proven" and updated infrequently. — [Unity Manual: Comparison of UI systems (6.1)](https://docs.unity3d.com/6000.1/Documentation/Manual/UI-system-compare.html); [Unity Manual (6.6)](https://docs.unity.com/en-us/engine/6000.6/manual/uitoolkits/ui-system-compare)
- Agent editing of Unity files: a community guide for Claude Code says direct edits to scene, prefab, asset and meta files should be blocked outright; another says Unity owns `.meta` content (GUIDs, importer settings) and hand-edits corrupt asset references project-wide; a community CLAUDE.md template says that if neither a script nor an editor bridge is available, the agent should stop rather than edit YAML. — [unity-yaml-editing-guide](https://www.skills.sh/nowsprinting/claude-code-settings-for-unity/unity-yaml-editing-guide); [Claude Code Unity guide 2026](https://thepromptshelf.dev/blog/claude-code-unity-guide-2026)
- Unity MCP servers mostly bridge to a running Unity Editor; editor-free tools exist (for example `unity-ctx`, a CLI that defaults mutations to dry-run and reads GUIDs from adjacent `.meta` files). — [MCP for Unity (fork listing)](https://github.com/lokyeye/unity-mcp); [unity-ctx](https://pkg.go.dev/github.com/Kubonsang/unity-ctx)

### Inferences
- Licence cost is not the obstacle. A hobby project is far below $200k, and the Unity splash screen is no longer forced.
- The blocker is the workflow. The owner has no desktop to run Unity Hub on, and Unity's own docs say Hub login is the only Personal activation route. Even if a workaround exists, it is unofficial and fragile.
- Unity projects assume a human in the editor: scenes, prefabs, UI layouts and import settings are authored there. An agent with no editor would have to build everything from C# code at runtime, which removes most of Unity's advantage.
- A Unity empty build (roughly 30–60 MB reported) is several times larger than the current game's whole payload (about 1.1 MB of web assets (repo) plus the Capacitor shell).
- UI Toolkit (UXML/USS, modelled on HTML/CSS) would be the nearer match to the existing HTML/CSS screens, but Unity's own recommendation between it and uGUI has shifted between 6.x versions.

### Gaps
- I could not read game.ci's current activation docs (host blocked), so I cannot confirm whether a working Personal-licence CI flow exists in late 2026. Unity's own docs suggest there is no supported one.
- No official Unity figure for minimum empty Android APK size was found; only forum anecdotes.
- No measured Unity mobile performance data for a few hundred instanced units was found (it would not be a bottleneck in any engine, but this is unmeasured here).
- Latest Unity version: doc pages for "Unity 6.6 (6000.6)" and 6000.7 appeared in results, but I did not confirm which is the current LTS.

## Godot 4.x in 2026: licence, headless Android export, size, AI-friendliness, UI, mobile 3D

### Takeaway
Godot is the only general-purpose engine that realistically fits a headless Linux/CI workflow (free, no licence activation, text scene files, documented headless export), but agents still do markedly worse on visual/graphics tasks than on logic, iOS export needs a Mac, and it would mean rewriting about 450 KB of working JavaScript.

### Cited Findings
- Version: Godot 4.6.3 was a maintenance release dated 20 May 2026, with 4.7 in development at the time. — [Godot 4.6.3 maintenance release](https://godotengine.org/article/maintenance-release-godot-4-6-3/)
- A forum post references Godot 4.7.2, and Godot's docs site serves pages versioned 4.7 and 4.8, so 4.7.x was stable by late 2026 and 4.8 was at least in documentation. I did not find a release announcement confirming which is the latest stable. — [Godot forum: CLI and CI/CD](https://forum.godotengine.org/t/godot-cli-and-ci-cd/146136); [Godot docs 4.8: Exporting for Android](https://docs.godotengine.org/en/4.8/tutorials/export/exporting_for_android.html)
- Mobile renderer work noted in 4.6 dev snapshots: an overhaul and optimisation of glow in the Mobile renderer; 4.5.2 carried rendering bug fixes "especially for mobile and D3D12". — [Godot 4.6 dev 3 snapshot](https://godotengine.org/article/dev-snapshot-godot-4-6-dev-3/); [Godot 4.5.2 RC1](https://godotengine.org/article/release-candidate-godot-4-5-2-rc-1/)
- Godot exports to Android two ways: the default APK method and Gradle builds; it can generate APKs for device testing and Android App Bundles for Google Play. — [Godot docs: Exporting for Android](https://docs.godotengine.org/en/4.8/tutorials/export/exporting_for_android.html); [Android Developers: Export Godot projects](https://developer.android.com/games/engines/godot/godot-export)
- Headless CI export is an established pattern: one forum setup runs `godot --headless --verbose --import --install-android-build-template --export-debug` in a container with the Android SDK and Java; the `firebelley/godot-export` GitHub Action requires the Linux headless build and caches export templates; `barichello/godot-ci` is a Docker image for exporting Godot games. — [Godot forum: GitHub Actions setup for Android](https://forum.godotengine.org/t/github-actions-setup-for-android/80368); [firebelley/godot-export](https://github.com/firebelley/godot-export); [godot-ci](https://github.com/marketplace/actions/godot-ci)
- A CI pain point: on a Windows runner with Godot 4.7.2 the headless export CLI spawned a new process and returned before the output file was ready, forcing the workflow to poll. — [Godot forum: CLI and CI/CD](https://forum.godotengine.org/t/godot-cli-and-ci-cd/146136)
- Size (forum reports, vary widely): one user says the standard Godot 4 Android size is about 19 MB and about 13 MB after cutting most modules; another saw 36 MB with the standard template versus 77 MB with a Gradle build (same installed size); another got a ~37 MB `.so` even after following size guides. Exporting a single architecture shrinks the APK. — [Godot forum: Android build size difference](https://forum.godotengine.org/t/godot-4-android-build-size-difference/58593); [Godot forum: reduce Android size](https://forum.godotengine.org/t/how-to-reduce-android-app-size-even-more/6897); [Godot docs: Optimizing a build for size](https://docs.godotengine.org/en/stable/engine_details/development/compiling/optimizing_for_size.html)
- Godot 4.6 added a companion app (GABE) giving the Android editor full Gradle support, so games can be built and published entirely from an Android device; 4.6 also added Android instrumented tests and device mirroring from the editor. — [GABE stable release](https://godotengine.org/article/gabe-stable-release/); [Godot mobile update, April 2026](https://godotengine.org/article/godot-mobile-update-apr-2026/)
- iOS export must be done from a Mac with Xcode installed; the iOS simulator supports only the Compatibility renderer. — [Godot docs: Exporting for iOS](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_ios.html)
- Godot MCP servers exist that work without an open editor: they write `project.godot`, `.tscn` and `.gd` files, create scenes, add nodes, attach scripts, connect signals, then run Godot headless to validate; others need a running editor plugin and fall back to headless. These descriptions are from the authors' own READMEs. — [hybridindie/godot-mcp](https://github.com/hybridindie/godot-mcp); [coding-solo/godot-mcp](https://cdn.jsdelivr.net/gh/coding-solo/godot-mcp@main/README.md)
- GameDevBench (ICML 2026) evaluates coding agents on Godot game-development tasks. In the final version (333 tasks) the best agent and method reached 53.8%; average success fell from 51.4% on gameplay tasks to 33.0% on 2D graphics tasks; visual feedback raised one model from 41.1% to 52.0%. The arXiv v1 (132 tasks) reported a best of 47.0%. The authors attribute the difficulty mainly to poor visual understanding. — [GameDevBench, arXiv 2602.11103](https://arxiv.org/abs/2602.11103); [PMLR v306](https://proceedings.mlr.press/v306/chi26a.html)
- An opinion piece argues AI writes better game code in Godot than Unity because the API is smaller and files are text, but concedes GDScript has a smaller training corpus than C#, so models occasionally hallucinate Python idioms that do not exist in GDScript. No measured error rates. — [DEV: Why AI writes better game code in Godot than in Unity](https://dev.to/mistyhx/why-ai-writes-better-game-code-in-godot-than-in-unity-10hf)

### Inferences
- Godot removes both Unity blockers: there is no licence to activate (MIT-licensed, see Gaps for sourcing) and `.tscn`/`.gd` are plain text an agent can write and a headless binary can validate.
- GameDevBench is the strongest evidence found on agents in an engine, and it cuts both ways: agents can do Godot work, but roughly half of realistic tasks still failed, and visual tasks failed about two-thirds of the time. With no GPU, no editor and no device, this project's agent has even less visual feedback than the benchmark's best setups.
- The GABE Android-editor route is notable for this owner specifically (works from a phone), but a non-programmer would still not be authoring scenes by hand.
- A Godot build would cost roughly 20–40 MB of engine before content, versus about 1 MB of web payload today.
- The owner's iPhone route would get worse, not better: Godot iOS needs a Mac and Xcode, and the alternative is Godot's web export, which is a heavier PWA than the current one.

### Gaps
- Godot's MIT licence is well known but no page confirming it was retrieved in this session; cite godotengine.org/license in the final report after checking.
- No sourced data found on MultiMesh performance on mobile, on Control-node UI quality for long text, on Godot 4 web-export limits on iOS Safari, or on shipped-mobile-game pain points. These were key questions and remain unanswered by evidence.
- Latest stable Godot version at year-end 2026 (4.7.x or 4.8) not confirmed from a release post.
- No published account of a JS-to-Godot port of comparable size was found.

## Other options: Defold, Unreal, Flutter/Flame, React Native, LÖVE, Bevy, MonoGame; and web-side upgrades (Phaser, PixiJS, Babylon.js, PlayCanvas)

### Takeaway
Defold is the only other engine with a documented headless command-line build path that suits CI; the rest could not be evidenced in this session. None offers an HTML/CSS-class text UI system, which is this game's largest surface area.

### Cited Findings
- Defold's Bob is a command-line tool for building Defold projects outside the editor; `bob.jar` is distributed on GitHub Releases; the manual (Portuguese version, per extract) says OpenJDK 25 is needed to run it. — [Defold manual: Bob](https://defold.com/manuals/bob)
- Defold builds and bundles for multiple platforms from the command line, and there is a headless engine variant (`java -jar bob.jar --variant=headless build`). — [Defold forum: build and bundle from the command line](https://forum.defold.com/t/build-and-bundle-for-multiple-platforms-from-the-command-line/2577/4); [Defold forum: headless engine](https://forum.defold.com/t/any-way-to-have-an-headless-engine-solved/67196)
- Defold's own extensions use a GitHub Actions workflow built around bob. — [defold/extension-gpgs bob.yml](https://www.github.com/defold/extension-gpgs/blob/67775c06e4b8d5e16233b455cf6bdeee18360437/.github/workflows/bob.yml)
- Web-side: a 2025-era report describes a Phaser 3 game that worked in desktop browsers but showed white screens, texture failures and orientation problems inside a Capacitor Android APK. — [Phaser forum](https://phaser.discourse.group/t/phaser-3-capacitor-android-apk-white-screens-texture-rendering-failures-and-orientation-issues/15571)

### Inferences
- Defold is technically compatible with the workflow (text project files, Lua, CI builds), but its GUI system is built for game HUDs, not long scrolling prose and stat tables; all menus would be rebuilt from scratch in a less capable UI layer. This is reasoning, not sourced.
- Unreal is overkill for a text-heavy game with modest 3D and has the heaviest editor and build requirements; not evidenced here.
- Flutter/Flame and React Native are app frameworks with good text UI but would still need a full rewrite and a separate 3D solution; not evidenced here.
- Phaser, PixiJS, Babylon.js and PlayCanvas are web libraries; adopting one is an incremental upgrade inside the current stack, not a port. The game already has three.js for 3D and canvas for the map, so the case for adding another renderer is weak unless the map needs it.

### Gaps
- No sources were gathered on Unreal, Flutter/Flame, React Native, LÖVE, Bevy, MonoGame, Babylon.js or PlayCanvas. Everything said about them above is inference and should be labelled as such or dropped.
- Defold engine/APK size and the claim that its project files are text-based were not confirmed from a source in this session.

## Web-tech ceiling: shipped web-tech games, limits hit, and why Vampire Survivors moved to Unity

### Takeaway
The best-documented case, Vampire Survivors, left web tech for performance on weak hardware and to reach consoles, at the cost of a year-long one-to-one rebuild by a funded team; those pressures (thousands of on-screen sprites, console ports) do not obviously apply to a text-heavy game with 40–90 second battles of a few hundred units.

### Cited Findings
- Vampire Survivors began in 2020 on the Phaser framework; it used Phaser before version 1.6 and Unity from 1.6 onwards. — [Wikipedia: Vampire Survivors](https://en.wikipedia.org/wiki/Vampire_Survivors)
- The original was built with web technologies (JavaScript); poncle's tech director described the launch version as "basically a browser game". Xbox was the first platform to get the new-engine build, and a main challenge was keeping parity between versions across platforms. — [Xbox Wire, 13 April 2023](https://news.xbox.com/en-us/2023/04/13/vampire-survivors-dlc-2-launch/)
- Creator Luca Galante said a more standard engine "would allow me to address issues with games not running on certain hardware and so on, and eventually port to other platforms". — [NME interview](https://www.nme.com/features/vampire-survivors-creator-luca-galante-talks-quitting-his-job-to-fulfil-his-promise-3153107)
- The first Android release "was plagued with performance problems due to the engine not really being made for mobile devices"; Galante called the conversion a pain, with the team recreating the game one-to-one. — [Barclays Games: How Vampire Survivors became a hit](https://games.barclays/resource-hub/games/industry-insights/how-vampire-survivors-became-a-hit-when-creator-poncle-was-ready-to-give-up)
- Press framed the engine switch around frame rate; the PC switch landed 17 August 2023, almost a year after it was announced. — [PC Gamer](https://www.pcgamer.com/vampire-survivors-set-for-hefty-fps-boost-as-its-new-engine-finally-gets-a-release-date-its-like-a-completely-different-game); [GamingOnLinux](https://www.gamingonlinux.com/2023/07/vampire-survivors-switching-to-new-game-engine-on-august-17)
- Asked later whether he would use Unity again, Galante answered "lol no thank you!", in the context of Unity's fee controversy. — [GamesRadar](https://gamesradar.com/vampire-survivors-dev-asked-if-hell-ever-use-unity-again-lol-no-thank-you)
- WebView performance history: Construct's 2016 tests found webviews on par with their browsers and no clear penalty from wrapping in Cordova; moving to WKWebView on iOS improved CPU performance 3–4x but did not help rendering-bound games. Dated. — [Construct: Great HTML5 Gaming Performance Test 2016](https://www.construct.net/en/blogs/construct-official-blog-1/great-html5-gaming-856); [Construct: Boosting iOS performance with WKWebView](https://www.construct.net/en/blogs/construct-official-blog-1/boosting-ios-performance-855)
- Current WebView risks named in a Capacitor performance guide: performance and CSS support depend on the updatable system WebView rather than the OS version, and the WebView process can be killed under memory pressure, losing in-memory JS state. — [Capgo capacitor-performance skill](https://unpkg.com/@capgo/capgo-skills@1.2.1/skills/capacitor-performance/SKILL.md)
- Mobile GPU/driver risk affects WebGL instancing specifically: a WebKit bug reported very slow instanced draw calls on iPhone 12 Pro, and a linked Chromium bug described an instancing regression in Qualcomm's Adreno driver on Android R. — [WebKit bug 218949](https://bugs.webkit.org/show_bug.cgi?id=218949)
- (repo) The project's own notes say the game has never been tested on a real phone: 3D battle performance, touch feel and pinch zoom are unverified. `battle3d.js` already falls back to a flat 2D renderer if three.js throws.

### Inferences
- Vampire Survivors is evidence that a web-tech game can become a major hit before any port, and that a port is something a successful game can afford later. It is not evidence that web tech must be abandoned up front.
- The project's real unknown is not the engine but the absence of any on-device measurement. A rewrite decision made before a single phone test would be made blind.
- WebView process death under memory pressure matters for a long campaign RPG: saves should be written frequently and on `visibilitychange`/pause, whichever stack is used.
- Because the WebView is updatable and varies by device, a WebView game needs a compatibility floor and a fallback renderer; the game already has the fallback.

### Gaps
- No sources were retrieved for CrossCode, A Dark Room, Universal Paperclips, Kittens Game, Fallen London, Sort the Court, Dicey Dungeons, Peglin, or PlayCanvas/Construct/GDevelop mobile titles. Their tech stacks and limits are unverified here and should not be asserted without checking.
- No head-to-head benchmark of three.js in an Android WebView versus native Unity/Godot was found. The only numbers located were an old anecdote and desktop-only tests.
- No sourced data on web audio latency in WebViews.
- Whether the Unity version of Vampire Survivors was a C# rewrite, and its team size and cost, were not confirmed.

## Google Play and Apple policy relevant to WebView/Capacitor games

### Takeaway
Nothing in Google Play's technical rules blocks a Capacitor game, but a new personal developer account must run a 12-tester, 14-day closed test before production, and the target API level moves every August; Apple is the riskier store, where web-wrapper apps are regularly rejected under guideline 4.2, which makes the PWA route for iPhone sensible.

### Cited Findings
- Personal Google Play developer accounts created after 13 November 2023 must run a closed test with at least 12 testers opted in continuously for 14 days before applying for production access. — [Play Console Help 14151465](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)
- The requirement was originally 20 testers and was lowered to 12. — [Android Authority](https://www.androidauthority.com/google-play-app-testing-requirement-3510580)
- Secondary sources: open tests do not count; completing 14 days does not auto-unlock production (a questionnaire follows); games are not exempt; organisation accounts are generally exempt but need a D-U-N-S number. — [Indie Hackers guide](https://www.indiehackers.com/post/google-play-internal-vs-closed-vs-open-testing-guide-ffe63a3057); [DEV: personal vs organization account](https://dev.to/tizoc_araujo_3cd9fb67191f/google-play-personal-account-vs-organization-account-does-the-12-tester-rule-apply-to-you-242n); [Choicely](https://www.choicely.com/blog/google-play-12-tester-rule)
- Target API: new apps and updates must target an API level within one year of the latest major Android release; Android 16 (API 36) applies to new apps and updates from 31 August 2026, with an extension available to 1 November 2026. — [Play Console Help 11926878](https://support.google.com/googleplay/android-developer/answer/11926878?hl=en); [Android Developers: target SDK](https://developer.android.com/google/play/requirements/target-sdk)
- 16 KB page sizes: from 1 November 2025, new apps and updates that use native C/C++ code and target Android 15+ must support 16 KB pages; apps using only Kotlin/Java (including all libraries and SDKs) are already compatible. A later date of 1 February 2027 is given for blocking non-compliant updates. — [Android Developers Blog, July 2025](https://android-developers.googleblog.com/2025/07/transition-to-16-kb-page-sizes-android-apps-games-android-studio.html); [Android Developers: Support 16 KB page sizes](https://developer.android.com/guide/practices/page-sizes)
- Apple: 4.2 rejections typically say the app is not sufficiently different from browsing the web; Apple's wording is that web apps can be distributed from your own site and "the App Store does not accept or distribute web apps". One Capacitor developer was rejected again under 4.2 after adding Core Location and sharing. These are developer forum reports, not the guideline text. — [Apple Developer Forums 806726](https://developer.apple.com/forums/thread/806726); [Apple Developer Forums 786954](https://developer.apple.com/forums/thread/786954); [MobiLoud](https://www.mobiloud.com/blog/app-store-review-guidelines-webview-wrapper)
- iOS storage: WebKit's 7-day cap deletes a site's script-writable storage (IndexedDB, localStorage, service worker registrations) after seven days of Safari use without interaction with the site; WebKit engineer John Wilander clarified it applies to Safari, and web apps added to the Home Screen have their own day counter that only advances with use of the app. — [The Register, March 2020](https://www.theregister.com/2020/03/26/apple_relax_were_not_totally/); [WebKit bug 209501](https://bugs.webkit.org/show_bug.cgi?id=209501)
- WebKit's storage policy update says a Home Screen web app has the same origin and overall quota as in the browser, and that persistent-storage requests are granted on heuristics such as whether the site is opened as a Home Screen web app. — [WebKit: Updates to Storage Policy](https://webkit.org/?p=14403)

### Inferences
- A Capacitor app with no native plugins ships only Java/Kotlin plus web assets, so the 16 KB rule should not affect it. Verify with Android Studio's APK Analyzer (no `.so` files) before relying on this. Engines (Unity, Godot) ship native libraries and must comply, and a Unity forum thread above shows that causing a rejection.
- (repo) The project is on Capacitor ^6.1.0. If Capacitor 6 targets API 34 (see next section; unconfirmed), it cannot pass the API 36 requirement that took effect 31 August 2026, so a Play Store release requires a Capacitor upgrade first. Sideloaded debug APKs are unaffected.
- The 12-tester closed test applies whichever engine is used, so it is not an argument for or against a port.
- For iPhone, the owner should tell players to add the PWA to the Home Screen: that both gives fullscreen and avoids the Safari 7-day eviction. An in-game export/import of the save file is cheap insurance.
- On Apple, a game is arguably not "a website in a wrapper", but I found no evidence either way for games specifically.

### Gaps
- Apple's current guideline 4.2 text was not retrieved; only forum quotations.
- No sources found on iOS PWA audio or fullscreen limits, or on Google's "minimum functionality"/webview policy wording.
- No evidence on how App Review treats WebView-based games in 2026.

## Capacitor status in 2026 and alternatives

### Takeaway
Capacitor 8 is the current major (docs and plugin guides exist for it); the project is two majors behind on Capacitor 6 with Java 17, and catching up is a small CI and config change, not a rewrite.

### Cited Findings
- Capacitor 8 requires Android Studio Otter 2025.2.1 or newer. — [Capacitor docs: environment setup](https://capacitorjs.com/docs/next/getting-started/environment-setup)
- For Capacitor 8 plugins, Java 21 is recommended for AGP 8.13.0 and SDK 36; Java 17+ is supported. — [Capacitor docs: updating plugins to 8.0](https://capacitorjs.com/docs/updating/plugins/8-0)
- Third-party (Capgo) migration table, Capacitor 7 to 8: minSdk 23 to 24, compileSdk/targetSdk 35 to 36, AGP 8.7.2 to 8.13.0, Gradle wrapper 8.11.1 to 8.14.3, JDK 21; toolchain Node 22+, Xcode 26+; a common failure is `invalid source release: 21` when CI runs JDK 17; Capacitor 8 removed `adjustMarginsForEdgeToEdge`, so insets are handled through the System Bars plugin and CSS. Not official; verify against capacitorjs.com. — [Capgo: upgrade to Capacitor 8](https://capgo.app/blog/upgrade-capacitor-app-to-capacitor-8/); [Capgo: troubleshooting Android build errors](https://capgo.app/blog/troubleshooting-capacitor-android-build-errors/)
- Capacitor publishes a support policy per major version. — [Capacitor support policy](https://capacitorjs.com/docs/v8/main/reference/support-policy)
- (repo) `package.json` pins `@capacitor/core`, `@capacitor/android` and `@capacitor/cli` at ^6.1.0; the Android workflow uses Node 20 and Temurin Java 17, runs `npx cap add android` fresh each build, and produces only a debug APK signed with a fresh key each run (so an update cannot install over the previous build).

### Inferences
- Upgrade work for this repo: bump the three Capacitor packages to 8, set Node 22 and Java 21 in the workflow, handle edge-to-edge insets in CSS (`env(safe-area-inset-*)`), and add a fixed signing key. Because the `android/` folder is regenerated on every CI run, there is no hand-edited native project to migrate, which makes this unusually easy.
- minSdk 24 (Android 7.0) is a negligible audience loss.

### Gaps
- capacitorjs.com was blocked, so the official 8.0 upgrade page and the support-policy dates (whether Capacitor 6 is still supported) were not read. The targetSdk of Capacitor 6 (believed to be 34) is unconfirmed.
- No sources gathered on Tauri mobile, Trusted Web Activity/Bubblewrap, or Cordova's current status.

## Cost of a rewrite, and how well AI agents work per stack

### Takeaway
No published cost figure for a comparable JS-to-engine port was found; the available evidence (Vampire Survivors' year-long funded port, Spolsky's argument, GameDevBench's roughly 50% agent success rate on Godot tasks) all points to a rewrite being expensive and risky for this owner, with no measured benefit yet identified.

### Cited Findings
- Joel Spolsky's "Things You Should Never Do, Part I" (6 April 2000) calls rewriting from scratch "the single worst strategic mistake that any software company can make", on the grounds that discarding code discards the knowledge and bug fixes embedded in it. — [Joel on Software](https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/)
- Critics note the essay rests on Netscape's situation and states no exceptions, and that the workable alternative is replacing individual parts of a system incrementally. — [Slashdot: Lessons from six software rewrite stories](https://news.slashdot.org/story/19/02/22/1815252/lessons-from-six-software-rewrite-stories); [Revisiting Spolsky](https://natashajaffe.substack.com/p/revisiting-spolskys-things-you-should?r=3v8ptd)
- Vampire Survivors' port took close to a year from announcement to PC release with a funded team aiming for one-to-one parity. — [PC Gamer](https://www.pcgamer.com/vampire-survivors-set-for-hefty-fps-boost-as-its-new-engine-finally-gets-a-release-date-its-like-a-completely-different-game); [Barclays Games](https://games.barclays/resource-hub/games/industry-insights/how-vampire-survivors-became-a-hit-when-creator-poncle-was-ready-to-give-up)
- Agents on Godot tasks: best result 53.8% of 333 tasks; 51.4% average on gameplay tasks versus 33.0% on 2D graphics tasks; image/video feedback helps. — [GameDevBench](https://arxiv.org/abs/2602.11103)
- A small third-party Godot 4 benchmark reported three of four models passing all 15 tasks and the fourth passing 11, rising to 14 after seeing Godot's error output. The search tool flagged the page's model names and date as unverifiable. — [DEV: The best LLM for Godot](https://dev.to/orellanaed/the-best-llm-for-godot-37fo)
- (repo) The codebase's design knowledge is embedded in tuned constants and load-order-dependent function reassignment across 17 global scripts (for example the hero damage cap, era scaling, training costing 5 days because 2 days made stats grow about 4x too fast, and battle pacing retuned from 15 seconds to 40–90). There are no automated tests; verification so far is headless Playwright play-throughs and a 1,200-day simulation.

### Inferences
- The balance values and edge cases recorded in `HANDOFF.md` are exactly the "embedded knowledge" Spolsky's argument is about. A port would have to carry them across in a different language with no test suite to prove equivalence, and with an owner who cannot read either codebase to check.
- The agent can currently run the real game in headless Chromium and observe it. In Unity it could not run the game at all without a licence; in Godot it could run headless but with weaker visual checking. The web stack gives this particular agent its best feedback loop.
- If a port were ever chosen, the order should be: tests first, then separate pure game logic from rendering, then port. That preparatory work is also the best improvement to the current stack, so it is no-regret.

### Gaps
- No benchmark comparing AI coding accuracy across JavaScript, C#/Unity and GDScript was found. Claims that agents are "better at JS" rest on general training-data arguments, not on a measured comparison located in this session.
- No Stack Overflow or JetBrains survey figures were retrieved.
- No published postmortem of a solo JS-to-Godot or JS-to-Unity port with time/cost numbers was found.

## Middle paths: improving the web stack incrementally, and what would justify a switch

### Takeaway
The evidence supports staying on web tech and spending effort on device testing, a Capacitor upgrade, tests and modest tooling; an engine switch becomes justified only by specific, observable triggers, none of which is present today.

### Cited Findings
- Instancing reduces draw calls but only helps when the app is CPU-bound on draw calls; each visible non-instanced mesh costs one draw call. — [three.js forum: InstancedMesh draw-call advantage](https://discourse.threejs.org/t/the-drawcall-once-advantage-of-instancedmesh-does-not-seem-to-be-reflected/18278); [three.js forum: cutting draw calls with InstancedMesh](https://discourse.threejs.org/t/cutting-webgl-draw-calls-with-instancedmesh-and-explicit-geometry-disposal/97954)
- A October 2026 three.js benchmark used three.js 0.186.1, indicating the library's current release line. — [three.js forum: plant instancing benchmark](https://discourse.threejs.org/t/three-js-plant-instancing-benchmark-240-desktop-samples-csv-json-and-a-standalone-harness/95719)
- Vampire Survivors' stated reasons for switching were hardware compatibility/performance and console ports. — [NME](https://www.nme.com/features/vampire-survivors-creator-luca-galante-talks-quitting-his-job-to-fulfil-his-promise-3153107)
- (repo) The battle field already uses instanced soldiers; `www/three.min.js` is a 608 KB vendored file (version strings "r123" and "r144" appear in the tree; the exact bundled revision was not determined). Playwright-based headless testing has already been done informally.

### Inferences
Recommended decision framework for the report (reasoned from the findings above; not itself sourced):

- **Do now, whatever the eventual engine decision:**
  1. Get the APK onto one or two real Android phones (one mid/low-end) and measure battle frame rate. This is the single most valuable missing fact.
  2. Upgrade Capacitor 6 to 8 (Node 22, Java 21, API 36, edge-to-edge insets) and add a fixed signing key so updates install over each other.
  3. Turn the existing Playwright runs into a committed smoke-test suite run in CI, plus a seeded long-simulation test, so balance and regressions are protected.
  4. Save on every significant action and on page hide; add save export/import (protects against WebView process death and iOS storage eviction).
- **Optional tooling, in rising order of disruption:** `// @ts-check` with JSDoc types on the existing files (no build step, catches agent mistakes); update three.js; then ES modules with a Vite build; TypeScript last, if at all. The load-order-dependent function reassignment across files is the main obstacle to modules and should be untangled gradually behind tests.
- **PixiJS for the campaign map:** only if profiling on a phone shows the 2D canvas map is the bottleneck.
- **Triggers that would justify an engine port:** a console or Steam-first release becomes a real goal; battles need skeletal-animated 3D characters, physics, or thousands of individually simulated units that measured WebView performance cannot deliver after optimisation; a real-time 3D open world replaces the 2D map; or measured on-device performance stays unacceptable after instancing, level-of-detail and resolution scaling.
- **Things that do not justify a port:** wanting the game to "look professional" (that is art direction, fonts, animation and UI polish, all achievable in HTML/CSS/three.js); build size (the web build is far smaller); store acceptance on Android; a general feeling that real games use Unity.
- **If a port ever happens:** Godot, not Unity, for this workflow (no licence activation, text files, headless export). Unity would only be reasonable if the owner gained access to a desktop to run the editor and Hub.
- **Fair case for the other side:** an engine brings particle systems, animation tooling, shaders, audio mixing and asset pipelines out of the box, and a future with a human developer or a console port would favour it. Web tech's weak points for this game are device/WebView variability, audio, and the lack of a native feel for gestures; these are manageable but real.

### Gaps
- No on-device performance numbers exist for this game, so the central question ("is web tech fast enough for these battles?") is still open and can only be answered by testing, not research.
- No sourced comparison of incremental-modernisation costs (modules/Vite/TypeScript) was gathered; the ordering above is engineering judgement.
- The hybrid option (native shell with an engine view for battles and a WebView for menus) was not researched.
