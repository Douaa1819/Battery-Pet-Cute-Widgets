import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { colors, fonts, radii, shadows } from '../theme/tokens';
import { useTheme } from '../theme/useTheme';

/**
 * Pill call-to-action. `variant="solid"` = flat primary (Welcome, Add widget);
 * `variant="gradient"` = top→bottom primary gradient (Use this pet, Add to home screen).
 */
export function PrimaryButton({
  label,
  onPress,
  icon,
  variant = 'solid',
  height = 60,
  fontSize = 19,
  style,
}: {
  label: string;
  onPress: () => void;
  icon?: React.ReactNode;
  variant?: 'solid' | 'gradient';
  height?: number;
  fontSize?: number;
  style?: ViewStyle;
}) {
  const t = useTheme();
  const gradient = variant === 'gradient';
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        { height, borderRadius: radii.button, backgroundColor: t.primary, opacity: pressed ? 0.92 : 1, transform: [{ scale: pressed ? 0.985 : 1 }], overflow: 'hidden' },
        gradient ? shadows.cta : shadows.buttonStrong,
        { shadowColor: t.primary },
        style,
      ]}
    >
      {gradient && <LinearGradient colors={[t.ctaTop, t.ctaBottom]} style={StyleSheet.absoluteFill} />}
      {gradient && <View pointerEvents="none" style={styles.sheen} />}
      <View style={styles.row}>
        {icon}
        <Text style={[styles.label, { fontSize, fontFamily: gradient ? fonts.bodyBold : fonts.bodyBold, letterSpacing: 0.3 }]}>{label}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  sheen: { position: 'absolute', top: 0, left: 0, right: 0, height: '50%', backgroundColor: 'rgba(255,255,255,0.12)' },
  label: { color: colors.white },
});
