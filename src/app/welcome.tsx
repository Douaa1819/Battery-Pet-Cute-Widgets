import { useThemedStyles } from '../theme/useTheme';
import { useRouter } from 'expo-router';
import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bob, RadialGlow, Twinkle } from '../components/Decor';
import { BigBolt } from '../components/Icons';
import { PrimaryButton } from '../components/PrimaryButton';
import { Screen } from '../components/Screen';
import { images } from '../data/images';
import { useStore } from '../state/store';
import { colors, fonts, gradients, type ThemeColors } from '../theme/tokens';

export default function Welcome() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const router = useRouter();
  const { setOnboarded } = useStore();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const s = Math.min(width, 430) / 390;
  const go = (href: '/' | '/pets') => {
    setOnboarded();
    router.replace(href);
  };
  return (
    <Screen gradient={theme.gradients.welcome} style={{ alignItems: 'center' }}>
      <View style={styles.skipRow}>
        <Pressable onPress={() => go('/')} hitSlop={8} style={styles.skip}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>

      <View style={styles.logoRow}>
        <Image source={images.logoBolt} style={{ width: 44, height: 51 }} />
        <Text style={styles.logo}>VoltPuff</Text>
      </View>

      <View style={{ width: 390 * s, height: 360 * s, marginTop: 14 }}>
        <RadialGlow width={280 * s} height={280 * s} style={{ position: 'absolute', left: 55 * s, top: 40 * s }} />
        <RadialGlow width={370 * s} height={100 * s} inner={0.85} mid={0.7} midAt={0.5} edgeAt={1} style={{ position: 'absolute', left: 10 * s, top: 250 * s }} />
        <Twinkle size={30 * s} style={{ left: 40 * s, top: 40 * s }} />
        <Twinkle size={24 * s} delay={1000} style={{ right: 44 * s, top: 70 * s }} />
        <Twinkle size={20 * s} delay={500} style={{ right: 70 * s, top: 250 * s }} />
        <Bob style={{ position: 'absolute', left: 50 * s, top: 80 * s }}>
          <Image source={images.cat.winking} accessibilityLabel="Mochi the cloud cat winking" style={{ width: 290 * s, height: 290 * s * (280 / 438) }} />
        </Bob>
        <View style={{ position: 'absolute', left: 300 * s, top: 120 * s, transform: [{ rotate: '14deg' }] }}>
          <BigBolt width={48 * s} height={84 * s} />
        </View>
      </View>

      <Text style={styles.h1}>Meet your{'\n'}battery buddy</Text>
      <Text style={styles.p}>A tiny fluffy friend lives in your battery. Its mood follows your charge, and it cheers when you plug in.</Text>

      <View style={styles.dots}>
        <View style={[styles.dot, { width: 26, backgroundColor: colors.primary }]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <View style={styles.ctaBar} pointerEvents="box-none">
        <LinearGradient
          pointerEvents="none"
          colors={['rgba(255,246,251,0)', 'rgba(255,246,251,0.85)', '#FFF6FB']}
          locations={[0, 0.45, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.ctaInner, { paddingBottom: Math.max(insets.bottom, 12) + 16 }]}>
          <PrimaryButton
            label="Choose my buddy"
            variant="gradient"
            height={64}
            fontSize={20}
            onPress={() => go('/pets')}
            icon={<Text style={styles.ctaPaw}>🐾</Text>}
          />
          <Text style={styles.ctaHint}>Takes less than a minute</Text>
        </View>
      </View>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  skipRow: { alignSelf: 'stretch', alignItems: 'flex-end', paddingTop: 4, paddingHorizontal: 20 },
  skip: { paddingVertical: 10, paddingHorizontal: 14 },
  skipText: { fontFamily: fonts.bodyBold, fontSize: 15, letterSpacing: 0.3, color: colors.accentLink },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
  logo: { fontFamily: fonts.headingBold, fontSize: 40, letterSpacing: -0.5, color: colors.logo, textShadowColor: 'rgba(124,77,235,0.18)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 6 },
  h1: { marginTop: 10, fontFamily: fonts.headingBold, fontSize: 34, lineHeight: 40, letterSpacing: -0.4, color: colors.inkDeep, textAlign: 'center' },
  p: { marginTop: 14, marginHorizontal: 40, fontFamily: fonts.body, fontSize: 16.5, lineHeight: 25, letterSpacing: 0.1, color: colors.body, textAlign: 'center' },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 24 },
  ctaBar: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingTop: 36 },
  ctaInner: { paddingHorizontal: 24, paddingTop: 8, alignItems: 'stretch' },
  ctaPaw: { fontSize: 20 },
  ctaHint: { marginTop: 12, textAlign: 'center', fontFamily: fonts.body, fontSize: 13, letterSpacing: 0.2, color: colors.muted },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.dotInactive },
});
