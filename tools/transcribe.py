# Word-level Persian transcription with faster-whisper (CPU, int8). ~1x real time with the medium model on 2 cores.
# pip install faster-whisper numpy
# usage: python tools/transcribe.py voice16k.wav words.jsonl      (make voice16k.wav with: ffmpeg -i voice.wav -ac 1 -ar 16000 voice16k.wav)
import json, sys, wave, numpy as np
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
model = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=2)
w = wave.open(src); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
segs, _ = model.transcribe(a, language="fa", word_timestamps=True, beam_size=1, vad_filter=True,
                           vad_parameters={"min_silence_duration_ms": 300}, condition_on_previous_text=False)
with open(out, "w") as f:
    for s in segs:
        f.write(json.dumps({"start": s.start, "end": s.end, "text": s.text,
                            "words": [{"w": x.word, "s": x.start, "e": x.end, "p": x.probability} for x in s.words]}, ensure_ascii=False) + "\n")
        print(round(s.end, 1), s.text, flush=True)
# Print a timing list for directing:  python -c "import json;[print(' '.join(f\"{w['w'].strip()}@{w['s']:.2f}\" for w in json.loads(l)['words'])) for l in open('words.jsonl')]"
