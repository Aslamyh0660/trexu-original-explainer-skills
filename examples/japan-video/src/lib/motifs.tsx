import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, FPS, W, H, sp, ez, eo, EOUT, EIO, rnd, clamp01, lerp, fmt} from '../theme';
import {Fa, Lat, Tag} from './ui';

type P = React.CSSProperties;

/* ---------------- Rising sun: soft crimson disc with glow ---------------- */
export const Sun: React.FC<{x: number; y: number; r: number; o?: number; glow?: number; style?: P}> = ({x, y, r, o = 1, glow = 1, style}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', opacity: o,
    background: `radial-gradient(circle at 50% 42%, #FF4569 0%, ${C.red} 45%, #D81E48 80%, ${C.redDeep} 100%)`,
    boxShadow: `0 0 ${r * 0.5 * glow}px ${r * 0.08 * glow}px rgba(255,45,85,${0.35 * glow}), 0 0 ${r * 1.2 * glow}px rgba(255,45,85,${0.18 * glow})`, ...style}} />
);

/* ---------------- Torii gate silhouette (viewBox 0 0 400 300) ---------------- */
export const Torii: React.FC<{x: number; y: number; w: number; color?: string; o?: number; p?: number}> = ({x, y, w, color = '#2A0A12', o = 1, p = 1}) => {
  const h = (w * 300) / 400;
  const q = clamp01(p);
  return (
    <svg style={{position: 'absolute', left: x - w / 2, top: y - h, opacity: o, overflow: 'visible'}} width={w} height={h} viewBox="0 0 400 300">
      <g fill={color} style={{clipPath: `inset(${(1 - q) * 100}% 0 0 0)`}}>
        <path d="M10 30 Q200 4 390 30 L384 52 Q200 32 16 52 Z" />
        <rect x="40" y="82" width="320" height="18" />
        <rect x="190" y="52" width="20" height="32" />
        <path d="M86 52 L112 52 L120 300 L92 300 Z" />
        <path d="M288 52 L314 52 L308 300 L280 300 Z" />
      </g>
    </svg>
  );
};

/* ---------------- Sakura petal ---------------- */
export const PetalShape: React.FC<{size: number; color?: string; o?: number}> = ({size, color = C.red, o = 1}) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{display: 'block', opacity: o}}>
    <path d="M20 2 C30 8 36 20 30 32 C26 38 14 38 10 32 C4 20 10 8 20 2 Z M20 2 L18 8 L22 8 Z" fill={color} />
  </svg>
);

/** Slow drifting petals across the frame (global ambient). density 0..1 */
export const Petals: React.FC<{t: number; n?: number; o?: number; seed?: number}> = ({t, n = 9, o = 0.55, seed = 0}) => {
  const els = [];
  for (let i = 0; i < n; i++) {
    const s = i + seed * 31;
    const period = 26 + rnd(s) * 18;
    const ph = ((t + rnd(s + 5) * period) / period) % 1;
    const x = lerp(W + 80, -120, ph) + Math.sin(t * 0.35 + s) * 60;
    const y = rnd(s + 9) * H * 0.9 + ph * 220 + Math.sin(t * 0.5 + s * 2) * 30 - 60;
    const size = 14 + rnd(s + 13) * 18;
    const rot = t * (20 + rnd(s + 2) * 40) + s * 40;
    const depth = 0.35 + rnd(s + 21) * 0.65;
    els.push(
      <div key={i} style={{position: 'absolute', left: x, top: y, transform: `rotate(${rot}deg) scaleX(${0.6 + 0.4 * Math.sin(t * 1.3 + s)})`, opacity: o * depth, filter: depth < 0.55 ? 'blur(1.5px)' : undefined}}>
        <PetalShape size={size * depth + 6} color={i % 3 === 0 ? '#FF6F8C' : C.red} />
      </div>,
    );
  }
  return <>{els}</>;
};

/* ---------------- Robot head (thumbnail callback). viewBox 0 0 400 460 ---------------- */
export const RobotHead: React.FC<{x: number; y: number; w: number; open?: number; eye?: number; o?: number; brain?: number; t?: number}> = ({x, y, w, open = 0, eye = 1, o = 1, brain = 0, t = 0}) => {
  const h = (w * 460) / 400;
  const pulse = 0.8 + 0.2 * Math.sin(t * 2.2);
  return (
    <svg style={{position: 'absolute', left: x - w / 2, top: y - h / 2, opacity: o, overflow: 'visible'}} width={w} height={h} viewBox="0 0 400 460">
      <defs>
        <radialGradient id="eyeR" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFD0DA" /><stop offset="0.35" stopColor={C.red} /><stop offset="1" stopColor={C.red} stopOpacity="0" /></radialGradient>
        <linearGradient id="face" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#24161A" /><stop offset="1" stopColor="#0A0507" /></linearGradient>
      </defs>
      {/* ears */}
      <rect x="22" y="200" width="40" height="92" rx="14" fill="#140A0D" stroke="#3A2228" strokeWidth="3" />
      <rect x="338" y="200" width="40" height="92" rx="14" fill="#140A0D" stroke="#3A2228" strokeWidth="3" />
      {/* skull + face */}
      <path d="M70 130 L110 80 L290 80 L330 130 L338 250 L310 360 L250 430 L150 430 L90 360 L62 250 Z" fill="url(#face)" stroke="#4A2830" strokeWidth="3" />
      {/* top cap (opens) */}
      <g transform={`translate(${open * 40} ${-open * 120}) rotate(${open * 18} 290 80)`} opacity={1 - open * 0.15}>
        <path d="M110 80 L150 40 L250 40 L290 80 Z" fill="#1A0E11" stroke="#4A2830" strokeWidth="3" />
      </g>
      {open > 0.05 && <ellipse cx="200" cy="80" rx={90} ry={14} fill="#050203" stroke="#E8E2E0" strokeWidth="3" strokeDasharray="10 8" opacity={clamp01(open * 2)} />}
      {/* brain glow inside (empty slot / bought brain) */}
      {brain > 0 && <ellipse cx="200" cy="78" rx={70} ry={10} fill={C.red} opacity={brain * 0.7} />}
      {/* face plates */}
      <path d="M110 200 L190 220 L190 236 L104 226 Z" fill="#2A1A1F" />
      <path d="M290 200 L210 220 L210 236 L296 226 Z" fill="#2A1A1F" />
      <path d="M200 236 L186 320 L214 320 Z" fill="#1E1216" stroke="#3A2228" strokeWidth="2" />
      <path d="M160 360 L240 360" stroke="#5A3A42" strokeWidth="4" strokeLinecap="round" />
      <path d="M90 360 L150 300 M310 360 L250 300" stroke="#3A2228" strokeWidth="3" />
      {/* eyes */}
      <path d="M118 238 L178 246 L168 262 L124 256 Z" fill={C.red} opacity={eye} />
      <circle cx="150" cy="250" r={60 * pulse} fill="url(#eyeR)" opacity={0.55 * eye} />
      <path d="M282 238 L222 246 L232 262 L276 256 Z" fill="#F2EEEE" opacity={0.9} />
      {/* neck */}
      <path d="M150 430 L140 460 M250 430 L260 460" stroke="#3A2228" strokeWidth="4" />
    </svg>
  );
};

/* ---------------- Receipt / barcode strip ---------------- */
export const Receipt: React.FC<{x: number; y: number; w?: number; len: number; p: number; lines?: string[]; rot?: number; o?: number}> = ({x, y, w = 220, len, p, lines = [], rot = 0, o = 1}) => {
  const L = len * clamp01(p);
  const bars = Array.from({length: 34}, (_, i) => 2 + Math.floor(rnd(i + 70) * 5));
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - L, width: w, height: L, overflow: 'hidden', transform: `rotate(${rot}deg)`, transformOrigin: '50% 100%', opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: len, background: C.paper, borderRadius: '6px 6px 0 0',
        boxShadow: '0 10px 40px rgba(0,0,0,0.5)', padding: '22px 20px', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', gap: 2, height: 46, alignItems: 'stretch', marginBottom: 16}}>
          {bars.map((b, i) => <div key={i} style={{width: b, background: '#1A1215', opacity: i % 4 === 3 ? 0 : 1}} />)}
        </div>
        {lines.map((l, i) => (
          <div key={i} style={{fontFamily: 'JetBrains Mono', fontSize: 17, color: '#3A2A2E', marginBottom: 8, display: 'flex', justifyContent: 'space-between'}}>{l}</div>
        ))}
        {Array.from({length: 12}, (_, i) => <div key={'g' + i} style={{height: 9, background: '#BDB5B5', opacity: 0.7, marginBottom: 11, width: `${55 + rnd(i + 3) * 45}%`}} />)}
      </div>
    </div>
  );
};

/* ---------------- Card with label (model cards, chips) ---------------- */
export const Card: React.FC<{x: number; y: number; w?: number; h?: number; p: number; children?: React.ReactNode; accent?: boolean; dashed?: boolean; o?: number; style?: P}> = ({x, y, w = 300, h = 170, p, children, accent, dashed, o = 1, style}) => {
  const q = clamp01(p);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 22,
      background: dashed ? 'transparent' : 'linear-gradient(160deg, #22101599, #12070A)', border: `2px ${dashed ? 'dashed' : 'solid'} ${accent ? C.red : C.line2}`,
      boxShadow: accent ? `0 0 34px rgba(255,45,85,0.28)` : '0 20px 50px rgba(0,0,0,0.35)', opacity: q * o,
      transform: `translateY(${(1 - q) * 40}px) scale(${0.94 + 0.06 * q})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, ...style}}>
      {children}
    </div>
  );
};

/** Small pill tag (e.g. USA / CHINA / JAPAN) */
export const Pill: React.FC<{children: React.ReactNode; p?: number; color?: string; fill?: boolean; size?: number; style?: P}> = ({children, p = 1, color = C.red, fill, size = 22, style}) => (
  <div style={{display: 'inline-flex', alignItems: 'center', gap: 8, padding: `${size * 0.3}px ${size * 0.7}px`, borderRadius: 999, border: `2px solid ${color}`, background: fill ? color : 'transparent',
    fontFamily: 'JetBrains Mono', fontSize: size, fontWeight: 600, color: fill ? C.bg : color, letterSpacing: '0.1em', opacity: clamp01(p), transform: `scale(${0.85 + 0.15 * clamp01(p)})`, ...style}}>
    {children}
  </div>
);

/* ---------------- Donut / pie ---------------- */
export const Donut: React.FC<{x: number; y: number; r: number; frac: number; thick?: number; color?: string; track?: string; o?: number; glow?: boolean}> = ({x, y, r, frac, thick = 34, color = C.red, track = C.line, o = 1, glow}) => {
  const c = 2 * Math.PI * (r - thick / 2);
  return (
    <svg style={{position: 'absolute', left: x - r, top: y - r, opacity: o, overflow: 'visible'}} width={2 * r} height={2 * r}>
      <circle cx={r} cy={r} r={r - thick / 2} fill="none" stroke={track} strokeWidth={thick} />
      <circle cx={r} cy={r} r={r - thick / 2} fill="none" stroke={color} strokeWidth={thick} strokeDasharray={`${c * clamp01(frac)} ${c}`} transform={`rotate(-90 ${r} ${r})`} strokeLinecap="butt"
        style={glow ? {filter: `drop-shadow(0 0 12px ${color})`} : undefined} />
    </svg>
  );
};

/* ---------------- Node in a roadmap/loop: circle with icon + label ---------------- */
export const Node: React.FC<{x: number; y: number; p: number; r?: number; on?: number; icon?: string; label?: React.ReactNode; num?: string; labelY?: number; iconSize?: number}> = ({x, y, p, r = 70, on = 0, icon, label, num, labelY = 1, iconSize}) => {
  const q = clamp01(p);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${0.6 + 0.4 * q})`, opacity: q}}>
      <div style={{width: 2 * r, height: 2 * r, borderRadius: '50%', border: `3px solid ${on > 0.5 ? C.red : C.line2}`, background: `rgba(255,45,85,${0.12 * on})`,
        boxShadow: on > 0 ? `0 0 ${30 * on}px rgba(255,45,85,${0.4 * on})` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        {icon && <Icon d={icon} size={iconSize ?? r * 1.0} color={on > 0.5 ? C.red : C.soft} sw={4.5} />}
        {num && !icon && <Lat size={r * 0.7} w={600} color={on > 0.5 ? C.red : C.soft}>{num}</Lat>}
      </div>
      {label && <div style={{position: 'absolute', left: '50%', top: labelY > 0 ? 2 * r + 18 : undefined, bottom: labelY < 0 ? 2 * r + 18 : undefined, transform: 'translateX(-50%)'}}>{label}</div>}
    </div>
  );
};

/* ---------------- Icons (viewBox 0 0 100 100, stroke) ---------------- */
export const ICON = {
  chip: 'M28 28 L72 28 L72 72 L28 72 Z M40 40 L60 40 L60 60 L40 60 Z M36 28 L36 16 M50 28 L50 16 M64 28 L64 16 M36 72 L36 84 M50 72 L50 84 M64 72 L64 84 M28 36 L16 36 M28 50 L16 50 M28 64 L16 64 M72 36 L84 36 M72 50 L84 50 M72 64 L84 64',
  server: 'M20 14 L80 14 L80 38 L20 38 Z M20 44 L80 44 L80 68 L20 68 Z M20 74 L80 74 L80 92 L20 92 Z M30 26 L36 26 M30 56 L36 56 M30 83 L36 83 M56 26 L70 26 M56 56 L70 56',
  bolt: 'M56 8 L24 56 L48 56 L42 92 L76 40 L52 40 Z',
  snow: 'M50 10 L50 90 M15 30 L85 70 M15 70 L85 30 M42 16 L50 24 L58 16 M42 84 L50 76 L58 84',
  person: 'M50 30 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M20 92 Q20 56 50 56 Q80 56 80 92',
  people: 'M36 34 m-11 0 a11 11 0 1 0 22 0 a11 11 0 1 0 -22 0 M12 80 Q12 54 36 54 Q60 54 60 80 M68 30 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M64 50 Q90 48 90 76',
  book: 'M50 22 Q30 12 10 18 L10 84 Q30 78 50 88 Q70 78 90 84 L90 18 Q70 12 50 22 Z M50 22 L50 88',
  doc: 'M22 8 L64 8 L80 24 L80 92 L22 92 Z M64 8 L64 24 L80 24 M32 40 L70 40 M32 54 L70 54 M32 68 L56 68',
  globe: 'M50 50 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 M10 50 L90 50 M50 10 Q28 50 50 90 M50 10 Q72 50 50 90',
  code: 'M34 28 L12 50 L34 72 M66 28 L88 50 L66 72 M56 20 L44 80',
  bubble: 'M14 22 Q14 12 24 12 L76 12 Q86 12 86 22 L86 60 Q86 70 76 70 L42 70 L24 86 L28 70 L24 70 Q14 70 14 60 Z',
  dollar: 'M50 10 L50 90 M70 26 Q66 18 50 18 Q30 18 30 34 Q30 48 50 50 Q70 52 70 66 Q70 82 50 82 Q34 82 30 72',
  yen: 'M22 12 L50 50 L78 12 M50 50 L50 90 M30 58 L70 58 M30 72 L70 72',
  culture: 'M14 86 L86 86 M20 86 L20 46 M80 86 L80 46 M8 34 Q50 22 92 34 L90 42 Q50 32 10 42 Z M50 34 L50 86',
  network: 'M50 20 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M20 76 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M80 76 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M45 29 L25 67 M55 29 L75 67 M30 76 L70 76',
  robot: 'M24 34 L76 34 L76 80 L24 80 Z M50 34 L50 20 M50 16 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M38 52 L38 58 M62 52 L62 58 M38 68 L62 68 M16 50 L24 50 M76 50 L84 50',
  atom: 'M50 50 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M50 50 m-42 0 a42 16 0 1 0 84 0 a42 16 0 1 0 -84 0 M50 50 m-42 0 a42 16 60 1 0 84 0 a42 16 60 1 0 -84 0',
  gear: 'M50 32 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0 M50 6 L50 16 M50 58 L50 68 M24 32 L34 32 M66 32 L76 32 M32 14 L39 21 M61 43 L68 50 M68 14 L61 21 M39 43 L32 50',
  arm: 'M16 90 L44 90 M30 90 L30 74 M30 74 L52 44 M52 44 L78 30 M52 44 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M30 74 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M78 30 L88 22 M78 30 L86 40',
  factory: 'M10 88 L10 46 L32 58 L32 46 L54 58 L54 46 L76 58 L76 20 L90 20 L90 88 Z M22 72 L30 72 M42 72 L50 72 M62 72 L70 72',
  hospital: 'M14 88 L14 22 L86 22 L86 88 Z M50 36 L50 64 M36 50 L64 50 M40 88 L40 74 L60 74 L60 88',
  road: 'M30 92 L44 10 M70 92 L56 10 M50 86 L50 74 M50 62 L50 50 M50 38 L50 28',
  phone: 'M30 8 L70 8 Q78 8 78 16 L78 84 Q78 92 70 92 L30 92 Q22 92 22 84 L22 16 Q22 8 30 8 Z M44 82 L56 82',
  bank: 'M10 36 L50 12 L90 36 Z M18 44 L18 78 M38 44 L38 78 M62 44 L62 78 M82 44 L82 78 M10 88 L90 88',
  office: 'M24 90 L24 12 L76 12 L76 90 M36 26 L44 26 M56 26 L64 26 M36 42 L44 42 M56 42 L64 42 M36 58 L44 58 M56 58 L64 58 M44 90 L44 74 L56 74 L56 90',
  cloud: 'M28 74 Q10 74 12 58 Q14 44 30 46 Q32 26 52 26 Q70 26 74 44 Q90 44 90 60 Q90 74 74 74 Z',
  lock: 'M28 46 L72 46 L72 88 L28 88 Z M36 46 L36 32 Q36 14 50 14 Q64 14 64 32 L64 46',
  fish: 'M12 50 Q40 20 70 40 L90 26 L86 50 L90 74 L70 60 Q40 80 12 50 Z M30 46 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0',
  check: 'M18 52 L40 74 L84 28',
  cross: 'M24 24 L76 76 M76 24 L24 76',
  glass: 'M28 14 L72 14 L64 88 L36 88 Z M31 40 L69 40',
  screw: 'M38 10 L62 10 L62 24 L38 24 Z M42 24 L42 80 L50 92 L58 80 L58 24 M42 34 L58 40 M42 46 L58 52 M42 58 L58 64 M42 70 L58 76',
  foot: 'M40 92 Q24 92 26 70 Q28 52 38 40 Q48 30 54 44 Q58 60 52 76 Q50 92 40 92 Z M56 22 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M68 28 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M44 20 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',
  hand: 'M34 92 L34 50 L26 40 Q22 34 28 30 L40 44 L40 16 Q40 10 46 10 Q52 10 52 16 L52 40 L52 12 Q52 6 58 6 Q64 6 64 12 L64 42 L64 20 Q64 14 70 14 Q76 14 76 20 L76 64 Q76 80 66 92 Z',
  eye: 'M8 50 Q50 10 92 50 Q50 90 8 50 Z M50 50 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0',
  gamepad: 'M20 36 L80 36 Q94 36 92 60 Q90 80 76 76 L64 64 L36 64 L24 76 Q10 80 8 60 Q6 36 20 36 Z M28 50 L40 50 M34 44 L34 56 M64 48 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M72 54 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0',
  target: 'M50 50 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 M50 50 m-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0 M50 50 m-8 0 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0',
  rocket: 'M50 8 Q72 28 66 66 L34 66 Q28 28 50 8 Z M34 66 L22 80 L36 76 M66 66 L78 80 L64 76 M44 76 L50 92 L56 76 M50 34 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0',
  loop: 'M74 34 A28 28 0 1 0 78 60 M74 18 L74 34 L58 34',
  train: 'M6 70 L70 70 Q94 70 94 56 Q94 46 70 38 L6 38 Z M14 46 L30 46 M38 46 L54 46 M62 46 L74 46 M6 80 L94 80',
  vault: 'M12 14 L88 14 L88 86 L12 86 Z M50 50 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 M50 30 L50 36 M50 64 L50 70 M30 50 L36 50 M64 50 L70 50 M20 86 L20 94 M80 86 L80 94',
  shield: 'M50 8 L84 20 L84 48 Q84 76 50 92 Q16 76 16 48 L16 20 Z',
  stairs: 'M10 90 L10 74 L30 74 L30 58 L50 58 L50 42 L70 42 L70 26 L90 26 L90 90 Z',
  magnet: 'M22 16 L40 16 L40 54 Q40 66 50 66 Q60 66 60 54 L60 16 L78 16 L78 54 Q78 84 50 84 Q22 84 22 54 Z M22 30 L40 30 M60 30 L78 30',
};

export const Icon: React.FC<{d: string; size?: number; color?: string; sw?: number; fill?: string; p?: number}> = ({d, size = 80, color = C.white, sw = 4, fill = 'none', p = 1}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible', display: 'block'}}>
    <path d={d} fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
  </svg>
);

/** Icon + label tile */
export const IconTile: React.FC<{x: number; y: number; p: number; icon: string; label?: string; on?: number; size?: number; latin?: string}> = ({x, y, p, icon, label, on = 0, size = 96, latin}) => {
  const q = clamp01(p);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - q) * 30}px)`, opacity: q, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <div style={{width: size * 1.7, height: size * 1.7, borderRadius: 28, border: `2px solid ${on > 0.5 ? C.red : C.line2}`, background: 'rgba(30,12,17,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: on > 0 ? `0 0 ${28 * on}px rgba(255,45,85,${0.35 * on})` : undefined}}>
        <Icon d={icon} size={size} color={on > 0.5 ? C.red : C.soft} sw={4} p={clamp01(p * 1.2)} />
      </div>
      {label && <Fa size={38} w={700} color={C.white}>{label}</Fa>}
      {latin && <Tag size={20}>{latin}</Tag>}
    </div>
  );
};

/** Big statement: Persian line + accent word/number (thumbnail style) */
export const Statement: React.FC<{x: number; y: number; line?: string; big?: React.ReactNode; p1: number; p2: number; size?: number; bigSize?: number; latinBig?: boolean; gap?: number}> = ({x, y, line, big, p1, p2, size = 64, bigSize = 150, latinBig, gap = 6}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: 'translate(-50%,-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap}}>
    {line && (
      <div style={{opacity: clamp01(p1), transform: `translateY(${(1 - clamp01(p1)) * 24}px)`, filter: `blur(${(1 - clamp01(p1)) * 6}px)`}}>
        <Fa size={size} w={800}>{line}</Fa>
      </div>
    )}
    {big && (
      <div style={{opacity: clamp01(p2), transform: `translateY(${(1 - clamp01(p2)) * 30}px) scale(${0.92 + 0.08 * clamp01(p2)})`, filter: `blur(${(1 - clamp01(p2)) * 8}px)`}}>
        {latinBig ? <Lat size={bigSize} w={700} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.35)'}}>{big}</Lat>
          : <Fa size={bigSize} w={900} color={C.red} style={{textShadow: '0 0 40px rgba(255,45,85,0.3)'}}>{big}</Fa>}
      </div>
    )}
  </div>
);

/** soft fade-up for any element */
export const Up: React.FC<{p: number; x: number; y: number; children: React.ReactNode; d?: number; style?: P; o?: number}> = ({p, x, y, children, d = 30, style, o = 1}) => {
  const q = clamp01(p);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) translateY(${(1 - q) * d}px)`, opacity: q * o, filter: q < 1 ? `blur(${(1 - q) * 6}px)` : undefined, ...style}}>
      {children}
    </div>
  );
};

/** Soft glowing line between points (SVG, absolute coords inside its parent) */
export const Line: React.FC<{x1: number; y1: number; x2: number; y2: number; p: number; color?: string; w?: number; dash?: boolean; glow?: boolean}> = ({x1, y1, x2, y2, p, color = C.line2, w = 3, dash, glow}) => {
  const q = clamp01(p);
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}} width={1} height={1}>
      <line x1={x1} y1={y1} x2={lerp(x1, x2, q)} y2={lerp(y1, y2, q)} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '8 10' : undefined}
        style={glow ? {filter: `drop-shadow(0 0 8px ${color})`} : undefined} />
    </svg>
  );
};

/** Circular loop of nodes with a traveling pulse. items placed clockwise starting at top. */
export const Loop: React.FC<{cx: number; cy: number; R: number; t: number; items: {icon: string; label: string; at: number}[]; ringP: number; speed?: number; on?: number; nodeR?: number}> = ({cx, cy, R, t, items, ringP, speed = 0.25, on = 1, nodeR = 62}) => {
  const n = items.length;
  const circ = 2 * Math.PI * R;
  const ph = (t * speed) % 1;
  return (
    <>
      <svg style={{position: 'absolute', left: cx - R - 20, top: cy - R - 20, overflow: 'visible'}} width={2 * R + 40} height={2 * R + 40}>
        <circle cx={R + 20} cy={R + 20} r={R} fill="none" stroke={C.line2} strokeWidth={3} strokeDasharray={`${circ * clamp01(ringP)} ${circ}`} transform={`rotate(-90 ${R + 20} ${R + 20})`} />
        {ringP >= 1 && on > 0 && (
          <circle cx={R + 20} cy={R + 20} r={R} fill="none" stroke={C.red} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${circ * 0.12} ${circ}`} strokeDashoffset={-circ * ph}
            transform={`rotate(-90 ${R + 20} ${R + 20})`} opacity={on} style={{filter: `drop-shadow(0 0 10px ${C.red})`}} />
        )}
      </svg>
      {items.map((it, i) => {
        const a = -Math.PI / 2 + (i / n) * 2 * Math.PI;
        const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
        const p = sp(t, it.at, {damping: 18, stiffness: 120});
        const lit = clamp01(1 - Math.abs(((ph - i / n + 1.06) % 1) - 0.06) * 8) * (ringP >= 1 ? on : 0);
        const below = Math.sin(a) > 0.3;
        return (
          <Node key={i} x={x} y={y} p={p} r={nodeR} on={lit} icon={it.icon} labelY={below ? 1 : -1} label={<Fa size={36} w={700} color={C.white}>{it.label}</Fa>} />
        );
      })}
    </>
  );
};
