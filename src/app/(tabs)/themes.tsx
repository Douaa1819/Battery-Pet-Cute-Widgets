import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackIcon, CheckIcon, HomeAddIcon, SparkleIcon } from '../../components/Icons';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Screen } from '../../components/Screen';
import { ThemeGlyph } from '../../components/ThemeGlyph';
import { images } from '../../data/images';
import { tapHaptic } from '../../services/feedback';
import { useStore } from '../../state/store';
import { colors, fonts, layout, radii, shadows, themeById, themeList, themeSwatchGradients, type ThemeColors } from '../../theme/tokens';
import { useThemedStyles } from '../../theme/useTheme';

const SPARKLE: Record<string, string> = { lavender: '#9B7BE8', peach: '#F4906B', mint: '#FFFFFF', midnight: '#C4B5FD', sakura: '#F472B6', sunset: '#FB923C' };

export default function Themes() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const store = useStore();
  const owned = themeList.filter((t) => store.unlockedThemes.includes(t.id));
  const previewW = width - 27;

  return (
    <Screen gradient={theme.gradients.themes}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: layout.tabBarHeight + Math.max(insets.bottom, 18) + 16 }}>
        <View style={{ height: 64 }}>
          <Pressable accessibilityLabel="Back" onPress={() => router.replace('/')} style={[styles.back, shadows.back]} hitSlop={8}>
            <BackIcon size={18} color={colors.titleAlt} />
          </Pressable>
          <Text style={styles.title}>Make it yours</Text>
        </View>

        <View style={[styles.preview, shadows.themePreview, { width: previewW, height: (previewW * 334) / 363 }]}>
          <Image source={images.themePreview[theme.id]} resizeMode="cover" style={{ width: previewW, height: (previewW * 334) / 363 }} accessibilityLabel="Theme preview: your buddy over a frosted battery widget" />
        </View>

        <Text style={styles.choose}>Choose a theme</Text>
        <View style={styles.grid}>
          {owned.map((t) => {
            const on = t.id === theme.id;
            return (
              <Pressable
                key={t.id}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                onPress={() => {
                  if (store.toggles.haptic) tapHaptic();
                  store.setTheme(t.id);
                }}
                style={[styles.swatch, { width: (width - 32 - 22) / 3 }, on ? shadows.cardSelected : shadows.petIdle, { borderWidth: on ? 2.5 : 2, borderColor: on ? t.swatchEdge : 'rgba(255,255,255,0.55)' }]}
              >
                <LinearGradient colors={themeSwatchGradients[t.id] as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
                <View style={{ position: 'absolute', left: 11, top: 11 }}>
                  <SparkleIcon size={t.id === 'lavender' ? 18 : 14} color={SPARKLE[t.id] ?? '#fff'} opacity={t.id === 'lavender' ? 0.55 : 0.8} />
                </View>
                <View style={styles.glyph}>
                  <ThemeGlyph id={t.id} />
                </View>
                <View style={[styles.dot, on ? { backgroundColor: theme.accent, borderWidth: 2, borderColor: '#fff' } : { backgroundColor: 'rgba(255,255,255,0.35)', borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.9)' }]}>
                  <CheckIcon size={13} />
                </View>
                <Text style={[styles.name, t.id === 'midnight' && { color: '#fff' }]}>{t.name}</Text>
              </Pressable>
            );
          })}
        </View>

        <PrimaryButton label="Add to home screen" variant="gradient" height={56} fontSize={19.5} icon={<HomeAddIcon />} style={{ marginTop: 24, marginHorizontal: 20 }} onPress={() => router.push('/widgets')} />
      </ScrollView>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  back: { position: 'absolute', left: 16, top: 8, width: 44, height: 44, borderRadius: 22, backgroundColor: colors.backBtnPale, alignItems: 'center', justifyContent: 'center' },
  title: { position: 'absolute', left: 0, right: 0, top: 4, textAlign: 'center', fontFamily: fonts.heading, fontSize: 28, lineHeight: 36, color: colors.titleAlt },
  preview: { marginTop: 12, marginLeft: 14, borderRadius: 30, overflow: 'hidden', backgroundColor: colors.previewBg },
  choose: { marginTop: 26, marginLeft: 18, fontFamily: fonts.heading, fontSize: 20, lineHeight: 26, color: colors.ink },
  grid: { marginTop: 14, marginHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 11 },
  swatch: { height: 116, borderRadius: radii.tile, overflow: 'hidden' },
  glyph: { position: 'absolute', left: 0, right: 0, top: 10, alignItems: 'center' },
  dot: { position: 'absolute', right: 7, top: 8, width: 25, height: 25, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  name: { position: 'absolute', left: 0, right: 0, bottom: 12, textAlign: 'center', fontFamily: fonts.body, fontSize: 16.5, color: colors.ink },
});
