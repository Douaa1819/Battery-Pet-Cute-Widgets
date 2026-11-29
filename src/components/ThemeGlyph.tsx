import React from 'react';
import { Image } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { images } from '../data/images';
import { imageSize } from './imageSize';
import type { ThemeId } from '../theme/tokens';

/** Picture on a theme swatch — artwork for the base three, small vector emblems for unlockables. */
export function ThemeGlyph({ id, width = 78 }: { id: ThemeId; width?: number }) {
  if (id === 'lavender' || id === 'peach' || id === 'mint') {
    const src = images.themeIcon[id];
    const sz = imageSize(src);
    const h = width * (sz.height / sz.width);
    const hMax = 56;
    const scale = h > hMax ? hMax / h : 1;
    return <Image source={src} style={{ width: width * scale, height: h * scale }} resizeMode="contain" />;
  }
  const size = width * 0.7;
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      {id === 'midnight' && (
        <G>
          <Path d="M36 30A15 15 0 0 1 18 8a15 15 0 1 0 18 22z" fill="#FDE68A" stroke="#F59E0B" strokeWidth={1.5} />
          <Circle cx={36} cy={12} r={2} fill="#FDE68A" />
          <Circle cx={40} cy={22} r={1.4} fill="#FFFFFF" />
        </G>
      )}
      {id === 'sakura' && (
        <G fill="#F9A8D4" stroke="#EC4899" strokeWidth={1.2}>
          {[0, 72, 144, 216, 288].map((a) => (
            <Path key={a} d="M24 24C18 16 20 7 24 5c4 2 6 11 0 19z" transform={`rotate(${a} 24 24)`} />
          ))}
          <Circle cx={24} cy={24} r={3.2} fill="#FDE68A" stroke="#F59E0B" />
        </G>
      )}
      {id === 'sunset' && (
        <G>
          <Circle cx={24} cy={28} r={12} fill="#FDBA74" stroke="#F97316" strokeWidth={1.4} />
          {[-60, -30, 0, 30, 60].map((a) => (
            <Path key={a} d="M24 8v-5" stroke="#F97316" strokeWidth={2.5} strokeLinecap="round" transform={`rotate(${a} 24 28)`} />
          ))}
        </G>
      )}
    </Svg>
  );
}
