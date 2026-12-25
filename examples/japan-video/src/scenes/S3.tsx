import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W, H, sp, ez, eo, EOUT, EIO, clamp01, lerp, keys, rnd, win} from '../theme';
import {Fa, Lat, Tag, Counter, Camera} from '../lib/ui';
import {Sun, Torii, RobotHead, Card, Pill, Donut, Node, Icon, ICON, Up, Line, IconTile, Loop} from '../lib/motifs';
import type {SceneProps} from './types';

const S = (t: number, at: number) => sp(t, at, {damping: 20, stiffness: 110});

/* 18. Kaizen: engine 10 years, production line, robot ×1000 */
export const Kaizen: React.FC<SceneProps> = ({t, a, b, T}) => {
  const yrs = Math.min(10, Math.floor(ez(t, T.c_engine + 0.3, T.c_engine + 2.6) * 10));
  const conv = (t * 70) % 140;
  const rep = Math.floor(ez(t, T.c_robot + 0.3, T.c_kaizen, EIO) * 1000);
  const armA = Math.sin(t * 3.2) * 22;
  const stairs = ez(t, T.c_kaizen, T.c_kaizen + 0.9);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - stairs * 0.85, transform: `translateY(${-stairs * 160}px) scale(${1 - stairs * 0.25})`, transformOrigin: '50% 20%'}}>
        <Up p={S(t, a + 0.1)} x={960} y={160}><Fa size={52} w={800} color={C.soft}>محصول واقعی، فوق‌العاده</Fa></Up>
        {/* engine */}
        <IconTile x={1500} y={480} p={S(t, T.c_engine)} icon={ICON.gear} size={110} on={win(t, T.c_engine, T.c_line, 0.3, 0.5)} />
        <Up p={S(t, T.c_engine + 0.3)} x={1500} y={700}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
            <Lat size={64} w={700} color={C.red}>{yrs}</Lat><Fa size={36} w={700}>سال</Fa>
          </div>
        </Up>
        {/* production line */}
        <Up p={S(t, T.c_line)} x={960} y={480}>
          <div style={{width: 360, height: 190, position: 'relative', overflow: 'hidden', borderBottom: `5px solid ${C.line2}`}}>
            {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', left: (i * 140 + conv) - 60, bottom: 10, width: 64, height: 64, borderRadius: 10, border: `3px solid ${C.soft}`}} />)}
            <div style={{position: 'absolute', left: 150, top: 0, width: 60, height: 70, borderBottom: `4px solid ${C.red}`, borderLeft: `3px solid ${C.line2}`, borderRight: `3px solid ${C.line2}`}} />
          </div>
        </Up>
        <Up p={S(t, T.c_line + 0.3)} x={960} y={700}><Fa size={36} w={700}>خط تولید دقیق‌تر</Fa></Up>
        {/* robot arm ×1000 */}
        <Up p={S(t, T.c_robot)} x={420} y={480}>
          <div style={{width: 220, height: 220, transform: `rotate(${armA}deg)`, transformOrigin: '30% 90%'}}><Icon d={ICON.arm} size={220} color={C.soft} sw={3.5} /></div>
        </Up>
        <Up p={S(t, T.c_robot + 0.3)} x={420} y={700}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 12}}><Lat size={60} w={700} color={C.red}>{`×${rep}`}</Lat><Fa size={34} w={700}>بدون خطا</Fa></div>
        </Up>
      </div>
      {/* kaizen staircase */}
      <div style={{position: 'absolute', left: 360, top: 520, opacity: stairs}}>
        {Array.from({length: 12}, (_, i) => {
          const p = S(t, T.c_kaizen + 0.2 + i * 0.12);
          return <div key={i} style={{position: 'absolute', left: i * 100, top: 380 - i * 32 - 32, width: 100, height: 32 + i * 32, background: i === 11 ? 'rgba(255,45,85,0.22)' : C.panel, borderTop: `3px solid ${i === 11 ? C.red : C.line2}`, opacity: clamp01(p), transform: `translateY(${(1 - clamp01(p)) * 30}px)`}} />;
        })}
      </div>
      <Up p={stairs} x={960} y={330}>
        <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
          <Lat size={90} w={700} color={C.red} style={{fontFamily: 'Noto JP'}}>改善</Lat>
          <Fa size={60} w={900}>قدم‌به‌قدم</Fa>
        </div>
      </Up>
      <Up p={S(t, T.c_kaizen + 0.8)} x={960} y={430}><Fa size={36} w={700} color={C.soft}>نظم · وفاداری · بهتر شدن</Fa></Up>
    </AbsoluteFill>
  );
};

/* 19. Frontier lab loop vs staircase */
export const Frontier: React.FC<SceneProps> = ({t, a, b, T}) => {
  const items = [
    {icon: ICON.people, label: 'تیم کوچک', at: T.c_team},
    {icon: ICON.rocket, label: 'انتشار سریع', at: T.c_ship},
    {icon: ICON.cross, label: 'اشتباه', at: T.c_fail},
    {icon: ICON.loop, label: 'بازخورد', at: T.c_fail + 1.0},
  ];
  const ring = ez(t, T.c_team + 0.2, T.c_fail + 1.6, EIO);
  const obs = ez(t, T.c_obsess - 0.2, T.c_obsess + 0.8);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={960} y={110}><Fa size={52} w={800}>دقیقاً برعکس</Fa></Up>
      {/* left: small staircase (dim) */}
      <div style={{position: 'absolute', left: 170, top: 400, opacity: 0.55 * S(t, a + 0.2)}}>
        {Array.from({length: 7}, (_, i) => <div key={i} style={{position: 'absolute', left: i * 60, top: 300 - i * 30, width: 60, height: 30 + i * 30, background: C.panel, borderTop: `3px solid ${C.line2}`}} />)}
        <div style={{position: 'absolute', left: 60, top: 360}}><Lat size={40} w={600} color={C.mid} style={{fontFamily: 'Noto JP'}}>改善</Lat></div>
      </div>
      <div style={{position: 'absolute', left: 760, top: 240, width: 2, height: 620, background: C.line, opacity: S(t, a + 0.3)}} />
      <div style={{transform: `translateX(${-obs * 0}px)`, opacity: 1 - obs * 0.6}}>
        <Loop cx={1330} cy={540} R={250} t={t} items={items} ringP={ring} speed={0.32} nodeR={60} />
        <Up p={S(t, T.c_team + 0.3)} x={1330} y={540}><Fa size={40} w={800} color={C.red}>آزمایشگاه مرزی</Fa></Up>
      </div>
      {/* obsessed researcher */}
      <div style={{opacity: obs}}>
        <div style={{position: 'absolute', left: 1330 - 160, top: 540 - 160, width: 320, height: 320, borderRadius: 40, background: 'rgba(14,4,6,0.88)', border: `2px solid ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
          <Icon d={ICON.person} size={110} color={C.white} />
          <Icon d={ICON.lock} size={80} color={C.red} />
        </div>
        <Up p={obs} x={1330} y={780}><Fa size={40} w={800}>یک مسئله، سال‌ها</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 20. Lifetime employment rotation; OECD cash piles */
export const Rotation: React.FC<SceneProps> = ({t, a, b, T}) => {
  const depts = ['فروش', 'تولید', 'مالی', 'تحقیق'];
  const pos = [{x: 760, y: 420}, {x: 1160, y: 420}, {x: 1160, y: 680}, {x: 760, y: 680}];
  const k = Math.max(0, t - (a + 1.2)) / 1.4;
  const i0 = Math.floor(k) % 4, i1 = (i0 + 1) % 4;
  const f = ez(k - Math.floor(k), 0.55, 1, EIO);
  const px = lerp(pos[i0].x, pos[i1].x, f), py = lerp(pos[i0].y, pos[i1].y, f);
  const cash = ez(t, T.c_oecd + 0.4, T.c_oecd + 2.4, EOUT);
  const out = ez(t, T.c_cash + 0.2, T.c_cash + 1.4, EIO);
  const sh = ez(t, T.c_oecd - 0.3, T.c_oecd + 0.6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', inset: 0, transform: `translateX(${sh * 260}px)`}}>
        <div style={{position: 'absolute', left: 560, top: 260, width: 800, height: 580, borderRadius: 30, border: `2px solid ${C.line2}`, opacity: S(t, a + 0.1)}} />
        <Up p={S(t, a + 0.2)} x={960} y={225}><Fa size={40} w={800} color={C.soft}>یک شرکت، یک عمر</Fa></Up>
        {depts.map((d, i) => (
          <Card key={d} x={pos[i].x} y={pos[i].y} w={300} h={170} p={S(t, a + 0.3 + i * 0.15) * (1 - sh)} style={{justifyContent: 'flex-end', paddingBottom: 18}}>
            <Fa size={34} w={700} color={C.soft}>{d}</Fa>
          </Card>
        ))}
        <div style={{position: 'absolute', left: px - 26, top: py - 52, width: 52, height: 52, borderRadius: 26, background: C.red, boxShadow: '0 0 24px rgba(255,45,85,0.6)', opacity: S(t, a + 1.0) * (1 - sh)}} />
        {/* cash pile inside company */}
        {Array.from({length: 14}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: 700 + (i % 7) * 76, top: 760 - Math.floor(i / 7) * 40 - 40 * clamp01(cash * 14 - i) , width: 64, height: 32, borderRadius: 6, border: `3px solid ${C.red}`, background: 'rgba(255,45,85,0.12)', opacity: clamp01(cash * 14 - i)}} />
        ))}
        <Up p={S(t, T.c_oecd + 0.6)} x={960} y={540}><Fa size={60} w={900} color={C.red}>پول نقدِ راکد</Fa></Up>
      </div>
      <Up p={S(t, T.c_life + 0.1) * (1 - sh)} x={1620} y={540}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>
          <Fa size={38} w={800}>همه‌فن‌حریف</Fa>
          <Fa size={38} w={800} color={S(t, T.c_loyal) > 0.5 ? C.red : C.dim}>پژوهش مرزی؟</Fa>
        </div>
      </Up>
      <Up p={S(t, T.c_oecd)} x={360} y={300}><Tag size={32} color={C.soft}>OECD</Tag></Up>
      <Up p={S(t, T.c_cash)} x={330} y={620}><IconTile x={0} y={0} p={1} icon={ICON.rocket} size={70} /></Up>
      <Line x1={540} y1={620} x2={440} y2={620} p={out} color={C.line2} w={4} dash />
      <Up p={S(t, T.c_cash + 0.8)} x={330} y={790}><Fa size={34} w={700} color={C.soft}>آزمایش پرخطر ✕</Fa></Up>
    </AbsoluteFill>
  );
};

/* 21. Bubble bursts (1990s), US internet giants rise */
export const Bubble: React.FC<SceneProps> = ({t, a, b, T}) => {
  const X0 = 260, X1 = 1660, Y0 = 820;
  const yr = (y: number) => lerp(X0, X1, (y - 1980) / 30);
  const jp = (y: number) => y < 1990 ? 520 * Math.pow((y - 1980) / 10, 1.6) : 520 - 260 * clamp01((y - 1990) / 3) + Math.sin(y) * 10;
  const us = (y: number) => y < 1993 ? 60 + (y - 1980) * 6 : 140 + Math.pow((y - 1993) / 17, 1.5) * 520;
  const pj = ez(t, T.c_bubble - 0.6, T.c_slow + 1.6, EIO);
  const pu = ez(t, T.c_us, T.c_us + 3.5, EIO);
  const pop = win(t, T.c_bubble + 1.6, T.c_bubble + 3.2, 0.2, 1.0);
  const path = (fn: (y: number) => number, p: number) => {
    const pts: string[] = [];
    const end = 1980 + 30 * p;
    for (let y = 1980; y <= end; y += 0.25) pts.push(`${yr(y)},${Y0 - fn(y)}`);
    return pts.length > 1 ? 'M' + pts.join(' L') : '';
  };
  const g = ez(t, T.c_giants - 0.2, T.c_giants + 0.8);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - g * 0.85, transform: `scale(${1 - g * 0.1})`}}>
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke={C.line2} strokeWidth={3} />
          {[1980, 1990, 2000, 2010].map((y) => <text key={y} x={yr(y)} y={Y0 + 50} fill={C.mid} fontFamily="Space Grotesk" fontSize={28} textAnchor="middle">{y}</text>)}
          <path d={path(jp, pj)} fill="none" stroke={C.white} strokeWidth={5} strokeLinejoin="round" />
          <path d={path(us, pu)} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 8px ${C.red})`}} />
          <circle cx={yr(1990)} cy={Y0 - 520} r={30 + pop * 90} fill="none" stroke={C.red} strokeWidth={3} opacity={pop * 0.8} />
        </svg>
        <Up p={S(t, T.c_bubble)} x={yr(1990)} y={Y0 - 600}><Fa size={42} w={800}>ترکیدن حباب</Fa></Up>
        <Up p={S(t, T.c_slow + 0.4)} x={yr(1998)} y={Y0 - 330}><Fa size={34} w={700} color={C.soft}>رشد کند</Fa></Up>
        <Up p={S(t, T.c_us + 1.4)} x={yr(2006)} y={Y0 - 520}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <Pill size={22} color={C.red}>USA</Pill>
            <Fa size={36} w={800} color={C.red}>نرم‌افزار و اینترنت</Fa>
          </div>
        </Up>
        <Up p={S(t, T.c_intang + 0.3)} x={yr(2004)} y={Y0 - 180}><Fa size={32} w={700} color={C.soft}>ژاپن: کندتر در نرم‌افزار و داده</Fa></Up>
      </div>
      {/* giants */}
      {['Google', 'Microsoft', 'Meta'].map((n, i) => (
        <Card key={n} x={1540 - i * 370} y={480} w={320} h={150} p={S(t, T.c_giants + 0.4 + i * 0.25)} accent><Lat size={50} w={700}>{n}</Lat></Card>
      ))}
      <Card x={420} y={480} w={240} h={150} p={S(t, T.c_giants + 1.4)} dashed><Pill size={20} color={C.red}>JAPAN</Pill></Card>
      <Up p={S(t, T.c_giants + 1.8)} x={960} y={680}><Fa size={44} w={800}>غول پلتفرمی جهانی</Fa></Up>
      <Up p={S(t, T.c_third)} x={960} y={830}><Fa size={60} w={900} color={C.red}>دلیل سوم</Fa></Up>
    </AbsoluteFill>
  );
};
