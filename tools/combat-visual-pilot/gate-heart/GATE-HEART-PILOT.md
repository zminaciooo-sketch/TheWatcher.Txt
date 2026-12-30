# The Heart of the Gate — exact deep boss artwork

D-21/D-23, 30 December 2026. **Test-only artwork-ready directional atlas; no simulation or shipped slot changes.** Exact current native identity is SV.deep && e.k==='boss' && !e.duel && e.n==='The Heart of the Gate' and e.sig==='breathin' when signature available. Do not assign by broad creature type or to any ordinary gate lord. Existing signature "The Gate Breathes In" (heart) pulls creatures and then collapses the roof; all actual pull, warning, collapse, damage, HP and status rendering remains game-driven.

- Original 2×2 source atlas: front southeast and rear northeast heart core with obsidian rib cage, crimson crystal core and thorn halo; separately articulated paired tendrils, shared in both views. Alpha haze in top background removed by connected opaque component extraction. The true transparent gutter at row 653 is used; no source piece cut.
- Floating pose with pulse of existing red painted facets, bob, sway and inward arm closure in the cast. No baked telegraph, damage, projectiles, particles or new simulation.
- Two 640×1280 RGBA directional sheets, four columns of 160×160 cells, index 0–7 idle, 8–19 hover/move, 20–31 artwork-only cast. Anchor (80,116). Opposite diagonals mirror. Suggested world-cell size 228 purely visual, retain all native collision/attack semantics.

## Verification

64 decoded frames, 56 distinct, no edge-alpha leakage (max border alpha zero); visible area >2 alpha 4973–5841 pixels. Visually inspected both directional poses and contrast on prior slate floor. Silent 4.8-second 960×560 MP4 is a drawing proof, not gameplay or performance test. Source, exact prompt, scripts, contrast and motion galleries and QA JSON retained. Reproduce with rig-gate-heart.py (Pillow, NumPy, scipy), preview-gate-heart.py (Pillow, ffmpeg and prior ../gate-floor/floor-tile.png). No credits purchased. No www changes or push in this stage. All 14 current named MON bosses plus the exact deep Heart now have prepared candidate art (960 frames, 30 directional sheets); root owns renderer integration and testing.
