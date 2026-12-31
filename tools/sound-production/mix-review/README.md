# DT3-07 — actual native combat sound mix (Dot, 31 December 2026)

This is the effect-only compressed output of the real native audio mixer, not a montage of source files. Two isolated fixtures at 800×360, SFX on, music off; one 202-actor native field battle at normal speed (100 troops + one leader per side, 30 footmen, 25 spearmen, 30 bows, 15 cavalry), and one initial rank-E native gate with spear. Recording tapped the WebAudio compressor output into a MediaStreamDestination in a scratch browser instrumentation context; the real destination remained connected, no game source/routing/levels changed. Native simulation and timing continued in real time. 378 effects decoded, no fallback after warm, no audio context or browser errors.

| Sample | Duration | Accepted plays | Rate/concurrency drops | Main cues | Integrated loudness | True peak | Loudness range |
|---|---:|---:|---:|---|---:|---:|---:|
| Field | 22.50 s | 215 | 278 | 73 sword, 42 hit, 33 bow, 33 spear | -20.1 LUFS | -6.5 dBFS | 2.7 LU |
| Gate | 22.03 s | 76 | 13 | 22 spear swing, 19 monster, 19 hit, 11 male effort | -26.8 LUFS | -8.1 dBFS | 4.6 LU |

Measured with FFmpeg ebur128 and volumedetect. The field consumes roughly three times as many cues and is 6.7 LU louder; neither reached clipping, and both are well below full-scale peaks. The field's narrow loudness range suggests dense sustained sound rather than overload. These are native mixer measurements, not subjective listening or phone-speaker output. All original recorded sources remain the existing verified CC0 sound pack and are documented in www/snd/provenance.json. No sound asset or game script was changed. A combined MP3 for owner listening preserves original relative levels (field first, one second silence, gate second).

If the field sounds relentless on a real phone, investigate the field-only cue timing or mix, not individual clip replacement: the recorded gate is much less dense. Physical loudspeaker audition remains open, and no global volume/gain changes were made.
