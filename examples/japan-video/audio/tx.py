import json, time, numpy as np, wave
from faster_whisper import WhisperModel
t=time.time()
model = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=2)
print("loaded", time.time()-t, flush=True)
w=wave.open("/workspace/work/japan/audio/voice16k.wav"); a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
segs, info = model.transcribe(a, language="fa", word_timestamps=True, beam_size=1, vad_filter=True, vad_parameters={"min_silence_duration_ms":300}, condition_on_previous_text=False)
with open("words.jsonl","w") as f:
    for s in segs:
        d={"start":s.start,"end":s.end,"text":s.text,"words":[{"w":x.word,"s":x.start,"e":x.end,"p":x.probability} for x in s.words]}
        f.write(json.dumps(d,ensure_ascii=False)+"\n"); f.flush()
        print(round(s.end,1), flush=True)
print("done", time.time()-t, flush=True)
