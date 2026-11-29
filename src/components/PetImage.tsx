import React from 'react';
import { imageSize } from './imageSize';
import { Image, type ImageStyle, type StyleProp } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

/** Image that is sized by width and keeps its own aspect ratio. */
export function AutoImage({ source, width, style }: { source: ImageSourcePropType; width: number; style?: StyleProp<ImageStyle> }) {
  const { width: w, height: h } = imageSize(source);
  const ratio = h / w;
  return <Image source={source} resizeMode="contain" style={[{ width, height: width * ratio }, style]} />;
}
