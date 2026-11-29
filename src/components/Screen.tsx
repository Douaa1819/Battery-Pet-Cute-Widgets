import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { fonts, layout, shadows, type GradientStops, type ThemeColors } from '../theme/tokens';
import { useThemedStyles } from '../theme/useTheme';
import { BackIcon } from './Icons';

export const STATUS_BAR_MIN = 24;

/** Full-bleed gradient page that leaves room for the system status bar. */
export function Screen({ gradient, children, style }: { gradient: GradientStops; children: React.ReactNode; style?: ViewStyle }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={fillStyles.fill}>
      <StatusBar style="dark" />
      <LinearGradient colors={gradient.colors as any} locations={gradient.locations as any} style={StyleSheet.absoluteFill} />
      <View style={[fillStyles.fill, { paddingTop: Math.max(insets.top, STATUS_BAR_MIN) }, style]}>{children}</View>
    </View>
  );
}

/** Round white back button + centred Fredoka title (64pt row). */
export function ScreenHeader({ title, onBack, pale }: { title: string; onBack?: () => void; pale?: boolean }) {
  const router = useRouter();
  const { styles, colors } = useThemedStyles(makeHeaderStyles);
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityLabel="Back"
        onPress={onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')))}
        style={[styles.back, pale && styles.backPale, shadows.back]}
        hitSlop={8}
      >
        <BackIcon color={pale ? colors.titleAlt : colors.title} />
      </Pressable>
      <Text style={[styles.title, pale && { color: colors.titleAlt }]}>{title}</Text>
    </View>
  );
}

const fillStyles = StyleSheet.create({ fill: { flex: 1 } });
const makeHeaderStyles = (colors: ThemeColors) => StyleSheet.create({
  header: { height: layout.headerHeight, alignItems: 'center', justifyContent: 'center' },
  back: {
    position: 'absolute',
    left: 20,
    width: layout.backButton,
    height: layout.backButton,
    borderRadius: 23,
    backgroundColor: colors.backBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backPale: { backgroundColor: colors.backBtnPale },
  title: { fontFamily: fonts.heading, fontSize: 28, color: colors.title },
});
