import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W, H, sp, ez, eo, EOUT, EIO, clamp01, lerp, keys, rnd, win} from '../theme';
import {Fa, Lat, Tag, Counter, Camera} from '../lib/ui';
import {Sun, Torii, RobotHead, Card, Pill, Donut, Node, Icon, ICON, Up, Line, IconTile, Loop} from '../lib/motifs';
import type {SceneProps} from './types';

const S = (t: number, at: number) => sp(t, at, {damping: 20, stiffness: 110});

/* 8. LLM: text in → model → next word */
export const LLM: React.FC<SceneProps> = ({t, a, b, T}) => {
  const src = [ICON.book, ICON.doc, ICON.globe, ICON.code, ICON.bubble];
  const labels = ['کتاب', 'مقاله', 'سایت', 'کد', 'گفت‌وگو'];
  const camX = keys(t, [T.e_next - 0.3, T.e_next + 1.2], [960, 1120]);
  const flow = ez(t, T.e_books, T.e_books + 1);
  const cand = [{w: 'دقیق‌اند', p: 0.64}, {w: 'سریع‌اند', p: 0.27}, {w: 'گرون‌اند', p: 0.09}];
  return (
    <Camera fx={camX} fy={540} z={1}>
      <Up p={S(t, a + 0.1)} x={960} y={200}><Lat size={120} w={700} color={C.red}>LLM</Lat></Up>
      <Up p={S(t, a + 0.5)} x={960} y={300}><Fa size={44} w={700} color={C.soft}>مدل زبانی بزرگ</Fa></Up>
      {/* sources on the right flowing into model */}
      {src.map((d, i) => {
        const y = 420 + i * 130;
        const p = S(t, T.e_books + i * 0.35);
        const ph = ((t * 0.5 + i * 0.21) % 1);
        return (
          <React.Fragment key={i}>
            <IconTile x={1640} y={y} p={p} icon={d} size={50} />
            <Up p={p} x={1500} y={y}><Fa size={34} w={700} color={C.soft}>{labels[i]}</Fa></Up>
            {flow > 0 && <div style={{position: 'absolute', left: lerp(1420, 1080, ph), top: lerp(y, 690, ph) - 4, width: 30, height: 8, borderRadius: 4, background: C.soft, opacity: Math.sin(ph * Math.PI) * flow * 0.8}} />}
          </React.Fragment>
        );
      })}
      {/* model core */}
      <Card x={960} y={690} w={240} h={240} p={S(t, a + 0.7)} accent>
        <Icon d={ICON.network} size={120} color={C.red} sw={4} />
      </Card>
      {/* next-word prediction (to the left) */}
      <Up p={S(t, T.e_next)} x={520} y={540}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Fa size={48} w={800}>قطارهای ژاپن</Fa>
          <div style={{width: 120, height: 60, border: `2px dashed ${C.red}`, borderRadius: 12}} />
        </div>
      </Up>
      {cand.map((c, i) => {
        const p = S(t, T.e_next + 0.7 + i * 0.3);
        return (
          <Up key={i} p={p} x={520} y={660 + i * 80}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, direction: 'rtl', width: 520}}>
              <Fa size={38} w={700} color={i === 0 ? C.red : C.soft} style={{width: 170}}>{c.w}</Fa>
              <div style={{width: 260 * c.p * ez(t, T.e_next + 0.9, T.e_next + 2.2, EOUT), height: 16, borderRadius: 8, background: i === 0 ? C.red : C.line2}} />
              <Lat size={30} w={500} color={C.mid}>{Math.round(c.p * 100)}%</Lat>
            </div>
          </Up>
        );
      })}
      <Up p={S(t, T.e_answer)} x={520} y={940}><Fa size={40} w={700} color={C.soft}>کلمه‌ی بعدی ← جواب</Fa></Up>
    </Camera>
  );
};

/* 9. Scaling law: sliders → log-log line → $$$ */
export const Scaling: React.FC<SceneProps> = ({t, a, b, T}) => {
  const knobs = [{k: 'e_bigger', l: 'اندازه‌ی مدل'}, {k: 'e_data', l: 'داده'}, {k: 'e_compute', l: 'محاسبه'}];
  const line = ez(t, T.e_better, T.e_better + 2, EIO);
  const pts = [0.1, 0.28, 0.46, 0.64, 0.82];
  const money = ez(t, T.e_money, T.e_money + 2.5, EOUT);
  return (
    <AbsoluteFill>
      <Up p={S(t, T.e_scaling)} x={960} y={140}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Fa size={64} w={900} color={C.red}>قانون مقیاس</Fa>
          <Lat size={44} w={500} color={C.mid}>Scaling Law</Lat>
        </div>
      </Up>
      <Up p={S(t, a + 0.1) * (1 - ez(t, T.e_scaling - 0.3, T.e_scaling))} x={960} y={140}><Fa size={54} w={800} color={C.soft}>یک قانون مهم</Fa></Up>
      {/* sliders (right) */}
      {knobs.map((kn, i) => {
        const p = S(t, T[kn.k] - 0.05);
        const fill = ez(t, T[kn.k] + 0.1, T[kn.k] + 1.2, EOUT);
        return (
          <Up key={kn.k} p={p} x={1490} y={380 + i * 150}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 14, width: 420}}>
              <Fa size={40} w={700}>{kn.l}</Fa>
              <div style={{width: 420, height: 12, borderRadius: 6, background: C.line, position: 'relative'}}>
                <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${20 + 80 * fill}%`, background: C.red, borderRadius: 6}} />
                <div style={{position: 'absolute', right: `calc(${20 + 80 * fill}% - 14px)`, top: -8, width: 28, height: 28, borderRadius: 14, background: C.white}} />
              </div>
            </div>
          </Up>
        );
      })}
      {/* log-log chart (left) */}
      <div style={{position: 'absolute', left: 180, top: 280, width: 900, height: 560, opacity: S(t, T.e_bigger + 0.3)}}>
        <svg width={900} height={560} style={{overflow: 'visible'}}>
          <line x1={60} y1={500} x2={880} y2={500} stroke={C.line2} strokeWidth={3} />
          <line x1={60} y1={500} x2={60} y2={20} stroke={C.line2} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={60 + i * 200} y1={500} x2={60 + i * 200} y2={510} stroke={C.line2} strokeWidth={2} />)}
          <line x1={80} y1={470} x2={lerp(80, 860, line)} y2={lerp(470, 60, line)} stroke={C.red} strokeWidth={5} strokeLinecap="round" style={{filter: `drop-shadow(0 0 10px ${C.red})`}} />
          {pts.map((u, i) => {
            const p = S(t, T.e_predict + 0.2 + i * 0.25);
            return <circle key={i} cx={lerp(80, 860, u)} cy={lerp(470, 60, u) - (1 - clamp01(p)) * 40} r={11} fill={C.white} opacity={clamp01(p)} />;
          })}
          {/* money stacks */}
          {pts.map((u, i) => {
            const h = 20 * Math.pow(1.9, i) * money;
            return <rect key={'m' + i} x={lerp(80, 860, u) - 22} y={500 - h} width={44} height={h} fill={C.redDeep} opacity={0.55} rx={4} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 70, top: -40}}><Fa size={32} w={700} color={C.mid}>عملکرد</Fa></div>
        <div style={{position: 'absolute', right: 0, top: 520}}><Lat size={26} w={500} color={C.mid} mono>COMPUTE · DATA · PARAMS (log)</Lat></div>
      </div>
      <Up p={S(t, T.e_predict + 0.4)} x={620} y={920}><Fa size={46} w={800} color={C.white}>قابل پیش‌بینی</Fa></Up>
      <Up p={S(t, T.e_money + 0.3)} x={1490} y={880}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <Fa size={46} w={800} color={C.red}>هر بار، پول بیشتر</Fa>
          <Icon d={ICON.dollar} size={60} color={C.red} />
        </div>
      </Up>
    </AbsoluteFill>
  );
};

/* 10. Epoch AI: compute ×5/yr, cost ×3.5/yr */
export const Epoch: React.FC<SceneProps> = ({t, a, b, T}) => {
  const years = [2020, 2021, 2022, 2023, 2024, 2025];
  const g1 = ez(t, T.e_epoch + 2.5, T.e_5x + 0.5, EOUT);
  const g2 = ez(t, T.e_cost + 0.2, T.e_cost + 1.6, EOUT);
  return (
    <AbsoluteFill>
      <Up p={S(t, T.e_epoch)} x={960} y={150}><Tag size={30} color={C.soft}>EPOCH AI · ESTIMATES</Tag></Up>
      <div style={{position: 'absolute', left: 260, top: 300, width: 1000, height: 560}}>
        {years.map((y, i) => {
          const h1 = 40 + (i / 5) * 440;
          const h2 = 30 + (Math.pow(3.5, i) / Math.pow(3.5, 5)) * 0 + (i / 5) * 360;
          return (
            <div key={y} style={{position: 'absolute', left: i * 165, bottom: 60, width: 130, height: 500}}>
              <div style={{position: 'absolute', left: 0, bottom: 0, width: 60, height: h1 * clamp01(g1 * 6 - i), background: C.red, borderRadius: '8px 8px 0 0', boxShadow: '0 0 20px rgba(255,45,85,0.3)'}} />
              <div style={{position: 'absolute', left: 66, bottom: 0, width: 60, height: h2 * clamp01(g2 * 6 - i), background: C.soft, opacity: 0.85, borderRadius: '8px 8px 0 0'}} />
              <div style={{position: 'absolute', left: 0, bottom: -50, width: 130, textAlign: 'center'}}><Lat size={28} w={500} color={C.mid}>{y}</Lat></div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: -30, bottom: 60, width: 1020, height: 3, background: C.line2}} />
      </div>
      <Up p={S(t, T.e_5x - 0.6)} x={1560} y={420}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Lat size={150} w={700} color={C.red}>5x</Lat>
          <Fa size={40} w={700}>محاسبه · هر سال</Fa>
        </div>
      </Up>
      <Up p={S(t, T.e_cost)} x={1560} y={720}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Lat size={120} w={700} color={C.white}>3.5x</Lat>
          <Fa size={40} w={700} color={C.soft}>هزینه · هر سال</Fa>
        </div>
      </Up>
      <Up p={S(t, T.e_epoch + 0.8)} x={760} y={960}><Lat size={26} w={500} color={C.dim} mono>FRONTIER TRAINING · 2020 →</Lat></Up>
    </AbsoluteFill>
  );
};

/* 11. What you have to pay for */
export const Costs: React.FC<SceneProps> = ({t, a, b, T}) => {
  const items = [
    {k: 'e_chips', i: ICON.chip, l: 'هزاران تراشه'},
    {k: 'e_dc', i: ICON.server, l: 'دیتاسنتر'},
    {k: 'e_power', i: ICON.bolt, l: 'برق و خنک‌سازی'},
    {k: 'e_res', i: ICON.person, l: 'بهترین پژوهشگرها'},
  ];
  const shift = ez(t, T.e_fail - 0.2, T.e_fail + 0.8);
  const prog = ez(t, T.e_fail + 0.4, T.e_fail + 3.0, EIO);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1) * (1 - shift)} x={960} y={190}><Fa size={52} w={800} color={C.soft}>فقط یک آزمایش نیست</Fa></Up>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-shift * 120}px) scale(${1 - shift * 0.2})`, transformOrigin: '50% 30%'}}>
        {items.map((it, i) => (
          <IconTile key={it.k} x={1560 - i * 400} y={520} p={S(t, T[it.k])} icon={it.i} label={it.l} on={win(t, T[it.k], T[it.k] + 2.2, 0.3, 0.6)} size={90} />
        ))}
      </div>
      {/* months of training → uncertain result */}
      <div style={{position: 'absolute', left: 360, top: 820, width: 1000, opacity: shift}}>
        <div style={{display: 'flex', direction: 'rtl', alignItems: 'center', gap: 30}}>
          <Fa size={38} w={700} color={C.soft}>ماه‌ها آموزش</Fa>
          <div style={{flex: 1, height: 14, borderRadius: 7, background: C.line, position: 'relative'}}>
            <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${prog * 100}%`, background: `linear-gradient(270deg, ${C.redDeep}, ${C.red})`, borderRadius: 7}} />
          </div>
          <div style={{width: 110, height: 110, borderRadius: 24, border: `2px dashed ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ez(t, T.e_fail + 2.6, T.e_fail + 3.2)}}>
            <Lat size={70} w={300} color={C.red}>?</Lat>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 12. Race of capital */
export const Race: React.FC<SceneProps> = ({t, a, b, T}) => {
  const strike = ez(t, T.e_invest - 0.2, T.e_invest + 0.6, EIO);
  const jp = S(t, T.e_japan1);
  const dim = 1 - 0.75 * ez(t, T.e_japan1, T.e_japan1 + 0.8);
  return (
    <AbsoluteFill>
      <div style={{opacity: dim}}>
        <Up p={S(t, a + 0.1)} x={960} y={330}>
          <div style={{position: 'relative'}}>
            <Fa size={70} w={800} color={lerp(0, 1, strike) > 0.5 ? C.dim : C.white}>مسابقه‌ی هوش و خلاقیت</Fa>
            <div style={{position: 'absolute', right: 0, top: '55%', height: 5, width: `${strike * 100}%`, background: C.red, borderRadius: 3}} />
          </div>
        </Up>
        <Up p={S(t, T.e_invest)} x={960} y={500}><Fa size={150} w={900} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.35)'}}>مسابقه‌ی سرمایه</Fa></Up>
        <Up p={S(t, T.e_win)} x={960} y={700}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <Fa size={44} w={700} color={C.soft}>قبل از نتیجه</Fa>
            <Lat size={60} w={700}>$ Billions</Lat>
          </div>
        </Up>
      </div>
      <Sun x={960} y={lerp(1200, 860, jp)} r={160} o={jp * 0.95} />
      <Up p={jp} x={960} y={860}><Fa size={64} w={900}>مشکل اول ژاپن</Fa></Up>
    </AbsoluteFill>
  );
};

/* 13. Money: 286B$ vs 1.1B$ */
export const Bars: React.FC<SceneProps> = ({t, a, b, T}) => {
  const us = ez(t, T.m_286 - 0.3, T.m_286 + 1.8, EOUT);
  const jp = ez(t, T.m_jp + 0.6, T.m_jp + 2.0, EOUT);
  const x250 = S(t, T.m_250 + 0.3);
  const H0 = 640;
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={960} y={130}><Lat size={48} w={600} color={C.mid}>2025 · PRIVATE AI INVESTMENT</Lat></Up>
      <div style={{position: 'absolute', left: 1180, bottom: 160, width: 220, height: H0 * us, background: `linear-gradient(180deg, ${C.red}, ${C.redDeep})`, borderRadius: '14px 14px 0 0', boxShadow: '0 0 40px rgba(255,45,85,0.3)'}} />
      <div style={{position: 'absolute', left: 1180, bottom: 170 + H0 * us, width: 220, textAlign: 'center'}}>
        <Counter t={t} a={T.m_286 - 0.3} b={T.m_286 + 1.8} to={286} prefix="$" suffix="B" size={80} w={700} />
      </div>
      <div style={{position: 'absolute', left: 1180, bottom: 90, width: 220, display: 'flex', justifyContent: 'center'}}><Pill p={S(t, a + 0.3)} size={24} color={C.soft}>USA</Pill></div>
      <div style={{position: 'absolute', left: 620, bottom: 160, width: 220, height: Math.max(2, H0 * (1.1 / 286) * jp), background: C.white, borderRadius: 3}} />
      <div style={{position: 'absolute', left: 620, bottom: 190, width: 220, textAlign: 'center', opacity: jp}}>
        <Lat size={80} w={700} color={C.white}>$1.1B</Lat>
      </div>
      <div style={{position: 'absolute', left: 620, bottom: 90, width: 220, display: 'flex', justifyContent: 'center'}}><Pill p={S(t, T.m_jp)} size={24} color={C.red}>JAPAN</Pill></div>
      <div style={{position: 'absolute', left: 300, right: 300, bottom: 158, height: 3, background: C.line2}} />
      <Up p={x250} x={460} y={360}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Lat size={170} w={700} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.35)'}}>250x</Lat>
          <Fa size={40} w={700} color={C.soft}>بیش از</Fa>
        </div>
      </Up>
      <Up p={S(t, T.m_gov)} x={960} y={1000}><Fa size={34} w={600} color={C.mid}>بدون بودجه‌ی دولت‌ها · فقط پول خصوصی</Fa></Up>
    </AbsoluteFill>
  );
};

/* 14. Private money feeds frontier labs before profit */
export const Private: React.FC<SceneProps> = ({t, a, b, T}) => {
  const flow = ez(t, a + 0.6, a + 1.6);
  const tl = ez(t, T.m_before + 0.2, T.m_before + 2.5, EIO);
  const weak = ez(t, T.m_weak, T.m_weak + 0.8);
  const coins = (y0: number, y1: number, x0: number, x1: number, n: number, on: number, seed: number) =>
    Array.from({length: n}, (_, i) => {
      const ph = (t * 0.45 + i / n + rnd(i + seed) * 0.1) % 1;
      return <div key={seed + i} style={{position: 'absolute', left: lerp(x0, x1, ph) - 14, top: lerp(y0, y1, ph) - 14 + Math.sin(ph * Math.PI) * -40, width: 28, height: 28, borderRadius: 14,
        border: `3px solid ${C.red}`, opacity: Math.sin(ph * Math.PI) * on, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Space Grotesk', fontSize: 16, color: C.red, fontWeight: 700}}>$</div>;
    });
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - weak * 0.7}}>
        <Node x={1500} y={400} p={S(t, a + 0.1)} r={90} icon={ICON.people} label={<Fa size={38} w={700}>سرمایه‌گذار خصوصی</Fa>} />
        {coins(400, 300, 1400, 640, 9, flow, 1)}
        {coins(400, 560, 1400, 640, 9, flow, 50)}
        <Card x={520} y={300} w={330} h={130} p={S(t, a + 0.2)} accent><Lat size={52} w={700}>OpenAI</Lat></Card>
        <Card x={520} y={560} w={330} h={130} p={S(t, a + 0.5)} accent><Lat size={52} w={700}>Anthropic</Lat></Card>
        {/* invest now → profit later */}
        <div style={{position: 'absolute', left: 300, top: 770, width: 1320, opacity: S(t, T.m_before)}}>
          <div style={{position: 'relative', height: 100}}>
            <div style={{position: 'absolute', right: 0, top: 46, height: 4, width: `${tl * 100}%`, background: `linear-gradient(270deg, ${C.red}, ${C.line2})`}} />
            <div style={{position: 'absolute', right: -20, top: 0}}><Fa size={36} w={800} color={C.red}>امروز: پول عظیم</Fa></div>
            <div style={{position: 'absolute', left: -20, top: 0, opacity: ez(t, T.m_before + 2.0, T.m_before + 2.6)}}><Fa size={36} w={800} color={C.soft}>شاید سود؟</Fa></div>
          </div>
        </div>
      </div>
      <Sun x={960} y={540} r={120} o={weak * 0.9} />
      <Up p={weak} x={960} y={740}><Fa size={60} w={900}>ژاپن: ضعیف‌تر</Fa></Up>
    </AbsoluteFill>
  );
};

/* 15. IMF: startup ecosystems; rich Japan, cautious money */
export const IMF: React.FC<SceneProps> = ({t, a, b, T}) => {
  const bub = [
    {n: 'USA', r: 210, x: 1450, y: 470},
    {n: 'CHINA', r: 140, x: 1080, y: 560},
    {n: 'UK', r: 95, x: 800, y: 470},
    {n: 'JAPAN', r: 62, x: 590, y: 580},
  ];
  const rich = ez(t, T.m_rich - 0.2, T.m_rich + 0.8);
  const block = ez(t, T.m_risk + 0.3, T.m_risk + 1.6, EIO);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - rich, transform: `translateY(${-rich * 80}px)`}}>
        <Up p={S(t, a + 0.1)} x={960} y={170}><Tag size={30} color={C.soft}>IMF · STARTUP ECOSYSTEMS</Tag></Up>
        {bub.map((bb, i) => {
          const p = S(t, a + 0.6 + i * 0.4);
          const jp = bb.n === 'JAPAN';
          return (
            <div key={bb.n} style={{position: 'absolute', left: bb.x - bb.r, top: bb.y - bb.r, width: 2 * bb.r, height: 2 * bb.r, borderRadius: '50%', transform: `scale(${clamp01(p)})`,
              background: jp ? 'rgba(255,45,85,0.18)' : 'rgba(210,198,201,0.08)', border: `2px solid ${jp ? C.red : C.line2}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Lat size={jp ? 24 : 34} w={600} color={jp ? C.red : C.soft} mono>{bb.n}</Lat>
            </div>
          );
        })}
        <Up p={S(t, a + 2.4)} x={960} y={880}><Fa size={44} w={800}>استارتاپ‌های ژاپنی: کوچک‌تر</Fa></Up>
      </div>
      {/* rich Japan: vault */}
      <div style={{opacity: rich}}>
        <IconTile x={1300} y={480} p={S(t, T.m_rich)} icon={ICON.vault} size={130} on={1} />
        <Up p={S(t, T.m_corp)} x={1300} y={740}><Fa size={46} w={800}>پول زیاد</Fa></Up>
        <Line x1={1120} y1={480} x2={700} y2={480} p={block} color={C.line2} w={4} dash />
        <div style={{position: 'absolute', left: 860, top: 430, opacity: ez(t, T.m_risk + 1.4, T.m_risk + 1.8)}}><Icon d={ICON.cross} size={100} color={C.red} sw={7} /></div>
        <Up p={S(t, T.m_risk + 0.3)} x={560} y={480}><IconTile x={0} y={0} p={1} icon={ICON.rocket} size={80} /></Up>
        <Up p={S(t, T.m_risk + 0.5)} x={560} y={680}><Fa size={40} w={700} color={C.soft}>پروژه‌ی پرخطر</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 16. 9 of 10 fail, 1 pays for 100 — vs Japan's safe money */
export const TenStartups: React.FC<SceneProps> = ({t, a, b, T}) => {
  const fail = ez(t, T.m_nine, T.m_nine + 1.2);
  const grow = ez(t, T.m_one, T.m_one + 2.2, EOUT);
  const jpP = ez(t, T.m_shame - 0.2, T.m_shame + 0.8);
  const end = ez(t, T.m_notonly - 0.2, T.m_notonly + 0.8);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - jpP, transform: `translateX(${jpP * 300}px)`}}>
        <Up p={S(t, a + 0.1)} x={960} y={200}><Pill size={26} color={C.soft}>USA</Pill></Up>
        {Array.from({length: 10}, (_, i) => {
          const x = 1590 - i * 140;
          const p = S(t, a + 0.3 + i * 0.08);
          const winner = i === 6;
          const r = winner ? lerp(40, 190, grow) : 40;
          const o = winner ? 1 : 1 - 0.75 * clamp01(fail * 10 - i * 0.6);
          return (
            <div key={i} style={{position: 'absolute', left: x - r, top: 520 - r, width: 2 * r, height: 2 * r, borderRadius: '50%', transform: `scale(${clamp01(p)})`, opacity: o,
              background: winner && grow > 0 ? `radial-gradient(circle, ${C.red}, ${C.redDeep})` : 'transparent', border: `3px solid ${winner && grow > 0 ? C.red : C.soft}`,
              boxShadow: winner && grow > 0 ? `0 0 ${50 * grow}px rgba(255,45,85,0.45)` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {winner && grow > 0.3 && <Lat size={80 * grow} w={700} color={C.white}>×100</Lat>}
            </div>
          );
        })}
        <Up p={S(t, T.m_nine + 0.3)} x={1300} y={800}><Fa size={46} w={800} color={C.soft}>9 تا شکست</Fa></Up>
        <Up p={S(t, T.m_one + 0.3)} x={680} y={800}><Fa size={46} w={800} color={C.red}>1 برنده</Fa></Up>
      </div>
      <div style={{opacity: jpP * (1 - end)}}>
        <Up p={1} x={960} y={200}><Pill size={26} color={C.red}>JAPAN</Pill></Up>
        <div style={{position: 'absolute', left: 1160, top: 420, width: 200, height: 200, borderRadius: 100, border: `3px solid ${C.dim}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon d={ICON.cross} size={90} color={C.dim} sw={6} />
        </div>
        <Up p={S(t, T.m_shame + 0.4)} x={1260} y={720}><Fa size={42} w={800}>هزینه‌ی شکست: بالا</Fa></Up>
        <IconTile x={640} y={520} p={S(t, T.m_safe)} icon={ICON.shield} size={110} on={1} />
        <Up p={S(t, T.m_safe + 0.3)} x={640} y={740}><Fa size={42} w={800} color={C.red}>پروژه‌ی مطمئن</Fa></Up>
      </div>
      <Up p={end} x={960} y={540}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Fa size={60} w={800} color={C.soft}>فقط سرمایه‌گذار نیست</Fa>
          <Fa size={60} w={900} color={C.red} style={{opacity: S(t, T.m_culture)}}>فرهنگ</Fa>
        </div>
      </Up>
    </AbsoluteFill>
  );
};
