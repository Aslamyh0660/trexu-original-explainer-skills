import {Easing, interpolate, spring} from 'remotion';

export const FPS = 30;
export const W = 1920;
export const H = 1080;

export const C = {
  bg: '#0E0406',
  bg2: '#160609',
  panel: '#1C0A0F',
  line: '#2E141B',
  line2: '#46202A',
  dim: '#6F5A60',
  mid: '#A08E93',
  soft: '#D2C6C9',
  white: '#F5F5F7',
  red: '#FF2D55',
  redDeep: '#B3123A',
  redDim: '#4A0C1A',
  paper: '#ECE8E6',
};
export const FA = 'Vazirmatn';
export const LAT = 'Space Grotesk';
export const MONO = 'JetBrains Mono';

// ---- easing helpers (all time values in SECONDS, absolute) ----
export const EIO = Easing.bezier(0.65, 0, 0.35, 1); // expressive in-out
export const EOUT = Easing.bezier(0.16, 1, 0.3, 1); // expo-ish out
export const EIN = Easing.bezier(0.7, 0, 0.84, 0);

/** eased 0..1 between a and b (seconds) */
export const ez = (t: number, a: number, b: number, e = EIO) =>
  interpolate(t, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});
export const eo = (t: number, a: number, d = 0.7) => ez(t, a, a + d, EOUT);

/** spring progress starting at time `at` */
export const sp = (t: number, at: number, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) =>
  t < at
    ? 0
    : spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 16, stiffness: 120, mass: 1, ...cfg}});

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** multi-key interpolation with easing between keys (camera rigs) */
export const keys = (t: number, ts: number[], vs: number[], e = EIO) =>
  interpolate(t, ts, vs, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e});

/** window: 0 before a, rises over `fi`, holds, falls over `fo` ending at b */
export const win = (t: number, a: number, b: number, fi = 0.5, fo = 0.5) =>
  Math.min(ez(t, a, a + fi, EOUT), 1 - ez(t, b - fo, b, EIN));

export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Latin digits with thousands separator */
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');
