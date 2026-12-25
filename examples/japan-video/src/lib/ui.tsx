import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, FA, LAT, MONO, eo, ez, EOUT, sp, lerp, fmt, clamp01, W, H} from '../theme';

type P = React.CSSProperties;

export const abs = (x: number, y: number, extra: P = {}): P => ({position: 'absolute', left: x, top: y, ...extra});

/** Centered positioned box: (x,y) is center */
export const At: React.FC<{x: number; y: number; children: React.ReactNode; style?: P; o?: number; s?: number; r?: number}> = ({
  x, y, children, style, o = 1, s = 1, r = 0,
}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${r}deg)`, opacity: o, ...style}}>
    {children}
  </div>
);

/** Persian text (RTL, Vazirmatn). Never split into letters. */
export const Fa: React.FC<{children: React.ReactNode; size?: number; w?: number; color?: string; style?: P}> = ({
  children, size = 48, w = 700, color = C.white, style,
}) => (
  <div dir="rtl" lang="fa" style={{fontFamily: FA, fontSize: size, fontWeight: w, color, whiteSpace: 'nowrap', lineHeight: 1.35, ...style}}>
    {children}
  </div>
);

export const Lat: React.FC<{children: React.ReactNode; size?: number; w?: number; color?: string; style?: P; mono?: boolean}> = ({
  children, size = 40, w = 600, color = C.white, style, mono,
}) => (
  <div dir="ltr" style={{fontFamily: mono ? MONO : LAT, fontSize: size, fontWeight: w, color, whiteSpace: 'nowrap', lineHeight: 1.1, letterSpacing: mono ? 0 : '-0.01em', fontFeatureSettings: '"tnum"', ...style}}>
    {children}
  </div>
);

/** Word-by-word Persian reveal (container RTL, words inline-block, rise + unblur) */
export const FaWords: React.FC<{text: string; t: number; at: number; gap?: number; size?: number; w?: number; color?: string; accent?: number[]; style?: P}> = ({
  text, t, at, gap = 0.12, size = 64, w = 800, color = C.white, accent = [], style,
}) => {
  const words = text.split(' ');
  return (
    <div dir="rtl" lang="fa" style={{fontFamily: FA, fontSize: size, fontWeight: w, whiteSpace: 'nowrap', lineHeight: 1.4, ...style}}>
      {words.map((wd, i) => {
        const p = sp(t, at + i * gap, {damping: 18, stiffness: 140});
        return (
          <span key={i} style={{display: 'inline-block', marginInlineEnd: size * 0.26, opacity: clamp01(p * 1.4),
            transform: `translateY(${(1 - p) * size * 0.5}px)`, filter: `blur(${(1 - clamp01(p)) * 8}px)`,
            color: accent.includes(i) ? C.red : color}}>
            {wd}
          </span>
        );
      })}
    </div>
  );
};

/** Mask-reveal (clip from right for RTL, from left for LTR) */
export const Reveal: React.FC<{p: number; dir?: 'rtl' | 'ltr' | 'up'; children: React.ReactNode; style?: P}> = ({p, dir = 'rtl', children, style}) => {
  const q = (1 - clamp01(p)) * 100;
  const clip = dir === 'rtl' ? `inset(-20% -5% -20% ${q}%)` : dir === 'ltr' ? `inset(-20% ${q}% -20% -5%)` : `inset(${q}% -5% -20% -5%)`;
  return <div style={{clipPath: clip, ...style}}>{children}</div>;
};

/** Odometer-ish counter (Latin digits) */
export const Counter: React.FC<{t: number; a: number; b: number; from?: number; to: number; dec?: number; size?: number; color?: string; suffix?: string; prefix?: string; w?: number; style?: P}> = ({
  t, a, b, from = 0, to, dec = 0, size = 160, color = C.white, suffix = '', prefix = '', w = 600, style,
}) => {
  const p = ez(t, a, b, EOUT);
  const v = lerp(from, to, p);
  const s = dec ? v.toFixed(dec) : fmt(v);
  return (
    <Lat size={size} w={w} color={color} style={{letterSpacing: '-0.04em', ...style}}>
      {prefix}{s}<span style={{fontSize: size * 0.55, marginLeft: size * 0.04}}>{suffix}</span>
    </Lat>
  );
};

/** Background: very dark maroon-black, faint dot grid with parallax, soft crimson haze */
export const Bg: React.FC<{camX?: number; camY?: number; grid?: number; tint?: number; tx?: number; ty?: number}> = ({camX = 0, camY = 0, grid = 1, tint = 0, tx = 50, ty = 55}) => {
  const ox = ((-camX * 0.15) % 44 + 44) % 44;
  const oy = ((-camY * 0.15) % 44 + 44) % 44;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 45%, ${C.bg2}, ${C.bg} 75%)`}}>
      <AbsoluteFill style={{opacity: 0.5 * grid, backgroundImage: `radial-gradient(circle, ${C.line2} 1.1px, transparent 1.5px)`, backgroundSize: '44px 44px', backgroundPosition: `${ox}px ${oy}px`}} />
      {tint > 0 && <AbsoluteFill style={{background: `radial-gradient(ellipse at ${tx}% ${ty}%, rgba(255,45,85,${0.11 * tint}), transparent 62%)`}} />}
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse at center, transparent 52%, rgba(4,0,1,0.72) 100%)'}} />
);

export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const i = Math.floor(f / 3) % 6;
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: 0.12}}><Img src={staticFile(`grain/g${i}.png`)} style={{width: W, height: H}} /></AbsoluteFill>;
};

/** Camera: world coords; focal (fx,fy) centered; zoom z; rot deg */
export const Camera: React.FC<{fx: number; fy: number; z: number; rot?: number; children: React.ReactNode}> = ({fx, fy, z, rot = 0, children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden'}}>
    <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0',
      transform: `translate(${W / 2}px, ${H / 2}px) rotate(${rot}deg) scale(${z}) translate(${-fx}px, ${-fy}px)`}}>
      {children}
    </div>
  </div>
);

/** small Latin label in mono, gray */
export const Tag: React.FC<{children: React.ReactNode; color?: string; size?: number; style?: P}> = ({children, color = C.mid, size = 22, style}) => (
  <Lat mono size={size} w={500} color={color} style={{letterSpacing: '0.08em', textTransform: 'uppercase', ...style}}>{children}</Lat>
);

/** stroke-draw helper for SVG paths: returns dash props */
export const draw = (p: number, len = 2000) => ({strokeDasharray: len, strokeDashoffset: len * (1 - clamp01(p))});

/** Thin red rule used as accent */
export const Rule: React.FC<{x: number; y: number; w: number; p: number; color?: string; h?: number; glow?: boolean; rtl?: boolean}> = ({x, y, w, p, color = C.red, h = 3, glow, rtl}) => (
  <div style={{position: 'absolute', left: rtl ? x + w * (1 - clamp01(p)) : x, top: y, width: w * clamp01(p), height: h, background: color,
    boxShadow: glow ? `0 0 18px ${color}, 0 0 4px ${color}` : undefined}} />
);
