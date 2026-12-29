# R15 WebView performance

Research for the director. Date of research: 2026-12-29. Target: low-end Android phones, plain JavaScript + DOM + canvas 2D + three.js inside a Capacitor WebView, offline.

## How to read this file

- **[read]** means I read the source text itself in this session. For developer.android.com I fetched the live pages. For web.dev, developer.chrome.com, MDN, Capacitor, PixiJS and three.js the live sites were blocked, so I read the same articles from their official source repositories on GitHub (GoogleChrome/web.dev, GoogleChrome/developer.chrome.com, mdn/content, ionic-team/capacitor-docs, pixijs/pixijs.com, mrdoob/three.js). The web.dev and developer.chrome.com repositories are archived, so those articles are as they stood around 2023; MDN, Capacitor and three.js are current.
- **[summary]** means I only saw a search engine's summary.
- **Blocked hosts:** web.dev, developer.chrome.com, developer.mozilla.org, capacitorjs.com, construct.net, discourse.threejs.org, issues.chromium.org, stackoverflow.com, dev.to and all blog hosts. Field reports from people who shipped HTML5 games are therefore all [summary].
- Several articles are old (2011 to 2016). I give dates. The principles hold; specific speed claims from before about 2016 should not be trusted for a current WebView.

## (a) Findings

### 1. What the WebView is, and what can kill it

1. The WebView's renderer runs as its own process, and it "can go away, either because the system stops the renderer to reclaim necessary memory or because the renderer process crashes." Apps handle this in `onRenderProcessGone()` (Android 8.0, API 26 and up). The dead WebView "can't be reused": remove it, destroy it, create a new one, and return true. "If the method returns false, the app crashes if the renderer process crashed, or the system stops the app if the system stopped the renderer process." It can be tested with `loadUrl("chrome://crash")`. (developer.android.com, "Manage WebView objects") [read]
2. By default the renderer has the same priority as the app's main process (`RENDERER_PRIORITY_IMPORTANT`) whether or not the WebView is visible. (same page) [read]
3. Capacitor's own client is reported to return false from `onRenderProcessGone` unless a `WebViewListener` handles it, so a renderer kill takes the whole app down or leaves a white screen. Reported fix: register a listener, return true, detach the WebView, recreate the activity, and stop retrying after two deaths in a minute. Kills are reported mostly while the app is in the background. (several GitHub issues and a DEV post) [summary]
4. Android frees memory in stages: compress into zRAM, call `onTrimMemory()` on apps, then the low-memory killer ends processes by score. "Background apps are first to be killed." (developer.android.com, "Memory allocation among processes") [read]
5. Web pages on mobile cannot rely on exit events. "The transition to hidden is also often the last state change that's reliably observable by developers (this is especially true on mobile...)", and "you should treat the hidden state as the likely end to the user's session." Using `unload` to save is "extremely unreliable, especially on mobile". (Philip Walton, "Page Lifecycle API", developer.chrome.com, 2018, updated 2023) [read]
6. In Capacitor, `App.addListener('pause')` fires on the Activity's `onPause`, and `appStateChange` fires on `onResume` and `onStop`. (Capacitor App plugin docs) [read] Android's own guidance: "onPause execution is very brief and does not necessarily offer enough time to perform save operations", so heavy work belongs in `onStop`. (developer.android.com, activity lifecycle) [read]
7. Capacitor's `android.minWebViewVersion` defaults to 60; below it an error is logged and `server.errorPath` can show a custom page. (Capacitor config reference) [read]
8. System WebView versus Chrome: a 2016 Construct test found the system WebView performed about the same as Chrome on most Android devices, with one device-specific exception (38 fps against 60). Older and forum reports describe large gaps (5 fps in a Cordova WebView against 60 in Chrome), mostly for DOM animation. (Construct blog 2016; Capacitor discussion #3899; Framework7 forum) [summary]

### 2. Frame budget and pacing

9. At 60 Hz a frame is 16.66 ms, but the browser has its own work, so "all of your work needs to be completed inside 10ms." (Paul Lewis, "Rendering performance", web.dev, 2015) [read]
10. Android's numbers match: under 16 ms for 60 fps, 11 ms for 90 fps, 8 ms for 120 fps. A frozen frame is one over 700 ms. (developer.android.com, "Slow rendering") [read]
11. Use `requestAnimationFrame` for every visual change, never `setTimeout` or `setInterval`. Keep JavaScript in an animation to "the region of 3-4ms". (Paul Lewis, "Optimize JavaScript execution", web.dev) [read]
12. `requestAnimationFrame` follows the display's refresh rate (60 Hz most common; 75, 120, 144 also used). Movement must be scaled by the timestamp, "otherwise, the animation will run faster on high refresh-rate screens." Callbacks pause when the page is in the background. (MDN, requestAnimationFrame) [read]
13. Background timers are throttled, and tabs playing audio are treated as foreground and not throttled. (MDN, Page Visibility API) [read]
14. The pixel pipeline is JavaScript, style, layout, paint, composite. Changing a layout property runs all of it; changing only `transform` or `opacity` on its own layer skips layout and paint. (web.dev "Rendering performance"; MDN "Animation performance and frame rate") [read]
15. Whether a WebView on a 90 or 120 Hz phone runs rAF at the display rate or at 60 is not settled by anything I could read. Field reports describe both. Battery saver capping rAF at 30 fps was not confirmed by any source. [summary]

### 3. DOM cost: layout thrash and innerHTML redraws

16. Reading a layout value (such as `offsetHeight`) after writing a style forces the browser to lay out immediately ("forced synchronous layout"). Doing it in a loop is layout thrashing. Fix: batch all reads first, then all writes. Layout cost grows with DOM size. (web.dev, "Avoid large, complex layouts and layout thrashing", 2015) [read]
17. Input handlers run just before rAF callbacks. "Do not make style changes in input handlers." Store the event values and apply them in the next rAF. (web.dev, "Debounce your input handlers") [read]
18. Lighthouse warns at 800 DOM nodes and calls a page's DOM excessive at 1,400. Larger DOMs cost more to render and to update. (web.dev, "How large DOM sizes affect interactivity", 2023) [read]
19. RAIL: handle an input within 50 ms so the user sees a response within 100 ms; produce a frame in 10 ms during animation. (web.dev, RAIL, updated 2023) [read]
20. I found no primary source that measures full `innerHTML` replacement against targeted updates. The cost follows from findings 16 and 18 (it destroys and re-creates nodes, re-parses, re-styles and re-lays out the whole subtree, and creates garbage), but that is my reasoning, not a cited measurement. [no source]

### 4. Canvas 2D, WebGL, or DOM for many sprites

21. Canvas 2D advice that still holds (MDN "Optimizing canvas", current): pre-render repeated shapes to an offscreen canvas and draw them with one `drawImage`; convert finished pre-renders to `ImageBitmap`; round coordinates to integers to avoid sub-pixel work; "Don't scale images in drawImage", cache the sizes you need; split the scene into layered canvases (static background, action, UI); put a large static background in CSS under the canvas; pass `alpha: false` if the canvas is opaque; avoid `shadowBlur`; "avoid text rendering whenever possible"; batch calls and avoid needless state changes. [read]
22. The same list in the 2011 web.dev article adds: render only what changed, and redraw slow-moving layers every Nth frame. Its section "Most mobile canvas implementations are slow" is struck through as out of date. (Boris Smus, "Improving HTML5 Canvas performance", 2011) [read]
23. A canvas should be sized by `devicePixelRatio` and scaled back with CSS to avoid blur. (Paul Lewis, "High DPI Canvas", 2012; MDN) [read] A filled canvas costs about width x height x 4 bytes; Chromium caps canvas area at 268,435,456 pixels (16,384 squared), with lower caps reported on old Android versions. (DEV post and the canvas-size package) [summary]
24. `ctx.filter` and `getImageData` readbacks are very slow in Android WebView. One developer measured six `drawImage` calls costing 9 to 15 times more through a filter; removing filters took their game from 8 to 29 fps. (Indie Core Dev blog) [summary]
25. WebGL sprite renderers get their speed from batching. PixiJS: "Use Spritesheets where possible to minimize total textures"; sprites batch with up to 16 textures per batch depending on hardware; alternating object types or blend modes breaks batches (sprite/graphic/sprite/graphic is slower than sprite/sprite/graphic/graphic); on older phones turn off `antialias` and context alpha and use half-resolution textures; changing text each frame is expensive because it is drawn to a canvas and uploaded to the GPU; filters and masks are expensive. (PixiJS performance tips, v7 docs) [read]
26. WebGL on phones (MDN "WebGL best practices"): batch draw calls; consider rendering to a smaller back buffer; budget video memory conservatively; delete objects eagerly; handle `webglcontextlost`, which "can be emitted when the GPU runs out of memory"; `getError` and `getParameter` stall the thread, so keep them out of production; compressed textures save GPU memory, "which is precious on mobile"; request a stencil buffer only if needed. [read]
27. three.js: on a 3x phone, matching device pixels means 9 times the pixels of a 1x screen. Rendering continuously when nothing moves "is a waste of the devices power" and battery; render on demand. Textures and geometry must be freed with `dispose()`. (three.js manual: responsive, rendering on demand, cleanup) [read] Community practice is `setPixelRatio(Math.min(devicePixelRatio, 2))`, some use 1.5 on phones, and some lower it when measured fps drops. (three.js forum) [summary]
28. `OffscreenCanvas` lets a worker draw so that a busy main thread does not stall the animation, and the reverse. (developer.chrome.com, "OffscreenCanvas", 2018) [read]
29. The `desynchronized: true` context hint bypasses the normal compositing path to cut input-to-pixel latency; it was built for stylus drawing, where delays over 50 ms hurt hand-eye coordination. Caveats: a translucent desynchronized canvas "must not have any other DOM elements above it", and WebGL needs care to avoid flicker. (developer.chrome.com, 2019) [read]

### 5. Garbage collection

30. A GC pause "can occur at any time during code execution, which will block code execution until it's completed", for an unknown duration. The cure is reducing "memory churn": stop creating and dropping objects per frame. Pool objects of each high-churn type and pre-fill pools at startup; a healthy memory graph has no sawtooth. Pools have costs: memory stays allocated and objects must be reset. (Colt McAnlis, "Static Memory Javascript with Object Pools", web.dev, 2013) [read]
31. Ashley Gullen (Construct): aim for zero allocation per frame; "many innocent looking statements create garbage"; recycle objects created at startup. A Construct-era example: a physics library creating hundreds of vector objects every frame. (via Creative Bloq) [summary]
32. Android's own memory page gives the same warning for native code: allocating in the inner loop of an animation pollutes the heap and causes pauses that break the 16 ms frame. (developer.android.com, "Overview of memory management") [read]

### 6. Touch input

33. Touch listeners that might call `preventDefault()` force the browser to wait before scrolling. Since Chrome 56, `touchstart` and `touchmove` listeners on `window`, `document`, `documentElement` and `body` are passive by default; to call `preventDefault()` there you must pass `{passive: false}` explicitly. (developer.chrome.com 2016 and 2017; MDN addEventListener) [read]
34. `touch-action: manipulation` allows pan and pinch but disables double-tap zoom, which "removes the need for browsers to delay the generation of click events when the user taps the screen." `touch-action: none` hands all gestures to the page. Without it, a pointer-events page gets `pointercancel` when the browser takes over a gesture. (MDN, touch-action) [read]
35. Pointer events give one model for touch, pen and mouse, with `setPointerCapture` to keep receiving a drag. (developer.chrome.com, "Pointing the way forward", 2016) [read]
36. Since Chrome 60 continuous events (`touchmove`, `pointermove`) are delivered once per frame, just before rAF. Touch screens sample at 60 to 120 Hz. `getCoalescedEvents()` returns the intermediate points. Chrome measured 35% fewer hit tests with this. (developer.chrome.com, "Aligned input events", 2017) [read]

### 7. Images

37. `createImageBitmap()` on a fetched `Blob` reads and decodes the image "without blocking the main thread", and works in workers. Create bitmaps before the animation starts. Call `ImageBitmap.close()` to free memory immediately. (MDN, Optimizing canvas) [read]
38. `img.decode()` returns a promise that resolves once the image is decoded and can be shown without a decode hitch. (MDN) [read]

### 8. Audio

39. An `AudioContext` created outside a user gesture starts `suspended`; call `resume()` from a tap or click. Policy since Chrome 71. (developer.chrome.com, 2018; MDN "Web Audio API best practices") [read]
40. MDN calls mobile "by far the most difficult" platform for web game audio. Use Web Audio buffers for short sounds and a media element for long music; prime audio on a Start button; audio sprites cut the number of files. (MDN, "Audio for Web games") [read]
41. Android output latency varies by device. A Chromium bug reports `baseLatency` stuck at 87 ms whatever hint was given, and one Samsung phone measured about 300 ms tap-to-sound in Chrome against 70 ms native. `outputLatency` is missing on some devices. Bluetooth adds 120 to 260 ms or more. (Chromium issue 40103372; DEV posts) [summary]

### 9. Battery and heat

42. "Devices can only maintain a high level of performance for a limited amount of time before being thermally throttled." Android's Thermal API (API 30 and up) reports headroom from 0.0 (no throttling) to 1.0 (severe); games are told to lower workload before throttling starts. It is a native API; a WebView game would need a small plugin to read it. (developer.android.com, ADPF Thermal API) [read]
43. Not rendering when nothing changes is the main battery saving available to web content. (three.js manual) [read]

### 10. Saving

44. `localStorage` is "synchronous and will block the main thread", holds strings only, and "is limited to about 5MB". web.dev says it "should be avoided". (Pete LePage, "Storage for the web", 2020, updated 2022) [read] MDN: 5 MiB of local storage per origin, stored as UTF-16, and a `QuotaExceededError` is thrown at the limit. [read] UTF-16 means two bytes per character, so the practical limit is about 2.5 million characters of JSON; that arithmetic is mine.
45. Capacitor's own guide: local storage "must be considered transient, meaning your app needs to expect that the data will be lost eventually. This is because the OS will reclaim local storage from Web Views if a device is running low on space." For IndexedDB on Android, the persisted storage API can mark data persistent. (Capacitor docs, "Data Storage in Capacitor") [read] The Preferences plugin doc repeats it: "Mobile OSs may periodically clear data set in window.localStorage, so this API should be used instead." Preferences uses Android `SharedPreferences` and is meant for small data; for more, SQLite. (Capacitor Preferences API) [read]
46. IndexedDB is asynchronous. Chromium lets one origin use up to 60% of disk. (web.dev; MDN "Storage quotas and eviction criteria") [read] But a large object written as one record is structured-cloned on the main thread and blocks it; split state into smaller records. Writes can fail and must be handled. (Philip Walton, "Best Practices for Persisting Application State with IndexedDB", 2017) [read]
47. `navigator.storage.persist()` asks for storage that is not evicted. Chromium grants or denies silently using engagement heuristics. Chrome's research is that data "is very rarely cleared automatically". (web.dev "Persistent storage", 2020; MDN) [read] A community report says `persist()` often does nothing inside a WebView. [summary]
48. Reported real causes of "save lost after update" in Capacitor apps: the WebView's storage belongs to the origin, and changing `server.hostname` or `androidScheme` changes the origin and points the app at empty storage. Capacitor's config notes the default scheme is `https` and warns that non-http schemes broke routing from WebView 117. (Ionic forum, GitHub issues [summary]; Capacitor config reference [read])

## (b) Disagreements among sources

- **Is localStorage safe for saves.** Capacitor's docs say treat it as transient. web.dev says avoid it for performance. Chrome's research and MDN say browsers very rarely evict data from a site the user visits. For a game whose only copy of a life is in that store, the Capacitor position is the safe one to follow.
- **Does `persist()` help in a WebView.** Capacitor's guide says it is available on Android; a community report says it is often a no-op in WebView. Unresolved; test on a device.
- **System WebView versus Chrome speed.** The one measured comparison (Construct, 2016) says about equal; forum reports say much slower. The reports are older or about DOM animation. Unresolved without a device test.
- **`alpha: false`.** MDN's canvas 2D guide says turn alpha off for speed. MDN's WebGL guide has a section titled "Avoid alpha:false, which can be expensive". PixiJS says turning context alpha off helps on old phones. They refer to different contexts and platforms: follow the 2D advice for 2D canvases and measure for WebGL.
- **Pixel ratio cap.** three.js's manual warns against `setPixelRatio` in favour of sizing the buffer yourself; the community almost universally uses `setPixelRatio(Math.min(dpr, 2))`. The cap matters; the method is a style choice.
- **Object pools.** web.dev recommends them for games and in the same article says they are "far from a silver bullet". Measure allocation first.
- **Old canvas benchmarks.** The 2011 web.dev article's speed comparisons predate GPU-accelerated canvas on phones and its mobile section is struck out. Use its techniques, not its numbers.

## (c) Sources

Read directly:

1. "Manage WebView objects." Android Developers. https://developer.android.com/develop/ui/views/layout/webapps/managing-webview (fetched 2026-12-29)
2. "Memory allocation among processes." Android Developers. https://developer.android.com/topic/performance/memory-management
3. "Overview of memory management." Android Developers. https://developer.android.com/topic/performance/memory-overview
4. "The activity lifecycle." Android Developers. https://developer.android.com/guide/components/activities/activity-lifecycle
5. "Slow rendering." Android Developers. https://developer.android.com/topic/performance/vitals/render
6. "Thermal API" (ADPF). Android Developers. https://developer.android.com/games/optimize/adpf/thermal
7. Paul Lewis. "Rendering performance." web.dev, 2015, updated 2018. https://web.dev/articles/rendering-performance
8. Paul Lewis. "Avoid large, complex layouts and layout thrashing." web.dev, 2015. https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing
9. Paul Lewis. "Optimize JavaScript execution." web.dev, 2015. https://web.dev/articles/optimize-javascript-execution
10. Paul Lewis. "Debounce your input handlers." web.dev, 2015. https://web.dev/articles/debounce-your-input-handlers
11. Jeremy Wagner. "How large DOM sizes affect interactivity." web.dev, May 2023. https://web.dev/articles/dom-size-and-interactivity
12. "Measure performance with the RAIL model." web.dev, updated January 2023. https://web.dev/articles/rail
13. Boris Smus. "Improving HTML5 Canvas performance." web.dev (HTML5 Rocks), August 2011. https://web.dev/articles/canvas-performance
14. Paul Lewis. "High DPI Canvas." web.dev, August 2012. https://web.dev/articles/canvas-hidipi
15. Colt McAnlis. "Static Memory Javascript with Object Pools." web.dev, June 2013. https://web.dev/articles/speed-static-mem-pools
16. Pete LePage. "Storage for the web." web.dev, April 2020, updated March 2022. https://web.dev/articles/storage-for-the-web
17. Pete LePage. "Persistent storage." web.dev, May 2020. https://web.dev/articles/persistent-storage
18. Philip Walton. "Best Practices for Persisting Application State with IndexedDB." web.dev, June 2017. https://web.dev/articles/indexeddb-best-practices
19. Philip Walton. "Page Lifecycle API." developer.chrome.com, July 2018, updated July 2023. https://developer.chrome.com/docs/web-platform/page-lifecycle-api
20. Kayce Basques. "Improving scroll performance with passive event listeners." developer.chrome.com, June 2016. https://developer.chrome.com/blog/passive-event-listeners
21. "Making touch scrolling fast by default." developer.chrome.com, January 2017. https://developer.chrome.com/blog/scrolling-intervention
22. Dave Tapuska. "Aligned input events." developer.chrome.com, June 2017. https://developer.chrome.com/blog/aligning-input-events
23. "Pointing the way forward" (pointer events). developer.chrome.com, October 2016. https://developer.chrome.com/blog/pointer-events
24. Joe Medley. "Low-latency rendering with the desynchronized hint." developer.chrome.com, May 2019. https://developer.chrome.com/blog/desynchronized
25. "OffscreenCanvas: speed up your canvas operations with a web worker." developer.chrome.com, August 2018. https://developer.chrome.com/blog/offscreen-canvas
26. "Web Audio, Autoplay Policy and Games." developer.chrome.com, November 2018. https://developer.chrome.com/blog/web-audio-autoplay
27. MDN: "Optimizing canvas", https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas ; "WebGL best practices", https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices ; "touch-action", https://developer.mozilla.org/en-US/docs/Web/CSS/touch-action ; "addEventListener", https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener ; "requestAnimationFrame", https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame ; "Page Visibility API", https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API ; "Animation performance and frame rate", https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate ; "Storage quotas and eviction criteria", https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria ; "Window: localStorage", https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage ; "Web Audio API best practices", https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices ; "Audio for Web games", https://developer.mozilla.org/en-US/docs/Games/Techniques/Audio_for_Web_Games ; "HTMLImageElement: decode()", https://developer.mozilla.org/en-US/docs/Web/API/HTMLImageElement/decode (all current as of the repository on 2026-12-29)
28. Capacitor docs: "Data Storage in Capacitor", https://capacitorjs.com/docs/guides/storage ; Preferences API, https://capacitorjs.com/docs/apis/preferences ; App API, https://capacitorjs.com/docs/apis/app ; "Capacitor Configuration", https://capacitorjs.com/docs/config ; "Games", https://capacitorjs.com/docs/guides/games
29. PixiJS. "Performance Tips" (v7 guide). https://pixijs.com/7.x/guides/production/performance-tips
30. three.js manual: "Responsive Design", https://threejs.org/manual/#en/responsive ; "Rendering on Demand", https://threejs.org/manual/#en/rendering-on-demand ; "Cleanup", https://threejs.org/manual/#en/cleanup

Search summary only:

31. Ashley Gullen. "The Great HTML5 Gaming Performance Test: 2016 edition." Construct blog. https://www.construct.net/en/blogs/construct-official-blog-1/great-html5-gaming-856
32. Ashley Gullen. "Make your JavaScript apps smoother" (low-garbage JavaScript). Creative Bloq. https://www.creativebloq.com/javascript/make-your-javascript-apps-smoother-12125879
33. "Canvas ctx.filter is slow in Android WebView." Indie Core Dev. https://www.indiecore.net/blog/canvas-ctx-filter-slow-android-webview/
34. "Android performance issue." Capacitor discussion #3899. https://github.com/ionic-team/capacitor/discussions/3899
35. "Why Android kills your Capacitor app while the camera is open (and how to stop it)." DEV. https://dev.to/gabrielvieira/why-android-kills-your-capacitor-app-while-the-camera-is-open-and-how-to-stop-it-2h4e ; related GitHub issues on `onRenderProcessGone` in Capacitor apps.
36. "On app reboot localStorage is lost." Capacitor issue #636. https://github.com/ionic-team/capacitor/issues/636 ; "Cordova > Capacitor localStorage missing?", Ionic forum, https://forum.ionicframework.com/t/cordova-capacitor-localstorage-missing/187519
37. "WebAudio high latency on Android." Chromium issue 40103372. https://issues.chromium.org/issues/40103372
38. three.js forum threads on pixel ratio for phones. https://discourse.threejs.org/t/what-are-your-best-practices-for-keeping-three-js-scenes-performant-on-mobile-devices/95775
39. "Moving canvas work into a Worker won't raise its size limit." DEV. https://dev.to/pm_cheng_3f36acecfb9c59f5/moving-canvas-work-into-a-worker-wont-raise-its-size-limit-45l5

## (d) Confidence

| Finding | Confidence | Why |
|---|---|---|
| Save on `visibilitychange` to hidden; exit events are unreliable | High | Read in Chrome and Android docs |
| localStorage is a 5 MiB, synchronous, evictable store and the wrong home for the only copy of a save | High | Read in web.dev, MDN and two Capacitor pages |
| The renderer process can be killed and Capacitor needs explicit handling | High for the Android behaviour, medium for the Capacitor default | Android doc read; Capacitor default is from issue reports |
| About 10 ms of work per frame at 60 Hz, 3 to 4 ms of script during animation | High | Read; old but still the standard guidance |
| Batch DOM reads before writes; no style changes in input handlers | High | Read |
| Per-frame allocation causes visible pauses; pool hot objects | High in principle, unmeasured for this game | Read |
| Cap device pixel ratio; render on demand | High | Read (three.js manual), plus wide community practice |
| WebGL batching beats canvas 2D for many sprites | Medium | PixiJS and MDN read; no current head-to-head benchmark found |
| Touch: passive defaults, `touch-action`, pointer events | High | Read |
| Android audio latency is device dependent and can be large | Medium | Bug reports only |
| WebView rAF rate on 90 and 120 Hz phones, and battery saver behaviour | Low | No authoritative source |
| WebView speed relative to Chrome | Low | One 2016 test and anecdotes |

## (e) Implications for this game

Checked against the code on 2026-12-29 (`www/core.js`, `www/battle.js`, `www/battle3d.js`, `www/surv.js`, `capacitor.config.json`). HANDOFF.md states the game has not been tested on a real phone; every item below should be confirmed on a low-end device with Chrome remote debugging.

**Saving (highest risk found)**

1. `core.js` writes the entire state as one JSON string to `localStorage`, and when that throws it trims `S.log` to 120 entries and retries. That retry is the game already meeting the 5 MiB limit (about 2.5 million characters). With about 100 characters, a growing log, and several save slots sharing the same 5 MiB, this will get worse as lives get longer. Capacitor's own docs say this store can be cleared by the OS.
2. Move saves out of WebView storage. Options in order of effort: (a) `@capacitor/filesystem` writing one JSON file per slot in the app's data directory; (b) `@capacitor/preferences` for the small META record plus Filesystem for slots; (c) SQLite if the event log is to become queryable for R13's sifting. Keep `localStorage` only as a fallback for running in a desktop browser.
3. Write safely: write to a temporary name, then rename over the old file, and keep the previous save as a backup. Verify by reading the file back on next launch and falling back to the backup if it does not parse.
4. Do not change `server.hostname` or `androidScheme` in `capacitor.config.json` once players have saves. They are unset now (defaults), which is correct. Changing them later silently orphans every save.
5. Keep saving on `visibilitychange` to hidden (HANDOFF says it does). Add Capacitor's `App` `pause` listener as a second trigger. Because `onPause` is brief and a native file write is asynchronous, also save at natural points (end of battle, entering or leaving a town, season change) so the hidden-time save is only a top-up.
6. Serializing the whole world with `JSON.stringify` is a main-thread stall that grows with the save. Measure it on a phone. If it passes about 50 ms, save changed parts or cap what is kept in the live log.

**Process death**

7. Handle `onRenderProcessGone` in the Android project (a few lines of native code or a small plugin): recreate the activity and reload from the last save. Without it, a renderer kill while the player is in another app is reported to produce a crash or white screen. Test with `chrome://crash`.
8. On launch always restore to exactly where the player was. Android will kill the app in the background on low-end phones as a matter of routine.

**Rendering**

9. The 2D canvases already cap device pixel ratio at 2, and `battle3d.js` lowers its pixel ratio in steps of 0.25 when the average frame passes 25 ms. Keep both. Consider starting 3D at 1.5 on phones and stepping up only if frames are fast, and never stepping down to below 1.
10. `battle3d.js` creates the renderer with `antialias: true` and `powerPreference: 'high-performance'`. On a low-end phone at pixel ratio 2, antialiasing is rarely worth its cost. Make it a setting or turn it off when the first seconds average over 20 ms. Consider the default power preference to reduce heat.
11. Render on demand outside real-time modes. The map, town menus and turn battle between actions do not need a 60 fps loop. Request a frame only when something changed. This is the largest battery and heat saving available, and heat is what makes a phone throttle 10 minutes into a 15-minute gate.
12. The gate dungeon (D-04) is the heaviest mode: many enemies, 15 minutes, on canvas 2D. Apply the canvas list: sprites pre-rendered to atlases at final size (no scaling in `drawImage`), integer coordinates, no `shadowBlur`, no `ctx.filter`, no per-frame text (pre-render damage numbers or cache them), static floor on its own canvas or in CSS, `alpha: false` on the main canvas. If it still cannot hold frame rate at a few hundred sprites on a low-end phone, the next step is a batched WebGL sprite layer; three.js is already shipped, so that can be done without a new library.
13. Pool everything the gate creates and destroys by the hundred: enemies, projectiles, particles, damage numbers. Reuse vector objects. A sawtooth memory graph in DevTools is the test.
14. Use the rAF timestamp for all movement and clamp the time step, so the game runs at the same speed on 60, 90 and 120 Hz phones and does not jump after a pause.
15. Menus built with `innerHTML` (about 20 uses) are fine for screens that change on a tap. Do not rebuild them every frame or on a timer, do not read layout (`clientWidth`, `getBoundingClientRect`) between writes, and update single values with `textContent`. Keep any one screen well under about 800 nodes: long lists (cast, inventory) should render only what is visible.
16. Animate DOM with `transform` and `opacity` only.

**Input**

17. `touch-action: none` is set on the map, walk and dungeon containers and `manipulation` on buttons, which is right. Check that no `touchstart` or `touchmove` listener sits on `document` or `window` expecting `preventDefault()` to work without `{passive: false}`.
18. Prefer pointer events with `setPointerCapture` for the virtual stick and drags; handle `pointercancel`.
19. In move handlers only store the position; apply it in the frame loop.

**Images and audio**

20. Decode art before it is needed: `createImageBitmap` on fetched blobs during a loading step, so the first appearance of a portrait or sprite sheet does not hitch. Close bitmaps for modes the player has left. With layered portraits for 100 characters, keep composed portraits in a small cache with a size limit, not all at once. Budget width x height x 4 bytes per decoded image.
21. Create one `AudioContext`, resume it on the first tap, and resume it again on return from the background. Short effects as decoded buffers, music as a media element. Do not design anything that needs tight sound-to-tap timing; Android latency can be 100 to 300 ms and worse on Bluetooth.

**Measuring**

22. Set `android.webContentsDebuggingEnabled` for debug builds and profile on the cheapest phone available through Chrome's remote DevTools. Three numbers to collect per mode: average and worst frame time, memory after 15 minutes, and save duration. Until those exist, every performance claim about this game is a guess.
23. Optionally set `android.minWebViewVersion` to the oldest WebView the game is tested on, with an error page, so very old WebViews fail with a message instead of a broken game.

## Hosts to allow for a second pass

web.dev, developer.chrome.com, developer.mozilla.org, capacitorjs.com, www.construct.net, discourse.threejs.org, issues.chromium.org, chromium.googlesource.com (WebView docs), stackoverflow.com, dev.to.
