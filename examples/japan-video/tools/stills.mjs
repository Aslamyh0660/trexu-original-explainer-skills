// usage: node tools/stills.mjs <outdir> <t1,t2,...seconds> [scale]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition, openBrowser} from '@remotion/renderer';
import path from 'path';
import fs from 'fs';

const [outdir, tl, scale = '0.5'] = process.argv.slice(2);
fs.mkdirSync(outdir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public')});
const browser = await openBrowser('chrome');
const comp = await selectComposition({serveUrl, id: 'Main', puppeteerInstance: browser});
const times = tl.split(',').map(Number);
const t0 = Date.now();
await Promise.all([0, 1].map(async (w) => {
  for (let i = w; i < times.length; i += 2) {
    const t = times[i];
    const frame = Math.min(comp.durationInFrames - 1, Math.round(t * 30));
    await renderStill({serveUrl, composition: comp, frame, output: `${outdir}/s_${String(t.toFixed(1)).padStart(6, '0')}.jpg`, imageFormat: 'jpeg', jpegQuality: 85, scale: Number(scale), puppeteerInstance: browser});
  }
}));
console.log('stills', times.length, 'in', (Date.now() - t0) / 1000, 's');
await browser.close({silent: true});
