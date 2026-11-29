import React from 'react';
import { Pressable, View } from 'react-native';
import { useTheme } from '../theme/useTheme';

/** The design's switch: 52×32 pill, 26pt white thumb, 3pt padding. */
export function Toggle({ value, onValueChange, label, onColor }: { value: boolean; onValueChange: () => void; label: string; onColor?: string }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={onValueChange}
      hitSlop={6}
      style={{ width: 52, height: 32, borderRadius: 16, padding: 3, backgroundColor: value ? onColor ?? colors.primary : colors.toggleOff, justifyContent: 'center', alignItems: value ? 'flex-end' : 'flex-start' }}
    >
      <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 2, shadowOffset: { width: 0, height: 2 }, elevation: 2 }} />
    </Pressable>
  );
}
