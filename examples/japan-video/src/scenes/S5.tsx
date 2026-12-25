import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, W, H, sp, ez, eo, EOUT, EIO, clamp01, lerp, keys, rnd, win} from '../theme';
import {Fa, Lat, Tag, Counter, Camera} from '../lib/ui';
import {Sun, Torii, RobotHead, Card, Pill, Donut, Node, Icon, ICON, Up, Line, IconTile, Loop} from '../lib/motifs';
import type {SceneProps} from './types';

const S = (t: number, at: number) => sp(t, at, {damping: 20, stiffness: 110});

/* 30. ¥10 trillion, Rapidus, materials & equipment share */
export const Yen: React.FC<SceneProps> = ({t, a, b, T}) => {
  const camX = keys(t, [T.r_materials - 0.3, T.r_materials + 1.2], [960, 960 - 0]);
  const sh = ez(t, T.r_materials - 0.3, T.r_materials + 0.8);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - sh, transform: `translateY(${-sh * 100}px)`}}>
        <Up p={S(t, T.r_10t)} x={1260} y={420}>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 16, direction: 'ltr'}}>
            <Lat size={200} w={700} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.35)'}}>¥</Lat>
            <Counter t={t} a={T.r_10t + 0.3} b={T.r_10t + 2.4} to={10} size={200} w={700} />
            <Lat size={60} w={500} color={C.soft}>trillion</Lat>
          </div>
        </Up>
        <Up p={S(t, T.r_10t + 1.0)} x={1260} y={580}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Fa size={40} w={700}>هوش مصنوعی و نیمه‌رسانا · تا</Fa>
            <Lat size={44} w={600} color={C.red}>FY2030</Lat>
          </div>
        </Up>
        <Card x={540} y={500} w={420} h={340} p={S(t, T.r_rapidus)} accent>
          <Icon d={ICON.chip} size={120} color={C.red} />
          <Lat size={56} w={700}>Rapidus</Lat>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}><Icon d={ICON.snow} size={30} color={C.soft} sw={5} /><Tag size={22}>HOKKAIDO</Tag></div>
        </Card>
      </div>
      <div style={{opacity: sh}}>
        <Up p={S(t, T.r_materials + 0.2)} x={960} y={150}><Fa size={48} w={800}>سهم ژاپن · اوایل این دهه</Fa></Up>
        <Donut x={1300} y={540} r={200} thick={40} frac={0.5 * ez(t, T.r_half + 0.5, T.r_half + 2.2, EOUT)} glow o={S(t, T.r_half)} />
        <Up p={S(t, T.r_half + 0.4)} x={1300} y={540}><Lat size={84} w={700}>~½</Lat></Up>
        <Up p={S(t, T.r_half + 0.8)} x={1300} y={810}><Fa size={40} w={800}>مواد نیمه‌رسانا</Fa></Up>
        <Donut x={620} y={540} r={200} thick={40} frac={0.333 * ez(t, T.r_third + 0.2, T.r_third + 1.8, EOUT)} glow o={S(t, T.r_third - 0.2)} />
        <Up p={S(t, T.r_third)} x={620} y={540}><Lat size={84} w={700}>~⅓</Lat></Up>
        <Up p={S(t, T.r_third + 0.4)} x={620} y={810}><Fa size={40} w={800}>تجهیزات ساخت تراشه</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 31. Under the stage: US model on top, Japanese materials & machines beneath */
export const Stage: React.FC<SceneProps> = ({t, a, b, T}) => {
  const st = ez(t, T.r_stage - 0.2, T.r_stage + 1.0);
  const under = ez(t, T.r_under, T.r_under + 1.2);
  return (
    <AbsoluteFill>
      {/* stage floor */}
      <div style={{position: 'absolute', left: 260, right: 260, top: 560, height: 6, background: C.soft, opacity: S(t, a + 0.1), borderRadius: 3}} />
      {/* spotlight on top */}
      <div style={{position: 'absolute', left: 960 - 360, top: 80, width: 720, height: 480, opacity: 0.25 + 0.5 * st * (1 - under * 0.7),
        background: 'linear-gradient(180deg, rgba(245,245,247,0.0), rgba(245,245,247,0.16))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)'}} />
      <Card x={960} y={450} w={460} h={150} p={S(t, a + 0.3)}>
        <Fa size={44} w={800}>مدل آمریکایی</Fa>
        <Pill size={18} color={C.soft}>USA</Pill>
      </Card>
      {/* below: layers */}
      {[{l: 'تراشه', y: 660}, {l: 'ماشین‌های ساخت · ژاپن', y: 780}, {l: 'مواد · ژاپن', y: 900}].map((ly, i) => {
        const p = S(t, a + 1.0 + i * 0.5);
        const jp = i > 0;
        return (
          <div key={i} style={{position: 'absolute', left: 960 - 380 + i * 0, top: ly.y - 45, width: 760, height: 90, borderRadius: 16, opacity: clamp01(p),
            border: `2px solid ${jp && under > 0 ? C.red : C.line2}`, background: jp ? `rgba(255,45,85,${0.05 + 0.2 * under})` : 'rgba(30,12,17,0.6)',
            boxShadow: jp && under > 0 ? `0 0 ${40 * under}px rgba(255,45,85,0.35)` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Fa size={38} w={800} color={jp ? C.white : C.soft}>{ly.l}</Fa>
          </div>
        );
      })}
      <Up p={S(t, T.r_stage)} x={1600} y={420}><Fa size={46} w={800} color={C.soft}>روی صحنه</Fa></Up>
      <Up p={S(t, T.r_under)} x={1600} y={780}><Fa size={60} w={900} color={C.red}>زیر صحنه</Fa></Up>
    </AbsoluteFill>
  );
};

/* 32. Aging population → robots in factories & hospitals */
export const Aging: React.FC<SceneProps> = ({t, a, b, T}) => {
  const age = ez(t, a + 0.5, a + 3.5, EIO);
  const rob = ez(t, T.r_means - 0.2, T.r_means + 0.8);
  const rows = 10;
  return (
    <AbsoluteFill>
      {/* population pyramid morphing to inverted */}
      <div style={{position: 'absolute', left: 1000, top: 240, width: 700, opacity: 1 - rob * 0.7}}>
        {Array.from({length: rows}, (_, i) => {
          const young = (rows - i) / rows;
          const wPyr = 120 + (i / rows) * 480;
          const wInv = 600 - (i / rows) * 380;
          const w = lerp(wPyr, wInv, age);
          const work = i >= 3 && i <= 7;
          return <div key={i} style={{margin: '0 auto 10px', width: w * clamp01(S(t, a + 0.1 + i * 0.05)), height: 46, borderRadius: 8, background: work ? C.red : C.line2, opacity: work ? lerp(1, 0.55, age) : 0.9}} />;
        })}
        <div style={{textAlign: 'center', marginTop: 20}}><Fa size={40} w={800}>جمعیت پیرتر · نیروی کار کمتر</Fa></div>
      </div>
      <Up p={S(t, a + 0.4) * (1 - rob)} x={500} y={460}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
          <Lat size={110} w={700} color={C.red}>↓</Lat>
          <Fa size={46} w={800}>نیروی کار</Fa>
        </div>
      </Up>
      <Up p={S(t, T.r_notshow) * (1 - rob)} x={500} y={760}><Fa size={40} w={700} color={C.soft}>ربات: نه فقط نمایش</Fa></Up>
      <div style={{opacity: rob}}>
        <IconTile x={650} y={480} p={S(t, T.r_means + 0.2)} icon={ICON.factory} label="کارخانه" size={110} on={1} />
        <IconTile x={1150} y={480} p={S(t, T.r_means + 1.2)} icon={ICON.hospital} label="بیمارستان" size={110} on={1} />
        <Up p={S(t, T.r_means + 2.0)} x={900} y={800}><Fa size={44} w={800} color={C.soft}>با نیروی انسانی کمتر</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 33. Physical AI: off the phone into the world; glass, screw, step */
export const Physical: React.FC<SceneProps> = ({t, a, b, T}) => {
  const out = ez(t, a + 1.2, a + 3.2, EIO);
  const phys = ez(t, T.r_text - 0.2, T.r_text + 0.6);
  const torque = ez(t, T.r_screw + 0.3, T.r_screw + 1.8, EOUT);
  const step = win(t, T.r_step + 0.8, T.r_step + 3.5, 0.3, 0.8);
  const dests = [{i: ICON.factory, x: 1500, y: 300}, {i: ICON.hospital, x: 1560, y: 560}, {i: ICON.road, x: 1500, y: 820}];
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - phys}}>
        <div style={{position: 'absolute', left: 420, top: 330, opacity: S(t, a + 0.1)}}><Icon d={ICON.phone} size={420} color={C.soft} sw={2.5} /></div>
        {dests.map((d, i) => {
          const p = clamp01(out * 1.4 - i * 0.2);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: lerp(630, d.x, p) - 22, top: lerp(540, d.y, p) - 22, width: 44, height: 44, borderRadius: 22, background: C.red, boxShadow: '0 0 30px rgba(255,45,85,0.7)', opacity: p > 0 && p < 1 ? 1 : 0}} />
              <IconTile x={d.x} y={d.y} p={ez(t, a + 2.0 + i * 0.3, a + 2.8 + i * 0.3)} icon={d.i} size={70} on={1} />
            </React.Fragment>
          );
        })}
        <Up p={S(t, T.r_phys)} x={1000} y={160}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <Fa size={60} w={900} color={C.red}>هوش مصنوعی فیزیکی</Fa>
            <Lat size={40} w={500} color={C.mid}>Physical AI</Lat>
          </div>
        </Up>
      </div>
      <div style={{opacity: phys}}>
        <Up p={S(t, T.r_text)} x={960} y={150}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <Fa size={44} w={800} color={C.soft}>مدل زبانی: متن</Fa>
            <Icon d={ICON.doc} size={56} color={C.soft} />
          </div>
        </Up>
        {/* glass */}
        <IconTile x={1460} y={520} p={S(t, T.r_glass)} icon={ICON.glass} size={120} on={win(t, T.r_glass, T.r_screw, 0.3, 0.4)} />
        <Up p={S(t, T.r_glass + 0.5)} x={1460} y={760}><Lat size={50} w={700} color={C.red}>250 g</Lat></Up>
        <Up p={S(t, T.r_glass + 0.7)} x={1460} y={830}><Fa size={34} w={700}>وزن لیوان</Fa></Up>
        {/* screw torque */}
        <IconTile x={960} y={520} p={S(t, T.r_screw)} icon={ICON.screw} size={120} on={win(t, T.r_screw, T.r_step, 0.3, 0.4)} />
        <svg width={240} height={240} style={{position: 'absolute', left: 960 - 120, top: 520 - 120, overflow: 'visible', opacity: S(t, T.r_screw)}}>
          <circle cx={120} cy={120} r={150} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray={`${2 * Math.PI * 150 * 0.7 * torque} 2000`} transform="rotate(-210 120 120)" strokeLinecap="round" />
        </svg>
        <Up p={S(t, T.r_screw + 0.5)} x={960} y={760}><Lat size={50} w={700} color={C.red}>{`${(2.4 * torque).toFixed(1)} N·m`}</Lat></Up>
        <Up p={S(t, T.r_screw + 0.7)} x={960} y={830}><Fa size={34} w={700}>سفتی پیچ</Fa></Up>
        {/* misstep */}
        <IconTile x={460} y={520} p={S(t, T.r_step)} icon={ICON.foot} size={120} on={step} />
        <svg width={200} height={200} style={{position: 'absolute', left: 360, top: 600, overflow: 'visible', opacity: step}}>
          <path d="M100 0 L90 40 L110 70 L95 110 M90 40 L60 60 M110 70 L140 85" fill="none" stroke={C.red} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - step} />
        </svg>
        <Up p={S(t, T.r_step + 0.7)} x={460} y={830}><Fa size={34} w={700}>قدم اشتباه</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 34. Robot data is scarce (NVIDIA) — must touch the world */
export const RobotData: React.FC<SceneProps> = ({t, a, b, T}) => {
  const nv = ez(t, T.r_nvidia - 0.2, T.r_nvidia + 0.6);
  const touch = ez(t, T.r_read - 0.2, T.r_read + 0.6);
  const items = [{i: ICON.dollar, l: 'سخت‌افزار گرون'}, {i: ICON.gamepad, l: 'کنترل از راه دور'}, {i: ICON.target, l: 'محیط کنترل‌شده'}, {i: ICON.eye, l: 'نظارت انسان'}];
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - nv}}>
        {/* internet text ocean vs few physical dots */}
        <div style={{position: 'absolute', left: 1000, top: 300, width: 640, height: 480}}>
          {Array.from({length: 120}, (_, i) => <div key={i} style={{position: 'absolute', left: (i % 10) * 64, top: Math.floor(i / 10) * 40, width: 44 + rnd(i) * 14, height: 8, borderRadius: 4, background: C.soft, opacity: 0.5 * clamp01(S(t, a + 0.1 + (i % 10) * 0.03))}} />)}
          <div style={{position: 'absolute', left: 0, top: 500, width: 640, textAlign: 'center'}}><Fa size={40} w={800}>متن: بی‌نهایت</Fa></div>
        </div>
        <div style={{position: 'absolute', left: 280, top: 300, width: 640, height: 480}}>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: 100 + rnd(i + 3) * 440, top: 60 + rnd(i + 9) * 360, width: 22, height: 22, borderRadius: 11, background: C.red, boxShadow: '0 0 14px rgba(255,45,85,0.6)', opacity: S(t, a + 0.8 + i * 0.2)}} />)}
          <div style={{position: 'absolute', left: 0, top: 500, width: 640, textAlign: 'center'}}><Fa size={40} w={800} color={C.red}>داده‌ی فیزیکی: کم</Fa></div>
        </div>
      </div>
      <div style={{opacity: nv * (1 - touch)}}>
        <Up p={S(t, T.r_nvidia)} x={960} y={200}><Tag size={34} color={C.soft}>NVIDIA</Tag></Up>
        <Up p={S(t, T.r_nvidia + 0.4)} x={960} y={280}><Fa size={44} w={800}>داده‌ی واقعی رباتیک: سخت</Fa></Up>
        {items.map((it, i) => <IconTile key={i} x={1560 - i * 400} y={580} p={S(t, T.r_nvidia + 1.4 + i * 0.6)} icon={it.i} label={it.l} size={80} />)}
      </div>
      <div style={{opacity: touch}}>
        <Up p={S(t, T.r_read)} x={1300} y={480}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
            <Icon d={ICON.doc} size={150} color={C.soft} />
            <Fa size={40} w={800} color={C.soft}>خواندن</Fa>
          </div>
        </Up>
        <Up p={S(t, T.r_touch)} x={640} y={480}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
            <div style={{transform: `translateY(${Math.sin(t * 2) * 8}px)`}}><Icon d={ICON.hand} size={170} color={C.red} /></div>
            <Fa size={50} w={900} color={C.red}>لمس و تجربه</Fa>
          </div>
        </Up>
      </div>
    </AbsoluteFill>
  );
};

/* 35. Precise body, missing brain */
export const Body: React.FC<SceneProps> = ({t, a, b, T}) => {
  const field = ez(t, T.r_field, T.r_field + 2.2, EOUT);
  const bodyP = ez(t, T.r_body - 0.2, T.r_body + 0.8);
  const ring = ez(t, T.r_incomplete + 0.2, T.r_incomplete + 1.6, EOUT);
  return (
    <AbsoluteFill>
      <div style={{opacity: 1 - bodyP}}>
        <Up p={S(t, a + 0.1)} x={960} y={160}><Fa size={52} w={800}>دهه‌ها ربات و ماشین دقیق</Fa></Up>
        <div style={{position: 'absolute', left: 560, top: 300, display: 'grid', gridTemplateColumns: 'repeat(12, 58px)', gap: 8, opacity: S(t, T.r_field)}}>
          {Array.from({length: 84}, (_, i) => {
            const on = (i % 12) >= 12 - Math.round(5 * field);
            return <div key={i} style={{width: 58, height: 58, borderRadius: 8, background: on ? C.red : '#2A1218', opacity: on ? 0.9 : 0.8, boxShadow: on ? '0 0 10px rgba(255,45,85,0.4)' : undefined}} />;
          })}
        </div>
        <Up p={S(t, T.r_field + 1.0)} x={960} y={860}><Fa size={44} w={800}>بخشی از زمین بازی</Fa></Up>
      </div>
      <div style={{opacity: bodyP}}>
        <Sun x={700} y={520} r={260} o={0.75} />
        <RobotHead x={700} y={600} w={440} open={ez(t, T.r_brain - 0.2, T.r_brain + 1.0)} t={t} />
        <div style={{position: 'absolute', left: 700 - 70, top: 230, width: 140, height: 140, borderRadius: 70, border: `3px dashed ${C.red}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: ez(t, T.r_brain + 0.6, T.r_brain + 1.2)}}>
          <Lat size={70} w={300} color={C.red}>?</Lat>
        </div>
        <Up p={S(t, T.r_body + 0.2)} x={1360} y={420}><Fa size={60} w={900}>بدن دقیق ✓</Fa></Up>
        <Up p={S(t, T.r_brain + 0.3)} x={1360} y={560}><Fa size={60} w={900} color={C.red}>مغز هوشمند؟</Fa></Up>
        <Donut x={1360} y={790} r={80} thick={12} frac={0.6 * ring} o={S(t, T.r_incomplete)} />
        <Up p={S(t, T.r_incomplete + 0.3)} x={1360} y={790}><Fa size={26} w={700} color={C.soft}>ناتمام</Fa></Up>
      </div>
    </AbsoluteFill>
  );
};

/* 36. Second bet: quantum */
export const QIntro: React.FC<SceneProps> = ({t, a, b, T}) => {
  const q = S(t, T.r_qc);
  return (
    <AbsoluteFill>
      <Up p={S(t, a + 0.1)} x={960} y={360}><Fa size={56} w={800} color={C.soft}>شرط دوم · عجیب‌تر</Fa></Up>
      <Up p={q} x={960} y={540}><Fa size={120} w={900} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.35)'}}>کامپیوتر کوانتومی</Fa></Up>
      <div style={{position: 'absolute', left: 960 - 100, top: 680, opacity: q, transform: `rotate(${t * 20}deg)`}}><Icon d={ICON.atom} size={200} color={C.soft} sw={2.5} /></div>
    </AbsoluteFill>
  );
};
