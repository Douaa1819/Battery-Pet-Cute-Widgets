import { useThemedStyles } from '../../theme/useTheme';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { BatteryGlyph } from '../BatteryGlyph';
import { Breathe, FloatingZ, RadialGlow } from '../Decor';
import { BoltIcon, ChevronRight, GearIcon, LowBatteryIcon, MoonIcon } from '../Icons';
import { AutoImage } from '../PetImage';
import { images } from '../../data/images';
import { petById, type PetId } from '../../data/pets';
import { formatMinutes } from '../../hooks/useBattery';
import { colors, fonts, radii, shadows, type ThemeColors } from '../../theme/tokens';

/** Home variant shown when the battery is in the 0–19% "snoozing" range. */
export function LowBatteryView({ level, petId, petName, minutesLeft }: { level: number; petId: PetId; petName: string; minutesLeft: number | null }) {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const router = useRouter();
  const { width } = useWindowDimensions();
  const s = Math.min(width, 430) / 390;
  const pet = petById(petId);
  const R = 109 * s; // ring centre-line radius (outer 120, inner 98)
  const C = 2 * Math.PI * R;
  const size = 240 * s;
  return (
    <View>
      <View style={styles.top}>
        <View style={styles.logoRow}>
          <Image source={images.logoBolt} style={{ width: 44, height: 51 }} />
          <Text style={styles.logo}>VoltPuff</Text>
        </View>
        <Pressable accessibilityLabel="Settings" onPress={() => router.push('/settings')} style={styles.gear} hitSlop={8}>
          <GearIcon color={colors.accentLink} />
        </Pressable>
      </View>
      <Text style={styles.title}>Shh… buddy is sleepy</Text>

      <View style={{ height: 372 * s, width: 390 * s, alignSelf: 'center' }}>
        <RadialGlow width={330 * s} height={90 * s} color="#FFF0F0" inner={0.85} mid={0.8} midAt={0.5} edgeAt={1} style={{ position: 'absolute', left: 30 * s, top: 290 * s }} />
        <View style={{ position: 'absolute', left: 50 * s, top: 40 * s }}>
          <MoonIcon size={26 * s} />
        </View>
        {/* ring: white 8px halo, rose arc for the level, lavender track */}
        <RadialGlow width={330 * s} height={330 * s} color="#FB7185" inner={0.0} mid={0.2} midAt={0.78} edgeAt={1} style={{ position: 'absolute', left: 30 * s, top: 83 * s }} />
        <View style={{ position: 'absolute', left: 67 * s, top: 120 * s, width: 256 * s, height: 256 * s, borderRadius: 128 * s, backgroundColor: 'rgba(255,255,255,0.45)' }} />
        <Svg width={size} height={size} style={{ position: 'absolute', left: 75 * s, top: 128 * s }}>
          <Circle cx={size / 2} cy={size / 2} r={R} stroke={colors.trackLow} strokeWidth={22 * s} fill="none" />
          <Circle cx={size / 2} cy={size / 2} r={R} stroke={colors.rose} strokeWidth={22 * s} fill="none" strokeDasharray={`${(C * Math.max(level, 1)) / 100} ${C}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
        </Svg>
        <View style={[styles.disc, { left: 97 * s, top: 150 * s, width: 196 * s, height: 196 * s, borderRadius: 98 * s, paddingTop: 34 * s }]}>
          <Text style={[styles.number, { fontSize: 68 * s }]}>
            {level}
            <Text style={{ fontSize: 34 * s }}>%</Text>
          </Text>
          <BatteryGlyph level={level} fill={colors.roseDeep} />
        </View>
        <Breathe style={{ position: 'absolute', left: (petId === 'cat' ? 70 : 115) * s, top: (petId === 'cat' ? 52 : 40) * s }}>
          <AutoImage source={pet.asleep} width={(petId === 'cat' ? 250 : 160) * s} />
        </Breathe>
        <FloatingZ style={{ left: 290 * s, top: 70 * s }}>
          <Text style={[styles.z, { fontSize: 26 }]}>Z</Text>
        </FloatingZ>
        <FloatingZ style={{ left: 270 * s, top: 90 * s }} delay={1200}>
          <Text style={[styles.z, { fontSize: 18, color: colors.violet }]}>z</Text>
        </FloatingZ>
      </View>

      <View style={{ alignItems: 'center', gap: 10 }}>
        <View style={styles.pill}>
          <LowBatteryIcon />
          <Text style={styles.pillText}>Low battery</Text>
        </View>
        <Text style={styles.sub}>{petName} is getting sleepy…</Text>
      </View>

      <Pressable onPress={() => router.push('/charging')} style={[styles.card, shadows.card]}>
        <View style={styles.cardIcon}>
          <BoltIcon size={26} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={styles.cardTitle}>Plug me in soon!</Text>
          <Text style={styles.cardSub}>About {formatMinutes(minutesLeft ?? Math.round(level * 4.67))} left at this pace</Text>
        </View>
        <ChevronRight size={18} />
      </Pressable>
    </View>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  top: { paddingTop: 6, paddingHorizontal: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logo: { fontFamily: fonts.headingBold, fontSize: 36, color: colors.logo },
  gear: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  title: { textAlign: 'center', fontFamily: fonts.heading, fontSize: 25, color: colors.logo, marginTop: 10 },
  disc: { position: 'absolute', backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center', gap: 10 },
  number: { fontFamily: fonts.headingBold, color: colors.ink, letterSpacing: -2 },
  z: { fontFamily: fonts.headingBold, color: colors.zInk },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 9, paddingHorizontal: 18, borderRadius: radii.pill, backgroundColor: colors.pillLow },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.pillLowInk },
  sub: { fontFamily: fonts.body, fontSize: 19, color: colors.inkDeep },
  card: { marginTop: 18, marginHorizontal: 20, borderRadius: radii.card, backgroundColor: 'rgba(255,255,255,0.94)', flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 16, paddingHorizontal: 18 },
  cardIcon: { width: 48, height: 48, borderRadius: 16, backgroundColor: colors.pillCharging, alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontFamily: fonts.bodyBold, fontSize: 17, color: colors.inkDeep },
  cardSub: { fontFamily: fonts.body, fontSize: 14, color: colors.body },
});
