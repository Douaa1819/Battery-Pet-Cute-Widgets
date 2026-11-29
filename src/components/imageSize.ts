import { Asset } from 'expo-asset';
import type { ImageSourcePropType } from 'react-native';

/** Intrinsic pixel size of a bundled image (works on native and web). */
export function imageSize(source: ImageSourcePropType): { width: number; height: number } {
  const a = Asset.fromModule(source as number);
  return { width: a.width ?? 1, height: a.height ?? 1 };
}
