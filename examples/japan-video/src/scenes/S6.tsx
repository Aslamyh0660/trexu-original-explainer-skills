import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, W, H, sp, ez, eo, EOUT, EIO, clamp01, lerp, keys, rnd, win} from '../theme';
import {Fa, Lat, Tag, Counter, Camera} from '../lib/ui';
import {Sun, Torii, RobotHead, Receipt, Card, Pill, Donut, Node, Icon, ICON, Up, Line, IconTile, Loop} from '../lib/motifs';
import type {SceneProps} from './types';

const S = (t: number, at: number) => sp(t, at, {damping: 20, stiffness: 110});

const Bloch: React.FC<{x: number; y: number; r: number; t: number; o: number; ang?: number}> = ({x, y, r, t, o, ang}) => {
  const th = ang ?? (Math.PI / 4 + Math.sin(t * 0.9) * 0.6);
  const ph = t * 0.8;
  const px = Math.sin(th) * Math.cos(ph) * r, py = -Math.cos(th) * r + Math.sin(th) * Math.sin(ph) * r * 0.25;
  return (
    <svg style={{position: 'absolute', left: x - r - 20, top: y - r - 20, overflow: 'visible', opacity: o}} width={2 * r + 40} height={2 * r + 40}>
      <g transform={`translate(${r + 20},${r + 20})`}>
        <circle r={r} fill="rgba(255,45,85,0.05)" stroke={C.soft} strokeWidth={2.5} />
        <ellipse rx={r} ry={r * 0.25} fill="none" stroke={C.line2} strokeWidth={2} strokeDasharray="6 8" />
        <line x1={0} y1={-r} x2={0} y2={r} stroke={C.line2} strokeWidth={2} />
        <text x={0} y={-r - 16} fill={C.soft} fontFamily="Space Grotesk" fontSize={34} textAnchor="middle">0</text>
        <text x={0} y={r + 44} fill={C.soft} fontFamily="Space Grotesk" fontSize={34} textAnchor="middle">1</text>
        <line x1={0} y1={0} x2={px} y2={py} stroke={C.red} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${C.red})`}} />
        <circle cx={px} cy={py} r={12} fill={C.red} />
      </g>
    </svg>
  );
};

/* 37. bit vs qubit */
export const Bits: React.FC<SceneProps> = ({t, a, b, T}) => {
  const bit = Math.floor(t * 1.2) % 2;
  const q = S(t, T.q_qubit);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={1380} y={500}>
        <div style={{width: 260, height: 260, borderRadius: 30, border: `3px solid ${C.soft}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Lat size={170} w={600}>{bit}</Lat>
        </div>
      </Up>
      <Up p={S(t, a + 0.4)} x={1380} y={720}><Fa size={44} w={800}>بیت: صفر یا یک</Fa></Up>
      <Bloch x={580} y={480} r={200} t={t} o={q} />
      <Up p={S(t, T.q_qubit + 0.5)} x={580} y={790}><Fa size={44} w={800} color={C.red}>کیوبیت: ترکیبی از هر دو</Fa></Up>
      <Up p={S(t, T.q_diff)} x={960} y={930}><Fa size={36} w={700} color={C.soft}>روش محاسبه‌ی متفاوت</Fa></Up>
    </AbsoluteFill>
  );
};

/* 38. 1999 NEC Nakamura — first superconducting qubit */
export const NEC: React.FC<SceneProps> = ({t, a, b, T}) => {
  const nf = ez(t, T.q_notfirst - 0.1, T.q_notfirst + 0.6);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={960} y={170}><Fa size={46} w={800} color={C.soft}>تازه‌وارد نیست</Fa></Up>
      <Up p={S(t, T.q_1999)} x={1300} y={460}><Lat size={200} w={700} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.35)'}}>1999</Lat></Up>
      <Up p={S(t, T.q_1999 + 1.6)} x={1300} y={620}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Lat size={50} w={700}>NEC</Lat><Lat size={36} w={400} color={C.mid}>· Yasunobu Nakamura</Lat></div>
      </Up>
      {/* superconducting loop */}
      <svg width={460} height={460} style={{position: 'absolute', left: 380, top: 230, overflow: 'visible', opacity: S(t, T.q_1999 + 0.6)}}>
        <rect x={60} y={60} width={340} height={340} rx={40} fill="none" stroke={C.soft} strokeWidth={6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ez(t, T.q_1999 + 0.6, T.q_1999 + 2.4)} />
        <rect x={210} y={40} width={40} height={40} fill={C.red} />
        <circle cx={230} cy={230} r={40 + 10 * Math.sin(t * 2)} fill="rgba(255,45,85,0.2)" stroke={C.red} strokeWidth={3} />
      </svg>
      <div style={{opacity: nf}}>
        <Up p={S(t, T.q_notfirst + 0.2)} x={960} y={800}>
          <div style={{display: 'flex', alignItems: 'center', gap: 50}}>
            <div style={{position: 'relative'}}>
              <Fa size={44} w={800} color={C.dim}>اولین کیوبیت دنیا</Fa>
              <div style={{position: 'absolute', right: 0, top: '55%', height: 4, width: `${ez(t, T.q_notfirst + 0.8, T.q_notfirst + 1.4) * 100}%`, background: C.red}} />
            </div>
            <Fa size={54} w={900} color={C.red} style={{opacity: S(t, T.q_sc)}}>اولین کیوبیت ابررسانا</Fa>
          </div>
        </Up>
      </div>
    </AbsoluteFill>
  );
};

/* 39. Fujitsu + RIKEN 256 qubits (Apr 2025); ahead of everyone? no */
export const Fujitsu: React.FC<SceneProps> = ({t, a, b, T}) => {
  const lit = ez(t, T.q_256 - 0.4, T.q_256 + 2.0, EIO);
  const ask = ez(t, T.q_careful, T.q_careful + 0.8);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={1380} y={250}><Tag size={30} color={C.soft}>APR 2025</Tag></Up>
      <Up p={S(t, a + 0.8)} x={1380} y={340}><Lat size={64} w={700}>FUJITSU + RIKEN</Lat></Up>
      <Up p={S(t, T.q_256 - 0.2)} x={1380} y={540}><Counter t={t} a={T.q_256 - 0.4} b={T.q_256 + 2.0} to={256} size={200} w={700} color={C.red} /></Up>
      <Up p={S(t, T.q_256 + 0.6)} x={1380} y={690}><Fa size={44} w={800}>کیوبیت ابررسانا</Fa></Up>
      <div style={{position: 'absolute', left: 300, top: 220, display: 'grid', gridTemplateColumns: 'repeat(16, 30px)', gap: 8, opacity: S(t, a + 0.3)}}>
        {Array.from({length: 256}, (_, i) => {
          const on = i < Math.round(256 * lit);
          return <div key={i} style={{width: 30, height: 30, borderRadius: 15, background: on ? C.red : '#2A1218', boxShadow: on ? '0 0 8px rgba(255,45,85,0.5)' : undefined}} />;
        })}
      </div>
      <div style={{position: 'absolute', inset: 0, background: `rgba(14,4,6,${0.82 * ask})`}} />
      <Up p={S(t, T.q_ahead)} x={960} y={450}><Fa size={84} w={900}>یعنی از همه جلوتر؟</Fa></Up>
      <Up p={S(t, T.q_no)} x={960} y={650}><Fa size={180} w={900} color={C.red}>نه</Fa></Up>
    </AbsoluteFill>
  );
};

/* 40. Physical vs logical qubits; QEC; Willow 101→1; IBM 1121 */
export const QEC: React.FC<SceneProps> = ({t, a, b, T}) => {
  const merge = ez(t, T.q_logical + 0.4, T.q_logical + 2.6, EIO);
  const wil = ez(t, T.q_willow - 0.2, T.q_willow + 0.8);
  const ibm = ez(t, T.q_ibm - 0.2, T.q_ibm + 0.8);
  const N = 24;
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - wil}}>
        {Array.from({length: N}, (_, i) => {
          const ang = (i / N) * Math.PI * 2;
          const R0 = 330;
          const jx = Math.sin(t * 9 + i * 3) * 8 * (1 - merge), jy = Math.cos(t * 7 + i * 5) * 8 * (1 - merge);
          const x = 960 + Math.cos(ang) * lerp(R0, 140, merge) + jx;
          const y = 520 + Math.sin(ang) * lerp(R0 * 0.75, 140, merge) + jy;
          return <div key={i} style={{position: 'absolute', left: x - 18, top: y - 18, width: 36, height: 36, borderRadius: 18, border: `3px solid ${C.soft}`, opacity: S(t, a + 0.1 + i * 0.03) * (1 - 0.6 * merge)}} />;
        })}
        <div style={{position: 'absolute', left: 960 - 90 * merge, top: 520 - 90 * merge, width: 180 * merge, height: 180 * merge, borderRadius: '50%', background: `radial-gradient(circle, ${C.red}, ${C.redDeep})`, boxShadow: `0 0 ${50 * merge}px rgba(255,45,85,0.5)`}} />
        <Up p={S(t, a + 0.4) * (1 - merge)} x={960} y={140}><Fa size={46} w={800}>کیوبیت فیزیکی: شکننده و خطادار</Fa></Up>
        <Up p={S(t, T.q_logical + 2.0)} x={960} y={850}><Fa size={46} w={800} color={C.red}>یک کیوبیت منطقی</Fa></Up>
        <Up p={S(t, T.q_qec)} x={960} y={140}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <Fa size={56} w={900} color={C.red}>تصحیح خطای کوانتومی</Fa>
            <Lat size={34} w={500} color={C.mid}>QEC</Lat>
          </div>
        </Up>
      </div>
      <div style={{opacity: wil}}>
        <div style={{position: 'absolute', inset: 0, transform: `translateX(${ibm * 380}px)`}}>
          <Up p={S(t, T.q_willow)} x={960} y={220}><Lat size={50} w={700}>Google · Willow</Lat></Up>
          <Up p={S(t, T.q_willow + 0.6)} x={960} y={480}>
            <div style={{display: 'flex', alignItems: 'center', gap: 40, direction: 'ltr'}}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Lat size={150} w={700}>101</Lat><Fa size={34} w={700} color={C.soft}>فیزیکی</Fa></div>
              <Lat size={80} w={300} color={C.mid}>→</Lat>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}><Lat size={150} w={700} color={C.red}>1</Lat><Fa size={34} w={700} color={C.red}>منطقی</Fa></div>
            </div>
          </Up>
        </div>
        <div style={{opacity: ibm}}>
          <Card x={560} y={480} w={480} h={360} p={S(t, T.q_ibm)}>
            <Icon d={ICON.chip} size={110} color={C.soft} />
            <Lat size={110} w={700}>1121</Lat>
            <Tag size={24}>IBM · 2023</Tag>
          </Card>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 41. count ≠ power; error must fall; Japan since 1999 */
export const QError: React.FC<SceneProps> = ({t, a, b, T}) => {
  const err = ez(t, T.q_error + 0.3, T.q_error + 2.8, EIO);
  const tl = ez(t, T.q_since, T.q_since + 3, EIO);
  const sh = ez(t, T.q_jp - 0.2, T.q_jp + 0.7);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - sh}}>
        <Up p={S(t, a + 0.1)} x={960} y={250}>
          <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
            <Fa size={70} w={900}>تعداد کیوبیت</Fa><Lat size={90} w={500} color={C.red}>≠</Lat><Fa size={70} w={900}>قدرت</Fa>
          </div>
        </Up>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: S(t, T.q_error)}}>
          <line x1={500} y1={850} x2={1420} y2={850} stroke={C.line2} strokeWidth={3} />
          <path d={`M500 ${450} ${Array.from({length: 40}, (_, i) => { const u = i / 39; return `L${500 + u * 920 * err} ${450 + 360 * (1 - Math.exp(-u * 3 * err)) + Math.sin(u * 30) * 8}`; }).join(' ')}`} fill="none" stroke={C.red} strokeWidth={5} style={{filter: `drop-shadow(0 0 8px ${C.red})`}} />
        </svg>
        <Up p={S(t, T.q_error + 0.4)} x={420} y={460}><Fa size={40} w={800}>خطا</Fa></Up>
        <Up p={S(t, T.q_error + 1.8)} x={1500} y={760}><Fa size={40} w={800} color={C.red}>مسئله‌ی واقعی</Fa></Up>
      </div>
      <div style={{opacity: sh}}>
        <Up p={S(t, T.q_jp + 0.2)} x={960} y={300}><Fa size={52} w={800} color={C.soft}>نه الزاماً جلوتر از همه</Fa></Up>
        <div style={{position: 'absolute', left: 360, top: 560, width: 1200, height: 4, background: C.line}} />
        <div style={{position: 'absolute', left: 1560 - 1200 * tl, top: 558, width: 1200 * tl, height: 8, background: `linear-gradient(270deg, ${C.red}, ${C.redDeep})`, borderRadius: 4, boxShadow: '0 0 16px rgba(255,45,85,0.5)'}} />
        {[{y: '1999', u: 0}, {y: '2025', u: 0.72}, {y: '…', u: 1}].map((m, i) => (
          <Up key={i} p={clamp01(tl * 1.6 - m.u * 1.2 + 0.2)} x={1560 - 1200 * m.u} y={640}><Lat size={48} w={700} color={i === 0 ? C.red : C.soft}>{m.y}</Lat></Up>
        ))}
        <Up p={S(t, T.q_since + 1.2)} x={960} y={800}><Fa size={44} w={800}>هنوز سرمایه‌گذاری می‌کنه</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 42. Marathon culture */
export const Marathon: React.FC<SceneProps> = ({t, a, b, T}) => {
  const same = ez(t, T.q_same - 0.2, T.q_same + 0.8);
  const run1 = ez(t, T.q_same + 0.6, T.q_same + 2.2, EOUT);
  const run2 = ez(t, T.q_same + 0.6, b + 0.8, EIO);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - same}}>
        <Torii x={960} y={860} w={360} color="#2A0A12" o={S(t, a + 0.1) * 0.8} />
        <div style={{position: 'absolute', left: 200, top: 300}}>
          {Array.from({length: 20}, (_, i) => {
            const p = S(t, a + 0.3 + i * 0.12);
            return <div key={i} style={{position: 'absolute', left: i * 76, top: 520 - i * 24 - 24, width: 76, height: 24 + i * 24, background: i === 19 ? 'rgba(255,45,85,0.22)' : C.panel, borderTop: `3px solid ${i === 19 ? C.red : C.line2}`, opacity: clamp01(p)}} />;
          })}
        </div>
        <Up p={S(t, T.q_long)} x={960} y={180}><Fa size={60} w={900}>طولانی · دقیق · قدم‌به‌قدم</Fa></Up>
      </div>
      <div style={{opacity: same}}>
        {[{l: 'مسابقه‌ی سریع: مدل زبانی', y: 420, p: run1, c: C.soft, jp: 0.45}, {l: 'مسابقه‌ی طولانی: کوانتوم', y: 680, p: run2, c: C.red, jp: 1}].map((tr, i) => (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: 300, top: tr.y, width: 1320, height: 4, background: C.line}} />
            <div style={{position: 'absolute', left: 1620 - 1320 * tr.p * tr.jp - 22, top: tr.y - 20, width: 44, height: 44, borderRadius: 22, background: tr.c, boxShadow: i === 1 ? '0 0 24px rgba(255,45,85,0.6)' : undefined}} />
            <div style={{position: 'absolute', right: 300, top: tr.y - 90}}><Fa size={40} w={800} color={i === 1 ? C.red : C.soft}>{tr.l}</Fa></div>
          </React.Fragment>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* 43. Recap: three gaps, $64.6B callback */
export const Recap: React.FC<SceneProps> = ({t, a, b, T}) => {
  const sb = ez(t, T.o_sb - 0.2, T.o_sb + 0.8);
  const xs = [1500, 960, 420];
  const r3 = [{l: 'سرمایه‌ی عظیم', i: ICON.dollar}, {l: 'ریسک‌پذیری', i: ICON.rocket}, {l: 'پلتفرم جهانی', i: ICON.network}];
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - sb}}>
        <Up p={S(t, T.o_q)} x={960} y={200}><Fa size={60} w={900}>چرا ژاپن چت‌جی‌پی‌تی نداره؟</Fa></Up>
        {r3.map((r, i) => (
          <Node key={i} x={xs[i]} y={540} p={S(t, T.o_three + 0.6 + i * 1.0)} r={100} on={1} icon={r.i} label={<Fa size={42} w={800}>{r.l}</Fa>} />
        ))}
        <Up p={S(t, T.o_three + 4.0)} x={960} y={870}><Fa size={44} w={800} color={C.red}>در هر سه: عقب‌تر از آمریکا</Fa></Up>
      </div>
      <div style={{opacity: sb}}>
        <Sun x={620} y={520} r={300} o={0.9} />
        <RobotHead x={620} y={620} w={460} open={1} t={t} />
        <Receipt x={650} y={560} w={190} len={380} p={ez(t, T.o_sb + 0.3, T.o_sb + 3)} rot={10} lines={['OPENAI', '$64.6B']} />
        <Up p={S(t, T.o_sb + 1.0)} x={1380} y={480}><Lat size={150} w={700} color={C.red}>$64.6B</Lat></Up>
        <Up p={S(t, T.o_sb + 1.6)} x={1380} y={640}><Fa size={44} w={800}>روی خود اوپن‌ای‌آی</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 44. Japan's remaining strengths */
export const Strength: React.FC<SceneProps> = ({t, a, b, T}) => {
  const its = [{i: ICON.robot, l: 'ربات'}, {i: ICON.magnet, l: 'مواد تراشه'}, {i: ICON.factory, l: 'تجهیزات ساخت'}, {i: ICON.atom, l: 'کوانتوم'}];
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={960} y={220}><Fa size={60} w={900}>پایان ژاپن؟ نه</Fa></Up>
      {its.map((it, i) => <IconTile key={i} x={1560 - i * 400} y={560} p={S(t, T.o_strength + 0.4 + i * 0.7)} icon={it.i} label={it.l} size={90} on={1} />)}
    </AbsoluteFill>
  );
};

/* 45. Risk: model owner controls price, access, speed */
export const Risk: React.FC<SceneProps> = ({t, a, b, T}) => {
  const knobs = ['قیمت', 'دسترسی', 'سرعت پیشرفت'];
  const dep = ez(t, T.o_dep - 0.2, T.o_dep + 0.8);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={960} y={140}><Fa size={52} w={800} color={C.red}>خطر اصلی</Fa></Up>
      <Node x={1300} y={500} p={S(t, a + 0.6)} r={130} on={1} icon={ICON.network} label={<Fa size={40} w={800}>صاحب مدل</Fa>} />
      {knobs.map((k, i) => {
        const p = S(t, a + 2.5 + i * 0.6);
        const rot = -120 + 240 * (0.5 + 0.5 * Math.sin(t * 0.8 + i * 2));
        return (
          <Up key={k} p={p * (1 - dep * 0.5)} x={1700} y={330 + i * 170}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{width: 74, height: 74, borderRadius: 37, border: `3px solid ${C.soft}`, position: 'relative', transform: `rotate(${rot}deg)`}}>
                <div style={{position: 'absolute', left: 33, top: 6, width: 4, height: 26, background: C.red, borderRadius: 2}} />
              </div>
              <Fa size={34} w={700}>{k}</Fa>
            </div>
          </Up>
        );
      })}
      <div style={{opacity: dep}}>
        <Sun x={560} y={500} r={130} o={0.85} />
        <div style={{position: 'absolute', left: 560 - 70, top: 430}}><Icon d={ICON.robot} size={140} color={C.white} /></div>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M700 500 Q ${960} ${560 + Math.sin(t * 2) * 30} 1160 500`} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="10 10" />
        </svg>
        <Up p={S(t, T.o_dep + 0.4)} x={560} y={760}><Fa size={44} w={800}>بهترین ربات‌ها، ولی وابسته</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 46. If AI enters the real world: robots rise; summary */
export const Real: React.FC<SceneProps> = ({t, a, b, T}) => {
  const rise = ez(t, a, a + 4, EIO);
  const sum = ez(t, T.o_summary - 0.3, T.o_summary + 0.7);
  const its = [{l: 'مدل زبانی: عقب', at: T.o_summary + 0.2}, {l: 'سهم در برنده‌ی آمریکایی', at: T.o_summary + 1.8}, {l: 'شرط روی ربات و کوانتوم', at: T.o_summary + 3.6}];
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - sum * 0.85}}>
        <Sun x={960} y={lerp(900, 520, rise)} r={300} o={0.95} />
        <Torii x={960} y={900} w={760} color="#12050A" />
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{position: 'absolute', left: 260 + i * 330 - 50, top: lerp(1100, 860, clamp01(rise * 1.5 - i * 0.12)), opacity: 0.9}}><Icon d={ICON.robot} size={100} color={i === 2 ? C.white : C.soft} /></div>
        ))}
        <Up p={S(t, a + 1.0)} x={960} y={200}><Fa size={52} w={800}>هوش مصنوعی در دنیای واقعی</Fa></Up>
        <Up p={S(t, T.o_notlost)} x={960} y={300}><Fa size={60} w={900} color={C.red}>کامل نباخته</Fa></Up>
      </div>
      <div style={{opacity: sum}}>
        {its.map((it, i) => (
          <Up key={i} p={S(t, it.at)} x={960} y={360 + i * 160}>
            <div style={{display: 'flex', alignItems: 'center', gap: 24, padding: '18px 40px', borderRadius: 20, border: `2px solid ${i === 2 ? C.red : C.line2}`, background: 'rgba(22,6,9,0.85)'}}>
              <Lat size={40} w={600} color={C.red}>{`0${i + 1}`}</Lat>
              <Fa size={48} w={800}>{it.l}</Fa>
            </div>
          </Up>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* 47. CTA: your turn; mistake vs smart; comment; goodbye + end card */
export const Cta: React.FC<SceneProps> = ({t, a, b, T}) => {
  const tilt = Math.sin(t * 0.9) * 8;
  const end = ez(t, T.o_bye - 0.3, T.o_bye + 0.8);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - end}}>
        <Up p={S(t, a + 0.1)} x={960} y={170}><Fa size={70} w={900} color={C.red}>نوبت توئه</Fa></Up>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: S(t, T.o_choice)}}>
          <g transform={`rotate(${tilt} 960 480)`}>
            <line x1={560} y1={480} x2={1360} y2={480} stroke={C.soft} strokeWidth={5} strokeLinecap="round" />
          </g>
          <line x1={960} y1={480} x2={960} y2={800} stroke={C.soft} strokeWidth={5} />
          <circle cx={960} cy={480} r={14} fill={C.red} />
        </svg>
        <Up p={S(t, T.o_choice + 1.0)} x={1360} y={480 + Math.sin(tilt * Math.PI / 180) * 400 - 80}><Fa size={52} w={900}>اشتباه؟</Fa></Up>
        <Up p={S(t, T.o_choice + 3.0)} x={560} y={480 - Math.sin(tilt * Math.PI / 180) * 400 - 80}><Fa size={52} w={900} color={C.red}>هوشمندانه؟</Fa></Up>
        <Up p={S(t, T.o_comment)} x={960} y={920}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Icon d={ICON.bubble} size={70} color={C.red} />
            <Fa size={46} w={800}>نظرت رو توی کامنت بگو</Fa>
          </div>
        </Up>
      </div>
      <div style={{opacity: end}}>
        <Sun x={960} y={440} r={230} o={0.9} />
        {/* channel logo removed: the owner wants no logo anywhere in the video */}
        <Up p={S(t, T.o_bye + 0.6)} x={960} y={790}><Lat size={60} w={700}>Hossein Trexu</Lat></Up>
        <Up p={S(t, T.o_bye + 1.0)} x={960} y={900}>
          <div style={{padding: '18px 54px', borderRadius: 999, background: C.red, boxShadow: '0 0 40px rgba(255,45,85,0.45)'}}><Fa size={44} w={900} color={C.white}>سابسکرایب</Fa></div>
        </Up>
        <Up p={S(t, T.o_end)} x={960} y={150}><Fa size={60} w={900}>بدرود</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};
