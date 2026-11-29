import React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { ViewStyle } from 'react-native';

/** Tiny white cloud flourish beside the "Choose your buddy" subtitle. */
export function SoftCloud({ width, height, style }: { width: number; height: number; style?: ViewStyle }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 46 20" style={style}>
      <Path d="M2 18c0-5 4-8 9-7 2-6 11-8 15-2 5-2 10 1 10 6 4 0 8 1 8 3z" fill="#FFFFFF" opacity={0.65} />
    </Svg>
  );
}
