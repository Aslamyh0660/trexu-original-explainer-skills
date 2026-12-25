# DECISIONS — Japan / ChatGPT video
- Audio: Auphonic (free, Google login) — denoise 12 dB dynamic, leveler, AutoEQ, −16 LUFS, WAV. Auphonic jingle: 8.08 s at start, ~4.9 s at end; trimmed to auph 8.08–909.90 (offset verified identical at start/end and in all 30 windows of 30 s → no mid-file insertion). Whisper check: first 30 s starts with «ژاپن سی‌وهشت درصد…», last 30 s ends with «بدرود»; every whisper segment matches script.txt (no unscripted speech/ad read).
- Note: the script line «هزینه آموزش هم تقریباً هر سال سه‌ونیم برابر شده» is NOT in the recording; 3.5x still shown next to 5x.
- Pacing: 22 gaps >0.6 s (−42 dBFS) shortened to ~0.40–0.55 s, 12 ms crossfades → audio/voice.wav 891.92 s = master clock.
- Alignment: faster-whisper medium + char difflib (tx/align.py, tx/cues.py, 208 cues) → rm/src/timing.json.
- Visuals: Remotion project rm/ (node_modules symlinked to mg/rm), 47 scenes in 6 files, persistent maroon background + slow petals, soft transitions (fade/zoom/drift/lift/sun-wipe), 9 chapter cards. No corner watermark; T logo only on end card. No letterbox.
- Music: 7 fresh Kevin MacLeod tracks (music/mix.py), ~22 dB under voice, ducked. SFX synthesized (music/sfx.py), 110 soft events.
- Final check (out/final.mp4, 891.93 s): whisper on the final mix — first 30 s opens with «ژاپن سی‌وهشت درصد…», last 30 s ends with «…روز خوبی داشته باشی / بدرود»; no jingle or ad audible/transcribed. 12 frames pulled from the mp4 look right (Persian joined, full 16:9, no watermark during the content, T logo only on end card).
