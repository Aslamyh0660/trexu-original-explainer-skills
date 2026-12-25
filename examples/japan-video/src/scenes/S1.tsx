import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W, H, sp, ez, eo, EOUT, EIO, clamp01, lerp, keys, rnd, win} from '../theme';
import {Fa, Lat, Tag, Counter, Camera} from '../lib/ui';
import {Sun, Torii, RobotHead, Receipt, Card, Pill, Donut, Node, Icon, ICON, Statement, Up, Line, IconTile} from '../lib/motifs';
import type {SceneProps} from './types';

const S = (t: number, at: number) => sp(t, at, {damping: 20, stiffness: 110});

/* 1. 38% of the world's industrial robots */
export const Hook38: React.FC<SceneProps> = ({t, T}) => {
  const a = 0;
  const lit = clamp01((t - 0.6) / 2.4);
  const cells = Array.from({length: 100}, (_, i) => i);
  const z = keys(t, [0, T.h_toyota], [1.08, 1.0], EIO);
  return (
    <AbsoluteFill style={{transform: `scale(${z})`}}>
      <Sun x={1350} y={lerp(820, 720, ez(t, 0, 5))} r={210} o={0.9 * ez(t, 0, 1.5)} />
      <Torii x={1350} y={930} w={440} o={0.95 * ez(t, 0.4, 2)} color="#12050A" />
      <div style={{position: 'absolute', left: 230, top: 250, display: 'grid', gridTemplateColumns: 'repeat(10, 44px)', gap: 14}}>
        {cells.map((i) => {
          const on = i < Math.round(38 * lit);
          const p = S(t, a + 0.1 + (i % 10) * 0.03 + Math.floor(i / 10) * 0.03);
          return <div key={i} style={{width: 44, height: 44, borderRadius: 10, background: on ? C.red : '#2A1218', opacity: clamp01(p), transform: `scale(${0.5 + 0.5 * clamp01(p)})`,
            boxShadow: on ? '0 0 14px rgba(255,45,85,0.45)' : undefined}} />;
        })}
      </div>
      <Up p={S(t, 0.5)} x={1350} y={300}>
        <Counter t={t} a={0.6} b={3.0} to={38} suffix="%" size={190} color={C.white} w={700} />
      </Up>
      <Up p={S(t, 1.4)} x={1350} y={430}>
        <Fa size={54} w={800}>ربات‌های صنعتی دنیا</Fa>
      </Up>
    </AbsoluteFill>
  );
};

/* 2. Toyota, Sony, trains tuned by the second */
export const HookJapan: React.FC<SceneProps> = ({t, a, T}) => {
  const t0 = T.h_toyota;
  const trainX = keys(t, [t0 + 1.4, T.h_but + 0.6], [W + 900, -900], EIO);
  const sec = Math.floor((t - t0) * 2) % 60;
  return (
    <AbsoluteFill>
      <Sun x={960} y={470} r={300} o={0.85} />
      <Torii x={960} y={780} w={700} color="#12050A" />
      <Up p={S(t, t0 + 0.05)} x={620} y={260}><Lat size={86} w={700} style={{letterSpacing: '0.12em'}}>TOYOTA</Lat></Up>
      <Up p={S(t, t0 + 0.65)} x={1300} y={260}><Lat size={86} w={700} style={{letterSpacing: '0.12em'}}>SONY</Lat></Up>
      {/* shinkansen silhouette */}
      <div style={{position: 'absolute', left: trainX, top: 790, width: 900, height: 120}}>
        <svg width={900} height={120} viewBox="0 0 900 120">
          <path d="M0 30 L640 30 Q820 34 890 92 L890 104 L0 104 Z" fill="#F2EEEE" />
          <path d="M0 62 L760 62" stroke={C.red} strokeWidth={6} />
          {Array.from({length: 12}, (_, i) => <rect key={i} x={40 + i * 52} y={40} width={34} height={14} rx={4} fill="#2A1A1F" />)}
          <path d="M700 40 Q780 44 830 74 L700 74 Z" fill="#2A1A1F" />
        </svg>
      </div>
      <Up p={S(t, t0 + 1.8)} x={960} y={980}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <Lat size={44} w={600} color={C.red}>{`00:00:${String(sec).padStart(2, '0')}`}</Lat>
          <Fa size={40} w={700} color={C.soft}>دقیق تا ثانیه</Fa>
        </div>
      </Up>
    </AbsoluteFill>
  );
};

/* 3. Model cards: USA / CHINA / JAPAN empty slot — one continuous board, camera travels down */
export const HookModels: React.FC<SceneProps> = ({t, a, b, T}) => {
  const camY = keys(t, [a, T.h_china - 0.2, T.h_china + 0.8, T.h_japan - 0.2, T.h_japan + 0.9, T.h_q, T.h_q + 1.4], [300, 300, 520, 520, 760, 760, 800]);
  const z = keys(t, [a, T.h_q, T.h_q + 1.6], [1, 1, 1.9]);
  const fx = keys(t, [T.h_q, T.h_q + 1.6], [960, 960]);
  const usa = [
    {n: 'ChatGPT', k: 'h_gpt'}, {n: 'Gemini', k: 'h_gem'}, {n: 'Claude', k: 'h_cla'},
  ];
  const cn = ['DeepSeek', 'Qwen', 'Kimi'];
  const spark = win(t, T.h_surprise, T.h_surprise + 1.6, 0.3, 0.8);
  return (
    <Camera fx={fx} fy={camY} z={z}>
      <Up p={S(t, a + 0.1)} x={960} y={110}>
        <Fa size={50} w={700} color={C.soft}>باهوش‌ترین مدل‌ها</Fa>
      </Up>
      {usa.map((m, i) => {
        const x = 1440 - i * 480;
        const p = S(t, a + 0.3 + i * 0.25);
        return (
          <Card key={m.n} x={x} y={300} w={400} h={190} p={p} accent={t > T[m.k]}>
            <Lat size={56} w={700}>{m.n}</Lat>
            <Pill p={S(t, T[m.k])} fill>USA</Pill>
          </Card>
        );
      })}
      {cn.map((n, i) => {
        const x = 1440 - i * 480;
        const p = S(t, T.h_china + 0.2 + i * 0.2);
        return (
          <Card key={n} x={x} y={540} w={400} h={170} p={p} style={{boxShadow: i === 0 && spark > 0 ? `0 0 ${60 * spark}px rgba(255,45,85,${0.5 * spark})` : undefined}}>
            <Lat size={50} w={700}>{n}</Lat>
            <Pill p={S(t, T.h_china + 0.6 + i * 0.2)} color={C.soft}>CHINA</Pill>
          </Card>
        );
      })}
      {/* Japan row: one empty slot */}
      <Card x={960} y={780} w={420} h={190} p={S(t, T.h_japan + 0.2)} dashed accent={t > T.h_none}>
        <Lat size={84} w={300} color={C.red} style={{opacity: ez(t, T.h_none, T.h_none + 0.6)}}>?</Lat>
        <Pill p={S(t, T.h_japan + 0.5)} color={C.red}>JAPAN</Pill>
      </Card>
      <Sun x={960} y={780} r={60} o={0.0} />
    </Camera>
  );
};

/* 4. The question → title */
export const HookTitle: React.FC<SceneProps> = ({t, a, b, T}) => {
  const why = S(t, T.h_why);
  const title = S(t, T.h_title);
  const whyOut = 1 - ez(t, T.h_title - 0.1, T.h_title + 0.5);
  return (
    <AbsoluteFill>
      <Sun x={960} y={lerp(640, 720, ez(t, T.h_title, T.h_title + 3))} r={lerp(180, 260, title)} o={0.35 + 0.55 * title} glow={0.6 + 0.4 * title} />
      <Torii x={960} y={1000} w={lerp(420, 560, title)} o={title} color="#12050A" />
      <Up p={S(t, a + 0.15) * whyOut} x={960} y={380}><Fa size={52} w={700} color={C.soft}>سؤال اصلی</Fa></Up>
      <Up p={why * whyOut} x={960} y={540}><Fa size={220} w={900} color={C.red} style={{textShadow: '0 0 50px rgba(255,45,85,0.4)'}}>چرا؟</Fa></Up>
      <Up p={title} x={960} y={300}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Fa size={96} w={900}>چرا ژاپن</Fa>
          <Fa size={120} w={900} color={C.white} style={{textShadow: '0 4px 30px rgba(0,0,0,0.6)'}}>چت‌جی‌پی‌تی خودشو نداره؟</Fa>
        </div>
      </Up>
    </AbsoluteFill>
  );
};

/* 5. The number: $64.6B, SoftBank → OpenAI, 13% */
export const Number646: React.FC<SceneProps> = ({t, a, b, T}) => {
  const camY = keys(t, [T.n_soft - 0.3, T.n_soft + 0.9], [540, 600]);
  const sb = S(t, T.n_softname);
  const oa = S(t, T.n_openai);
  const arr = ez(t, T.n_softname + 0.3, T.n_openai + 0.4, EOUT);
  const pie = ez(t, T.n_13 + 0.2, T.n_13 + 1.8, EOUT);
  return (
    <Camera fx={960} fy={camY} z={1}>
      <Up p={S(t, T.n_646 - 0.1)} x={960} y={330}>
        <Counter t={t} a={T.n_646} b={T.n_646 + 2.2} to={64.6} dec={1} prefix="$" suffix="B" size={230} color={C.red} w={700} style={{textShadow: '0 0 50px rgba(255,45,85,0.35)'}} />
      </Up>
      <Up p={S(t, T.n_646 + 0.6) * (1 - ez(t, T.n_softname - 0.4, T.n_softname))} x={960} y={500}><Fa size={46} w={700} color={C.soft}>میلیارد دلار</Fa></Up>
      {/* SoftBank (right) → OpenAI (left) */}
      <Node x={1360} y={720} p={sb} r={110} on={0} label={<Lat size={46} w={700}>SoftBank</Lat>} num="SB" />
      <Up p={sb} x={1360} y={580}><Pill size={20} color={C.soft}>JAPAN</Pill></Up>
      <Line x1={1225} y1={720} x2={700} y2={720} p={arr} color={C.red} w={4} glow />
      <Node x={560} y={720} p={oa} r={110} on={oa} label={<Lat size={46} w={700}>OpenAI</Lat>} num="AI" />
      <Up p={oa} x={560} y={580}><Pill size={20} color={C.soft}>USA</Pill></Up>
      <Donut x={560} y={720} r={150} thick={14} frac={0.13 * pie} o={clamp01(pie * 3)} glow />
      <Up p={S(t, T.n_13 + 0.3)} x={300} y={600}><Lat size={84} w={700} color={C.red}>~13%</Lat></Up>
    </Camera>
  );
};

/* 6. Bought brain: robot head opens, receipt prints (thumbnail callback) */
export const BoughtBrain: React.FC<SceneProps> = ({t, a, b, T}) => {
  const open = ez(t, T.n_instead, T.n_instead + 1.4, EIO);
  const rec = ez(t, T.n_bought - 0.2, T.n_bought + 3.2, EOUT);
  const z = keys(t, [a, b], [1, 1.05]);
  return (
    <AbsoluteFill style={{transform: `scale(${z})`}}>
      <Sun x={600} y={520} r={340} o={0.95} />
      <Torii x={1050} y={640} w={420} color="#2A0A12" o={0.8} />
      <RobotHead x={600} y={640} w={520} open={open} t={t} />
      <Receipt x={630} y={575} w={200} len={420} p={rec} rot={10} lines={['OPENAI', '~13%', '$64.6B']} />
      <Up p={S(t, T.n_instead + 0.2)} x={1420} y={420}><Fa size={110} w={900}>به‌جای ساختن</Fa></Up>
      <Up p={S(t, T.n_bought)} x={1420} y={600}><Fa size={190} w={900} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.35)'}}>خرید</Fa></Up>
      <Up p={S(t, T.n_random)} x={1420} y={790}><Fa size={44} w={700} color={C.soft}>تصادفی نیست</Fa></Up>
    </AbsoluteFill>
  );
};

/* 7. Roadmap: 3 reasons + 2 bets */
export const Roadmap: React.FC<SceneProps> = ({t, a, b, T}) => {
  const xs = [1560, 1180, 800];
  const reasons = [
    {k: 'n_money', l: 'پول', i: ICON.dollar},
    {k: 'n_culture', l: 'فرهنگ', i: ICON.culture},
    {k: 'n_platform', l: 'پلتفرم', i: ICON.network},
  ];
  const bets = [{k: 'n_robot', l: 'ربات', i: ICON.robot, y: 330}, {k: 'n_quantum', l: 'کوانتوم', i: ICON.atom, y: 750}];
  const camX = keys(t, [a, T.n_bets - 0.2, T.n_bets + 1.2, T.n_first, T.n_first + 1.5], [1180, 1180, 960, 960, 560]);
  return (
    <Camera fx={camX} fy={540} z={1}>
      <Up p={S(t, a + 0.1)} x={1180} y={250}><Fa size={60} w={800}>سه دلیل</Fa></Up>
      <Line x1={1560} y1={540} x2={420} y2={540} p={ez(t, a + 0.3, T.n_platform + 0.6)} color={C.line2} w={3} />
      {reasons.map((r, i) => (
        <Node key={r.k} x={xs[i]} y={540} p={S(t, T[r.k] - 0.1)} r={80} on={ez(t, T[r.k], T[r.k] + 0.4) * (1 - ez(t, T.n_bets, T.n_bets + 0.6)) } icon={r.i} label={<Fa size={46} w={800}>{r.l}</Fa>} />
      ))}
      {bets.map((r, i) => (
        <React.Fragment key={r.k}>
          <Line x1={500} y1={540} x2={330} y2={r.y} p={ez(t, T.n_bets + 0.2 + i * 0.3, T[r.k] + 0.3)} color={C.red} w={3} dash />
          <Node x={250} y={r.y} p={S(t, T[r.k] - 0.1)} r={80} on={1} icon={r.i} label={<Fa size={46} w={800} color={C.red}>{r.l}</Fa>} labelY={i === 0 ? -1 : 1} />
        </React.Fragment>
      ))}
      <Up p={S(t, T.n_bets + 0.3)} x={250} y={540}><Fa size={40} w={700} color={C.soft}>دو شرط</Fa></Up>
      <Up p={S(t, T.n_first + 0.3)} x={-200} y={540}><Fa size={70} w={900} color={C.red}>چرا گرون؟</Fa></Up>
    </Camera>
  );
};
