import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W, H, sp, ez, eo, EOUT, EIO, clamp01, lerp, keys, rnd, win} from '../theme';
import {Fa, Lat, Tag, Counter, Camera} from '../lib/ui';
import {Sun, Torii, RobotHead, Card, Pill, Donut, Node, Icon, ICON, Up, Line, IconTile, Loop} from '../lib/motifs';
import type {SceneProps} from './types';

const S = (t: number, at: number) => sp(t, at, {damping: 20, stiffness: 110});

/* 22. Platform stack: users, data, cloud, billions → model on top */
export const Stack: React.FC<SceneProps> = ({t, a, b, T}) => {
  const layers = [{k: 'pl_users', l: 'کاربر', i: ICON.people}, {k: 'pl_data', l: 'داده', i: ICON.doc}, {k: 'pl_cloud', l: 'ابر', i: ICON.cloud}];
  const bil = ez(t, T.pl_billions, T.pl_billions + 2.5);
  const model = S(t, T.pl_day1);
  const reach = ez(t, T.pl_day1 + 0.8, T.pl_day1 + 2.6, EOUT);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={1300} y={150}>
        <div style={{display: 'flex', gap: 22}}>
          {['Google', 'Microsoft', 'Meta'].map((n) => <Lat key={n} size={40} w={600} color={C.soft}>{n}</Lat>)}
        </div>
      </Up>
      {layers.map((ly, i) => {
        const p = S(t, T[ly.k] - 0.05);
        const y = 760 - i * 130;
        return (
          <div key={ly.k} style={{position: 'absolute', left: 1300 - 300, top: y - 50, width: 600, height: 100, borderRadius: 18, background: 'linear-gradient(160deg,#24101699,#12070A)', border: `2px solid ${C.line2}`,
            opacity: clamp01(p), transform: `translateY(${(1 - clamp01(p)) * 60}px)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box'}}>
            <Icon d={ly.i} size={56} color={C.soft} />
            <Fa size={44} w={800}>{ly.l}</Fa>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 1300 - 220, top: 300 - 60, width: 440, height: 120, borderRadius: 20, border: `3px solid ${C.red}`, background: 'rgba(255,45,85,0.14)', boxShadow: '0 0 40px rgba(255,45,85,0.35)',
        opacity: clamp01(model), transform: `translateY(${(1 - clamp01(model)) * -120}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Fa size={46} w={900} color={C.white}>مدل هوش مصنوعی</Fa>
      </div>
      {/* billions of people dots (left) */}
      <div style={{position: 'absolute', left: 140, top: 240, width: 640, height: 640}}>
        {Array.from({length: 196}, (_, i) => {
          const x = (i % 14) * 46, y = Math.floor(i / 14) * 46;
          const on = rnd(i) < bil;
          const lit = rnd(i + 40) < reach;
          return <div key={i} style={{position: 'absolute', left: x, top: y, width: 14, height: 14, borderRadius: 7, background: lit ? C.red : C.soft, opacity: on ? (lit ? 1 : 0.45) : 0, boxShadow: lit ? '0 0 10px rgba(255,45,85,0.6)' : undefined}} />;
        })}
      </div>
      <Up p={S(t, T.pl_billions + 0.4)} x={440} y={930}><Fa size={42} w={800}>میلیاردها نفر، هر روز</Fa></Up>
      <Up p={S(t, T.pl_day1 + 1.2)} x={1300} y={930}><Fa size={42} w={800} color={C.red}>از روز اول</Fa></Up>
    </AbsoluteFill>
  );
};

/* 23. Flywheel → network effect */
export const Flywheel: React.FC<SceneProps> = ({t, a, b, T}) => {
  const items = [
    {icon: ICON.people, label: 'کاربر', at: T.pl_loop},
    {icon: ICON.bubble, label: 'بازخورد', at: T.pl_loop + 1.2},
    {icon: ICON.doc, label: 'داده', at: T.pl_use},
    {icon: ICON.network, label: 'مدل بهتر', at: T.pl_better},
  ];
  const ring = ez(t, T.pl_loop + 0.3, T.pl_better + 1.0, EIO);
  const fast = ez(t, T.pl_more2, T.pl_more2 + 2);
  const titleP = S(t, T.pl_net);
  return (
    <AbsoluteFill>
      <Loop cx={960} cy={540} R={300} t={t * (1 + fast * 1.5)} items={items} ringP={ring} speed={0.3} nodeR={66} />
      <Up p={titleP} x={960} y={510}><Fa size={64} w={900} color={C.red}>اثر شبکه‌ای</Fa></Up>
      <Up p={S(t, T.pl_net + 0.4)} x={960} y={590}><Lat size={34} w={500} color={C.mid}>Network Effect</Lat></Up>
    </AbsoluteFill>
  );
};

/* 24. Japan alone; English internet vs Japanese */
export const Alone: React.FC<SceneProps> = ({t, a, b, T}) => {
  const lang = ez(t, T.pl_lang - 0.2, T.pl_lang + 0.8);
  const en = ez(t, T.pl_en, T.pl_en + 1.6, EOUT);
  const out = ez(t, T.pl_jp + 0.4, T.pl_jp + 2.4, EIO);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - lang}}>
        <Sun x={960} y={520} r={150} o={0.9 * S(t, a + 0.1)} />
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={960} cy={520} r={290} fill="none" stroke={C.line2} strokeWidth={3} strokeDasharray="10 16" opacity={S(t, a + 0.4)} />
        </svg>
        <Up p={S(t, a + 0.3)} x={960} y={520}><Fa size={46} w={900} color={C.white}>مدل ژاپنی</Fa></Up>
        <Up p={S(t, a + 0.8)} x={960} y={880}><Fa size={44} w={800} color={C.soft}>بدون پلتفرم جهانی</Fa></Up>
        <Up p={S(t, T.pl_start)} x={960} y={150}><Fa size={40} w={700} color={C.soft}>کاربر جهانی از صفر</Fa></Up>
      </div>
      <div style={{opacity: lang}}>
        <div style={{position: 'absolute', left: 1180 - 330 * (0.5 + 0.5 * en), top: 540 - 330 * (0.5 + 0.5 * en), width: 660 * (0.5 + 0.5 * en), height: 660 * (0.5 + 0.5 * en), borderRadius: '50%',
          background: 'rgba(210,198,201,0.08)', border: `2px solid ${C.soft}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <Lat size={70} w={700}>English</Lat>
          <Fa size={34} w={700} color={C.soft}>اینترنت · پژوهش · بازار</Fa>
        </div>
        <div style={{position: 'absolute', left: lerp(560, 760, out) - 110, top: 540 - 110, width: 220, height: 220, borderRadius: '50%', background: 'rgba(255,45,85,0.15)', border: `2px solid ${C.red}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Lat size={60} w={700} color={C.red} style={{fontFamily: 'Noto JP'}}>日本語</Lat>
        </div>
        <Up p={S(t, T.pl_jp + 0.3)} x={560} y={780}><Fa size={38} w={800}>باید بیرون بیاد</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 25. SoftBank → OpenAI joint venture loop */
export const JV: React.FC<SceneProps> = ({t, a, b, T}) => {
  const circ = ez(t, T.pl_circle - 0.2, T.pl_circle + 0.6);
  const n = [
    {l: 'ساخت در آمریکا', at: T.pl_circle + 0.2, i: ICON.network},
    {l: 'پول ژاپنی', at: T.pl_jpmoney, i: ICON.yen},
    {l: 'فروش به ژاپن', at: T.pl_sold, i: ICON.factory},
  ];
  const ringP = ez(t, T.pl_circle + 0.3, T.pl_sold + 1.5, EIO);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - circ}}>
        <Node x={1400} y={480} p={S(t, a + 0.1)} r={110} num="SB" label={<Lat size={44} w={700}>SoftBank</Lat>} />
        <Line x1={1265} y1={480} x2={655} y2={480} p={ez(t, a + 0.5, a + 1.6, EOUT)} color={C.red} w={4} glow />
        <Node x={520} y={480} p={S(t, a + 1.2)} r={110} num="AI" on={1} label={<Lat size={44} w={700}>OpenAI</Lat>} />
        <Up p={S(t, a + 0.6)} x={960} y={250}><Fa size={44} w={800} color={C.soft}>به‌جای ساختن رقیب</Fa></Up>
        <Card x={960} y={820} w={420} h={130} p={S(t, T.pl_jv)} accent><Fa size={44} w={900}>شرکت مشترک</Fa></Card>
        <Line x1={1400} y1={640} x2={1170} y2={800} p={ez(t, T.pl_jv + 0.3, T.pl_jv + 1.2)} color={C.line2} w={3} dash />
        <Line x1={520} y1={640} x2={750} y2={800} p={ez(t, T.pl_jv + 0.3, T.pl_jv + 1.2)} color={C.line2} w={3} dash />
      </div>
      <div style={{opacity: circ}}>
        <Loop cx={960} cy={560} R={280} t={t} items={n.map((x) => ({icon: x.i, label: x.l, at: x.at}))} ringP={ringP} speed={0.25} nodeR={70} />
        <Up p={S(t, T.pl_econ)} x={960} y={560}><Fa size={40} w={800} color={C.soft}>از نظر اقتصادی: منطقی</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 26. "Really no model?" → No. → to be fair */
export const Really: React.FC<SceneProps> = ({t, a, b, T}) => {
  const no = S(t, T.pl_no);
  const fair = ez(t, T.pl_fair, T.pl_fair + 0.8);
  const tilt = lerp(-12, 0, ez(t, T.pl_fair + 0.2, T.pl_fair + 2.0, EIO));
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - fair}}>
        <Up p={S(t, T.pl_q)} x={960} y={330}><Fa size={52} w={800} color={C.soft}>یک سؤال مهم</Fa></Up>
        <Up p={S(t, T.pl_really)} x={960} y={480}><Fa size={90} w={900}>واقعاً هیچ مدلی؟</Fa></Up>
        <Up p={no} x={960} y={700}><Fa size={200} w={900} color={C.red}>نه.</Fa></Up>
      </div>
      <div style={{opacity: fair}}>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`rotate(${tilt} 960 500)`}>
            <line x1={660} y1={500} x2={1260} y2={500} stroke={C.soft} strokeWidth={5} strokeLinecap="round" />
            <path d="M620 500 L700 500 L660 590 Z" fill="none" stroke={C.soft} strokeWidth={3} />
            <path d="M1220 500 L1300 500 L1260 590 Z" fill="none" stroke={C.red} strokeWidth={3} />
          </g>
          <line x1={960} y1={500} x2={960} y2={820} stroke={C.soft} strokeWidth={5} />
          <circle cx={960} cy={500} r={14} fill={C.red} />
          <line x1={860} y1={820} x2={1060} y2={820} stroke={C.soft} strokeWidth={5} strokeLinecap="round" />
        </svg>
        <Up p={S(t, T.pl_fair + 0.3)} x={960} y={300}><Fa size={80} w={900}>منصف باشیم</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 27a. PLaMo, tsuzumi, on-prem */
export const JpModels: React.FC<SceneProps> = ({t, a, b, T}) => {
  const bank = ez(t, T.f_bank - 0.2, T.f_bank + 0.8);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={960} y={150}><Fa size={52} w={800}>مدل‌های ژاپنی</Fa></Up>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-bank * 90}px) scale(${1 - bank * 0.18})`, transformOrigin: '50% 30%'}}>
        <Card x={1300} y={460} w={500} h={260} p={S(t, T.f_plamo)} accent={t < T.f_tsuzumi}>
          <Lat size={70} w={700}>PLaMo</Lat>
          <Tag size={22}>PREFERRED NETWORKS</Tag>
          <Fa size={34} w={700} color={C.red}>از صفر · زبان ژاپنی</Fa>
        </Card>
        <Card x={620} y={460} w={500} h={260} p={S(t, T.f_tsuzumi)} accent={t >= T.f_tsuzumi}>
          <Lat size={70} w={700}>tsuzumi</Lat>
          <Tag size={22}>NTT</Tag>
          <div style={{display: 'flex', alignItems: 'center', gap: 12, opacity: S(t, T.f_gpu)}}>
            <Icon d={ICON.chip} size={44} color={C.red} />
            <Lat size={36} w={700} color={C.red}>1 GPU</Lat>
          </div>
        </Card>
      </div>
      {/* on-prem */}
      <div style={{opacity: bank}}>
        <div style={{position: 'absolute', left: 300, top: 650, width: 900, height: 300, borderRadius: 30, border: `2px solid ${C.red}`, background: 'rgba(255,45,85,0.05)'}} />
        {[{i: ICON.bank, l: 'بانک'}, {i: ICON.office, l: 'اداره'}, {i: ICON.factory, l: 'کارخانه'}].map((x, j) => (
          <React.Fragment key={j}>
            <div style={{position: 'absolute', left: 1000 - j * 260, top: 700, opacity: S(t, T.f_bank + 0.3 + j * 0.3)}}><Icon d={x.i} size={110} color={C.soft} /></div>
            <div style={{position: 'absolute', left: 1000 - j * 260 + 55, top: 830, transform: 'translateX(-50%)', opacity: S(t, T.f_bank + 0.3 + j * 0.3)}}><Fa size={34} w={700}>{x.l}</Fa></div>
          </React.Fragment>
        ))}
        <div style={{position: 'absolute', left: 340, top: 610, opacity: bank}}><Icon d={ICON.lock} size={60} color={C.red} /></div>
        <div style={{position: 'absolute', left: 1400, top: 720, opacity: S(t, T.f_bank + 1.4)}}>
          <div style={{position: 'relative'}}>
            <Icon d={ICON.cloud} size={160} color={C.dim} />
            <div style={{position: 'absolute', left: 30, top: 20}}><Icon d={ICON.cross} size={100} color={C.red} sw={6} /></div>
          </div>
          <div style={{textAlign: 'center'}}><Fa size={30} w={700} color={C.mid}>ابر خارجی</Fa></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 27b. Sakana AI, transformer co-author, funding, checks */
export const Sakana: React.FC<SceneProps> = ({t, a, b, T}) => {
  const has = ez(t, T.f_has - 0.2, T.f_has + 0.7);
  const fishX = (t * 60) % 300;
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - has, transform: `scale(${1 - has * 0.08})`}}>
        <Card x={1320} y={430} w={520} h={300} p={S(t, a + 0.1)} accent>
          <div style={{transform: `translateX(${Math.sin(t * 1.2) * 20}px)`}}><Icon d={ICON.fish} size={110} color={C.red} /></div>
          <Lat size={64} w={700}>Sakana AI</Lat>
          <Tag size={22}>TOKYO</Tag>
        </Card>
        <Card x={640} y={430} w={560} h={300} p={S(t, T.f_transformer + 0.3)}>
          <Tag size={20} color={C.mid}>2017 · PAPER</Tag>
          <Lat size={46} w={700} style={{textAlign: 'center'}}>Attention Is All You Need</Lat>
          <Fa size={34} w={800} color={C.red}>ترنسفورمر</Fa>
        </Card>
        <Line x1={1060} y1={430} x2={920} y2={430} p={ez(t, T.f_transformer, T.f_transformer + 0.8)} color={C.red} w={3} dash />
        <Up p={S(t, T.f_funding)} x={960} y={800}>
          <div style={{display: 'flex', alignItems: 'center', gap: 34, direction: 'ltr'}}>
            <Lat size={64} w={700} color={C.soft}>$100s M</Lat>
            <Lat size={50} w={300} color={C.mid}>→</Lat>
            <Lat size={80} w={700} color={C.red}>$ B</Lat>
          </div>
        </Up>
        <Up p={S(t, T.f_funding + 0.6)} x={960} y={910}><Fa size={34} w={700} color={C.soft}>سرمایه ← ارزش چند میلیارد دلاری</Fa></Up>
      </div>
      <div style={{opacity: has}}>
        {['پژوهشگر', 'شرکت', 'مدل'].map((l, i) => (
          <Up key={l} p={S(t, T.f_has + 0.3 + i * 0.6)} x={1400 - i * 440} y={540}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
              <div style={{width: 160, height: 160, borderRadius: 80, border: `3px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(255,45,85,0.3)'}}>
                <Icon d={ICON.check} size={90} color={C.red} sw={7} p={ez(t, T.f_has + 0.4 + i * 0.6, T.f_has + 1.0 + i * 0.6)} />
              </div>
              <Fa size={50} w={800}>{l}</Fa>
            </div>
          </Up>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* 28. Scale gap; METI admits lag */
export const Scale: React.FC<SceneProps> = ({t, a, b, T}) => {
  const big = [{n: 'ChatGPT', r: 230, x: 1380, y: 500}, {n: 'Gemini', r: 200, x: 900, y: 560}];
  const small = [{n: 'PLaMo', x: 560, y: 420}, {n: 'tsuzumi', x: 470, y: 620}, {n: 'Sakana', x: 650, y: 760}];
  const meti = ez(t, T.f_meti - 0.2, T.f_meti + 0.8);
  const bars = ['کاربر', 'پول', 'محاسبه'];
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - meti, transform: `translateX(${meti * 200}px)`}}>
        <Up p={S(t, a + 0.1)} x={960} y={130}><Fa size={80} w={900} color={C.red}>مقیاس</Fa></Up>
        {big.map((bb, i) => {
          const p = S(t, a + 0.4 + i * 0.3);
          return <div key={bb.n} style={{position: 'absolute', left: bb.x - bb.r, top: bb.y - bb.r, width: 2 * bb.r, height: 2 * bb.r, borderRadius: '50%', background: 'rgba(210,198,201,0.08)', border: `2px solid ${C.soft}`,
            transform: `scale(${clamp01(p)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Lat size={52} w={700}>{bb.n}</Lat></div>;
        })}
        {small.map((s, i) => {
          const p = S(t, a + 1.2 + i * 0.2);
          return <div key={s.n} style={{position: 'absolute', left: s.x - 55, top: s.y - 55, width: 110, height: 110, borderRadius: '50%', background: 'rgba(255,45,85,0.18)', border: `2px solid ${C.red}`,
            transform: `scale(${clamp01(p)})`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Lat size={22} w={600} color={C.white}>{s.n}</Lat></div>;
        })}
        <div style={{position: 'absolute', left: 260, top: 860, display: 'flex', gap: 60, direction: 'rtl', width: 1400, justifyContent: 'center'}}>
          {bars.map((l, i) => (
            <div key={l} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: S(t, T.f_none + 0.4 + i * 0.3)}}>
              <Fa size={36} w={700}>{l}</Fa>
              <div style={{width: 200, height: 12, borderRadius: 6, background: C.line, position: 'relative'}}>
                <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${22 * ez(t, T.f_none + 0.6 + i * 0.3, T.f_none + 1.6 + i * 0.3)}%`, background: C.red, borderRadius: 6}} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{opacity: meti}}>
        <Card x={960} y={500} w={900} h={400} p={S(t, T.f_meti)} accent>
          <Tag size={28} color={C.soft}>METI · DEC 2026</Tag>
          <Fa size={46} w={800} color={C.soft}>وزارت اقتصاد ژاپن</Fa>
          <Fa size={100} w={900} color={C.red}>«عقب افتادیم»</Fa>
        </Card>
        <Up p={S(t, T.f_meti + 1.2)} x={960} y={790}><Fa size={36} w={700} color={C.mid}>در هوش مصنوعی مرزی</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 29. Answer: has AI, behind on frontier; not out forever — two bets */
export const Answer: React.FC<SceneProps> = ({t, a, b, T}) => {
  const next = ez(t, T.f_next - 0.2, T.f_next + 0.6);
  const two = ez(t, T.f_two - 0.1, T.f_two + 0.7);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - next}}>
        <Up p={S(t, T.f_behind)} x={1250} y={500}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Icon d={ICON.check} size={70} color={C.soft} sw={7} />
            <Fa size={60} w={800}>هوش مصنوعی داره</Fa>
          </div>
        </Up>
        <Up p={S(t, T.f_behind + 1.6)} x={650} y={500}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Fa size={60} w={900} color={C.red}>مدل مرزی: عقب</Fa>
          </div>
        </Up>
        <Up p={S(t, a + 0.1)} x={960} y={300}><Fa size={46} w={700} color={C.soft}>جواب روشنه</Fa></Up>
      </div>
      <div style={{opacity: next * (1 - two)}}>
        <Up p={S(t, T.f_next + 0.2)} x={960} y={420}><Fa size={80} w={900}>برای همیشه بیرون؟</Fa></Up>
        <Up p={S(t, T.f_noo)} x={960} y={620}><Fa size={170} w={900} color={C.red}>نه</Fa></Up>
      </div>
      <div style={{opacity: two}}>
        <Node x={1250} y={500} p={S(t, T.f_two + 0.3)} r={120} on={1} icon={ICON.robot} label={<Fa size={50} w={800}>ربات</Fa>} />
        <Node x={670} y={500} p={S(t, T.f_two + 0.8)} r={120} on={1} icon={ICON.atom} label={<Fa size={50} w={800}>کوانتوم</Fa>} />
        <Up p={S(t, T.f_two + 1.4)} x={960} y={260}><Fa size={46} w={700} color={C.soft}>شاید مهم‌تر از مدل زبانی</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};
