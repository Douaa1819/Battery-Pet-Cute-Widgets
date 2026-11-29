import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../theme/tokens';
import { useTheme } from '../theme/useTheme';

/** The outlined battery used inside the rings (50×26) and on small widgets (30×15). */
export function BatteryGlyph({
  level,
  size = 'lg',
  fill = '#2FD070',
  gradient,
}: {
  level: number;
  size?: 'lg' | 'sm';
  fill?: string;
  gradient?: boolean;
}) {
  const { colors } = useTheme();
  const lg = size === 'lg';
  const w = lg ? 50 : 30;
  const h = lg ? 26 : 15;
  const bw = lg ? 3.5 : 2.5;
  const pad = lg ? 3 : 2;
  const pct = Math.max(0, Math.min(100, level));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <View style={{ width: w, height: h, borderWidth: bw, borderColor: colors.ink, borderRadius: lg ? 7 : 4, padding: pad }}>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <View style={{ width: `${pct}%`, height: '100%', borderRadius: lg ? 3 : 1, overflow: 'hidden', backgroundColor: fill }}>
            {gradient && <LinearGradient colors={gradients.batteryFill.colors as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />}
          </View>
        </View>
      </View>
      <View style={{ width: lg ? 4 : 3, height: lg ? 10 : 7, borderTopRightRadius: 3, borderBottomRightRadius: 3, backgroundColor: colors.ink }} />
    </View>
  );
}
