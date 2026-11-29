import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BoltIcon, LockIcon } from '../../components/Icons';
import { AutoImage } from '../../components/PetImage';
import { Screen, ScreenHeader } from '../../components/Screen';
import { costLabel, pets, type PetDef } from '../../data/pets';
import { successHaptic } from '../../services/feedback';
import { useStore } from '../../state/store';
import { colors, fonts, layout, radii, shadows, themeList, themeSwatchGradients, type ThemeDef, type ThemeColors } from '../../theme/tokens';
import { useThemedStyles } from '../../theme/useTheme';

type Cost = { sparks: number } | { streak: number } | null;
const costText = (c: Cost) => (!c ? 'Free' : 'sparks' in c ? `${c.sparks} sparks` : `${c.streak}-day streak`);

export default function Collection() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const store = useStore();
  const { width } = useWindowDimensions();
  const cell = Math.floor((width - 40 - 20) / 3) - 1;

  const tryUnlock = (kind: 'pet' | 'theme', id: string, name: string, cost: Cost) => {
    if (!cost) return;
    const afford = 'sparks' in cost ? store.sparks >= cost.sparks : store.streak.count >= cost.streak;
    if (!afford) {
      Alert.alert(
        `${name} is locked`,
        'sparks' in cost
          ? `You need ${cost.sparks} sparks — you have ${store.sparks}. Charge your phone to earn more!`
          : `Charge every day for ${cost.streak} days in a row. Your streak: ${store.streak.count}.`,
      );
      return;
    }
    Alert.alert(`Unlock ${name}?`, 'sparks' in cost ? `This costs ${cost.sparks} sparks.` : `Your ${cost.streak}-day streak unlocks it!`, [
      { text: 'Not now', style: 'cancel' },
      {
        text: 'Unlock',
        onPress: () => {
          const ok = kind === 'pet' ? store.unlockPet(id as any) : store.unlockTheme(id as any);
          if (ok && store.toggles.haptic) successHaptic();
        },
      },
    ]);
  };

  const lockedThemes = themeList.filter((t) => !store.unlockedThemes.includes(t.id));

  return (
    <Screen gradient={theme.gradients.standard}>
      <ScreenHeader title="Collection" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: layout.tabBarHeight + Math.max(insets.bottom, 18) + 16 }}>
        <View style={[styles.banner, shadows.banner, { backgroundColor: theme.primary }]}>
          <View style={styles.bannerIcon}>
            <BoltIcon size={28} color={colors.gold} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>{store.sparks} sparks</Text>
            <Text style={styles.bannerSub}>Earn sparks every time you charge</Text>
          </View>
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.section}>Pets</Text>
          <Text style={styles.count}>
            {store.unlockedPets.length} of {pets.length}
          </Text>
        </View>
        <View style={styles.grid}>
          {pets.map((p: PetDef) => {
            const owned = store.unlockedPets.includes(p.id);
            return (
              <Pressable key={p.id} disabled={owned} onPress={() => tryUnlock('pet', p.id, p.name, p.cost)} style={[styles.petTile, { width: cell }, { backgroundColor: owned ? p.cardBg : 'rgba(255,255,255,0.6)', borderColor: owned ? '#FFFFFF' : '#E3D8FA' }]}>
                {owned ? (
                  <AutoImage source={p.card} width={82} style={{ maxHeight: 66 }} />
                ) : (
                  <View style={styles.lockCircle}>
                    <LockIcon />
                  </View>
                )}
                <Text style={styles.tileName}>{p.name}</Text>
                <Text style={[styles.tileNote, { color: owned ? colors.teal : colors.accentLink }]}>{owned ? 'Unlocked' : costLabel(p.cost)}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.sectionRow}>
          <Text style={styles.section}>Themes</Text>
          <Text style={styles.count}>
            {store.unlockedThemes.length} of {themeList.length}
          </Text>
        </View>
        <View style={styles.grid}>
          {lockedThemes.length === 0 && <Text style={styles.allDone}>Every theme is unlocked!</Text>}
          {lockedThemes.map((t: ThemeDef) => (
            <Pressable key={t.id} onPress={() => tryUnlock('theme', t.id, t.name, t.cost)} style={[styles.themeTile, { width: cell }]}>
              <LinearGradient colors={themeSwatchGradients[t.id] as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
              <View style={styles.themeLock}>
                <LockIcon size={14} color={colors.body} width={2.6} />
              </View>
              <Text style={[styles.themeName, { color: t.lockedInk }]}>{t.name}</Text>
              <Text style={[styles.themeCost, { color: t.lockedInk }]}>{costText(t.cost)}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  banner: { marginTop: 8, marginHorizontal: 20, borderRadius: radii.card, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, paddingHorizontal: 18 },
  bannerIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  bannerTitle: { fontFamily: fonts.headingBold, fontSize: 26, lineHeight: 29, color: '#fff' },
  bannerSub: { fontFamily: fonts.body, fontSize: 14, color: colors.bannerSub },
  sectionRow: { marginTop: 18, marginBottom: 10, marginHorizontal: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  section: { fontFamily: fonts.heading, fontSize: 20, color: colors.inkDeep },
  count: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.accentLink },
  grid: { marginHorizontal: 20, flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  petTile: { height: 128, borderRadius: radii.cardSm, borderWidth: 2, alignItems: 'center', justifyContent: 'center', gap: 4, padding: 6 },
  lockCircle: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.lockBg, alignItems: 'center', justifyContent: 'center' },
  tileName: { fontFamily: fonts.bodyBold, fontSize: 13, color: colors.inkDeep, textAlign: 'center' },
  tileNote: { fontFamily: fonts.bodyBold, fontSize: 11, textAlign: 'center' },
  themeTile: { height: 92, borderRadius: radii.cardSm, overflow: 'hidden', justifyContent: 'flex-end', padding: 10 },
  themeLock: { position: 'absolute', right: 8, top: 8, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(255,255,255,0.9)', alignItems: 'center', justifyContent: 'center' },
  themeName: { fontFamily: fonts.bodyBold, fontSize: 14 },
  themeCost: { fontFamily: fonts.bodyBold, fontSize: 11 },
  allDone: { fontFamily: fonts.body, fontSize: 14, color: colors.body },
});
