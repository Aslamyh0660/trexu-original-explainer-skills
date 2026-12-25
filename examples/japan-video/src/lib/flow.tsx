import React from 'react';
import {C, clamp01, lerp, rnd} from '../theme';

type Pt = {x: number; y: number};
const qb = (a: Pt, c: Pt, b: Pt, u: number) => ({
  x: (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x,
  y: (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * c.y + u * u * b.y,
});

/** Flowing "lines of text" particles along a quadratic curve (world coords). on: 0..1 density/opacity */
export const Stream: React.FC<{a: Pt; b: Pt; bend?: number; t: number; n?: number; speed?: number; color?: string; on: number; seed?: number; len?: number; thick?: number; spread?: number}> = ({
  a, b, bend = 0, t, n = 14, speed = 0.45, color = C.soft, on, seed = 0, len = 34, thick = 5, spread = 26,
}) => {
  if (on <= 0.001) return null;
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const c = {x: mx - (dy / L) * bend, y: my + (dx / L) * bend};
  const els = [];
  for (let i = 0; i < n; i++) {
    const ph = (t * speed * (0.8 + rnd(i + seed) * 0.4) + i / n + rnd(i * 3 + seed)) % 1;
    const p = qb(a, c, b, ph);
    const p2 = qb(a, c, b, Math.min(1, ph + 0.01));
    const ang = Math.atan2(p2.y - p.y, p2.x - p.x);
    const off = (rnd(i * 7 + seed) - 0.5) * spread;
    const fade = Math.sin(ph * Math.PI);
    const ww = len * (0.5 + rnd(i * 11 + seed));
    els.push(
      <div key={i} style={{position: 'absolute', left: p.x - ww / 2 - Math.sin(ang) * off, top: p.y - thick / 2 + Math.cos(ang) * off, width: ww, height: thick, borderRadius: thick,
        background: color, opacity: fade * on, transform: `rotate(${ang}rad)`}} />,
    );
  }
  return <>{els}</>;
};

/** SVG path drawing a curved arrow from a to b (world coords) with progress p */
export const Arrow: React.FC<{a: Pt; b: Pt; bend?: number; p: number; color?: string; w?: number; head?: boolean; dash?: string}> = ({a, b, bend = 0, p, color = C.mid, w = 3, head = true, dash}) => {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const c = {x: mx - (dy / L) * bend, y: my + (dx / L) * bend};
  const minx = Math.min(a.x, b.x, c.x) - 40, miny = Math.min(a.y, b.y, c.y) - 40;
  const maxx = Math.max(a.x, b.x, c.x) + 40, maxy = Math.max(a.y, b.y, c.y) + 40;
  const e = qb(a, c, b, clamp01(p)), e0 = qb(a, c, b, Math.max(0, clamp01(p) - 0.02));
  const ang = Math.atan2(e.y - e0.y, e.x - e0.x);
  const len = L * 1.25 + Math.abs(bend);
  return (
    <svg style={{position: 'absolute', left: minx, top: miny, overflow: 'visible'}} width={maxx - minx} height={maxy - miny}>
      <g transform={`translate(${-minx},${-miny})`}>
        <path d={`M${a.x} ${a.y} Q${c.x} ${c.y} ${b.x} ${b.y}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round"
          strokeDasharray={dash ?? `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - clamp01(p))} style={dash ? {clipPath: undefined} : undefined} />
        {head && p > 0.05 && (
          <path d="M-14 -9 L0 0 L-14 9" fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" transform={`translate(${e.x},${e.y}) rotate(${(ang * 180) / Math.PI})`} />
        )}
      </g>
    </svg>
  );
};

/* ------------------------------ ICONS (viewBox 0 0 100 100) ------------------------------ */
export const ICON = {
  brain: 'M50 18 C38 10 22 16 22 30 C12 34 12 50 20 56 C16 68 26 80 38 78 C42 86 50 86 50 86 C50 86 58 86 62 78 C74 80 84 68 80 56 C88 50 88 34 78 30 C78 16 62 10 50 18 Z M50 18 L50 86',
  bubble: 'M14 22 Q14 12 24 12 L76 12 Q86 12 86 22 L86 60 Q86 70 76 70 L42 70 L24 86 L28 70 L24 70 Q14 70 14 60 Z',
  barrel: 'M28 12 L72 12 Q80 50 72 88 L28 88 Q20 50 28 12 Z M24 34 L76 34 M24 66 L76 66',
  ingot: 'M22 40 L78 40 L92 76 L8 76 Z M30 40 L36 24 L64 24 L70 40',
  tower: 'M50 4 L58 34 L58 40 L64 40 L64 96 L36 96 L36 40 L42 40 L42 34 Z M46 58 Q50 50 54 58 L54 70 L46 70 Z',
  rabbit: 'M40 30 C36 14 38 2 44 4 C50 6 50 20 48 32 C52 22 58 12 63 16 C67 20 60 30 54 36 C66 40 74 52 74 66 C80 66 86 72 82 78 C80 82 76 82 74 80 C70 90 60 96 48 96 L30 96 C22 96 20 88 26 86 C24 76 26 62 34 52 C30 46 32 36 40 30 Z',
  crown: 'M14 74 L10 30 L32 50 L50 20 L68 50 L90 30 L86 74 Z M14 84 L86 84',
  check: 'M18 52 L40 74 L84 28',
  cross: 'M24 24 L76 76 M76 24 L24 76',
  code: 'M34 28 L12 50 L34 72 M66 28 L88 50 L66 72 M56 20 L44 80',
  sigma: 'M74 18 L26 18 L54 50 L26 82 L74 82',
  scissors: 'M30 30 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M30 70 m-12 0 a12 12 0 1 0 24 0 a12 12 0 1 0 -24 0 M40 38 L88 74 M40 62 L88 26',
  lock: 'M28 46 L72 46 L72 88 L28 88 Z M36 46 L36 32 Q36 14 50 14 Q64 14 64 32 L64 46',
  quill: 'M84 12 C50 20 30 46 24 80 L20 92 M84 12 C80 40 60 62 30 72 M50 50 L36 64',
  smile: 'M50 50 m-38 0 a38 38 0 1 0 76 0 a38 38 0 1 0 -76 0 M32 58 Q50 76 68 58 M36 38 L36 42 M64 38 L64 42',
  pin: 'M50 92 C30 64 20 50 20 36 A30 30 0 0 1 80 36 C80 50 70 64 50 92 Z M50 36 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0',
  bulb: 'M36 66 C22 56 20 40 28 28 C40 10 60 10 72 28 C80 40 78 56 64 66 L64 76 L36 76 Z M40 86 L60 86',
  eye: 'M8 50 Q50 10 92 50 Q50 90 8 50 Z M50 50 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0',
  image: 'M12 18 L88 18 L88 82 L12 82 Z M12 70 L38 46 L56 62 L68 52 L88 70 M68 34 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0',
  video: 'M12 22 L88 22 L88 78 L12 78 Z M42 36 L64 50 L42 64 Z',
  bot: 'M24 34 L76 34 L76 80 L24 80 Z M50 34 L50 20 M50 16 m-5 0 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M38 52 L38 58 M62 52 L62 58 M38 68 L62 68 M16 50 L24 50 M76 50 L84 50',
  doc: 'M22 8 L64 8 L80 24 L80 92 L22 92 Z M64 8 L64 24 L80 24 M32 40 L70 40 M32 54 L70 54 M32 68 L56 68',
  book: 'M50 22 Q30 12 10 18 L10 84 Q30 78 50 88 Q70 78 90 84 L90 18 Q70 12 50 22 Z M50 22 L50 88',
  person: 'M50 30 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0 M20 92 Q20 56 50 56 Q80 56 80 92',
  fingerprint: 'M30 80 Q24 60 30 44 Q40 24 60 28 Q76 34 76 54 M38 86 Q32 66 38 50 Q46 36 58 40 Q68 44 66 58 L64 70 M48 90 Q42 72 46 56 Q50 48 56 52 Q60 56 56 68 L54 80 M62 88 Q66 78 68 66',
  mirror: 'M30 10 L70 10 L70 90 L30 90 Z',
  dollar: 'M50 10 L50 90 M70 26 Q66 18 50 18 Q30 18 30 34 Q30 48 50 50 Q70 52 70 66 Q70 82 50 82 Q34 82 30 72',
  globe: 'M50 50 m-40 0 a40 40 0 1 0 80 0 a40 40 0 1 0 -80 0 M10 50 L90 50 M50 10 Q28 50 50 90 M50 10 Q72 50 50 90',
};

export const Icon: React.FC<{d: string; size?: number; color?: string; sw?: number; fill?: string; p?: number}> = ({d, size = 80, color = C.white, sw = 4, fill = 'none', p = 1}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
    <path d={d} fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"
      pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
  </svg>
);
