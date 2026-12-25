"""Align exact script to whisper word timestamps (char-level), emit timing.json with cue times.
Usage: python3 align.py  -> writes ../rm/src/timing.json and ../timing.json
"""
import json, re, difflib, glob, sys

SCRIPT = open('/workspace/work/japan/script.txt', encoding='utf-8').read()

def norm_char(ch):
    ch = {'ي': 'ی', 'ى': 'ی', 'ك': 'ک', 'ة': 'ه', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ؤ': 'و', 'ئ': 'ی', 'ۀ': 'ه'}.get(ch, ch)
    return ch

KEEP = re.compile(r'[\u0621-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]')

def normalize_with_map(text):
    out, idx = [], []
    for i, ch in enumerate(text):
        c = norm_char(ch)
        if KEEP.match(c):
            out.append(c); idx.append(i)
    return ''.join(out), idx

# remove latin parentheticals and bracket markers from script for alignment (keep positions)
clean = list(SCRIPT)
for m in re.finditer(r'\([^)]*\)|\[[^\]]*\]', SCRIPT):
    for k in range(m.start(), m.end()):
        clean[k] = ' '
clean = ''.join(clean)
S, S_idx = normalize_with_map(clean)

# whisper chars with times
words = []
def seg_ok(d):
    ws = [w['w'].strip() for w in d['words']]
    if len(ws) > 6 and len(set(ws)) <= 2: return False
    return True
for line in open('words.jsonl', encoding='utf-8'):
    d = json.loads(line)
    if not seg_ok(d): continue
    words.extend(d['words'])
# dedupe overlap between parts: keep part1 words up to 108s, part2 after
p1end = 108.0
seen = []
for w in words:
    seen.append(w)
words = sorted(seen, key=lambda w: w['s'])
# drop duplicates (same time window from both parts)
filt = []
for w in words:
    if filt and w['s'] < filt[-1]['e'] - 0.05:
        continue
    filt.append(w)
words = filt

Wc, Wt = [], []
for w in words:
    txt = ''.join(norm_char(c) for c in w['w'] if KEEP.match(norm_char(c)))
    n = len(txt)
    for k, c in enumerate(txt):
        Wc.append(c)
        Wt.append(w['s'] + (w['e'] - w['s']) * (k / max(1, n)))
Wc = ''.join(Wc)
print('script chars', len(S), 'whisper chars', len(Wc), 'last word t', words[-1]['e'] if words else None, file=sys.stderr)

sm = difflib.SequenceMatcher(None, S, Wc, autojunk=False)
blocks = [b for b in sm.get_matching_blocks() if b.size >= 3]
# anchor points: script char index -> time
anchors = []
for b in blocks:
    for k in range(b.size):
        anchors.append((b.a + k, Wt[b.b + k]))
anchors.sort()
# enforce monotonic times
mono = []
last = -1
for a, t in anchors:
    if t >= last:
        mono.append((a, t)); last = t
anchors = mono
import bisect
A = [a for a, _ in anchors]

def time_at(si):
    j = bisect.bisect_left(A, si)
    if j < len(A) and A[j] == si:
        return anchors[j][1]
    if j == 0:
        return anchors[0][1]
    if j >= len(A):
        return anchors[-1][1]
    a0, t0 = anchors[j - 1]; a1, t1 = anchors[j]
    return t0 + (t1 - t0) * (si - a0) / (a1 - a0)

# map original script index -> normalized index
orig2norm = {}
for ni, oi in enumerate(S_idx):
    orig2norm[oi] = ni

def norm_index_of_orig(oi):
    # first normalized char at or after oi
    j = bisect.bisect_left(S_idx, oi)
    return min(j, len(S) - 1)

from cues import CUES
out = {}
pos = 0
report = []
for key, phrase in CUES:
    i = SCRIPT.find(phrase, pos)
    if i < 0:
        print('CUE NOT FOUND', key, phrase, file=sys.stderr)
        continue
    pos = i + 1
    t = time_at(norm_index_of_orig(i))
    out[key] = round(t - 0.06, 3)  # tiny lead so visual lands on the syllable
    report.append(f'{out[key]:8.2f}  {key:24s} {phrase}')
out['_end'] = 891.92
json.dump(out, open('/workspace/work/japan/rm/src/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump(out, open('/workspace/work/japan/timing.json', 'w'), ensure_ascii=False, indent=1)
open('/workspace/work/japan/tx/cue_report.txt', 'w').write('\n'.join(report))
print('\n'.join(report))
# ---- manual fixes (cost sentence not spoken in the recording)
out['e_cost'] = round(out['e_5x'] - 0.2, 3)
json.dump(out, open('/workspace/work/japan/rm/src/timing.json', 'w'), ensure_ascii=False, indent=1)
json.dump(out, open('/workspace/work/japan/timing.json', 'w'), ensure_ascii=False, indent=1)
