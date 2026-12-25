---
name: voice-audio-prep
description: Prepare the host's raw narration for editing — denoise/level it, remove service jingles, tighten silences, and produce word timestamps for motion-graphics sync. Use whenever a new voice file arrives.
---

# Voice & Audio Prep Skill

## Steps
1. **Always clean the narration** unless the owner says it is already done. A file without a cleaning service's jingle is raw.
   - Recommended chain (e.g. Auphonic or any equivalent): AutoEQ/filtering on, dynamic denoise (~12 dB, medium),
     remove reverb, adaptive leveler, loudness normalization to **−16 LUFS** (podcast/mobile), true-peak auto. Output WAV 16-bit.
2. **Remove any jingle/ad** the cleaning service adds at the start and end (free plans often add one). Check by ear and waveform.
3. **Tighten pacing**: shorten long silences between sentences to about 0.3–0.6 s, keep breaths natural, never cut inside words.
   Do this **before** building visuals; visuals are synced to the tightened voice.
4. **Transcribe with word-level timestamps** (e.g. Whisper / faster-whisper, language `fa`) → `transcript.json` `{word,start,end}`.
   Check names and numbers against the script.
5. Export: `voice_clean.wav` (48 kHz), `transcript.json`, and a short note of total length.

## Quality bar
- No hiss, hum, mouth clicks or room echo; level steady; narration intelligible on phone speakers.
- Keep the original file untouched; work on copies.
