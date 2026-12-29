# Free and free-for-commercial-use resources for "The Watched World" (web-tech mobile RPG), checked 2026-12-29

**How to read the verification labels.** The research sandbox could only reach a few hosts directly (npm registry, raw.githubusercontent.com, developer.android.com). Most asset sites (kenney.nl, quaternius.com, itch.io, opengameart.org, polyhaven.com, ambientcg.com, game-icons.net, sonniss.com, incompetech.com, pixabay.com, gsap.com, threejs.org, helpx.adobe.com, store.steampowered.com, fonts.google.com) were blocked by the session's network allowlist.

- **[P]** = primary source read directly this session (licence file, package metadata, or file measured from the published npm tarball).
- **[S]** = the source's own page was located by web search and its wording came back in the search summary; I did not open the page myself. Treat as "very likely right, re-read the licence file inside the download before shipping".
- **[3]** = only third-party/secondary evidence found.

All sizes marked "measured" are bytes of the file in the npm tarball on 2026-12-29; "gz" is `gzip -9`.

Repo facts used below (read from the working tree): the game ships `www/three.min.js`, which is three.js **r149** (UMD global build, 608,081 bytes, header "Copyright 2010-2023 Three.js Authors"); `package.json` pins `@capacitor/core`/`android`/`cli` at `^6.1.0`; the whole `www/` folder is 1.1 MB; scripts are loaded as classic `<script src>` tags; `www/art/` is empty apart from `manifest.json` (every picture currently falls back to drawn-in-code art).

---

## 1. 3D models: which free low-poly medieval/fantasy packs fit, and which have rigged, animated glTF characters?

### Takeaway
KayKit (Kay Lousberg) is the best-verified fit: CC0, glTF included, mobile-oriented, one shared 1024px gradient atlas that can be shrunk to 128px, with rigged and animated Adventurers (75 animations) and Skeletons (90+ animations), plus a 200-piece Medieval Hexagon pack and a 200-piece Dungeon pack. Kenney and Quaternius are also CC0 with glTF, but per-pack contents and all triangle counts still need checking in the downloaded files.

### Cited Findings

**KayKit (Kay Lousberg) — CC0, verified from the author's own GitHub mirrors**
- Adventurers Character Pack: "4 (+2 in the EXTRA tier) stylised low-poly character assets", "fully rigged and animated", "75 animations", "25+ weapons/accessories including swords/shields/axes/crossbows/arrows/staff/wand"; "Textured using a single gradient atlas texture (1024x1024) that can be downsampled to 128x128"; "Free for personal and commercial use, no attribution required. (CC0 Licensed)"; files ".FBX, .GLTF". [P] — [KayKit Adventurers README](https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0/main/README.md)
- Its LICENSE.txt: "License: (Creative Commons Zero, CC0) ... This content is free to use in personal, educational and commercial projects. Support me by ... crediting Kay Lousberg, www.kaylousberg.com (this is not mandatory)". [P] — [KayKit Adventurers LICENSE.txt](https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0/main/LICENSE.txt)
- Skeletons Character Pack: "4 (+2 in the EXTRA tier) stylised low-poly skeleton character assets", "fully rigged and animated", "90+ animations", "10+ accessories"; same atlas scheme; CC0; ".FBX, .GLTF". [P] — [KayKit Skeletons README](https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Character-Pack-Skeletons-1.0/main/README.md)
- Medieval Hexagon Pack: "over 200 stylised medieval hexagonal tiles, buildings, and props"; buildings include "a blacksmith, lumbermill, church, tavern, market, windmill, watermill, a mine, a well, regular houses, barracks, an archery range", all "in 4 different colors (blue/red/green/yellow)"; "A bunch of units (in the extra version)" i.e. units are in the paid tier; CC0; ".FBX, .GLTF". [P] — [KayKit Medieval Hexagon README](https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0/main/README.md)
- Dungeon Remastered Pack: "over 200 stylised 3D Dungeon assets and props" (walls, floors, stairs, doors, chests, barrels, traps, banners), modular; CC0; ".FBX, .GLTF, and .OBJ". [P] — [KayKit Dungeon Remastered README](https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Dungeon-Remastered-1.0/main/README.md)
- A separate "KayKit Character Animations" pack exists, described as compatible with all previous and future KayKit characters, "Free for personal and commercial use, no attribution required", archive about 5.9 MB. [S] — [OpenGameArt: KayKit Character Animations](https://opengameart.org/content/kaykit-character-animations); [itch.io page](https://kaylousberg.itch.io/kaykit-character-animations)
- The itch.io Skeletons page adds a courtesy request not to resell unmodified copies or claim authorship; that is a request, not a CC0 condition. [S] — [KayKit Skeletons on itch.io](https://kaylousberg.itch.io/kaykit-skeletons)
- Download pages: [Adventurers](https://kaylousberg.itch.io/kaykit-adventurers), [Skeletons](https://kaylousberg.itch.io/kaykit-skeletons), [Medieval Builder/Hexagon](https://kaylousberg.itch.io/kaykit-medieval-builder-pack).

**Kenney (kenney.nl) — CC0**
- Kenney's support FAQ states that all game assets on the asset pages are public domain (CC0) and can be used in commercial projects; credit ("Kenney.nl") is optional. [S] — [kenney.nl/support](https://kenney.nl/support); [OpenGameArt Kenney attribution note](https://opengameart.org/content/50-rpg-sound-effects)
- Castle Kit: 75 files / "over 70 models", "OBJ, FBX, and glTF file formats", "License: CC0 1.0 Universal". Static (no animation listed). [S] — [kenney.nl Castle Kit](https://kenney.nl/assets/castle-kit); [itch.io Castle Kit](https://kenney-assets.itch.io/castle-kit)
- Mini Arena: 20 models, OBJ/FBX/glTF, CC0; page lists "Animation(s)" and a character rig update. [S] — [kenney.nl Mini Arena](https://kenney.nl/assets/mini-arena); [itch.io Mini Arena](https://kenney-assets.itch.io/mini-arena)
- Mini Characters 1: page lists "Animation(s)" among features. [S] — [kenney.nl Mini Characters 1](https://www.kenney.nl/assets/mini-characters-1)
- Fantasy Town Kit: CC0, "modular pieces for creating fantasy and medieval style towns". Formats and count not captured. [S] — [OpenGameArt Fantasy Town Kit](https://opengameart.org/content/fantasy-town-kit)
- Blocky Characters: "18 different skins and 27 animations", CC0. [S] — [OpenGameArt Blocky Characters](https://opengameart.org/content/blocky-characters)
- Animated Characters 1/2/3, Retro, Protagonists: rigged and animated, CC0. [S] — [kenney.nl Animated Characters 1](https://kenney.nl/assets/animated-characters-1); [itch.io Animated Characters 3](https://kenney-assets.itch.io/animated-characters-3)
- Retro Fantasy Kit and Retro Medieval Kit exist as Kenney packs. Details not captured. [S] — [kenney.nl Retro Fantasy Kit](https://kenney.nl/assets/retro-fantasy-kit); [OpenGameArt Retro Medieval Kit](https://opengameart.org/content/retro-medieval-kit)
- Note: Kenney's *code* starter kits on GitHub are MIT, not CC0 (irrelevant for art, but do not confuse the two). [P] — [KenneyNL Starter-Kit LICENSE](https://raw.githubusercontent.com/KenneyNL/Starter-Kit-3D-Platformer/main/LICENSE.md)

**Quaternius (quaternius.com) — CC0**
- Medieval Village MegaKit: "Free to use in personal, educational and commercial projects. (CC0 License)", ".FBX, .OBJ and .glTF formats"; itch.io lists "Creative Commons Zero v1.0 Universal". [S] — [quaternius.com Medieval Village MegaKit](https://quaternius.com/packs/medievalvillagemegakit.html); [itch.io](https://quaternius.itch.io/medieval-village-megakit)
- Universal Animation Library (1 and 2): CC0; "Available in OBJ, FBX and glTF formats" (v2 listed as FBX, GLB, Blend). **Free-tier caveat:** the page says "60-70% of my pack is completely free", so part of each library is behind a paid tier. [S] — [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html); [Universal Animation Library 2](https://quaternius.com/packs/universalanimationlibrary2.html)
- Ultimate Monsters Pack: "50 Monsters with attack, death, running, walking, and many more animations. In .Blend, .FBX, .OBJ and glTF formats", CC0. [S] — [Sketchfab: Ultimate Monsters Pack](https://sketchfab.com/3d-models/ultimate-monsters-pack-fd72e114d119488da71fe3a16f216c4f)
- Fantasy Props MegaKit: listed among Quaternius's CC0 uploads. [S] — [quaternius.com Fantasy Props MegaKit](https://quaternius.com/packs/fantasypropsmegakit.html); [OpenGameArt](https://opengameart.org/content/fantasy-props-megakit)
- A Quaternius "3D Fantasy RTS" pack is listed as CC0 on GDevelop's store. [3] — [GDevelop asset store](https://gdevelop.io/asset-store/free/3d-fantasy-rts-3d-fantasy-rts)
- **Naming conflict:** a search attributed a pack titled "Ultimate Fantasy RTS" on the Blender bazaar to a different author ("bartv"), free for personal and commercial use, FBX/OBJ/glTF/Blend. Whether this is the same pack as Quaternius's "Fantasy RTS" was not resolved. [3] — [BlenderNation bazaar listing](https://bazaar.blendernation.com/listing/ultimate-fantasy-rts/)
- Older Quaternius monster packs on OpenGameArt are FBX/OBJ/Blend only (no glTF), so they need a Blender export step. [S] — [OpenGameArt: LowPoly Animated Monsters](https://opengameart.org/content/lowpoly-animated-monsters)

**Aggregators (licence varies per model)**
- Poly Pizza: mixed licences shown per model; "mostly CC-BY, with some CC0"; 10,600+ models including the archived Google Poly collection. Poly Pizza's own fact sheet describes "creative commons and public domain models". [3]/[S] — [Cinevva guide](https://app.cinevva.com/guides/free-3d-model-sites); [poly.pizza fact sheet](https://poly.pizza/docs/press)
- Sketchfab: "The vast majority of models available for download are licensed under Creative Commons Attribution (CC BY) licenses", with "over 2000 Public Domain CC0 models". Sketchfab's Standard License can carry a contractually enforceable "NoAI" tag; on CC-licensed models the tag "may not be enforceable outside of the Sketchfab platform" and can no longer be added to new CC uploads. [S] — [Sketchfab: 600,000 free models](https://sketchfab.com/blogs/community/600000-free-3d-models-on-sketchfab); [Sketchfab: Restricting Generative AI Use of Free Models](https://sketchfab.com/blogs/community/restricting-generative-ai-use-of-free-models)
- Poly Haven models/textures/HDRIs: CC0; "you can use them for absolutely any purpose"; the only thing you cannot do is claim authorship or re-license. [S] — [polyhaven.com/license](https://polyhaven.com/license); [Poly Haven FAQ](https://polyhaven.com/faq)

### Inferences
- For instanced soldiers the practical recipe is: one KayKit (or Kenney Mini/Blocky) body per troop class, weapons swapped from the accessory set, team colour applied by tinting or by swapping the tiny gradient atlas. Because all KayKit packs share one atlas, the whole 3D set can share one material, which suits `InstancedMesh`.
- three.js `InstancedMesh` does not animate skeletons per instance. With hundreds of soldiers, skinned glTF characters need either baked vertex-animation textures, a few shared `AnimationMixer` poses reused across instances, or animated characters only for heroes/lords and near-camera units. This is an engineering consequence, not something the asset licences affect.
- KayKit Medieval Hexagon is the closest match to the campaign map vocabulary (town, castle parts, village buildings, mills, mines, barracks, archery range, in four faction colours). The free tier lacks units; the Adventurers and Skeletons packs fill that gap.
- Kenney Castle Kit is static geometry, a fit for siege scenes (walls, towers, gates).
- Quaternius Ultimate Monsters (50 animated monsters, glTF) fits the "monsters, dungeons, gods" content better than anything in the Kenney or KayKit free tiers.
- CC0 means no credit is legally required, but a credits screen naming Kenney, Kay Lousberg and Quaternius costs nothing and is what all three ask for.
- Avoid Sketchfab/Poly Pizza unless a specific model is needed: per-model licences mean per-model bookkeeping, CC-BY needs a credit line each, and Sketchfab "Standard License" free models are not Creative Commons at all.

### Gaps
- **Triangle counts were not obtained for any pack.** None of the pages reached state them, and the sandbox could not download the model archives. Measure with `gltf-transform inspect file.glb` after download.
- Kenney Tower Defense Kit, Hexagon Kit, Graveyard Kit, Modular Dungeon Kit, Medieval RTS: not confirmed this session (searches did not return their pages). They should be under the same site-wide CC0 statement, but contents/formats are unverified.
- Quaternius RPG character packs, "Knight" character and the exact contents of the Fantasy RTS pack: not confirmed.
- Whether the free tier of Quaternius's Universal Animation Library includes sword, bow and riding animations: not confirmed.
- No free CC0 **rigged horse with rider** was identified; cavalry is the hardest asset gap. OpenGameArt and Quaternius animal packs were not checked for a horse with gallop cycle.
- Individual pack download sizes (other than KayKit Animations about 5.9 MB) not obtained.

---

## 2. 2D / UI: fantasy UI kits, map assets, parchment textures, portraits

### Takeaway
Kenney's Fantasy UI Borders (130+ nine-slice PNGs plus vector source), UI Pack RPG Extension (87 PNGs) and UI Pack Adventure (128 sprites) are CC0 and directly usable as CSS `border-image` frames. Kenney's Cartography Pack (85 files, 4.2 MB zip) is CC0 map dressing; ambientCG and Poly Haven are CC0 for paper and parchment textures.

### Cited Findings
- Kenney Fantasy UI Borders (2023): CC0; "elements for fantasy and RPG windows/dialogs, used for 9-slice sprites"; "130+ separate PNG sprites, tilesheets, and a vector source file". [S] — [OpenGameArt: Fantasy UI Borders](https://opengameart.org/content/fantasy-ui-borders)
- Kenney UI Pack: RPG Extension (2014): CC0; "Separate PNG sprites (87)"; single zip `UIpack_RPG.zip`. The site calls it "RPG Extension", not "RPG Expansion". [S] — [OpenGameArt: UI pack RPG extension](https://opengameart.org/content/ui-pack-rpg-extension)
- Kenney UI Pack Adventure (2024): CC0; "128 UI sprites for adventure themed games"; separate PNG tiles, spritesheets, vector source files. [S] — [OpenGameArt node 166342](https://opengameart.org/node/166342)
- Kenney Cartography Pack: 2D, 85 files, CC0, version 1.0 dated 16/06/2020; OpenGameArt mirror `cartographypack.zip` 4.2 MB. [S] — [kenney.nl Cartography Pack](https://kenney.nl/assets/cartography-pack); [OpenGameArt mirror](https://opengameart.org/content/cartography-pack)
- Kenney Map Pack (180 assets) and Minimap Pack also exist, CC0. [S] — [kenney.nl Map Pack](https://kenney.nl/assets/map-pack); [OpenGameArt Minimap Pack](https://opengameart.org/content/minimap-pack)
- ambientCG: "All ambientCG assets are provided under the Creative Commons CC0 1.0 Universal License"; commercial use allowed "even if that means redistributing them as files"; "You don't need to give credit". [S] — [docs.ambientcg.com/license](https://docs.ambientcg.com/license)
- Poly Haven: CC0, no attribution required, cannot claim authorship or re-license. [S] — [polyhaven.com/license](https://polyhaven.com/license)
- Azgaar's Fantasy Map Generator: the software is MIT ("MIT License. Copyright 2017-2024 Max Haniyeu (Azgaar)"). [P] — [Azgaar LICENSE](https://raw.githubusercontent.com/Azgaar/Fantasy-Map-Generator/master/LICENSE)
- Azgaar output: secondary sources say finished maps may be used commercially with attribution appreciated but not required. This is not from the author's own terms. [3] — [ScribeCount article](https://scribecount.com/author-resource/tricks-of-the-trade/maps-map-making-tools-fantasy-historical-fiction); [itch.io comment](https://itch.io/post/7819645)
- AI-generated pictures (the repo's `ART.md` is written as a prompt sheet): in the US, "purely AI-generated material" created by prompts is not copyrightable; human selection, arrangement or modification can be. See section 10. [S] — [US Copyright Office, Part 2 report announcement](https://copyright.gov/newsnet/2025/1060.html)

### Inferences
- A parchment look does not need a large texture: one 512px seamless CC0 paper tile as a WebP (tens of KB) under a CSS gradient and a Kenney nine-slice border covers every panel. Poly Haven/ambientCG downloads are 1K to 8K PBR sets; only the colour map is needed, downscaled.
- Kenney Cartography Pack is hand-drawn-map dressing (compass, banners, terrain marks). It suits decorating the canvas campaign map, but it is black-ink style; whether it matches the "painterly dark-fantasy" house style in `ART.md` needs an eyeball check.
- Map location icons (town, castle, village) can come from game-icons.net silhouettes (section 3) drawn onto canvas via `Path2D`, which avoids shipping 256px PNGs.

### Gaps
- No free, clearly licensed **portrait** set suited to a painterly medieval style was found. The game already draws portraits in code (`www/portrait.js`); candidates not verified this session include LPC-style and "Kenney Avatar"-type generators on OpenGameArt. Treat as open.
- Fantasy map icon/brush sets beyond Kenney (for example cartographer brush packs) were not checked; many are "free for personal use" only, so each needs its licence read.
- Exact names of parchment/paper textures on ambientCG and Poly Haven were not retrieved (sites blocked).
- Kenney "UI Pack" (base, 2024 remaster) contents not captured.

---

## 3. Icons

### Takeaway
game-icons.net is the natural medieval RPG icon source (4,000+ single-colour SVG silhouettes: weapons, armour, creatures, buildings), but it is CC BY 3.0, so the game needs a credits line naming each author used. For plain interface glyphs (menu, close, settings), Lucide (ISC), Tabler (MIT) or Phosphor (MIT) need no in-game credit beyond keeping the licence text.

### Cited Findings
- game-icons licence file, verbatim: "Icons provided under the Creative Commons 3.0 BY or CC0 if mentioned below." It lists contributors (Lorc, Delapouite, John Colburn, Felbrigg, John Redman, Carl Olsen, Sbed, PriorBlue, Willdabeast, "Viscious Speed ... - CC0", Lord Berandas, Irongamer, HeavenlyDog, Lucas, Faithtoken, Skoll, Andy Meneely, Cathelineau, Kier Heyl, Aussiesim, Sparker, "Zeromancer - CC0", Rihlsul, Quoting, Guard13007, DarkZaitzev, SpencerDub, GeneralAce135, Zajkonur, Catsu, Starseeker, Pepijn Poolman, Pierre Leducq, Caro Asercion, SeregaCthtuf) and says: "Please, include a mention "Icons made by {author}" in your derivative work." [P] — [game-icons/icons license.txt](https://raw.githubusercontent.com/game-icons/icons/master/license.txt)
- game-icons.net about page: CC BY 3.0, free to use if you credit the original author; contributor table shows Delapouite (2,014 icons) and Lorc (1,429). [S] — [game-icons.net/about.html](https://game-icons.net/about.html)
- Lucide: ISC licence; `lucide-static` 1.96.0 published 2026-12-23 (6,990 files, about 61 MB unpacked, so cherry-pick SVGs, do not ship the package). [P] — [npm: lucide-static](https://registry.npmjs.org/lucide-static)
- Tabler Icons: MIT; `@tabler/icons` 3.64.0 published 2026-12-29. [P] — [npm: @tabler/icons](https://registry.npmjs.org/@tabler/icons)
- Phosphor Icons: MIT; `@phosphor-icons/core` 2.1.1, last published 2024-03-29 (stable but not recently updated). [P] — [npm: @phosphor-icons/core](https://registry.npmjs.org/@phosphor-icons/core)
- RPG Awesome (icon font, largely derived from game-icons): npm `rpg-awesome` 0.2.0, last published 2018-06-14, no `license` field in package metadata. The LICENSE.md in the package is a BSD 2-Clause text ("Copyright (c) 2014, Daniela Howe"). [P] — [npm: rpg-awesome](https://registry.npmjs.org/rpg-awesome); [Rpg-Awesome LICENSE.md](https://raw.githubusercontent.com/nagoshiashumari/Rpg-Awesome/master/LICENSE.md)
- Build-time tools for sprites: `svgo` 4.1.0 (MIT, 2026-08-24) and `svg-sprite` 2.0.4 (MIT, 2024-03-26). [P] — [npm: svgo](https://registry.npmjs.org/svgo); [npm: svg-sprite](https://registry.npmjs.org/svg-sprite)

### Inferences
- **Licence trap in RPG Awesome:** the BSD file covers the font's code/packaging, but the glyphs come from game-icons.net artists, so the CC BY 3.0 credit still applies to the artwork. It is also unmaintained since 2018 and an icon font is heavier and less flexible than an SVG sprite. Prefer raw game-icons SVGs.
- Attribution bookkeeping for game-icons: every icon's author is the name of the folder it sits in inside the download/repo. Keep a `CREDITS` list of `icon name — author` and show "Icons made by Lorc, Delapouite, ... from game-icons.net, CC BY 3.0" on the credits screen. CC BY 3.0 also asks to indicate changes; recolouring via CSS does not alter the file.
- Bundling without a build step: put the chosen icons in one `icons.svg` file as `<symbol id="sword" viewBox="0 0 512 512"><path d="..."/></symbol>` entries, inline it once into `index.html` (or fetch and inject it at boot, since external `<use href="icons.svg#id">` cannot be styled across files in some WebViews and fails on `file://`), then use `<svg class="ico"><use href="#sword"/></svg>` with `fill: currentColor`. game-icons SVGs are single-path, typically 1 to 3 KB each; 100 icons is roughly 150 to 300 KB before gzip and far less after SVGO. For the canvas map, the same path `d` strings can be drawn with `new Path2D(d)`.
- game-icons SVGs ship with a black square background path by default on the website's download; the repo versions and the site's "transparent background" option avoid that. Strip it if present.

### Gaps
- Kenney "Game Icons" pack: not confirmed this session (search did not return it). Expected CC0 under the site-wide statement, but they are generic controller/UI glyphs, not medieval.
- Exact current icon count on game-icons.net not captured (contributor table implies well over 4,000).
- CC BY 3.0 vs 4.0: game-icons is 3.0 specifically; no evidence it has moved to 4.0.

---

## 4. Fonts

### Takeaway
All candidate fonts are SIL OFL 1.1, which allows bundling in a sold app with no in-game credit as long as the licence text travels with the font. A Latin-subset woff2 is 8 to 54 KB per style, so a heading face plus a body face in two weights and italic costs roughly 75 to 110 KB.

### Cited Findings
Licence: every `@fontsource/*` package below declares `OFL-1.1` in npm metadata (version 6.0.x, published 2026-12-25 to 12-28). Cinzel's bundled licence reads "Copyright 2020 The Cinzel Project Authors ... licensed under the SIL Open Font License, Version 1.1". [P] — [npm: @fontsource/cinzel](https://registry.npmjs.org/@fontsource/cinzel)

Measured Latin-subset woff2 sizes (bytes) from the Fontsource tarballs [P]:

| Font | Role | 400 | 400 italic | 600 | 700 | Variable (wght) | Source |
|---|---|---|---|---|---|---|---|
| Cinzel | headings (Roman inscriptional caps, no lowercase) | 14,092 | n/a | 15,172 | 15,220 | 25,956 | [npm](https://registry.npmjs.org/@fontsource/cinzel), [variable](https://registry.npmjs.org/@fontsource-variable/cinzel) |
| Pirata One | display blackletter | 8,456 | n/a | n/a | n/a | n/a | [npm](https://registry.npmjs.org/@fontsource/pirata-one) |
| UnifrakturCook | display blackletter (700 only) | n/a | n/a | n/a | 14,440 | n/a | [npm](https://registry.npmjs.org/@fontsource/unifrakturcook) |
| Almendra | calligraphic text/display | 11,864 | 10,984 | n/a | 11,256 | n/a | [npm](https://registry.npmjs.org/@fontsource/almendra) |
| Uncial Antiqua | display uncial | 19,560 | n/a | n/a | n/a | n/a | [npm](https://registry.npmjs.org/@fontsource/uncial-antiqua) |
| Metamorphous | display | 22,628 | n/a | n/a | n/a | n/a | [npm](https://registry.npmjs.org/@fontsource/metamorphous) |
| MedievalSharp | display | 38,340 | n/a | n/a | n/a | n/a | [npm](https://registry.npmjs.org/@fontsource/medievalsharp) |
| IM Fell English | old-print body/flavour text | 54,024 | 51,448 | n/a | n/a | n/a | [npm](https://registry.npmjs.org/@fontsource/im-fell-english) |
| Crimson Pro | body serif | 20,104 | 20,864 | 20,656 | 20,552 | (package exists) | [npm](https://registry.npmjs.org/@fontsource/crimson-pro) |
| Alegreya | body serif | 22,996 | 23,504 | 24,600 | 24,584 | 44,352 (+45,416 italic) | [npm](https://registry.npmjs.org/@fontsource/alegreya), [variable](https://registry.npmjs.org/@fontsource-variable/alegreya) |
| EB Garamond | body serif | 25,668 | 27,164 | 27,396 | 27,340 | 48,112 (+51,684 italic) | [npm](https://registry.npmjs.org/@fontsource/eb-garamond), [variable](https://registry.npmjs.org/@fontsource-variable/eb-garamond) |
| Cormorant Garamond | display/body serif (thin strokes) | 23,032 | 23,968 | 23,476 | 22,328 | n/a | [npm](https://registry.npmjs.org/@fontsource/cormorant-garamond) |
| Spectral | body serif | 24,156 | 24,992 | 25,420 | 25,616 | n/a | [npm](https://registry.npmjs.org/@fontsource/spectral) |
| Literata | body serif (made for e-reading) | 22,724 | 23,208 | 24,404 | 24,800 | n/a | [npm](https://registry.npmjs.org/@fontsource/literata) |
| Vollkorn | body serif | 24,708 | 25,184 | 26,208 | 26,324 | n/a | [npm](https://registry.npmjs.org/@fontsource/vollkorn) |
| Atkinson Hyperlegible | body/UI sans | 16,580 | 17,692 | n/a | 16,968 | n/a | [npm](https://registry.npmjs.org/@fontsource/atkinson-hyperlegible) |
| Atkinson Hyperlegible Next | body/UI sans | 11,508 | 13,556 | 12,056 | 12,092 | n/a | [npm](https://registry.npmjs.org/@fontsource/atkinson-hyperlegible-next) |
| Inter | UI sans | 23,184 | 24,608 | 24,036 | 24,052 | (package exists) | [npm](https://registry.npmjs.org/@fontsource/inter) |

Other OFL medieval display faces confirmed to exist as Fontsource packages: Cinzel Decorative, Grenze Gotisch, New Rocker. [P] — [npm: @fontsource/cinzel-decorative](https://registry.npmjs.org/@fontsource/cinzel-decorative); [npm: @fontsource/grenze-gotisch](https://registry.npmjs.org/@fontsource/grenze-gotisch); [npm: @fontsource/new-rocker](https://registry.npmjs.org/@fontsource/new-rocker)

### Inferences
- Pairing recommendations (design judgement, not sourced):
  1. **Cinzel 600/700 for titles and screen headers + Alegreya or Crimson Pro for body.** Cinzel is all-capitals, so use it only for short headings, never paragraphs. About 15 KB + 3 body files at about 21 to 24 KB each = roughly 80 to 90 KB.
  2. **Cinzel headings + Atkinson Hyperlegible Next for numbers, stats and dense tables.** The smallest readable option (about 12 KB per style) and the best for small text on phones; serif body faces get muddy below about 15 px.
  3. **A three-tier set:** Cinzel (headings), a serif such as Alegreya or Literata (story and event text), Atkinson Hyperlegible Next (troop counts, prices, buttons). About 100 KB total with a Latin subset.
  - Blackletter (Pirata One, UnifrakturCook) and uncial faces read poorly at phone sizes; reserve them for the title logo or drop caps. IM Fell English gives a strong old-print flavour but is twice the size (54 KB) and lower contrast, so use it for quotes or loading-screen lore only.
- Self-hosting: copy the chosen `*-latin-<weight>-<style>.woff2` files from the Fontsource packages (or the Google Fonts download) into `www/fonts/`, declare them with `@font-face { font-display: swap; src: url(fonts/x.woff2) format("woff2"); }`, and add them to the service worker cache list. Add the `latin-ext` file only if the game will be translated into languages needing it (6 to 55 KB extra per style; EB Garamond's is unusually large at 54 KB).
- OFL obligations: include each font's `OFL.txt`/copyright notice somewhere in the app package (an in-app "Licences" page or a bundled text file satisfies it); do not sell the font files by themselves; if a font declares a Reserved Font Name, a modified/re-subset file should not keep that name. Using the pre-made Fontsource/Google subsets unmodified avoids the renaming question.

### Gaps
- fonts.google.com was unreachable, so the Google Fonts specimen pages themselves were not read; licence and sizes come from the Fontsource npm packages, which repackage the Google Fonts files.
- Which of these fonts declare a Reserved Font Name was not checked per font.
- No on-device legibility test was done; the pairings are recommendations to try, not measured results.

---

## 5. Sound effects

### Takeaway
Kenney's audio packs are the safe CC0 baseline for UI and basic RPG foley (RPG Audio: 50 OGG files; Interface Sounds: 100; UI Audio: 50). Battle-specific sounds (sword clashes, arrow volleys, horses, crowd and battle ambience) will mostly have to come from the Sonniss GDC bundles or CC0-filtered Freesound, and both need their licence read at download time.

### Cited Findings
- Kenney RPG Audio: 50 files, tags "foley, rpg, footstep, weapon", CC0, version 1.0 dated 17/03/2014; OpenGameArt mirror "OGG Audio files (50x)". [S] — [kenney.nl RPG Audio](https://kenney.nl/assets/rpg-audio); [OpenGameArt: 50 RPG sound effects](https://opengameart.org/content/50-rpg-sound-effects)
- Kenney Interface Sounds: 100 files, CC0 ("button clicks, snaps, minimize, maximize, confirmation sounds"). [S] — [kenney.nl Interface Sounds](https://kenney.nl/assets/interface-sounds)
- Kenney UI Audio: 50 UI sound effects (buttons, switches, clicks), CC0, originally Ogg Vorbis. [S] — [Godot Asset Library: Kenney UI Audio](https://godotengine.org/asset-library/asset/796)
- Sonniss GDC Game Audio bundles: described by multiple secondary sources as royalty-free, commercially usable, no attribution required, unlimited projects; a 2023 licence copy grants "a worldwide, non-exclusive, royalty-free license to use all or any of the sound effects". Reported restrictions: the sounds cannot be republished unchanged as sounds, and use for AI/ML training is prohibited. Sonniss "have altered their Licensing Agreement" over time. The GDC 2026 bundle was released in March 2026. [3] — [GameFromScratch on GDC 2024 bundle](https://gamefromscratch.com/sonniss-27-5gb-sound-effect-giveaway-at-gdc-2024/); [Bedroom Producers Blog, GDC 2026](https://bedroomproducersblog.com/2026/03/16/sonniss-gdc-2026-bundle/); [Freesound forum thread](https://freesound.org/forum/legal-help-and-attribution-questions/42190); official text at [sonniss.com/gdc-bundle-license](https://sonniss.com/gdc-bundle-license/) (not readable from this session)
- Freesound: licences are per sound. CC0 needs no credit and allows commercial use; CC BY allows commercial use with credit; CC BY-NC cannot be used in a commercial game. [S]/[3] — [Freesound FAQ](https://freesound.org/help/faq); [Freesound forum](https://freesound.org/forum/legal-help-and-attribution-questions/38292)
- Pixabay Content License: you may not "sell or distribute Content ... on a Standalone basis"; incorporating into "a greater work (e.g. adding it to a book, app, game)" is allowed. Some contributors register tracks with YouTube Content ID, so lawful use can still trigger claims on gameplay videos. [S] — [Pixabay licence summary](https://pixabay.com/service/license-summary/); [Pixabay FAQ](https://pixabay.com/service/faq/)
- ZapSplat: free (Basic) accounts must credit "ZapSplat" wherever reasonably possible; free downloads are MP3 only with download limits; an account is required; redistribution as standalone files and AI/ML training are prohibited; a paid subscription removes the attribution duty. [S] — [ZapSplat licence agreement](https://www.zapsplat.com/license-agreement)
- ZzFX (procedural sound effects): MIT ("Copyright (c) 2019 Frank Force"); npm `zzfx` 1.4.0 published 2026-10-01; `ZzFXMicro.min.js` is 1,226 bytes. [P] — [ZzFX LICENSE](https://raw.githubusercontent.com/KilledByAPixel/ZzFX/master/LICENSE); [npm: zzfx](https://registry.npmjs.org/zzfx)
- ZzFXM (tiny tracker music renderer on top of ZzFX): MIT ("Copyright (c) 2020 Keith Clark"); not published on npm under `zzfxm`. [P] — [ZzFXM LICENSE](https://raw.githubusercontent.com/keithclark/ZzFXM/master/LICENSE)
- jsfxr (sfxr port): public domain via the Unlicense; npm `jsfxr` 1.4.1 published 2026-05-05; `sfxr.js` 35,898 bytes. [P] — [jsfxr UNLICENSE](https://raw.githubusercontent.com/chr15m/jsfxr/master/UNLICENSE); [npm: jsfxr](https://registry.npmjs.org/jsfxr)

Coverage map (what each source is known to contain, from the findings above):

| Need | Likely source | Confidence |
|---|---|---|
| UI clicks, confirm, cancel, page turns | Kenney Interface Sounds / UI Audio (CC0) | High [S] |
| Footsteps, generic weapon foley, cloth, doors | Kenney RPG Audio (CC0) | High [S] |
| Coins | Kenney RPG Audio or ZzFX "pickup" presets | Medium (file list not seen) |
| Sword clashes, shield hits | Kenney Impact Sounds (unverified), Sonniss, Freesound CC0 | Low to medium |
| Arrow release and hit | Sonniss, Freesound CC0 | Low (no specific file verified) |
| Horses (gallop, whinny) | Sonniss, Freesound CC0 | Low |
| Crowd, battle and siege ambience | Sonniss, Freesound CC0 | Low |

### Inferences
- ZzFX is attractive for this game specifically: about 1 KB of code, zero audio files, good for UI blips, coin pickups and hit ticks. It sounds synthetic (8-bit-like), so it will not pass for steel or horses; use recorded samples for combat.
- Sonniss bundles are tens of gigabytes of WAV; the workflow is to download one year's bundle on a desktop, pick perhaps 30 to 60 files, trim to under 2 seconds each, convert to mono, and ship those. Embedding in a game is the intended use; the "no unchanged redistribution" rule is about reselling the sounds as sounds. Because the official licence text could not be read here, **read `License.pdf` inside the bundle before shipping.**
- Freesound hygiene: filter by licence "Creative Commons 0", download while logged in, and record the sound ID, uploader and licence at download time, because uploaders can later change the licence shown on the page.
- Pixabay is workable but is the weakest option on provenance: uploads are not vetted, Content ID claims can hit players' videos, and the licence is a custom one rather than CC0.
- ZapSplat's free tier (mandatory credit, MP3 only, account, download caps) is a "free tier" trap relative to CC0 sources; skip unless a specific sound is unavailable elsewhere.

### Gaps
- Kenney "Impact Sounds" pack: existence, file count and contents not confirmed this session.
- The file lists of the Kenney audio packs were not seen, so "coins" and "sword" coverage is assumed from tags.
- The current official Sonniss licence text (2026) was not read; AI-clause and redistribution wording are from secondary reports.
- No specific CC0 Freesound or OpenGameArt sound IDs for sword, arrow, horse or battle ambience were collected.

---

## 6. Music and audio file-size strategy

### Takeaway
Free medieval/fantasy music with a clean licence is mostly CC BY 4.0 (Kevin MacLeod, Alexander Nakarada, some OpenGameArt packs), which is fine for a sold game provided the credits screen carries the exact attribution; a few CC0 tracks exist on OpenGameArt. For Android, Ogg Vorbis and Ogg Opus decode on every supported version, while AAC in .m4a is the safe cross-platform choice if iOS Safari matters.

### Cited Findings
- Kevin MacLeod / incompetech: free licence is Creative Commons Attribution 4.0 ("No charge. Requires that you credit the music."); a paid licence exists for projects that cannot credit. Commonly used credit pattern: `"Track Title" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0`. [S]/[3] — [incompetech FAQ](https://incompetech.com/music/royalty-free/faq.html); [credit-line write-up](https://mubert.com/blog/incompetech-kevin-macleod-licence-credit-line)
- Alexander Nakarada: Bandcamp lists "Complete Discography (Creative Commons BY 4.0)" with "Commercial use allowed"; free-stock-music.com lists individual tracks (for example "Celtic Whispers", "Traversing the White Peaks") as CC BY 4.0 with 320 kbps MP3 downloads. [S] — [Alexander Nakarada on Bandcamp](https://alexandernakarada.bandcamp.com); [free-stock-music: Celtic Whispers](https://www.free-stock-music.com/alexander-nakarada-celtic-whispers.html)
- OpenGameArt CC0 music: RandomMind "Medieval: The Old Tower Inn" (CC0, tavern/kingdom); josepharaoh99 "CC0 - Cinematic Music" collection (battle theme, boss battle, victory theme; no attribution required); Ragnar Random "Orchestral and World Music Pack" (CC0). [S] — [Medieval: The Old Tower Inn](https://opengameart.org/content/medieval-the-old-tower-inn); [CC0 - Cinematic Music](https://opengameart.org/content/cc0-cinematic-music); [Orchestral and World Music Pack](https://opengameart.org/content/orchestral-and-world-music-pack)
- OpenGameArt CC BY 4.0 music: NorthFantasyMusic "Fantasy Music and Drum Loops Pack"; Of Far Different Nature "Essentials Pack for Fantasy Games - Loop Box #3". [S] — [Fantasy Music and Drum Loops Pack](https://opengameart.org/content/fantasy-music-and-drum-loops-pack)
- Pixabay music: usable inside a game, not as standalone files; Content ID registrations by some contributors can cause claims. [S] — [Pixabay FAQ](https://pixabay.com/service/faq/)
- Android platform decoders: AAC LC "YES" (all versions) in .m4a/.mp4/.aac; MP3 "YES"; Vorbis "YES" in Ogg; Opus decoder "Android 5.0+" in Ogg, MP4 and Matroska; FLAC "Android 3.1+"; PCM/WAVE "YES". [P] — [Android supported media formats](https://developer.android.com/media/platform/supported-formats)
- iOS Safari: WebM Opus arrived for `<audio>` in Safari 15 but `decodeAudioData()` initially failed; a developer reported consistent WebM Opus support from Safari 17.4 (March 2024). A 2019 WebKit report said neither Ogg Opus nor WebM Opus played in Safari; no result confirmed Ogg support has since landed. [S] — [WebKit bug 226922](https://bugs.webkit.org/show_bug.cgi?id=226922); [WebKit bug 238546](https://bugs.webkit.org/show_bug.cgi?id=238546); [WebKit bug 183852](https://bugs.webkit.org/show_bug.cgi?id=183852)
- howler.js detects codecs at runtime via `canPlayType` (opus in Ogg, m4a/aac, webm, caf and others) and accepts a list of sources per sound, playing the first supported one. [P] — [npm: howler (dist/howler.js, lines 277-287)](https://registry.npmjs.org/howler)

### Inferences
- Codec plan: the Android table is for the platform media stack; the Android System WebView is Chromium with its own bundled decoders, which play Ogg Vorbis, Ogg/WebM Opus, MP3 and AAC (background knowledge, not verified this session). For an Android-first Capacitor app, **Ogg Opus** gives the smallest files. If the PWA must also work on iPhones, ship **AAC-LC in .m4a** either as the only format or as a fallback listed second in howler's `src` array, because Ogg support in Safari is unconfirmed.
- Bitrates (rule of thumb, not sourced): music in stereo Opus at 64 to 80 kbps is about 0.5 to 0.6 MB per minute; AAC-LC at 96 kbps is about 0.72 MB per minute; MP3 needs about 128 kbps (0.96 MB per minute) for similar quality. Short sound effects in mono Opus at 32 to 48 kbps are typically 3 to 15 KB each. Ten minutes of music at 64 kbps Opus is about 4.8 MB, which will dwarf the current 1.1 MB app, so budget music deliberately (for example 3 to 5 loops of 60 to 90 seconds: map, town, battle, siege, defeat).
- Looping: MP3 and AAC add encoder padding that makes gapless loops click; Ogg Vorbis/Opus loop cleanly when decoded through Web Audio. Decode loops with `decodeAudioData` (howler's default Web Audio mode) instead of streaming through an `<audio>` element.
- Attribution logistics for CC BY: keep a `CREDITS.md` from day one with track title, author, source URL, licence and licence URL, and render it in an in-game Credits screen. CC BY 4.0 also requires noting if the track was modified (trimming to a loop counts as a modification; say "edited/looped").
- CC BY-SA, CC BY-NC and CC BY-ND tracks must be excluded: NC blocks selling, ND blocks trimming and looping, SA raises questions for a closed-source game. OpenGameArt also hosts GPL and "OGA-BY" licensed items, so filter to CC0 and CC BY.

### Gaps
- Scott Buckley: only a forum comment was found saying his Creative Commons licence allows commercial use with a specific credit; licence version (believed CC BY 4.0) not confirmed from scottbuckley.com.au.
- Alexander Nakarada's own site (serpentsoundstudios.com) was not reached; CC BY 4.0 is confirmed via his Bandcamp and a distributor.
- The exact incompetech credit wording was not read from the incompetech page itself.
- Whether current iOS Safari (18/26) decodes Ogg Opus or Ogg Vorbis was not established.
- No direct source for Android System WebView codec support was read (only the platform table).
- Track durations and file sizes for the named music were not collected.

---

## 7. JavaScript libraries usable without a build step

### Takeaway
Every library the game is likely to want is MIT, ISC, BSD or Apache-2.0 and ships a single-file UMD/IIFE build, with one exception in spirit: GSAP is free including for commercial use but under Webflow's custom "no charge" licence, not an open-source one. Several small ones (lz-string 4.8 KB, idb-keyval 4.8 KB, ZzFX 1.2 KB, howler core 27 KB) add almost nothing to the app.

### Cited Findings
All rows are [P], read from the npm registry and measured from the published tarball on 2026-12-29. "Global file" is the file to copy into `www/` and load with a classic `<script>`.

| Library | Licence | Latest (published) | Global/UMD file and measured size | Notes |
|---|---|---|---|---|
| [howler](https://registry.npmjs.org/howler) | MIT | 2.2.4 (2023-09-19) | `dist/howler.min.js` 36,173 B (gz 9,709); `howler.core.min.js` 26,924 B | No release since 2023; stable, still the standard |
| [zzfx](https://registry.npmjs.org/zzfx) | MIT | 1.4.0 (2026-10-01) | `ZzFXMicro.min.js` 1,226 B | Procedural sfx, active |
| [tone](https://registry.npmjs.org/tone) | MIT | 15.1.22 (2025-04-27) | `build/Tone.js` (5.4 MB package) | Heavy; overkill for playback |
| [gsap](https://registry.npmjs.org/gsap) | "Standard 'no charge' license: https://gsap.com/standard-license" | 3.15.1 (2026-11-04) | `dist/gsap.min.js` 73,357 B (gz 28,415) | **Custom licence, see below** |
| [animejs](https://registry.npmjs.org/animejs) | MIT | 5.1.0 (2026-12-16); 4.0.0 was 2025-04-03 | `dist/bundles/anime.umd.min.js` 131,263 B (gz 45,567) | Active; v4+ is much larger than v3 |
| [@tweenjs/tween.js](https://registry.npmjs.org/@tweenjs/tween.js) | MIT | 25.0.0 (2024-07-26) | `dist/tween.umd.js` 49,628 B unminified (gz 7,340) | Also bundled with three as `examples/jsm/libs/tween.module.js` |
| [motion](https://registry.npmjs.org/motion) | MIT | 15.0.3 (2026-12-15) | ES/CJS builds (1.1 MB package) | Active; ESM-first |
| [hammerjs](https://registry.npmjs.org/hammerjs) | MIT | 2.0.10 (2026-11-26); 2.1.0-rc.6 on 2026-12-05 | `hammer.min.js` 21,307 B (gz 7,412) | **Releases resumed in late 2026** after 2.0.8 sat unchanged for years |
| [interactjs](https://registry.npmjs.org/interactjs) | MIT | 1.10.29 (2026-11-22) | `dist/interact.min.js` 99,341 B (gz 29,233) | Drag/resize/gesture; active |
| [@use-gesture/vanilla](https://registry.npmjs.org/@use-gesture/vanilla) | MIT | 10.3.1 (2024-03-21) | ESM/CJS only | Needs a bundler or import map |
| [pixi.js](https://registry.npmjs.org/pixi.js) | MIT | 8.24.0 (2026-12-18) | 81 MB package, 3,924 files | Active; large 2D WebGL/WebGPU renderer |
| [three.quarks](https://registry.npmjs.org/three.quarks) | MIT | 0.18.0 (2026-11-17) | `dist/three.quarks.min.js` 186,681 B (gz 43,635) | **peerDependency `three >= 0.182.0`**: not compatible with the game's r149 |
| [three-nebula](https://registry.npmjs.org/three-nebula) | MIT | 13.3.0 (2026-09-19) | `dist/three-nebula.umd.js` | Particle system, UMD available |
| [@tsparticles/engine](https://registry.npmjs.org/@tsparticles/engine) | MIT | 4.6.0 (2026-11-13) | `tsparticles.engine.min.js` | DOM/canvas particles, active |
| [simplex-noise](https://registry.npmjs.org/simplex-noise) | MIT | 4.0.3 (2024-07-26) | ESM `dist/esm/simplex-noise.js` 18,735 B; no UMD | v4 is ESM/CJS only |
| [d3-delaunay](https://registry.npmjs.org/d3-delaunay) | ISC | 6.0.6 (2026-11-03) | `dist/d3-delaunay.min.js` 19,681 B (gz 7,072) | Voronoi for map regions |
| [delaunator](https://registry.npmjs.org/delaunator) | ISC | 5.1.0 (2026-03-23) | `delaunator.min.js` | |
| [easystarjs](https://registry.npmjs.org/easystarjs) | MIT | 0.4.4 (2020-10-18) | `bin/easystar-0.4.4.min.js` 10,026 B | Grid A*; unmaintained but tiny |
| [pathfinding](https://registry.npmjs.org/pathfinding) | (no licence field in npm metadata) | 0.4.18 (2016-05-10) | n/a | Abandoned; licence metadata missing |
| [ngraph.path](https://registry.npmjs.org/ngraph.path) | MIT | 1.6.1 (2025-11-18) | `dist/ngraph.path.umd.js` 7,726 B (gz 2,687) | Graph A*/NBA*, good for road networks between towns |
| [rot-js](https://registry.npmjs.org/rot-js) | BSD-3-Clause | 2.2.1 (2024-11-13) | `dist/rot.js` | Roguelike toolkit: dungeon generators, FOV, pathfinding |
| [seedrandom](https://registry.npmjs.org/seedrandom) | MIT | 3.0.5 (2019-09-17) | `seedrandom.min.js` 1,631 B | Seeded RNG |
| [idb-keyval](https://registry.npmjs.org/idb-keyval) | Apache-2.0 | 6.3.0 (2026-07-08) | `dist/umd.js` 4,815 B (gz 1,523) | IndexedDB key-value for saves |
| [localforage](https://registry.npmjs.org/localforage) | Apache-2.0 | 1.10.0 (2021-08-18) | `dist/localforage.js` | Not updated since 2021 |
| [lz-string](https://registry.npmjs.org/lz-string) | MIT | 1.5.0 (2023-03-04) | `libs/lz-string.min.js` 4,814 B (gz 1,413) | Save-game compression |
| [fflate](https://registry.npmjs.org/fflate) | MIT | 0.8.4 (2026-12-07) | `umd/index.js` 34,293 B (gz 13,186) | gzip/zip; also bundled with three |
| [pako](https://registry.npmjs.org/pako) | (MIT AND Zlib) | 3.0.3 (2026-10-26) | | |
| [three-mesh-bvh](https://registry.npmjs.org/three-mesh-bvh) | MIT | 0.10.1 (2026-12-09) | `build/index.umd.cjs` | Fast raycasts |
| [camera-controls](https://registry.npmjs.org/camera-controls) | MIT | 3.1.2 (2025-11-17) | | Touch-friendly three.js camera |
| [troika-three-text](https://registry.npmjs.org/troika-three-text) | MIT | 0.54.0 (2026-11-25) | `dist/troika-three-text.umd.js` | SDF text in three.js |

GSAP licence detail:
- GSAP's README: "Thanks to Webflow, GSAP is now 100% FREE including ALL of the bonus plugins like SplitText, MorphSVG ... even for commercial use!" and "GreenSock's standard "no charge" license can be viewed at https://gsap.com/standard-license". [P] — [GSAP README](https://raw.githubusercontent.com/greensock/GSAP/master/README.md)
- The licence took effect 30 April 2025 and is catalogued by licence databases as a distinct proprietary licence, "GSAP Standard No Charge 2025", not MIT. It is incorporated into Webflow's Terms of Service and Webflow can terminate it for non-compliance. [S] — [ScanCode LicenseDB entry](https://scancode-licensedb.aboutcode.org/gsap-standard-no-charge-2025.html); [Webflow announcement](https://webflow.com/blog/gsap-becomes-free)
- Reported restriction: using GSAP in tools that let users build visual animations without code, in competition with Webflow, needs Webflow's written permission. [3] — [GSAP forum thread](https://gsap.com/community/forums/topic/44709-clarification-on-gsap-licensing-for-a-wordpress-plugin/); [Pinegrow forum](https://forum.pinegrow.com/t/gsap-has-been-acquired-by-webflow/9906)
- A search summary also surfaced older wording from greensock.com/licensing saying a licence is needed "if your site or product requires a fee to use or join". That is the pre-2025 Club GSAP rule and conflicts with the 2025 "free even for commercial use" statement. [S] — [greensock.com/licensing](https://GreenSock.com/licensing); contradicted by [GSAP README](https://raw.githubusercontent.com/greensock/GSAP/master/README.md)

Capacitor plugins (all MIT, official unless noted) [P]:

| Plugin | Latest (published) | Latest 6.x line and peer dependency | Use in a game |
|---|---|---|---|
| [@capacitor/core](https://registry.npmjs.org/@capacitor/core) | 9.2.1 (2026-12-22) | 6.2.4 (2026-11-25) | The repo is three major versions behind |
| [@capacitor/haptics](https://registry.npmjs.org/@capacitor/haptics) | 9.0.0 | 6.0.3, peer `@capacitor/core ^6.0.0` | Impact/notification vibration |
| [@capacitor/screen-orientation](https://registry.npmjs.org/@capacitor/screen-orientation) | 9.0.3 | 6.0.4, peer `^6.0.0` | Lock landscape for battles |
| [@capacitor/status-bar](https://registry.npmjs.org/@capacitor/status-bar) | 9.0.4 | 6.0.3, peer `^6.0.0` | Hide/overlay status bar |
| [@capacitor/splash-screen](https://registry.npmjs.org/@capacitor/splash-screen) | 9.0.3 | 6.0.4, peer `^6.0.0` | Hold splash until assets load |
| [@capacitor/app](https://registry.npmjs.org/@capacitor/app) | 9.0.3 | 6.0.3, peer `^6.0.0` | Back button, pause/resume (autosave, mute) |
| [@capacitor/preferences](https://registry.npmjs.org/@capacitor/preferences) | 9.0.3 | 6.0.4, peer `^6.0.0` | Small settings store |
| [@capacitor/filesystem](https://registry.npmjs.org/@capacitor/filesystem) | 9.0.0 | 6.0.4, peer `^6.0.0` | Save export/import |
| [@capacitor/keyboard](https://registry.npmjs.org/@capacitor/keyboard) | 9.0.0 | 6.0.4, peer `^6.0.0` | Name-entry fields |
| [@capacitor/share](https://registry.npmjs.org/@capacitor/share) | 9.0.3 | n/a checked | Share a save or screenshot |
| [@capacitor-community/keep-awake](https://registry.npmjs.org/@capacitor-community/keep-awake) | 9.0.0 (2026-12-14) | its 6.0.0 declares peer `@capacitor/core >=7.0.0` | **Version numbers do not line up with Capacitor's**; find the release whose peer range includes 6 |
| [@capacitor-community/native-audio](https://registry.npmjs.org/@capacitor-community/native-audio) | 9.0.0 (2026-12-14) | n/a checked | Low-latency native playback if Web Audio lags |

- Each Capacitor plugin publishes a `dist/plugin.js` IIFE (the `unpkg` field), and `@capacitor/core` publishes `dist/capacitor.js` (8,806 bytes), so plugins can be loaded with classic script tags. [P] — [npm: @capacitor/core](https://registry.npmjs.org/@capacitor/core); [npm: @capacitor/haptics](https://registry.npmjs.org/@capacitor/haptics)

### Inferences
- Suggested minimal set for this codebase (all drop-in globals, about 60 KB total before gzip): `howler.core.min.js` (audio), `ZzFXMicro.min.js` (UI blips), `lz-string.min.js` + `idb-keyval` umd (saves), and plain Pointer Events for gestures. Add `ngraph.path` only if map routing needs it.
- Tweening: for HTML/CSS UI, CSS transitions and the built-in Web Animations API (`element.animate`) cost zero bytes and cover panel slides, fades and number pops. If a library is wanted, `@tweenjs/tween.js` (MIT, 7 KB gz) is the smallest; GSAP (28 KB gz) has the best timeline and easing tools and is free for a sold game, but is not open source: record the licence in the credits file and re-check it at release time since Webflow can change terms. anime.js v5 at 45 KB gz is now the largest of the three.
- Gestures: Hammer.js is no longer dead (2.0.10 in November 2026 and 2.1.0 release candidates in December 2026), which contradicts the common advice that it is abandoned. Even so, pinch-zoom and drag on a canvas map need only about 60 lines of Pointer Events code with `touch-action: none`, which avoids a dependency.
- Particles: three.quarks now requires three r182+, so it is unusable with the shipped r149 unless three is upgraded. With r149, a hand-rolled `THREE.Points` or instanced-quad emitter (dust, blood, arrows, embers) is the cheapest path.
- PixiJS is not worth adopting: the map is already canvas 2D and battles are three.js; a second renderer adds megabytes.
- Haptics: `navigator.vibrate()` works in Android WebView and Chrome but not in iOS Safari (background knowledge, unverified here); `@capacitor/haptics` gives proper impact styles on both. Use the Capacitor plugin when `window.Capacitor` exists and fall back to `navigator.vibrate`.
- Capacitor 6 is now three major versions old (9.2.1 current). The 6.x line still received a core release in November 2026, and the 6.x plugins are installable, but Google Play target-API requirements will eventually force an upgrade. This is a maintenance risk, not a licensing one.
- Apache-2.0 (idb-keyval, localForage, sharp) is fine for commercial closed-source use; it asks that the licence and any NOTICE file be included.

### Gaps
- The full text of the GSAP standard licence was not read (gsap.com blocked). The "no competing visual animation builder" restriction is from forum posts and does not affect a game, but should be confirmed.
- PixiJS, three-nebula, tsparticles and Tone.js single-file bundle sizes were not measured.
- Whether `navigator.vibrate` is honoured inside the Capacitor Android WebView on current Android versions was not verified.
- Maintenance status is inferred from npm publish dates only; open-issue counts and repository activity were not checked (github.com blocked).
- The correct `@capacitor-community/keep-awake` version for Capacitor 6 was not pinned down.

---

## 8. Current three.js distribution, and using ES modules and addons offline with no bundler

### Takeaway
three.js no longer ships any global (non-module) build: `build/three.js` and `build/three.min.js` were deprecated at r150 and removed at r160/r161, and the current release (r188, December 2026) ships only ES modules, with even its CommonJS entry reduced to a deprecated shim. The game's r149 file is from January 2023 and is among the last versions with a global build; moving forward means an import map plus local copies of `three.module.js`, `three.core.js` and the needed addons.

### Cited Findings
- Latest npm release is `three` 0.188.0, published 2026-12-21, MIT. [P] — [npm: three](https://registry.npmjs.org/three)
- The 0.188.0 `build/` folder contains exactly: `three.cjs` (631 B), `three.core.js` (1,500,994 B; gz 296,460), `three.module.js` (675,006 B; gz 133,987), `three.webgpu.js` (1,437,729 B), `three.nodes.js`, `three.tsl.js`. There is no `three.js`, `three.min.js` or any minified file. [P] — [npm: three tarball](https://registry.npmjs.org/three/latest)
- `three.module.js` starts by importing from `'./three.core.js'`, so both files are required (about 2.18 MB raw, about 430 KB gzipped together). [P] — [npm: three tarball](https://registry.npmjs.org/three/latest)
- `three.cjs` says: "The CommonJS build of three is deprecated. three is ESM-only going forward; this entry now re-exports the ES module via require(esm) and will be removed in a future release." [P] — [npm: three tarball](https://registry.npmjs.org/three/latest)
- Migration guide, r149 → r150: "The build files `build/three.js` and `build/three.min.js` are deprecated with r150+, and will be removed with r160. Please use ES Modules or alternatives". [P] — [three.js Migration Guide](https://raw.githubusercontent.com/wiki/mrdoob/three.js/Migration-Guide.md)
- Migration guide, r160 → r161: "The build files `build/three.js` and `build/three.min.js` have been removed." [P] — [three.js Migration Guide](https://raw.githubusercontent.com/wiki/mrdoob/three.js/Migration-Guide.md)
- Migration guide, r147 → r148: "The `examples/js` directory has been removed. Addons like `GLTFLoader` or `OrbitControls` are now only available as ES6 modules in the `examples/jsm` directory." [P] — [three.js Migration Guide](https://raw.githubusercontent.com/wiki/mrdoob/three.js/Migration-Guide.md)
- Release dates: r149 2023-01-26; r160 2023-12-22; r172 2024-12-31. [P] — [npm: three](https://registry.npmjs.org/three)
- Package `exports` map: `"."` → build, `"./addons/*"` → `./examples/jsm/*`, `"./webgpu"` → `./build/three.webgpu.js`, `"./tsl"` → `./build/three.tsl.js`. [P] — [npm: three tarball](https://registry.npmjs.org/three/latest)
- `examples/jsm/loaders/GLTFLoader.js` (119,952 B; gz 26,189) imports from the bare specifier `'three'` and from `'../utils/BufferGeometryUtils.js'` (41,512 B) and `'../utils/SkeletonUtils.js'` (11,535 B). [P] — [npm: three tarball](https://registry.npmjs.org/three/latest)
- Bundled addon libs include `meshopt_decoder.module.js` (28,989 B; gz 7,662), `fflate.module.js`, `tween.module.js`, `stats.module.js`, `lil-gui.module.min.js`, plus `draco/` and `basis/` folders; loaders include `DRACOLoader.js` (19,155 B) and `KTX2Loader.js` (37,526 B). [P] — [npm: three tarball](https://registry.npmjs.org/three/latest)

### Inferences
- **The game is blocked from glTF today.** It ships r149 as a global, but the last global `GLTFLoader` (`examples/js/loaders/GLTFLoader.js`) was in r147; r149 only has the ES-module loader. Options:
  1. **Stay on r149 global, add a module island.** Keep `three.min.js` as is and load glTF through a small `<script type="module">` that imports r149's `examples/jsm/loaders/GLTFLoader.js`. That loader imports `'three'`, which via an import map would pull in a second copy of three (the module build), so loaded objects would be instances of a different `THREE` than the global. This is a known source of "not an instance of THREE.Object3D" bugs. Not recommended.
  2. **Downgrade to r147 globals** (`three.min.js` + `examples/js/loaders/GLTFLoader.js`). Works with zero architecture change, but freezes the engine at a December 2022 release.
  3. **Move to current ES-module three with an import map and expose it as a global** (recommended). Copy `build/three.module.js`, `build/three.core.js` and the needed files from `examples/jsm/` into `www/lib/three/`, keeping the relative layout (`loaders/`, `utils/`, `libs/`), then:

     ```html
     <script type="importmap">
     { "imports": { "three": "./lib/three/three.module.js",
                    "three/addons/": "./lib/three/addons/" } }
     </script>
     <script type="module">
       import * as THREE from 'three';
       import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
       import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
       import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
       window.THREE = Object.assign({}, THREE, { GLTFLoader, SkeletonUtils, MeshoptDecoder });
       window.dispatchEvent(new Event('three-ready'));
     </script>
     ```

     The import map must appear before any module script. Module scripts are deferred, so classic scripts that touch `THREE` at parse time (`battle3d.js`, `troops.js`) must wait for the `three-ready` event or be started from the module. The ES namespace object is frozen, hence the `Object.assign` copy before adding properties.
- Size impact of option 3: about 2.3 MB raw for core + module + GLTFLoader and its two utilities, versus 0.6 MB today. An APK/AAB compresses assets, so the installed cost is closer to the gzipped figure (about 470 KB versus roughly 150 KB). The files are unminified in the npm package; minifying them once with a tool such as `esbuild --minify` (run by hand, not as a project build step) would roughly halve the raw size.
- Jumping r149 → r188 crosses about 39 releases of breaking changes (colour management defaults, lighting units, removed legacy geometry classes). The migration guide itself recommends upgrading "in increments of 10". Budget this as real work with visual regression checks on the battle scene.
- Offline and origin rules: ES modules do not load from `file://`. Capacitor serves the app from a local `https://localhost` origin and the PWA from its own origin, so both work, but double-clicking `index.html` will not. Add every module file to the service worker's precache list in `www/sw.js`.
- Import maps need a reasonably current browser engine (Chrome/WebView 89+, Safari 16.4+; background knowledge, not verified this session). Very old Android WebViews would need the `es-module-shims` polyfill.
- WebGPU builds (`three.webgpu.js`) are not needed; the WebGL renderer in `three.module.js` is the right target for phone WebViews.

### Gaps
- threejs.org was unreachable, so the official Installation manual's current import-map wording was not read; the approach above is derived from the package layout and exports map.
- Whether r160 itself still contained `build/three.min.js` (the guide lists removal under "r160 → r161" but the earlier note says "removed with r160") was not resolved by inspecting that tarball.
- Minimum browser versions for import maps were not verified from a primary source.
- No test was run in this repo; the snippet is untested against the game's scripts.

---

## 9. Free tools

### Takeaway
The asset pipeline can be fully free: Blender for conversion and editing, glTF-Transform or gltfpack to shrink models, sharp or Squoosh for images, ffmpeg and Audacity for audio. Mixamo animations may be embedded in a commercial game but must not be redistributed as raw files, and Azgaar's generator is MIT-licensed software.

### Cited Findings
- glTF-Transform CLI: MIT, `@gltf-transform/cli` 4.5.1 published 2026-09-28. [P] — [npm: @gltf-transform/cli](https://registry.npmjs.org/@gltf-transform/cli)
- gltfpack and meshoptimizer: MIT, both 1.3.0 published 2026-09-25. [P] — [npm: gltfpack](https://registry.npmjs.org/gltfpack); [npm: meshoptimizer](https://registry.npmjs.org/meshoptimizer)
- three.js ships the matching runtime decoder, `examples/jsm/libs/meshopt_decoder.module.js` (28,989 B), and `GLTFLoader` supports it via `setMeshoptDecoder`. [P] — [npm: three tarball](https://registry.npmjs.org/three/latest)
- sharp (image conversion/resizing in Node): Apache-2.0, 0.35.6 published 2026-11-28. [P] — [npm: sharp](https://registry.npmjs.org/sharp)
- SVGO: MIT, 4.1.0. [P] — [npm: svgo](https://registry.npmjs.org/svgo)
- Azgaar's Fantasy Map Generator: MIT. [P] — [Azgaar LICENSE](https://raw.githubusercontent.com/Azgaar/Fantasy-Map-Generator/master/LICENSE)
- Mixamo: Adobe's FAQ, as quoted in Adobe community threads, says characters and animations may be used royalty-free "for personal, commercial, and non-profit projects, including ... video games"; credit to Adobe/Mixamo is not required; not allowed are "blueprints, templates, or asset packages for video game engines which redistribute character or animation raw files". Community reading: the files must be baked into the game, not offered as separate downloadable assets. [3] — [Adobe community: Mixamo FAQ thread](https://community.adobe.com/t5/mixamo-discussions/mixamo-faq-licensing-royalties-ownership-eula-and-tos/td-p/13234775); [Adobe community: Mixamo in a published app](https://community.adobe.com/questions-696/mixamo-licence-animations-in-a-published-app-1660866)
- Android WebView image decoders: WebP decode "Android 4.0+" (lossless and transparency 4.2.1+); AVIF decode "Android 12+". [P] — [Android supported media formats](https://developer.android.com/media/platform/supported-formats)

### Inferences
- Model pipeline: download glTF, open in Blender only if edits are needed (delete unused bones/animations, merge meshes), then `gltf-transform optimize in.glb out.glb --compress meshopt --texture-compress webp --texture-size 256` (or `gltfpack -i in.glb -o out.glb -cc`). For KayKit assets, first shrink the shared atlas to 128px as the author suggests and reference one copy of it instead of embedding it in every GLB. Expect low-poly characters with a handful of animations to land in the tens to low hundreds of KB each; animation clips are usually the bulk, so strip the ones the game does not play.
- Prefer Meshopt over Draco: the decoder is 29 KB of JS with embedded WASM, versus Draco's separate multi-hundred-KB WASM files that must also be shipped offline.
- Images: WebP at quality 75 to 80 for scenes and lossless/near-lossless WebP for icons is safe on every Android version the app can target; AVIF is smaller but needs Android 12+ in the platform table, so use WebP unless the minimum is raised. The scene banners specified in `ART.md` as 1200 × 450 JPG would be roughly 40 to 80 KB each as WebP (estimate, not measured).
- **Mixamo and a web game:** in a Capacitor app or PWA, GLB files sit in the package as ordinary files that anyone can extract. That is the normal situation for any shipped game and is generally read as "embedded", not "redistributed as a product", but it is an interpretation of a secondary-sourced FAQ. Lower-risk alternative: use the CC0 KayKit and Quaternius animations, which carry no such condition. Mixamo also requires an Adobe account and is a service Adobe could change.
- Azgaar: MIT covers the program. Exported maps are the user's output, and the author is widely reported to allow commercial use, but the generator embeds its own assets in exports (heraldry emblems, fonts, relief icons) whose licences would need checking if an exported SVG were shipped as is. For this game, the lower-risk use is as a design aid: generate geography and names, then redraw in the game's own canvas renderer.

### Gaps
- Not researched this session (no source read; listed from the brief only): Blender (GPL; output files are not covered by the GPL per the Blender Foundation, to be confirmed), Squoosh, Audacity, ffmpeg, LibreSprite, Piskel, Material Maker. None of these impose terms on the assets they produce as far as is commonly understood, but that was not verified.
- The Mixamo FAQ on helpx.adobe.com and Adobe's general terms were not read directly; all Mixamo statements are from Adobe community forum quotations.
- Azgaar's own statement on output licensing (wiki/FAQ) was not read, and the licences of assets embedded in its exports were not checked.
- Real compression ratios for the specific packs were not measured (no archives downloaded).

---

## 10. AI-generated art: copyright and store policy

### Takeaway
AI-generated art can be shipped and sold, but in the US purely prompt-generated images are not protected by copyright, so the developer cannot stop others copying those specific images; Steam requires disclosing AI-generated content that players see, while Google Play's AI policy is aimed at apps that generate content for users and has no general labelling rule for pre-made AI art.

### Cited Findings
- US Copyright Office, "Copyright and Artificial Intelligence, Part 2: Copyrightability" (released 29 January 2025): "purely AI-generated material" produced from prompts is not copyrightable because prompts "function as instructions that convey unprotectable ideas" and do not control the expression; protection can exist where "a human-authored work is perceptible in an AI output", or a human makes "creative arrangements or modifications of the output"; using AI as an assisting tool or including AI material in a larger human-made work "does not bar copyrightability". [S] — [US Copyright Office announcement](https://copyright.gov/newsnet/2025/1060.html); [Library of Congress blog](https://blogs.loc.gov/copyright/2025/02/inside-the-copyright-offices-report-copyright-and-artificial-intelligence-part-2-copyrightability/)
- Steam: since January 2024 developers disclose AI use in a content survey, split into pre-generated and live-generated content, and Valve shows the disclosure on the store page. In January 2026 Valve narrowed the form to "AI-generated content that is consumed by players"; behind-the-scenes "efficiency tools" (for example coding assistants) no longer need disclosure. Developers remain responsible for AI content in the game and on the store page. [3] — [PC Gamer, January 2026](https://www.pcgamer.com/software/ai/steam-updates-ai-disclosure-form-to-specify-that-its-focused-on-ai-generated-content-that-is-consumed-by-players-not-efficiency-tools-used-behind-the-scenes/); [TechPowerUp, 16 January 2026](https://www.techpowerup.com/345302/steam-ai-disclosure-gets-clarification-for-ai-in-dev-tools)
- Google Play "AI-Generated Content" policy: covers apps that generate text, image, voice or video from user prompts (chatbots, text-to-image apps and similar); such apps must prevent restricted content and "must contain in-app user reporting or flagging features". It excludes apps that merely host AI content or use AI to improve an existing feature. No general disclosure or labelling requirement for apps containing pre-made AI assets was found. [S] — [Google Play: Understanding the AI-Generated Content policy](https://support.google.com/googleplay/android-developer/answer/14094294)
- August 2026 Android Developers Blog post reiterated stricter requirements for generative-AI apps, focused on non-consensual intimate imagery. [S] — [Android Developers Blog, August 2026](https://android-developers.googleblog.com/2026/08/ensuring-safety-genai-preventing-non-consensual-intimate-content.html)
- Asset-licence AI clauses seen in this research: Sonniss (AI/ML training prohibited, secondary), ZapSplat (AI/ML training prohibited), Sketchfab Standard License with NoAI tag (generative-AI use prohibited). These restrict using the assets *to train or prompt AI*, not using them in a game. [S]/[3] — [ZapSplat licence](https://www.zapsplat.com/license-agreement); [Sketchfab NoAI post](https://sketchfab.com/blogs/community/restricting-generative-ai-use-of-free-models); [GameFromScratch on Sonniss](https://gamefromscratch.com/sonniss-27-5gb-sound-effect-giveaway-at-gdc-2024/)

### Inferences
- The repo's `ART.md` is a prompt sheet for AI-generated scene banners, title art and map icons. Consequences: (a) on Steam, tick "pre-generated" AI content and describe it (art); the January 2026 change means AI-written code alone would not need disclosure, but AI-made pictures shown to players do; (b) on Google Play, a game that only ships pre-made AI images is outside the AI-Generated Content policy as summarised, but ordinary content and IP policies still apply; (c) the images themselves probably have thin or no US copyright protection unless meaningfully edited by a human, while the game's code, text, design and the selection and arrangement of art remain protected.
- The second risk with AI art is the generator's own terms: some services restrict commercial use on free tiers or claim rights in outputs. Check the terms of whichever generator is used and keep a record of the plan in force when each image was made.
- Do not feed Sonniss, ZapSplat or NoAI-tagged Sketchfab assets into an AI tool (for example to "remix" a sound or upscale a texture); that is the one use those licences single out.
- Mixing CC0 human-made packs (Kenney, KayKit, Quaternius) with AI-generated banners is legally unproblematic, but style consistency is a quality risk: low-poly flat-shaded 3D battles next to painterly AI banners will look like two games unless one direction is chosen deliberately.
- A portion of the Steam audience reacts negatively to AI art disclosures; that is a market consideration, not a policy one.

### Gaps
- Valve's own Steamworks documentation and content-survey wording were not read (store.steampowered.com blocked); Steam findings are from press coverage, and sources conflicted on how strictly the disclosure is enforced.
- Google Play's developer policy centre was not read directly beyond the search summary; whether Play Console now asks any AI-content question at submission was not established.
- Law outside the US (UK computer-generated works provision, EU AI Act transparency rules) was not researched.
- No check was made for US court rulings or Copyright Office updates after January 2025.
- Apple App Store policy was not researched (the brief named Google Play and Steam).

---

## Cross-cutting licence checklist (applies to every section)

### Takeaway
Four habits cover almost every licence risk found: keep a credits file from day one, keep each licence text beside the asset, re-read the licence inside the download, and exclude anything NC, ND, SA, "personal use" or account-gated.

### Cited Findings
- CC0 sources confirmed this session: KayKit [P], Kenney [S], Quaternius [S], Poly Haven [S], ambientCG [S], selected OpenGameArt items [S], jsfxr (Unlicense) [P]. Sources: [KayKit LICENSE.txt](https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0/main/LICENSE.txt); [kenney.nl/support](https://kenney.nl/support); [polyhaven.com/license](https://polyhaven.com/license); [docs.ambientcg.com/license](https://docs.ambientcg.com/license)
- Attribution-required sources: game-icons.net CC BY 3.0 [P]; Kevin MacLeod CC BY 4.0 [S]; Alexander Nakarada CC BY 4.0 [S]; ZapSplat free tier [S]. Sources: [game-icons license.txt](https://raw.githubusercontent.com/game-icons/icons/master/license.txt); [incompetech FAQ](https://incompetech.com/music/royalty-free/faq.html); [Nakarada Bandcamp](https://alexandernakarada.bandcamp.com); [ZapSplat licence](https://www.zapsplat.com/license-agreement)
- Custom (non-CC, non-OSI) licences: GSAP "Standard no charge" [P]; Pixabay Content License [S]; Sonniss GDC licence [3]; Mixamo/Adobe terms [3]; Sketchfab Standard License [S]. Sources: [GSAP README](https://raw.githubusercontent.com/greensock/GSAP/master/README.md); [Pixabay licence summary](https://pixabay.com/service/license-summary/); [Sketchfab NoAI post](https://sketchfab.com/blogs/community/restricting-generative-ai-use-of-free-models)
- Partly paywalled "free" sources: Quaternius ("60-70% of my pack is completely free") [S]; KayKit ("+2 in the EXTRA tier", units "in the extra version") [P]; ZapSplat [S]. Sources: [Quaternius Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html); [KayKit Medieval Hexagon README](https://raw.githubusercontent.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0/main/README.md)

### Inferences
- Suggested files to add to the repo when assets are adopted: `CREDITS.md` (asset, author, URL, licence, date downloaded, modifications) and a `www/licenses/` folder holding OFL texts, MIT/ISC/Apache notices for libraries, and the CC BY credit lines, surfaced through an in-game Credits/Licences screen. MIT, ISC, BSD and Apache all require their notice to ship with the app even though no visible credit is needed.
- The lowest-friction legal profile for a sold game is: CC0 art and sound (KayKit, Kenney, Quaternius, ambientCG, Poly Haven, CC0 Freesound/OpenGameArt), OFL fonts, MIT/ISC libraries, with CC BY limited to game-icons.net and a handful of music tracks, all of which fit on one credits screen.

### Gaps
- Because most asset sites were unreachable from the research sandbox, the [S] items rest on search-engine summaries of the primary pages. Hosts that would need to be allowed to verify first-hand: kenney.nl, quaternius.com, itch.io, opengameart.org, polyhaven.com, ambientcg.com, game-icons.net, sonniss.com, incompetech.com, pixabay.com, freesound.org, gsap.com, threejs.org, helpx.adobe.com, store.steampowered.com, fonts.google.com, poly.pizza, sketchfab.com.
- No asset archive was downloaded, so file counts, sizes and poly counts for art and audio packs are as stated by the sources, not measured.
