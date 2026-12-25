# Brief: «چرا ژاپن چت‌جی‌پی‌تی خودشو نداره؟» — full motion-graphics video

User: Hossein (Persian YouTube channel "Hossein Trexu", AI/CS explainers). Build the finished 1920x1080 video.

## Inputs (/workspace/work/japan/)
- voice_raw.m4a — RAW narration, ~902 s (15:02). Not denoised.
- script.txt — exact script he read (Persian).
- thumb.png — thumbnail; defines the look. Text: «کشور ربات‌ها / مغز خرید».

## Previous production to reuse (strongly recommended)
- /workspace/work/mg/ — Remotion project used for an earlier video (model-collapse). Read mg/BRIEF.md, mg/DECISIONS.md, mg/STORYBOARD.md, mg/ASSETS.md for the full pipeline: faster-whisper alignment → cue times, Remotion scenes, chunked render (1800 frames, H.264 crf 18), concat, mux. node_modules/Chrome headless are already installed in /workspace/work/mg/rm. Copy the project into /workspace/work/japan/rm and rewrite scenes; do not damage the old project.
- Fonts: /workspace/work/Vazirmatn-*.ttf, /workspace/work/fonts. Watermark: /workspace/work/watermark_T_150.png (white T, bottom corner, subtle).
- Old music in /workspace/work/music — do NOT reuse those tracks (fresh music each video).

## Audio pipeline (do in this order)
1. Denoise on Auphonic (auphonic.com; saved login, signs in with Google aslamyh04@gmail.com, free plan) using the browser tool: upload voice_raw.m4a, enable denoise/leveler, download the result. Then trim the Auphonic jingle from the start AND end (detect it; it's music, not voice). If Auphonic truly cannot be reached after 2 tries, fall back to a careful local denoise (e.g. ffmpeg afftdn/arnndn + loudnorm) and say so in your report.
2. Tighten pacing: shorten long silences/gaps between sentences (e.g. any gap > ~0.6 s → ~0.35–0.45 s), keep it natural, never cut words or breaths mid-word. This tightened file is the MASTER CLOCK.
3. Align script to the tightened voice (faster-whisper + char-level difflib like mg/) → cue times per sentence/keyword.

## Look (from the thumbnail)
- Background: very dark maroon-black (≈ #0E0406 / #160609), NOT pure black; faint dot grid, soft vignette, very light grain.
- Accent: crimson/neon red-pink (≈ #FF2D55, deep #B3123A), soft glow used sparingly. White #F5F5F7 for primary text, muted grays for secondary.
- Motifs: big rising-sun circle, torii gate silhouette, sakura petals drifting slowly, a sleek black robot head (flat vector, angular, one crimson eye glow), a receipt/barcode strip (the "bought brain" idea: SoftBank buying a piece of OpenAI). Japanese flavor but clean, flat vector, no AI imagery, no stock photos.
- Text style mirrors the thumbnail: line 1 white, key word/number large in crimson. Vazirmatn Black/Bold for Persian; Space Grotesk/Inter for Latin; LATIN digits for numbers (64.6B$, 13%, 286B, 1.1B, 250x, 5x, 3.5x, 38%, 1999, 256, 101, 1121, 2030, 10 trillion ¥).
- Only short keywords/labels/numbers/names on screen (≤5 words). NO subtitles, no full narration sentences.

## Motion — user's words: «نرم و روون» (soft and flowing)
- Smooth eased/spring motion, slow camera drifts and gentle push-ins in one continuous world; elements draw on, count up, mask-reveal; soft motivated transitions (morph, match cut, petal/sun wipe, zoom-through). No jarring hard hits, no glitch effects, no shaking. Calm and premium, not cluttered: one clear idea per shot. New visual beat every ~2–4 s synced to speech; never static for long.
- Sections (map to script paragraphs), each with a soft chapter title card:
  1. Hook: robots 38%, Toyota/Sony/shinkansen → ChatGPT/Gemini/Claude all "USA", China models → Japan empty slot → the question.
  2. The number: 64.6B$ counter, ~13% OpenAI pie slice, receipt printing from robot head (thumbnail callback). Three reasons (پول، فرهنگ، پلتفرم) + two bets (ربات، کوانتوم) as a roadmap.
  3. Why LLMs are expensive: text → tokens → next-word prediction; scaling law log-log line; Epoch AI 5x/yr compute, 3.5x/yr cost; chips, datacenter, power/cooling, researchers.
  4. Reason 1 — Money: bar 286B$ USA vs 1.1B$ Japan (250x), IMF startups smaller, "9 of 10 fail, 1 pays for 100".
  5. Reason 2 — Corporate culture: kaizen line (engine 10 years, production line, robot repeating 1000x) vs frontier-lab loop (small team, ship, fail, iterate); lifetime employment rotation; OECD cash piles; 1990s bubble burst; US internet giants rise.
  6. Reason 3 — Platforms: users→data→feedback→better model loop (network effect); English internet vs Japanese; SoftBank→OpenAI joint venture loop (built in US, funded by Japan, sold back to Japan).
  7. To be fair: PLaMo (Preferred Networks), tsuzumi (NTT, one GPU, on-prem), Sakana AI (Tokyo, transformer co-author), scale gap; METI official Dec 2026 admits lag.
  8. Bet 1 — Chips & robots: 10 trillion ¥ to FY2030, Rapidus Hokkaido, ~half of semiconductor materials, ~1/3 of equipment ("under the stage"); aging population; Physical AI — glass weight, screw torque, a wrong step; NVIDIA: real robot data is hard.
  9. Bet 2 — Quantum: bit 0/1 vs qubit superposition; 1999 NEC Nakamura first superconducting qubit; Fujitsu+RIKEN 256 qubits Apr 2025; physical vs logical qubits, error correction; Google Willow 101 physical → 1 logical; IBM 1121 (2023); long, precise, step-by-step culture.
  10. Ending: recap, risk of dependence on the model owner, question to viewers, comment, «تا ویدیوی بعد، روز خوبی داشته باشی. بدرود.» Subscribe end card with logo.

## Music & SFX
- Fresh, calm, distinctive instrumental music with a clear license for monetized YouTube (e.g. Kevin MacLeod/incompetech CC-BY with credit line, YouTube Audio Library, Pixabay). Japanese-tinged ambient fits well (soft koto/piano/pads), no driving beats, no epic hits. Several tracks across sections, energy rising gently toward the end. Mix ≈ −22 dB under speech, duck under voice, fade in/out. Log credits in music_credits.txt.
- SFX: soft, clean, iPhone-like (subtle ticks/pops/soft swishes) on key motions only (element entries, number count-ups, chapter changes). Restrained and regularly spaced; whooshes only at important moments. Never cluttered.

## Output
- /workspace/work/japan/out/final.mp4 — 1920x1080, 30 fps, H.264 crf ~18 yuv420p, AAC 320k 48 kHz; duration = tightened voice; voice untouched in the mix except for music/SFX underneath.
- Before finishing: extract ~8 frames across the video and LOOK at them (Persian text joined & RTL correct, nothing overflowing/cut, colors match thumbnail). Fix issues.
- Also write a YouTube chapters list (timestamps from the final timeline, Persian titles) to out/chapters.txt.
- Do NOT upload to YouTube. Report: final path, duration, chapters, music credits, whether Auphonic was used, and anything you could not do.
- If something loops/fails more than twice, stop and report what you have.
