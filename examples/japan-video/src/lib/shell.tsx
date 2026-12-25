import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, ez, EIO, W, H, clamp01} from '../theme';

export type Tr = 'cut' | 'fade' | 'zoom' | 'sun' | 'drift' | 'lift';

/** Soft transition wrapper. Incoming scene animates in over din; outgoing animates out over dout (overlapping). */
export const Shell: React.FC<{t: number; a: number; b: number; tin: Tr; tout: Tr; din: number; dout: number; ix?: number; iy?: number; children: React.ReactNode}> = ({
  t, a, b, tin, tout, din, dout, ix = W / 2, iy = H / 2, children,
}) => {
  const pIn = tin === 'cut' ? 1 : ez(t, a, a + din, EIO);
  const pOut = tout === 'cut' ? 0 : ez(t, b, b + dout, EIO);
  const style: React.CSSProperties = {};
  let overlay: React.ReactNode = null;
  const tf: string[] = [];
  let op = 1;
  let filt = '';
  if (pIn < 1) {
    if (tin === 'zoom') { tf.push(`scale(${0.86 + 0.14 * pIn})`); op *= clamp01(pIn * 1.5); filt += `blur(${(1 - pIn) * 12}px)`; }
    if (tin === 'fade') { op *= pIn; filt += `blur(${(1 - pIn) * 14}px)`; tf.push(`scale(${1.03 - 0.03 * pIn})`); }
    if (tin === 'drift') { tf.push(`translateX(${-(1 - pIn) * 260}px)`); op *= clamp01(pIn * 1.3); filt += `blur(${(1 - pIn) * 8}px)`; }
    if (tin === 'lift') { tf.push(`translateY(${(1 - pIn) * 200}px)`); op *= clamp01(pIn * 1.3); filt += `blur(${(1 - pIn) * 8}px)`; }
    if (tin === 'sun') {
      const r = pIn * Math.hypot(W, H) * 0.75;
      style.clipPath = `circle(${r}px at ${ix}px ${iy}px)`;
      overlay = <div style={{position: 'absolute', left: ix - r, top: iy - r, width: 2 * r, height: 2 * r, borderRadius: '50%', boxShadow: `0 0 60px 10px rgba(255,45,85,${0.45 * (1 - pIn)}), inset 0 0 40px rgba(255,45,85,${0.35 * (1 - pIn)})`}} />;
    }
  }
  if (pOut > 0) {
    if (tout === 'zoom') { tf.push(`scale(${1 + pOut * 0.6})`); op *= 1 - clamp01(pOut * 1.25); filt += `blur(${pOut * 14}px)`; }
    if (tout === 'fade') { op *= 1 - pOut; filt += `blur(${pOut * 14}px)`; }
    if (tout === 'drift') { tf.push(`translateX(${pOut * 260}px)`); op *= 1 - clamp01(pOut * 1.2); filt += `blur(${pOut * 8}px)`; }
    if (tout === 'lift') { tf.push(`translateY(${-pOut * 200}px)`); op *= 1 - clamp01(pOut * 1.2); filt += `blur(${pOut * 8}px)`; }
    if (tout === 'sun') { op *= 1 - clamp01(pOut * 0.6); }
  }
  if (pOut >= 1 && tout !== 'cut') return null;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{...style, transform: tf.join(' ') || undefined, opacity: op, filter: filt || undefined, overflow: 'hidden'}}>
        {children}
      </AbsoluteFill>
      {overlay}
    </AbsoluteFill>
  );
};
