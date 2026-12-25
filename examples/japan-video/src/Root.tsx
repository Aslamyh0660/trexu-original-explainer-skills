import React from 'react';
import {Composition, staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {Main} from './Main';
import {FPS, W, H} from './theme';
import T from './timing.json';

const fonts = [
  ['Vazirmatn', 'Vazirmatn-Light.woff2', '300'],
  ['Vazirmatn', 'Vazirmatn-Regular.woff2', '400'],
  ['Vazirmatn', 'Vazirmatn-Medium.woff2', '500'],
  ['Vazirmatn', 'Vazirmatn-Bold.woff2', '700'],
  ['Vazirmatn', 'Vazirmatn-ExtraBold.woff2', '800'],
  ['Vazirmatn', 'Vazirmatn-Black.woff2', '900'],
];
fonts.forEach(([family, file, weight]) => loadFont({family, url: staticFile('fonts/' + file), weight}));
loadFont({family: 'Space Grotesk', url: staticFile('fonts/SpaceGrotesk.ttf'), weight: '300 700'});
loadFont({family: 'Noto JP', url: staticFile('fonts/NotoJPsub.ttf'), weight: '100 900'});
loadFont({family: 'JetBrains Mono', url: staticFile('fonts/JetBrainsMono.ttf'), weight: '100 800'});

export const Root: React.FC = () => (
  <>
    <Composition id="Main" component={Main} durationInFrames={Math.round((T as any)._end * FPS)} fps={FPS} width={W} height={H} />
  </>
);
