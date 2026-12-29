# Graphics and performance: art direction for small teams, and three.js / canvas on mobile WebView (as of Dec 2026)

Research-quality note for the report writer. This session's network allowed web search and github.com, but direct page fetches failed (host not resolvable) for threejs.org, discourse.threejs.org, developer.mozilla.org, developer.chrome.com, capacitorjs.com, caniuse.com, redblobgames.com, mewo2.com, gamedeveloper.com and developer.playcanvas.com. Consequences:

- Findings marked **[fetched]** were read from the page itself (all on github.com).
- Findings marked **[snippet]** come from search-result summaries of the linked page, not a full read. They are probably right but may lack context; treat exact numbers as unverified.
- Anything I know from background but could not source this session is under "Inferences" or "Gaps", never under "Cited Findings".

One repo fact checked locally (not a web source): `www/three.min.js` is three.js **r149** (608 KB, 2023), and `www/battle3d.js` creates the renderer with `antialias:true`, `powerPreference:'high-performance'`, `setPixelRatio(dpr)` and `shadowMap.type = PCFSoftShadowMap`.

## Art direction: which styles let small teams look premium on mobile

### Takeaway
Sources agree in general terms that in minimalist/low-poly work the colour, lighting and materials carry the look more than the geometry, and that low-poly suits phones because it is cheap and legible. I could not retrieve the detailed developer postmortems, so game-by-game specifics (palette sizes, silhouette rules) are mostly unsourced here.

### Cited Findings
- Bad North's minimalist style was inspired by Revenge of the Titans, with combat inspired by Total War; small "diorama-like" environments are a recurring thread in the developer's art. [snippet] — [PocketGamer.biz interview](https://www.pocketgamer.biz/interview/68638/indie-spotlight-plausible-concept-on-bad-north/)
- Reviewers credit Bad North's minimalist art with balancing recognisability and battlefield readability; the team also treats sound as part of readability ("you should be able to close your eyes and still understand what is going on"). [snippet] — [Gaming Audio News](https://gamingaudionews.com/2018/04/26/bad-norths-developers-talk-about-inspiration-behind-audio-and-gameplay/)
- A long developer interview on Bad North's development exists (Stålberg and Meredith, "A Minimal Brand of Madness"); not read this session. — [Medium / Subpixel](https://medium.com/subpixelfilms-com/a-minimal-brand-of-madness-oskar-st%C3%A5lberg-and-richard-meredith-on-the-development-of-bad-north-514d5cf1a7a1)
- Low-poly is described as common on mobile because it runs lightly on hardware, and as suiting genres that prize clarity; in low-poly art, materials, colour and lighting often carry more visual weight than geometry; Monument Valley and Alto's Adventure are cited as pairing minimal geometry with deliberate lighting to work on small screens. [snippet; these are agency blogs, not developer sources] — [Pixune](https://pixune.com/blog/low-poly-game-art-guide/), [RocketBrush](https://rocketbrush.com/blog/low-poly-art-in-games)
- Alto's Odyssey's lead artist describes the minimalist style as leaving room for players' imagination and hinting at larger stories visually. [snippet] — [Game Developer, Road to the IGF](https://www.gamedeveloper.com/business/road-to-the-igf-team-alto-s-i-alto-s-odyssey-i-)
- Two directly relevant articles were found but could not be read: "How To Make Low Poly Look Good" and Shedworks' GDC 2022 talk write-up on refining Sable's art for readability. — [Game Developer](https://www.gamedeveloper.com/design/how-to-make-low-poly-look-good), [Game Developer (Sable)](https://www.gamedeveloper.com/marketing/how-shedworks-refined-the-art-of-sable-in-pursuit-of-readability)

### Inferences
(Researcher's background knowledge, not sourced this session; verify before quoting as fact.)
- For a code-drawn game with no artist, the two lowest-risk directions are (1) flat-shaded low-poly diorama for the battle (Bad North / Polytopia / TABS family) and (2) ink-and-parchment for the map and UI. Both hide the absence of textures: flat colour plus good lighting is the style, not a shortcut.
- What these games share, and what is reproducible in code: a small fixed palette (roughly 5-8 hues with 2-3 values each); one faction colour per side applied to large areas such as shields, tabards and banners; exaggerated proportions (big heads, weapons, shields) so units read at 20-40 px tall; one consistent key-light direction; distance fog tinted to the sky colour; and no fine detail that aliases at phone resolution.
- TABS and Bad North show that "wobbly" simple soldiers read as charming when motion is lively, so animation energy matters more than mesh detail.
- Pixel art (Kingdom Two Crowns) and painterly 2D (Wildermyth, Slay the Spire) both need hand-made art in volume; they are poor fits for a no-artist project. Wildermyth's paper-cutout characters are the closest fit to code-drawn portraits.
- The mould game (Mount & Blade) is not a visual benchmark; Sands of Salzaar and Northgard are closer references for "stylised M&B on a small budget".

### Gaps
- No developer-sourced specifics for Polytopia, Monument Valley, Kingdom Two Crowns, Northgard, Townscaper, Dorfromantik, Slay the Spire, Wildermyth, Sands of Salzaar, TABS or Mini Motorways were retrieved. Only one search was spent on them and the pages that would answer it were unreachable.
- Oskar Stålberg's talks (Bad North, Townscaper) and GDC art-direction talks were not accessed.

## Campaign map look: stylised strategy maps in canvas 2D or WebGL

### Takeaway
Two open-source references cover both ends: Martin O'Leary's `terrain` (MIT, hand-drawn ink style, D3/SVG) and Red Blob Games' mapgen4 (Apache 2.0, WebGL, painterly with outlines and an oblique projection, tuned for about 25k cells). Both licences allow commercial reuse of code and ideas.

### Cited Findings
- O'Leary's `terrain` is the code behind @unchartedatlas; MIT licensed; depends on D3 v4 and js-priority-queue; the author considers it finished and unmaintained. Technique details are in his notes page, which was unreachable. [fetched] — [github.com/mewo2/terrain](https://github.com/mewo2/terrain); notes at [mewo2.com/notes/terrain](https://mewo2.com/notes/terrain)
- His generator renders rivers and hillside shading in a hand-drawn style. [snippet] — [Boing Boing](https://boingboing.net/2016/08/11/generate-your-own-random-fanta.html/amp)
- mapgen4 design goals: "run fast enough to regenerate in real time as you paint terrain" and "look pretty instead of generating realistic terrain". Calculation runs in a worker (`worker.ts`), rendering in `render.ts`, colours in `colormap.ts`. The code can handle 1 million+ Voronoi cells, but rendering parameters are tuned for about 25k cells. The README links posts on an oblique projection, on rendering outlines and on river appearance. [fetched] — [github.com/redblobgames/mapgen4](https://github.com/redblobgames/mapgen4)
- mapgen4 and its helper libraries are Apache 2.0 and explicitly usable in commercial projects. [fetched] — [github.com/redblobgames/mapgen4](https://github.com/redblobgames/mapgen4)
- A September 2025 Red Blob Games post discusses the mapgen4 renderer and planned improvements (not read). — [Red Blob Games blog](https://www.redblobgames.com/blog/2025-09-29-mapgen4-renderer/)
- Azgaar's Fantasy Map Generator is a D3 Voronoi map rendered to SVG, layered into groups (terrain, rivers, coastline, borders, names); it ships switchable style presets including "Light" and "Watercolor" (added v1.64). [snippet] — [github.com/Azgaar/Fantasy-Map-Generator](https://github.com/Azgaar/Fantasy-Map-Generator), [changelog](https://github-wiki-see.page/m/Azgaar/Fantasy-Map-Generator/wiki/Changelog)
- A manual tutorial on 18th-century-style coastline hatching stresses that the hatching needs randomness to look right. [snippet] — [Goodreads blog post](https://www.goodreads.com/author_blog_posts/18661617-tutorial-creating-18th-century-coastlines-for-fantasy-maps)

### Inferences
(Background knowledge, unsourced this session.)
- The parchment/ink recipe that works in plain canvas 2D: a paper-coloured base with a low-contrast noise or fibre texture; land filled slightly lighter than sea; coast drawn as a dark line plus two or three fainter offset lines in the water (the "ripple" look); short slope-following strokes for hills in place of a heightmap gradient; small repeated glyphs for mountains and forests; rivers that widen downstream; realm names in letter-spaced serif caps along a curve; a vignette or burnt edge.
- For this game the map is static per campaign, so the whole base should be rendered once into an offscreen canvas (or a few tiles) and then blitted with `drawImage` under pan/zoom. Only parties, selection and labels are redrawn per frame. This matters more than any other map optimisation.
- Azgaar's layered approach is the useful lesson: separate layers (terrain, coast, rivers, borders, icons, labels) let the look be re-skinned without touching generation.
- SVG at this scale is a poor fit for a phone; canvas or WebGL is safer.

### Gaps
- Could not read O'Leary's notes, the Red Blob mapgen4 articles (outlines, oblique projection, rivers), or anything on Watabou's Perilous Shores. No sources found on how Crusader Kings or Total War render their campaign maps.

## three.js on mobile: best practices and budgets

### Takeaway
No measured benchmark for mid-range Android was found; the available numbers are rules of thumb. They converge on: roughly 100-200 draw calls or fewer, pixel ratio capped around 1.5 (test, no magic number), and shadows off or minimal. The project's bundled build is r149, which predates several breaking changes; any upgrade needs ES modules.

### Cited Findings
- PlayCanvas (a different WebGL engine) suggests 100-200 draw calls as a rough target for low-end mobile; a community three.js guide suggests under 200 for web games; one third-party checklist says under 50 on mobile. Rules of thumb, not tested thresholds. Measure with `renderer.info.render.calls`. [snippet] — [PlayCanvas optimisation guidelines](https://developer.playcanvas.com/user-manual/optimization/guidelines/), [NotBlox PERFORMANCE.md](https://raw.githubusercontent.com/iErcann/NotBlox/main/PERFORMANCE.md)
- Capping pixel ratio is the most common advice, e.g. `Math.min(window.devicePixelRatio, 1.5)`; dropping to 1 "improves performance dramatically" on some hardware; forum consensus is that there is no magic maximum and you must test. [snippet] — [three.js forum, mobile best practices](https://discourse.threejs.org/t/what-are-your-best-practices-for-keeping-three-js-scenes-performant-on-mobile-devices/95775), [three.js forum, restricting viewport size](https://discourse.threejs.org/t/restricting-viewport-size-for-mobile/7270)
- Adjusting pixel ratio dynamically from FPS can oscillate (drop, recover, drop again) unless damped. [snippet] — [three.js forum](https://discourse.threejs.org/t/changing-pixelratio-based-on-fps-good-or-bad-idea/34563)
- Shadows are the most consistently recommended feature to disable on mobile; point-light shadows are the costliest because they need six extra renders. [snippet] — [three.js forum, mobile best practices](https://discourse.threejs.org/t/what-are-your-best-practices-for-keeping-three-js-scenes-performant-on-mobile-devices/95775)
- Instancing reduces CPU/draw-call overhead only; the per-vertex shader cost is unchanged. [snippet] — [three.js forum](https://discourse.threejs.org/t/instancedmesh-animations-like-with-skinnedmesh/12388)
- BatchedMesh uses the WebGL multi-draw extension and falls back to loops without it; forum advice is that InstancedMesh is usually the better choice for repeated identical geometry with per-instance transforms, and one user found BatchedMesh cut draw calls sharply without the expected overall gain. InstancedMesh supports per-instance colour via `instanceColor`. [snippet] — [three.js forum, InstancedMesh vs BatchedMesh](https://discourse.threejs.org/t/how-to-choose-between-instancedmesh-and-batchedmesh/81221)
- `@three.ez/instanced-mesh` (InstancedMesh2, MIT) adds per-instance frustum culling (on by default), optional BVH, sorting to reduce overdraw, per-instance visibility/opacity/uniforms, LOD and shadow LOD, and skinning; it can be loaded without a bundler through an import map and jsDelivr. No benchmark numbers are published; "Skinning 3k instances" is a demo title. [fetched] — [github.com/agargaro/instanced-mesh](https://github.com/agargaro/instanced-mesh)
- KTX2/Basis textures stay compressed in GPU memory, unlike PNG/JPEG which are fully decompressed; one (anecdotal) claim is 4-8x GPU memory saving; ETC1S is smaller, UASTC higher quality; mobile typically transcodes to ASTC or ETC2; use one shared `KTX2Loader` because each instance spins up its own transcoder workers. [snippet] — [three.js KTX2Loader docs](https://threejs.org/docs/pages/KTX2Loader.html), [A-Frame PR #5101](https://github.com/aframevr/aframe/pull/5101), [glTF compression sample](https://github.com/klich3/threejs-gltf-with-compressions-sample)
- three.js migration facts, relevant to moving off the bundled r149: `examples/js` removed in r148; `build/three.js` and `build/three.min.js` deprecated in r150 and **removed in r161** (ES modules only after that); colour management on by default and `outputEncoding` replaced by `outputColorSpace` (default sRGB) in **r152**; `useLegacyLights` false by default in **r155** (light intensities change); **WebGL 1 removed in r163**. The newest section on the page is 188 to 189. The guide recommends upgrading in steps of about 10 releases, since deprecation warnings last 10 releases. [fetched] — [three.js Migration Guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide)

### Inferences
(Partly background knowledge.)
- Reasonable starting budget for a mid-range 2026 Android phone in a WebView, to be confirmed on a device: under about 100 draw calls, under about 200-300k triangles on screen, pixel ratio capped at 1.5 (drop to 1.0-1.25 if frame time exceeds 16.6 ms), at most one directional shadow map at 1024 or none, no full-screen post-processing chain. These numbers are my judgement, not sourced measurements.
- The current `battle3d.js` settings are the expensive ones for phones: uncapped `dpr` (many phones report 2.6-3.5), `PCFSoftShadowMap`, and MSAA at full resolution together. Cap DPR and replace soldier shadows with a single instanced blob-shadow quad (a soft dark disc under each unit); keep at most one real shadow for the hero.
- An army of InstancedMesh soldiers is already the right architecture: body parts as a handful of InstancedMeshes equals a handful of draw calls regardless of army size. BatchedMesh adds nothing here.
- Since the game draws everything in code and uses flat colours, texture compression (KTX2) is not needed now; it matters only if image textures are added.
- Upgrading from r149 is optional for performance. Staying on r149 is viable (it is WebGL2-capable). If upgrading, the visible changes are colour (r152) and light intensity (r155), so the scene will need re-tuning; and a no-build-step project must switch to `<script type="module">` with an import map.
- Avoid per-frame allocation in the loop (reuse Vector3/Matrix4/Color scratch objects, write straight into `instanceMatrix.array`) to avoid GC hitches; handle `webglcontextlost` (call `preventDefault`) and `webglcontextrestored`, since Android can drop the context when the app is backgrounded.

### Gaps
- No measured triangle/draw-call numbers for a named mid-range Android device were found. The forum thread that most directly answers this ("best practices for keeping three.js scenes performant on mobile") was unreachable.
- MDN's WebGL best practices page (context loss, precision, texture limits, power preference) was unreachable, so those items are uncited.
- Nothing sourced on tone mapping cost, antialiasing choice (MSAA vs FXAA), frame pacing or GC avoidance.

## Rendering crowds and armies cheaply in three.js

### Takeaway
The standard answer for thousands of animated characters is to bake animation into a texture and draw one InstancedMesh; ready-made three.js options exist (InstancedMesh2 skinning, instanced-skinned-mesh). For a stylised game with simple soldiers, rigid body parts animated in the vertex shader or on the CPU avoid skinning entirely.

### Cited Findings
- The classic technique (GPU Gems 3, ch. 2) stores bone matrices for every frame of every animation in a texture and reads them in the vertex shader for instanced skinned characters. — [NVIDIA GPU Gems 3](https://developer.nvidia.com/gpugems/GPUGems3/gpugems3_ch02.html)
- Unity's "Animation Instancing" uses the same idea with an RGBAHalf texture of skin matrices. [snippet] — [Unity blog](https://blog.unity.com/engine-platform/animation-instancing-for-skinnedmeshrenderer)
- three.js's built-in InstancedMesh does not do skinning by itself; community implementations exist (a CodePen InstancedSkinnedMesh, an `instanced-skinned-mesh` npm package). [snippet] — [three.js forum, Animated Instanced Skinned Meshes](https://discourse.threejs.org/t/animated-instanced-skinned-meshes-gltf/41958), [dev.to write-up](https://dev.to/sagacheng/using-instancedskinnedmesh-in-threejs-enabling-the-rendering-of-hundreds-of-3d-characters-on-screen-simultaneously-15gm)
- A forum write-up describes a crowd in one draw call: all characters share one merged geometry in a single InstancedMesh, with a per-vertex part ID so the shader can move body parts differently. [snippet] — [three.js forum, One Draw Call, Massive Crowd](https://discourse.threejs.org/t/one-draw-call-massive-crowd-performance-engineering-in-three-js/89928)
- With many ordinary SkinnedMeshes (100-1000), the bottleneck is CPU-side skeleton updates. [snippet] — [three.js forum](https://discourse.threejs.org/t/optimization-of-large-amounts-100-1000-of-skinned-meshes-cpu-bottlenecks/58196)
- InstancedMesh2 lists skinning for instances and has a "Skinning 3k instances" example. [fetched] — [github.com/agargaro/instanced-mesh](https://github.com/agargaro/instanced-mesh)

### Inferences
- The "one merged geometry + per-vertex part ID + per-instance phase attribute" approach fits this project best: no rigged assets needed, soldiers stay code-built from boxes, and walk/attack cycles are sine functions of `time + instancePhase` in the vertex shader. It needs a small `onBeforeCompile` patch or ShaderMaterial, which works on r149.
- Billboard sprite impostors for far ranks are possible but add an asset pipeline; at the army sizes a phone can simulate anyway (a few hundred to low thousands), low-poly instanced geometry is likely enough.

### Gaps
- No frame-rate figures on phones for any of these techniques were found; the single-draw-call thread could not be read for its numbers or code links.

## WebGPU in three.js and platform availability

### Takeaway
Stick with WebGL2 (`WebGLRenderer`) for this project. WebGPU is now in Chrome Android (since 121, Android 12+, hardware-restricted) and Safari on iOS 26, and three.js's `WebGPURenderer` falls back to WebGL2, but WebView coverage is unconfirmed, some GPU families are still missing, and nothing found shows a mobile benefit for a scene like this.

### Cited Findings
- Chrome Android: WebGPU on Android 12+ with ARM, Qualcomm and Intel GPUs since Chrome 121; Imagination GPUs on Android 16+ since Chrome 139; Samsung Xclipse GPUs planned, version TBD; other hardware TBD. Safari: enabled by default on iOS 26 / iPadOS 26. Firefox Android: not enabled by default, work expected in 2026. The page does not cover Android WebView. [fetched] — [gpuweb Implementation Status](https://github.com/gpuweb/gpuweb/wiki/Implementation-Status)
- web.dev confirms WebGPU in Chrome 121 for Android 12+ on Qualcomm/ARM GPUs and in iOS 26, iPadOS 26, macOS Tahoe 26. [snippet] — [web.dev](https://web.dev/blog/webgpu-supported-major-browsers)
- caniuse marks Safari 26.0-26.2 as partial support and Chrome for Android 143 as supported. [snippet] — [caniuse](https://caniuse.com/webgpu)
- The October 2023 Intent to Ship for WebGPU on Android answered "No" to whether any Blink platform would lack it, which suggests WebView was included; this is a planning document, not a release note. [snippet] — [blink-dev](https://groups.google.com/a/chromium.org/g/blink-dev/c/YFWuDlCKTP4)
- three.js: `WebGPURenderer` uses a WebGPU backend by default and a WebGL 2 backend as fallback. [snippet] — [three.js manual](https://threejs.org/manual/en/webgpurenderer.html). Imports are `three/webgpu` and `three/tsl` since r171. [fetched] — [Migration Guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide)
- The WebGPU path is still changing between releases: async render methods deprecated (r181), `PostProcessing` renamed `RenderPipeline` and shadows reworked (r183), premultiplied alpha reworked (r185), `PCFSoftShadowMap` removed for WebGPU (r186). [fetched] — [Migration Guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide)
- Features such as compute must be avoided if the WebGL2 fallback is required. [snippet] — [three.js forum](https://discourse.threejs.org/t/r3f-webgpu-webgl2-fallback-tree-shaking/87188)
- Blog posts calling WebGPURenderer "production ready" disagree on when (r160 vs r171) and quote 15-30x speedups; these are marketing-style sources with no independent mobile benchmarks. — [utsubo](https://www.utsubo.com/blog/webgpu-threejs-migration-guide), [digitalstrategyforce](https://digitalstrategyforce.com/journal/what-does-threejs-r160-mean-for-web-developers-in-2026/)

### Inferences
- For a few InstancedMesh draw calls with flat materials, the renderer backend is not the bottleneck; fill rate (pixels x overdraw) is. WebGPU would add API churn and a module/build requirement for no visible gain.
- Samsung Exynos phones with Xclipse GPUs are common mid-range/flagship devices in some markets and were still without WebGPU per the status page, another reason to target WebGL2.

### Gaps
- No primary source confirms WebGPU availability inside Android System WebView. Test `navigator.gpu` on a device if it ever matters.
- Could not read the three.js manual page directly for its stated caveats.

## Android WebView and Capacitor specifics for games

### Takeaway
The WebView is Chromium and updates independently of the OS, so behaviour depends on the WebView version on the device, not the Android version. Hardware acceleration is on by default and must not be disabled. Little authoritative material on audio latency or immersive mode was found.

### Cited Findings
- Capacitor's games guide says WebGL and canvas rendering are broadly supported and generally recommends using a game engine (e.g. Phaser). [snippet; v4 page] — [Capacitor games guide](https://capacitorjs.com/docs/v4/guides/games)
- Hardware acceleration is enabled by default for WebView on all Android versions that support Chromium WebView; apps should avoid accidentally disabling it; software draw is "very slow" and deprecated. [snippet] — [Chromium WebView docs](https://chromium.googlesource.com/chromium/src/+/ff8d22e/android_webview/docs/software_draw_deprecated.md)
- Performance and feature support depend on the updatable WebView, not the OS version, and vary by device and manufacturer; profile with Android Studio. [snippet; vendor blog] — [Capgo](https://capgo.app/blog/ultimate-guide-to-animation-performance-in-capacitor-apps/)
- Canvas 2D readbacks (`getImageData`, `toDataURL`, `toBlob`) are the main documented pitfall: Chrome moves a 2D canvas off the GPU after the first readback unless hinted, and `willReadFrequently` means "do not use the GPU". [snippet] — [Chromium graphics-dev](https://groups.google.com/a/chromium.org/g/graphics-dev/c/Q_29VVa-Vfc), [WebKit bug 235196](https://auto-bugs.webkit.org/show_bug.cgi?id=235196)
- Not every 2D drawing operation is hardware accelerated on Android. [snippet] — [Android hardware acceleration docs](https://developer.android.com/topic/performance/hardware-accel)
- Orientation: `@capacitor/screen-orientation` provides `lock({orientation})`/`unlock()`; a fixed orientation can instead be set with `android:screenOrientation` on the main activity. From targetSdk 36, `lock()` has no effect on large screens (tablets) on Android 16+, and the manifest opt-out stops working in Android 17. [snippet] — [Capacitor Screen Orientation](https://capacitorjs.com/docs/v8/apis/screen-orientation)
- Amazon's WebView WebGL guidance (a different platform) suggests concatenating sound effects into one file to cut loading and memory. [snippet] — [Amazon Vega docs](https://developer.amazon.com/docs/vega/0.24/webview-webgl-best-practices.html)
- A worked example of shipping a canvas game to Android with Capacitor and a `requestAnimationFrame` loop. — [dev.to](https://dev.to/eonarheim/android-games-with-capacitor-and-javascript-fac)
- A Construct forum user notes Capacitor does not escape WebView bugs such as frame-scheduling issues. [snippet; anecdotal] — [Construct forum](https://construct.net/en/forum/construct-3/general-discussion-7/moving-away-cordova-183821)

### Inferences
(Background knowledge, unsourced this session.)
- The game must run correctly on tablets in either orientation, given the Android 16/17 orientation rule above; do not design a layout that only works when locked.
- Avoid in canvas 2D per frame: `shadowBlur`, `filter`, large gradient fills, per-frame text measurement, and any readback. Pre-render glows, portraits and text labels to offscreen canvases and blit them. Keep canvas backing stores modest (a full-DPR full-screen 2D canvas on a 1440p phone is over 3.5 million pixels per layer).
- Procedural portraits should be drawn once and cached as bitmaps, not redrawn per frame.
- Thermal throttling: phones sustain far less than their peak; a battle that holds 60 fps for one minute can fall to 40 after ten. Leave headroom, offer a 30 fps cap / battery-saver option, and stop the render loop when the map is idle (render on demand).
- Audio: use Web Audio with pre-decoded buffers for effects, and create/resume the AudioContext on the first touch.
- Immersive mode needs native code or a community plugin, plus safe-area CSS insets for notches and gesture bars.
- Test early on one real mid-range phone with Chrome remote debugging (`chrome://inspect`); the project has never run on a device, which is the largest risk in this whole area.

### Gaps
- Nothing authoritative found on Web Audio latency in Android WebView, immersive/fullscreen handling in Capacitor 6, thermal throttling behaviour, or `shadowBlur` cost. The Capacitor and Android/Chrome developer docs were unreachable.

## Cheap effects that add a lot

### Takeaway
No sources specific to this question were retrieved; the search that included toon gradient maps, outlines and hemisphere lighting returned only texture-compression results. Everything below is background knowledge and should be presented as recommendation, not cited fact.

### Cited Findings
- General support only: in low-poly work, colour and lighting carry more of the look than geometry. [snippet; agency blog] — [RocketBrush](https://rocketbrush.com/blog/low-poly-art-in-games)

### Inferences
(All background knowledge.)
- Nearly free in three.js, all available in r149: `HemisphereLight` (sky/ground tint) plus one `DirectionalLight`; `scene.fog` matched to the horizon colour; a gradient sky (large back-side sphere with vertex colours, or a CSS gradient behind a transparent canvas); `flatShading: true` on Lambert/Toon materials; `MeshToonMaterial` with a 3-4 step `gradientMap` (a tiny `DataTexture` with `NearestFilter`, so no art file).
- Vignette and film grain can be done as a CSS overlay (radial-gradient div, tiled noise PNG generated in canvas) above the WebGL canvas, costing no shader pass. The same overlay over the 2D map and UI unifies the look.
- Colour grading without a post pass: bake the grade into the palette and light colours (warm key, cool ambient), and set tone mapping once. A LUT pass is a full-screen pass and should be optional on phones.
- Outlines: inverted-hull (a back-face, slightly scaled, dark second InstancedMesh) costs double the vertices but no post pass; screen-space outline passes are the expensive option.
- Particles: one `Points` object or one InstancedMesh of quads per effect type (dust, arrows, sparks), with pooled fixed-size buffers. Arrows as an InstancedMesh are a strong, cheap battle read.
- Camera: slight ease-in/out, a slow idle drift, small shake on charge impact and a brief zoom on rout add perceived quality at zero GPU cost.
- Blob shadows instead of shadow maps, as noted above.

### Gaps
- No sourced measurements of post-processing cost on mobile; no sources for any item above.

## Keeping one consistent look across code-drawn 2D UI, portraits and the 3D scene

### Takeaway
No direct sources found. The Azgaar style-preset model (one generator, swappable style layers) is the nearest cited precedent for driving all visuals from one style definition.

### Cited Findings
- Azgaar's generator separates content into layers and applies switchable style presets on top (e.g. "Light", "Watercolor"). [snippet] — [Azgaar changelog](https://github-wiki-see.page/m/Azgaar/Fantasy-Map-Generator/wiki/Changelog)

### Inferences
(Background knowledge.)
- Define one palette module (JS object exported to CSS custom properties) and use it everywhere: CSS UI, canvas map, portraits, three.js material and light colours, fog and sky. Faction colours must be identical on the map banner, the portrait trim and the battle tabards.
- Mind colour space when sharing hex values: on r149 colour management is off by default, so hex colours go to the screen differently than after r152. Decide once, or the 3D scene will not match the UI.
- Share one line weight and one ink colour (a dark warm brown, not black) for map strokes, portrait outlines, UI borders and 3D outlines; share one paper-grain overlay; use one display serif for names and one legible face for numbers.
- Match lighting direction: if portraits are shaded from upper left, light the battle from the same side.

### Gaps
- No sourced guidance on unifying 2D and 3D styles; not searched specifically owing to the call budget.
