# DT5-02 sacked market-town banner

Cycle 234 registered `scene/town-sacked.jpg` for all three market towns. Built-in ImageGen, one 2048×768 original; lossless WebP source preserved, final JPEG 1200×450 RGB, Lanczos, quality 91, optimize=True, subsampling=0. Exact prompt in prompt.txt; references are existing town-grain, town-herb and market scene art. No game script or playtest edits.

Source SHA256: fc989171c56897ff0f94a50fa2e01a9e21bd1810b8585acbc83da4e98497dba5

Runtime SHA256: fc7ec111380ea0662962d362446755f617f12dd88e306d6d4e54249dff47efbb

Native browser proof: actual prior successful raid save DT5 (Yuna Im, day 18, Millbrook sacked for 14 days), loaded unchanged under cycle 236 plus candidate art/manifest. At 800×360 the 760×84 crop keeps barred door, shuttered stall, empty lane and visible cart top; at 360×800 (328×118) all are visible. All three native market-town routes checked in separate staged sacked states, both orientations, eight cases incl. real save. All decoded 1200×450; no page errors. Native proof and exact data here. Android physical device remains unverified. Cache bump for director.

Independent neutral portrait follow-up: DT3-03 on cycle 236, 3 fresh worlds, all cast spawned for audit including late arrivals (not natural play), exact native `partFace` after decode: 318/318, including all 27/27 neutral portraits. Gallery is actual renderer output at runtime, contact sheet crops only. No neutral art pack needed.

To reproduce the JPEG with Pillow: `Image.open("town-sacked-source.webp").convert("RGB").resize((1200,450),Image.Resampling.LANCZOS).save("town-sacked.jpg",quality=91,optimize=True,subsampling=0)`.
