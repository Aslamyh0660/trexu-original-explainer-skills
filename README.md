# Hossein Trexu — Original Explainer Style (skills)

The **first, original style** of the Persian YouTube channel Hossein Trexu (@Hossein_trexu): long (15–20 min) narrated AI / computer-science explainers, fully in code-made motion graphics.

The look: a very dark tint of the thumbnail's accent colour, **one accent only**, flat vector motifs taken from the thumbnail, one continuous world with a soft camera, chapter cards, keywords and numbers only on screen, calm multi-track music, soft synthesized SFX. «نرم و روون» (soft and flowing).

This repo is **only** this style. No Apple/iOS style, no Material You, no One-Take.

## Read in this order
| Path | What it is |
|---|---|
| [`CHANNEL.md`](CHANNEL.md) | The channel: audience, titles, scripts, audio, standing rules. Wins over everything else |
| [`SKILL.md`](SKILL.md) | **The style and the full production**: audio pipeline, art direction from the thumbnail, motion language, Remotion build, music, SFX, mix, QA, deliverables |
| [`examples/japan-video/`](examples/japan-video/) | A complete real video in this style («چرا ژاپن هوش مصنوعی نداره؟», 15 min): Remotion source (47 scenes), timing, audio scripts (transcribe, align, cues, tighten, music mix, SFX synth), render script, brief, decisions, chapters, music credits, thumbnail and a contact sheet of the final video |
| [`examples/storyboard-example-model-collapse.md`](examples/storyboard-example-model-collapse.md) | The storyboard of an earlier video in this style, to show how scenes are planned before coding |
| [`skills/`](skills/) | The rest of the pipeline: topic-ideas, narration-script, voice-audio-prep, music-sfx, thumbnail, title-description, upload-publishing, analytics-review |
| [`tools/`](tools/) | transcribe.py (Persian word timestamps), tighten_silences.py, contact_sheet.py, make_grain.py |

## Pipeline
topic → script → voice cleanup (Auphonic) and silence tightening → word timestamps and cue alignment → storyboard → Remotion scenes → render in chunks → music + SFX + mix → QA → chapters, title, description → private upload → owner's OK → public.

## Running the example
```bash
cd examples/japan-video
npm install
python ../../tools/make_grain.py          # creates public/grain/g0..g5.png
npx remotion studio src/index.ts          # preview
bash tools/render_all.sh                  # chunked render (edit the paths at the top first)
```
The voice file is not included; put your own `voice.wav` and rebuild `src/timing.json` with the audio scripts. Fonts (Vazirmatn, Inter, Space Grotesk, JetBrains Mono, Noto Sans JP subset) are OFL. Music in the example is Kevin MacLeod (CC BY 4.0), credited in `music_credits.txt`; download fresh tracks for every new video.
