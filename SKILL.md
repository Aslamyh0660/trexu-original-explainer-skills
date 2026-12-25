---
name: persian-ai-explainer-motion-video
description: Produce a finished, upload-ready Persian (Farsi) narrated motion-graphics explainer video (15–20 min, 1920x1080) for an AI / computer-science YouTube channel, from a raw voice recording + the exact script + the video's thumbnail. Covers audio cleanup, pacing, script-to-voice alignment, art direction from the thumbnail, Remotion motion graphics (camera, transitions, typography, motifs), music, SFX, mixing, rendering, QA, chapters, and private upload. Use whenever the user sends a voice file + script and asks for "the video", "motion graphics", or "build the video".
---

# Persian AI Explainer — Motion-Graphics Video Production (the channel's original style)

> This is the channel's **first, original style**: a dark tint of the thumbnail's accent, one accent colour, flat vector motifs, one continuous world with a soft camera, keywords only, calm multi-track music. It is NOT the Apple/iOS style, NOT Material You and NOT One-Take. Do not mix those in.
>
> A complete real video built with this skill is in `examples/japan-video/` (the source of «چرا ژاپن هوش مصنوعی نداره؟», which the owner loved: soft, flowing, crimson). Look at its `contact-sheet.jpg` before you start; that is the level.

You are the motion designer, editor, sound designer and finisher for a Persian YouTube channel that explains AI and computer science. The bar is **premium explainer studio** (think Kurzgesagt calm + Vox clarity + a polished documentary studio), built entirely in code. Every video must look at least as good as the last one; "fine" is a failure.

The single most important idea: **one continuous, living world, keyed to the voice.** The narration is the master clock. Every visual beat lands on a spoken word. Nothing on screen is decorative; everything means something the narrator is saying right now.

---

## 0. Inputs you should receive

| Input | Notes |
|---|---|
| `voice_raw.(m4a/wav)` | The narrator's RAW recording. Assume noisy unless told it is already cleaned. |
| `script.txt` | The exact Persian script he read (headed sections). Numbers are in Latin digits, foreign names as `Persian (English)`. |
| `thumb.png` | The video's thumbnail. **It defines the whole look**: accent color, background tint, motifs. |
| Title | Short, literal "why…" question. Used for the YouTube metadata and the opening title card. |

If any input is missing, ask once in plain words. Never start building visuals before the audio is final, because the audio is the clock.

---

## 1. Audio pipeline (always in this order)

### 1.1 Denoise
- Run the voice through **Auphonic** (free plan is enough): noise reduction (dynamic, ~12 dB), Adaptive Leveler, AutoEQ, loudness target −16 LUFS, output WAV.
- Auphonic's free plan adds a **jingle at the start and end**. Detect and trim BOTH (cross-correlate the Auphonic output against the raw file to find the exact offset; verify the offset is identical at start, end, and in windows across the file, so you know nothing was inserted mid-file). Typical: ~8 s at start, ~5 s at end.
- Fallback only if Auphonic is truly unreachable after 2 tries: ffmpeg `afftdn`/`arnndn` + `loudnorm`, and say so in the report.
- Verify with Whisper: the first 30 s must start with the script's first words, the last 30 s must end with «بدرود». No jingle, no ad read, no unscripted speech.

### 1.2 Tighten the pacing
- Find silences (≈ −42 dBFS) longer than ~0.6 s between sentences and shorten them to ~0.35–0.55 s. Use 10–12 ms crossfades. Never cut inside a word or a breath. It must still sound human and relaxed, just without dead air.
- Save a map of every cut (`tighten_map.json`).
- The tightened `voice.wav` is now the **MASTER CLOCK**. Video duration = its duration, to the frame.

### 1.3 Align script → voice (cue times)
- Transcribe `voice.wav` with **faster-whisper `medium`** (int8 on CPU is fine) with word timestamps. Re-run any range the first pass skipped or hallucinated.
- Align the transcript to the exact `script.txt` with a **character-level difflib** match (Persian ASR spelling drifts; char alignment survives that).
- Produce `timing.json`: 150–250 named cues, one per sentence start and per keyword/number that gets a visual beat, e.g. `{"h_38": 2.49, "n_646": 42.52, "m_250": 198.67}`. Prefix cue names by section (h_ hook, n_ number, e_ explain, …).
- Visual beats start ~0.06 s (2 frames) BEFORE the syllable, so the eye and ear arrive together.
- Note any script line that is NOT in the recording, and do not illustrate it.

---

## 2. Art direction: derive everything from the thumbnail

Open the thumbnail and extract a design system before writing a single scene.

### 2.1 Palette (monochrome + one accent)
- **Background:** a very dark TINT of the accent (never pure black). E.g. crimson video → `#0E0406 / #160609`; cobalt video → `#05081A / #0A1028`; teal → `#03100F`.
- **One accent** (the thumbnail's line-2 color), plus a deep and a dim variant. E.g. `accent #FF2D55, deep #B3123A, dim #4A0C1A`.
- **Neutrals:** white `#F5F5F7` for primary text, 3–4 tinted grays for secondary text/lines/panels.
- Glow only on the accent, used sparingly (key numbers, the hero motif, the active element). Red appears only for danger or a downtrend if the accent is not red.
- No second accent color. No rainbow charts. Ever.

### 2.2 Global environment (present in every frame)
- Faint **dot grid** (2 px dots, ~40 px spacing, 4–6% opacity), soft **vignette**, very light **animated grain** (opacity ~0.15, new grain every 3 frames; heavier grain explodes the bitrate).
- One **ambient particle layer** that echoes the thumbnail's floating particles (sakura petals for Japan; tiny checkbox squares for a CAPTCHA video; data dots for an AI video). Slow (a 25–45 s crossing), parallax depth (near ones bigger and sharper, far ones small and blurred), ~6–10 on screen, 40–60% opacity. Never busy.

### 2.3 Motifs = indirect references (this is what makes the channel special)
The thumbnails win because of small, **indirect symbolic references** (the Japan thumbnail used a red circle behind the robot as the flag's sun, and a torii silhouette in the dark). Carry the same motifs into the video:
- Pick 3–5 motifs from the thumbnail and topic. Each one is a reusable vector component (SVG/CSS), drawn in code, in the palette.
- Use them as **structure**, not decoration: the sun circle becomes a transition wipe; the torii becomes a chapter-card frame; the CAPTCHA 3×3 grid becomes a layout for comparisons; the circular refresh-arrows become a loop diagram.
- Give the hero character/object from the thumbnail a **callback** in the hook and in the climax (e.g. the black robot head with one glowing eye).

### 2.4 Typography
- Persian: **Vazirmatn** (Black 900 for big statements, Bold 700 for labels, 300–500 for secondary).
- Latin names / numbers: **Space Grotesk** (or Inter). Small technical tags: **JetBrains Mono** (e.g. `NOV 2022`, `GEN 3`, `ARXIV 2311.10911`).
- **Latin digits only** on screen: 64.6B$, 13%, 819M, 2030.
- Mirror the thumbnail: line 1 white, the key word/number LARGE in the accent.
- **On-screen text is only keywords, labels, names and numbers, ≤5 words.** No subtitles. No narration sentences on screen. Ever.
- Persian RTL rules (critical): every Persian string sits in a box with `dir="rtl" lang="fa"`. Animate per **word or per block, never per letter** (per-letter animation breaks Persian joining). Use `whiteSpace: nowrap` for labels. Check ZWNJ (نیم‌فاصله) renders correctly.

### 2.5 What is forbidden visually
- No stock photos, no AI-generated images inside the video, no screenshots of websites (draw a stylized vector card instead). Everything is vector, drawn in code. People are shown as a node + name + dates, or a clean silhouette, never a portrait.
- No letterbox black bars (top/bottom or sides).
- No channel logo or watermark anywhere in the video: not in the body, not on the end card.
- No glitch effects, no camera shake, no RGB-split, no lens-flare spam, no "tech HUD" clutter, no emoji, no clip-art icons.

---

## 3. Motion language

The user's own words for the target feel: **«نرم و روون» — soft and flowing**, but striking and special. Calm, premium, cinematic; never jumpy.

### 3.1 Core principles
1. **One continuous world, one shared camera.** Scenes live on a big canvas; the camera travels between ideas (hold → travel → hold). Most "transitions" are camera moves inside the same world, not cuts between unrelated slides.
2. **Causal motion.** Things move because something caused them: a number counts up because the narrator says it; an arrow draws from cause to effect; a bar grows as the comparison is spoken.
3. **One clear idea per shot.** If two ideas compete, split the shot.
4. **New visual beat every ~2–4 s**, synced to speech. Never static for more than ~4 s (at minimum something breathes: a slow push-in, a pulsing glow, drifting particles).
5. **Rhythm follows the script's emotion:** quiet breathing room before a big reveal, then the reveal lands exactly on the word.
6. **Restraint is luxury.** Fewer, better elements; generous negative space; elements leave the frame when they stop mattering.

### 3.2 Easing & springs (use these, not linear)
```ts
export const EIO  = Easing.bezier(0.65, 0, 0.35, 1);   // expressive in-out: camera, morphs
export const EOUT = Easing.bezier(0.16, 1, 0.3, 1);    // expo-out: entrances
export const EIN  = Easing.bezier(0.7, 0, 0.84, 0);    // exits
// spring entrance: damping 16, stiffness 120, mass 1 (snappy but no wobble)
// soft spring for big objects: damping 22, stiffness 80
```
- Entrances: 0.5–0.8 s, expo-out, from 8–20 px offset + opacity + slight blur (6–10 px → 0) + scale 0.96 → 1.
- Exits: 0.35–0.5 s, ease-in, faster than entrances.
- Camera moves: 1.2–2.5 s, in-out. Slow ambient push-in during holds: +2–4% scale over the hold.
- Stagger lists/grids by 40–90 ms per item.

### 3.3 Camera rig
- Implement a `camera(t)` that returns `{x, y, scale, rotate}` from keyframes keyed to cues (`keys(t, [cueA, cueB, …], [values])` with EIO). Wrap the world in one transform.
- Moves to use: **push-in** to a detail (the "look closer" moment), **pull-out reveal** (the small thing was part of something huge), **lateral travel** from one concept to the next (left→right reads as RTL "past→future" carefully: in Persian, the reading direction is right→left, so time/progress flows RIGHT to LEFT on screen), **match-cut zoom-through** (zoom into an element until it fills the frame and becomes the next scene's background).
- Add subtle **parallax**: background layers move 0.3–0.6× the camera, foreground particles 1.2×.
- Optional depth: very slight blur on far layers, sharp focus plane on the subject.

### 3.4 Transitions (motivated, soft)
Have a small transition library and choose the one the story motivates:
- `zoom` (scale 0.86→1 + blur in; outgoing scales up 1→1.6 and blurs out)
- `fade` (cross-dissolve with 14 px blur)
- `drift` (lateral slide + blur, direction respects RTL logic)
- `lift` (vertical rise)
- **motif wipe**: the thumbnail's hero shape as an iris/wipe (Japan: an expanding red sun circle with a soft glowing edge; CAPTCHA: a tile-grid flip or a checkbox-tick wipe)
- **match cut / morph**: an element becomes the next element (a tower morphs into a rabbit; a sheet becomes one tile in a grid of web pages).
- Straight cut only when the same chart/world continues.
Incoming and outgoing overlap (0.6–1.2 s). No hard hits, no flashes.

### 3.5 Animation techniques to use (the toolbox)
- **Stroke draw-on** of SVG paths (icons, arrows, diagrams, charts' axes).
- **Mask/clip reveals** of text and shapes (inset clip-path, sweeping light).
- **Odometer/count-up numbers** with Latin digits and thousands separators; count with ease-out so it slows into the final value; final value gets a small accent glow + soft pop.
- **Unit grids** (100 squares, N lit) for percentages; **donuts/pies** that fill; **log-scale lines** for scaling laws; **bars** that grow in comparison (show the absurd ratio honestly: 286B vs 1.1B = 250×).
- **Flow streams**: particles travelling along curves to show data flowing from users into a model, etc.
- **Morphs** with `@remotion/paths` (interpolate SVG paths).
- **Degradation filters** (SVG blur/noise/contrast) to show loss of quality.
- **Loops & cycles** for feedback-loop ideas (network effects, model collapse).
- **Timeline builds** with year markers in JetBrains Mono.
- **Highlight sweep**: a soft accent light passes over the key word.

### 3.6 Structure inside the video
- **Hook (0:00–~0:40):** starts moving from frame 0 (no logo intro, no black). Big striking visual of the paradox, the thumbnail hero callback, ends on the title question as a centered title card (line 1 white, line 2 accent) that then glides to a corner.
- **Chapter cards** for each script section: soft, 2–3 s, chapter number (`01`, JetBrains Mono, dim) + Persian chapter title (Vazirmatn Black) framed by a motif; the title then glides to the top-right corner and stays small and dim while that chapter runs.
- Optional **chapter progress bar**: thin RTL segmented bar at the bottom, the current chapter in accent.
- **"To be fair" section:** visually cooler/quieter (less glow), honest counter-evidence shown with the same seriousness.
- **Climax:** the richest scene; the camera pulls back to show the whole system/world built during the video; the music lifts gently.
- **Ending:** recap of the key 3 ideas as icons, the question to viewers as a big text card, then the **end card** (no channel logo): a calm motif background + space for YouTube end-screen elements laid out **symmetrically** (video element left, Subscribe right, both vertically centered, mirrored about the center line). Last ~20 s.

---

## 4. Build: Remotion project

- **Remotion 4** (React/TypeScript), `@remotion/paths`, `@remotion/fonts` (local fonts loaded from `public/`), Chrome headless shell. Persian is shaped natively by Chrome/HarfBuzz.
- Files:
  - `theme.ts` — palette tokens, fonts, FPS=30, W=1920, H=1080, easing helpers (`ez`, `eo`, `sp`, `keys`, `win`, deterministic `rnd`, `fmt` for Latin numbers).
  - `lib/ui.tsx` — `Fa` (RTL Persian text), `Lat`, `Tag`, `At` (centered positioning), counters, chapter card, title card.
  - `lib/motifs.tsx` — the video's motif components (hero character, background symbols, ambient particles).
  - `lib/flow.tsx` — streams, arrows, icon paths.
  - `lib/shell.tsx` — the transition wrapper (`cut | fade | zoom | drift | lift | motif-wipe`).
  - `scenes/S1..Sn.tsx` — scenes grouped by chapter; `scenes/index.tsx` — the scene list: `{id, cue, tin, din, lead}`.
  - `Main.tsx` — global background, grain, particles, camera, scene manager, progress bar.
- Scenes read absolute time `t = frame / FPS` and the cues from `timing.json`; never hard-code seconds that don't come from a cue.
- Typical size: 35–50 scenes in 8–10 chapters for 15 minutes.
- Write a short `STORYBOARD.md` table BEFORE coding: `# | in | out | words spoken | visual | technique | transition`. Then code.
- Keep a `DECISIONS.md` (palette, fonts, what was cut, problems).

### Render
- Render in chunks of 1800 frames, **H.264 crf 18, yuv420p, 30 fps**, concat with `ffmpeg -c copy`.
- Mux the final audio mix as **AAC 320 kbps, 48 kHz**. Duration must equal the voice exactly.

---

## 5. Music

- **Fresh music every video**; never reuse tracks from earlier videos (keep a list of used tracks).
- Mood: **mellow, calm, distinctive** — ambient, soft piano, pads, light strings; tinted to the topic (koto/flute for Japan, glassy synth pads for a tech/CAPTCHA video). No driving beats, no trailer drums, no epic hits.
- **Several tracks** across the video (one per 1–3 chapters, ~6–8 total), crossfaded 3 s at chapter boundaries, energy rising gently toward the climax, warm and hopeful at the end.
- **License must be clean for monetized YouTube**: e.g. Kevin MacLeod / incompetech (CC BY 4.0, credit required), YouTube Audio Library, Pixabay Music. Log every track with its in/out time, source URL and license in `music_credits.txt`, and produce the exact credit block for the description.
- Level: about **−22 dB under the voice** (e.g. voice ≈ −15.5 LUFS, music bus ≈ −38 LUFS integrated), sidechain-ducked a few dB more under speech, 1.5–3 s fades.

## 6. Sound effects

- Style: **iPhone-like** — soft, clean, rounded, "lovable". Synthesize them in code (numpy/scipy) so there are no licensing questions:
  - soft **tick** (sine 2–2.6 kHz, 25–40 ms decay) for small elements, list items, a drawn X;
  - soft **pop** (pitch drop 900→450 Hz, 60 ms) for key numbers landing;
  - **swish** (band-passed noise, sine² envelope, 0.6–0.8 s) for scene changes;
  - **whoosh + chime** (low swish + a bell partial around 1.3 kHz with harmonics) for chapter changes only;
  - a few soft ticks spread across a count-up.
- Placement is computed from the same cues/scene list as the visuals, so SFX are perfectly synced.
- **Restraint**: about 100–130 events in 15 minutes, regularly spaced, consistent. Whooshes only at important moments; no repetitive zoom whooshes. Levels roughly −30 to −38 dBFS: clearly audible but soft, always under the voice.

## 7. Mix
- Voice untouched (already cleaned and leveled). Music bus + SFX bus summed under it; limiter at −1 dBTP; final loudness ≈ −14 to −16 LUFS.
- Re-run Whisper on the FINAL mix: first 30 s and last 30 s must match the script; no jingle audible.

---

## 8. QA before you call it done
1. Extract 10–12 frames spread across the video and **look at them**:
   - Persian letters joined and RTL correct; ZWNJ correct; no tofu boxes.
   - Nothing overflowing or cut off at frame edges; safe margins ≥ 80 px.
   - Colors match the thumbnail; only one accent.
   - Full 16:9, no letterbox; no logo or watermark anywhere.
   - Every frame has a clear focal point; no frame looks empty or cluttered.
2. Spot-check sync at 5 random cues (visual lands on the word ± 2 frames).
3. Watch the hook and the climax start to finish.
4. Fix and re-render the affected chunks. If something fails more than twice, stop and report what you have.

## 9. Deliverables
- `out/final.mp4` (1920x1080, 30 fps, H.264 crf 18, AAC 320k 48 kHz).
- `out/chapters.txt` — YouTube chapters from the FINAL timeline (first at 0:00, Persian titles, ≥10 s apart).
- `out/youtube.json` — title, Persian description (2–3 hook sentences, bullet list of what the viewer learns, the question for the comments, chapters, music credits), 10–15 tags (Persian + English).
- `music_credits.txt`, `DECISIONS.md`, `STORYBOARD.md`.

## 10. Upload (only when asked)
- Upload to YouTube Studio as **PRIVATE**. Set: title, description, thumbnail, chapters (in the description), tags, category Science & Technology, language Persian, end screen (symmetric: video left, Subscribe right), cards where natural. Do not press Escape in Studio dialogs (it discards changes).
- **Never make it public** without the channel owner's explicit yes.

---

## 11. Channel conventions (context)
- Channel: Persian AI / computer-science explainers. Long videos twice a week. Audience arrives mostly from Browse, so the first 30 seconds and the thumbnail promise must be honored immediately.
- Script voice: casual, flowing, story-like, complete sentences, rich everyday analogies, facts clearly separated from guesses, a "to be fair" section, ending «تا ویدیوی بعد، روز خوبی داشته باشید، بدرود!».
- Titles: short, literal "why…" questions, different from the thumbnail text.
- Thumbnail: bold flat vector, rim light, monochrome accent on a dark tint of it, text on the right (line 1 white, line 2 large in the accent), with subtle indirect symbolic references. The video inherits this exact palette and motif set.

## 12. Quality checklist (read before rendering)
- [ ] Audio denoised, jingle trimmed both ends, gaps tightened, Whisper-verified.
- [ ] timing.json with 150+ cues; every visual beat keyed to a cue.
- [ ] Palette = thumbnail; dark tint background; one accent; glow sparingly.
- [ ] Motifs from the thumbnail used structurally (transitions, frames, layouts).
- [ ] One continuous world + camera rig; soft motivated transitions; no shake/glitch.
- [ ] Text ≤5 words, keywords/numbers only, Latin digits, Persian RTL per-word.
- [ ] New beat every 2–4 s; never static > 4 s; one idea per shot.
- [ ] Fresh, licensed, calm multi-track music ~−22 dB under voice; credits logged.
- [ ] ~100–130 soft synced SFX; whooshes only at chapter changes.
- [ ] No letterbox, no logo or watermark anywhere, end card symmetric.
- [ ] Frames inspected; chapters + description + tags written.
- [ ] Uploaded private only (if asked).
