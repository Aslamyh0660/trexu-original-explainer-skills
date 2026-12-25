import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, C, W, H, ez, eo, EOUT, EIO, sp, clamp01, lerp} from './theme';
import {Shell, Tr} from './lib/shell';
import {Grain, Vignette, Fa, Lat, Bg} from './lib/ui';
import {Petals} from './lib/motifs';
import {Img, staticFile} from 'remotion';
import T0 from './timing.json';
import {SCENES} from './scenes';

const T = T0 as Record<string, number>;
export const END = T._end;

const CHAPTERS: {key: string; n: string; title: string}[] = [
  {key: 'n_one', n: '01', title: 'یک عدد'},
  {key: 'e_llm', n: '02', title: 'چرا این‌قدر گرون؟'},
  {key: 'm_2025', n: '03', title: 'دلیل اول: پول'},
  {key: 'c_great', n: '04', title: 'دلیل دوم: فرهنگ'},
  {key: 'pl_more', n: '05', title: 'دلیل سوم: پلتفرم'},
  {key: 'f_own', n: '06', title: 'منصف باشیم'},
  {key: 'r_first', n: '07', title: 'شرط اول: تراشه و ربات'},
  {key: 'q_bit', n: '08', title: 'شرط دوم: کوانتوم'},
  {key: 'o_back', n: '09', title: 'جمع‌بندی'},
];

/** Chapter title: big center reveal, then glides to top-right corner and stays small. */
const ChapterLayer: React.FC<{t: number}> = ({t}) => {
  let idx = -1;
  CHAPTERS.forEach((c, i) => { if (t >= T[c.key] - 0.2) idx = i; });
  const seg = (
    <div style={{position: 'absolute', left: 80, right: 80, bottom: 40, height: 3, display: 'flex', gap: 8, direction: 'rtl', opacity: 0.85}}>
      {[{key: '_start'}, ...CHAPTERS].map((c, i) => {
        const a = i === 0 ? 0 : T[c.key];
        const b = i < CHAPTERS.length ? T[CHAPTERS[i].key] : END;
        const p = clamp01((t - a) / (b - a));
        return (
          <div key={i} style={{flex: b - a, height: 3, background: '#2A1218', position: 'relative', borderRadius: 2, overflow: 'hidden'}}>
            <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${p * 100}%`, background: p >= 1 ? C.dim : C.red}} />
          </div>
        );
      })}
    </div>
  );
  const endFade = 1 - ez(t, END - 2.2, END - 0.6);
  if (idx < 0) return <AbsoluteFill style={{pointerEvents: 'none', opacity: ez(t, 2, 3)}}>{seg}</AbsoluteFill>;
  const c = CHAPTERS[idx];
  const a = T[c.key] - 0.2;
  const big = 1 - ez(t, a + 2.1, a + 2.9, EIO); // 1 = big center, 0 = corner
  const pin = sp(t, a, {damping: 20, stiffness: 110});
  // corner position (top-right, RTL)
  const cx = lerp(W - 70, W / 2, big);
  const cy = lerp(64, H / 2, big);
  const sc = lerp(0.32, 1, big);
  const dim = lerp(0.9, 1, big);
  // backdrop darkening while big
  const back = big * clamp01(pin * 1.4) * (1 - ez(t, a + 2.1, a + 2.6));
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity: endFade}}>
      <AbsoluteFill style={{background: `rgba(14,4,6,${0.96 * back})`}} />
      <div style={{position: 'absolute', left: cx, top: cy, transform: `translate(${-(50 + 50 * (1 - big))}%, -50%) scale(${sc})`, transformOrigin: `${50 + 50 * (1 - big)}% 50%`, opacity: dim}}>
        <div style={{display: 'flex', flexDirection: 'row-reverse', alignItems: 'center', gap: 34}}>
          <Lat size={110} w={500} color={C.red} style={{opacity: clamp01(pin * 2), transform: `translateY(${(1 - pin) * 40}px)`}}>{c.n}</Lat>
          <div style={{width: 3, height: 130 * pin, background: C.line2}} />
          <div style={{clipPath: `inset(-20% 0 -20% ${(1 - ez(t, a + 0.15, a + 0.9, EOUT)) * 100}%)`}}>
            <Fa size={110} w={800}>{c.title}</Fa>
          </div>
        </div>
      </div>
      {seg}
    </AbsoluteFill>
  );
};

export const Main: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const list = SCENES.map((s, i) => {
    const a = i === 0 ? 0 : T[s.cue] - (s.lead ?? 0.3);
    const next = SCENES[i + 1];
    const b = next ? T[next.cue] - (next.lead ?? 0.3) : END + 1;
    const ntin: Tr = next ? next.tin : 'cut';
    const tout: Tr = (['zoom', 'fade', 'lift', 'drift'] as Tr[]).includes(ntin) ? ntin : 'cut';
    const din = s.din ?? 0.8;
    const ndin = next ? next.din ?? 0.8 : 0;
    return {...s, a, b, tout, din, ndin};
  });
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Bg camX={t * 6} camY={t * 2} tint={0.7} />
      <AbsoluteFill style={{opacity: 0.5}}><Petals t={t} n={7} o={0.5} seed={2} /></AbsoluteFill>
      {list.map((s, i) => {
        const vis = t >= s.a && t < s.b + (s.tout === 'cut' && list[i + 1]?.tin === 'cut' ? 0 : s.ndin);
        if (!vis) return null;
        const Comp = s.C;
        return (
          <Shell key={s.id} t={t} a={s.a} b={s.b} tin={s.tin} tout={s.tout} din={s.din} dout={s.ndin} ix={s.ix} iy={s.iy}>
            <AbsoluteFill style={{transform: `scale(${1 + 0.03 * clamp01((t - s.a) / Math.max(1, s.b - s.a))})`}}>
              <Comp t={t} a={s.a} b={s.b} T={T} />
            </AbsoluteFill>
          </Shell>
        );
      })}
      <Vignette />
      <ChapterLayer t={t} />
      <Grain />
    </AbsoluteFill>
  );
};
