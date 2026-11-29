import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { HomeHero } from '../../components/home/HomeHero';
import { LowBatteryView } from '../../components/home/LowBatteryView';
import { BarsIcon, BoltIcon, BoltOffIcon, GearIcon, HeartIcon, PawIcon } from '../../components/Icons';
import { AutoImage } from '../../components/PetImage';
import { Screen } from '../../components/Screen';
import { StatusBarBattery, StatusBarPreview } from '../../components/StatusBarBattery';
import { batteryStates, type BatteryStateId } from '../../data/batteryState';
import { images } from '../../data/images';
import { getMood, moodForLevel } from '../../data/moods';
import { petById } from '../../data/pets';
import { useBattery } from '../../hooks/useBattery';
import { playSound, tapHaptic } from '../../services/feedback';
import { useStore } from '../../state/store';
import { colors, fonts, gradients, layout, radii, shadows, type ThemeColors } from '../../theme/tokens';
import { useThemedStyles } from '../../theme/useTheme';

export default function Home() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const b = useBattery();
  const store = useStore();
  const pet = petById(store.petId);
  const moodId = moodForLevel(b.level, b.charging);
  const mood = getMood(moodId);
  const sleeping = !b.charging && moodId === 'snoozing';

  const petIt = () => {
    if (store.toggles.haptic) tapHaptic();
    if (store.toggles.sound) playSound(store.petId === 'cat' ? 'purr' : 'chirp');
  };

  return (
    <Screen gradient={sleeping ? theme.gradients.low : theme.gradients.standard}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: layout.tabBarHeight + Math.max(insets.bottom, 18) + 16 }}>
        {sleeping ? (
          <LowBatteryView level={b.level} petId={store.petId} petName={store.petName} minutesLeft={b.minutesLeft} />
        ) : (
          <>
            <View style={styles.top}>
              <View style={styles.logoRow}>
                <Image source={images.logoBolt} style={{ width: 46, height: 53 }} />
                <Text style={styles.logo}>VoltPuff</Text>
              </View>
              <Pressable accessibilityLabel="Settings" onPress={() => router.push('/settings')} style={styles.gear} hitSlop={8}>
                <GearIcon color={colors.gear} />
              </Pressable>
            </View>
            <View style={styles.titleRow}>
              <Text style={styles.title}>Your battery buddy</Text>
              <HeartIcon width={20} height={18} />
            </View>

            <HomeHero level={b.level} petId={store.petId} onPressPet={petIt} />

            <Pressable onPress={() => router.push('/charging')} style={styles.pill}>
              {b.charging ? <BoltIcon size={20} color={colors.goldDeep} /> : <BoltOffIcon size={20} />}
              <Text style={styles.pillText}>{b.charging ? 'Charging' : 'Not charging'}</Text>
            </Pressable>

            <Pressable onPress={() => router.push('/moods')} style={styles.moodRow}>
              <Text style={styles.moodText}>
                {store.petName} is {mood.phrase}
              </Text>
              <PawIcon size={24} color={colors.accent} />
            </Pressable>

            <Pressable onPress={() => router.push('/widgets')} style={[styles.card, shadows.card]}>
              <View style={{ position: 'absolute', left: 19, top: 26 }}>
                <BarsIcon />
              </View>
              <Text style={styles.cardTitle}>Today’s battery</Text>
              <Text style={styles.cardValue}>{b.level}%</Text>
              <AutoImage source={store.petId === 'cat' ? images.cat.napping : pet.card} width={store.petId === 'cat' ? 147 : 80} style={{ position: 'absolute', left: store.petId === 'cat' ? 213 : 250, top: store.petId === 'cat' ? 12 : 14 }} />
            </Pressable>

            <View style={[styles.card, styles.indCard, shadows.card]}>
              <Text style={styles.cardTitle2}>Battery indicator</Text>
              <Text style={styles.cardSub}>Preview: your buddy beside a live battery, styled like a status bar.</Text>
              <StatusBarPreview level={b.level} charging={b.charging} full={b.full} animate={store.toggles.anim} />
              <View style={styles.states}>
                {(['charging', 'full', 'normal', 'low', 'critical'] as BatteryStateId[]).map((s) => (
                  <View key={s} style={styles.stateCell}>
                    <StatusBarBattery level={s === 'full' ? 100 : s === 'charging' ? 62 : s === 'normal' ? 74 : s === 'low' ? 18 : 6} charging={s === 'charging' || s === 'full'} state={s} scale={0.72} animate={false} showPercent={false} />
                    <Text style={styles.stateLabel}>{batteryStates[s].label}</Text>
                  </View>
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  top: { marginTop: 4, height: 46, paddingLeft: 20, paddingRight: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  logo: { fontFamily: fonts.headingBold, fontSize: 39, color: colors.titleAlt, letterSpacing: -0.3 },
  gear: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  titleRow: { marginTop: 30, height: 30, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7 },
  title: { fontFamily: fonts.heading, fontSize: 26, lineHeight: 30, color: colors.titleAlt },
  pill: { alignSelf: 'center', marginTop: 7, width: 170, height: 44, borderRadius: 22, backgroundColor: colors.white, borderWidth: 5, borderColor: '#F7DDEF', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 16.5, color: colors.ink },
  moodRow: { marginTop: 9, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 28 },
  moodText: { fontFamily: fonts.body, fontSize: 19.5, lineHeight: 28, color: colors.ink },
  card: { marginTop: 19, marginHorizontal: 16, height: 105, borderRadius: radii.card - 2, backgroundColor: colors.cardSolid, overflow: 'hidden' },
  cardTitle: { position: 'absolute', left: 62, top: 22, fontFamily: fonts.body, fontSize: 18, color: colors.ink },
  indCard: { height: undefined, paddingHorizontal: 16, paddingVertical: 16 },
  cardTitle2: { fontFamily: fonts.heading, fontSize: 19, color: colors.ink },
  cardSub: { marginTop: 3, marginBottom: 12, fontFamily: fonts.body, fontSize: 13.5, lineHeight: 19, color: colors.body },
  states: { marginTop: 14, flexDirection: 'row', flexWrap: 'wrap', rowGap: 12 },
  stateCell: { width: '33.33%', alignItems: 'center', gap: 5 },
  stateLabel: { fontFamily: fonts.bodyBold, fontSize: 11.5, color: colors.body },
  cardValue: { position: 'absolute', left: 62, top: 46, fontFamily: fonts.heading, fontSize: 38, lineHeight: 44, color: colors.inkDeep },
});
