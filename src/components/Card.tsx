import React from 'react';
import { View, type ViewStyle } from 'react-native';
import { colors, radii, shadows } from '../theme/tokens';

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle | ViewStyle[] }) {
  return <View style={[{ borderRadius: radii.card, backgroundColor: colors.card }, shadows.card, style as any]}>{children}</View>;
}
