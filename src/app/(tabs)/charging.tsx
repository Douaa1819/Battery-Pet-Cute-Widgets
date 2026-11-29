import { useThemedStyles } from '../../theme/useTheme';
import React from 'react';
import { Animated, Easing, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Defs, LinearGradient as SvgGradient, Rect, Stop } from 'react-native-svg';
import { Bob, ConicDisc, RadialGlow, RisingDot, Zap } from '../../components/Decor';
import { BigBolt, BoltIcon } from '../../components/Icons';
import { BuddyFxBurst, useBuddyHop } from '../../components/BuddyFx';
import { AutoImage } from '../../components/PetImage';
import { useBuddyFx } from '../../services/buddyFx';
import { Screen, ScreenHeader } from '../../components/Screen';
import { petById } from '../../data/pets';
import { formatMinutes, useBattery } from '../../hooks/useBattery';
import { useLoop } from '../../hooks/useLoop';
import { useStore } from '../../state/store';
import { colors, fonts, gradients, radii, shadows, type ThemeColors } from '../../theme/tokens';

export default function Charging() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const b = useBattery();
  const { petId, petName, toggles } = useStore();
  const { width } = useWindowDimensions();
  const s = Math.min(width, 430) / 390;
  const pet = petById(petId);
  const animate = toggles.anim;

  const spin = useLoop(4000, { enabled: animate });
  const glow = useLoop(1600, { pingpong: true, easing: Easing.inOut(Easing.sin), enabled: animate });
  const fill = useLoop(2200, { easing: Easing.inOut(Easing.quad), native: false, enabled: animate });

  const fx = useBuddyFx();
  const hop = useBuddyHop(fx);
  const label = b.full ? 'Fully charged' : b.charging ? 'Charging' : 'Charging preview';

  return (
    <Screen gradient={theme.gradients.charging}>
      <ScreenHeader title="Charging" />
      <View style={{ alignItems: 'center' }}>
        <View style={styles.pill}>
          <BoltIcon size={16} color={colors.goldDeep} />
          <Text style={styles.pillText}>{label}</Text>
        </View>
      </View>

      <View style={{ height: 400 * s, width: 390 * s, alignSelf: 'center' }}>
        {animate && (
          <>
            <RisingDot left={70 * s} top={330 * s} size={10} color={colors.goldSoft} />
            <RisingDot left={120 * s} top={350 * s} size={7} color="#fff" delay={700} />
            <RisingDot left={280 * s} top={340 * s} size={9} color={colors.goldSoft} delay={1300} />
            <RisingDot left={315 * s} top={360 * s} size={6} color="#fff" delay={2000} />
            <RisingDot left={190 * s} top={370 * s} size={8} color={colors.energyLight} delay={1700} />
          </>
        )}

        {/* glow behind the ring */}
        <Animated.View
          style={{
            position: 'absolute', left: 75 * s - 40 * s, top: 140 * s - 40 * s, opacity: glow.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }),
            transform: [{ scale: glow.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] }) }],
          }}
        >
          <RadialGlow width={320 * s} height={320 * s} color="#FCD34D" inner={0.85} mid={0.5} midAt={0.6} edgeAt={0.82} />
        </Animated.View>
        <View style={{ position: 'absolute', left: 67 * s, top: 132 * s, width: 256 * s, height: 256 * s, borderRadius: 128 * s, backgroundColor: 'rgba(255,255,255,0.45)' }} />

        {/* spinning conic ring */}
        <Animated.View style={{ position: 'absolute', left: 75 * s, top: 140 * s, transform: [{ rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }}>
          <ConicDisc size={240 * s} />
        </Animated.View>

        {/* white disc with live level + animated fill */}
        <View style={[styles.disc, { left: 97 * s, top: 162 * s, width: 196 * s, height: 196 * s, borderRadius: 98 * s, paddingTop: 24 * s }]}>
          <Text style={[styles.number, { fontSize: 68 * s }]}>
            {b.level}
            <Text style={{ fontSize: 34 * s }}>%</Text>
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={styles.battery}>
              <Animated.View style={{ height: '100%', borderRadius: 3, overflow: 'hidden', width: fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }}>
                <Svg width="100%" height="100%" preserveAspectRatio="none">
                  <Defs>
                    <SvgGradient id="bf" x1="0" y1="0" x2="1" y2="0">
                      <Stop offset="0" stopColor="#8CF0B4" />
                      <Stop offset="1" stopColor="#2FD070" />
                    </SvgGradient>
                  </Defs>
                  <Rect x="0" y="0" width="100%" height="100%" fill="url(#bf)" />
                </Svg>
              </Animated.View>
            </View>
            <View style={styles.cap} />
          </View>
        </View>

        <Bob style={{ position: 'absolute', left: 70 * s, top: 26 * s }} enabled={animate}>
          <Animated.View style={hop}>
            <AutoImage source={pet.poses('charging')} width={petId === 'cat' ? 250 * s : 170 * s} style={petId === 'cat' ? undefined : { marginLeft: 40 * s, marginTop: 40 * s }} />
          </Animated.View>
        </Bob>
        <View style={{ position: 'absolute', left: 40 * s, top: 0, width: 310 * s, height: 300 * s }} pointerEvents="none">
          <BuddyFxBurst event={fx} size={320 * s} />
        </View>
        <Zap style={{ left: 292 * s, top: 92 * s }}>
          <BigBolt width={56 * s} height={96 * s} />
        </Zap>
        <Zap style={{ left: 40 * s, top: 120 * s }} delay={500}>
          <BigBolt width={34 * s} height={58 * s} fill={colors.goldSoft} />
        </Zap>
      </View>

      <Text style={styles.h}>{petName} is powering up!</Text>
      <Text style={styles.p}>Yum yum, electricity snacks</Text>

      <View style={styles.stats}>
        <View style={[styles.stat, shadows.card]}>
          <Text style={styles.statLabel}>Full in</Text>
          <Text style={styles.statValue}>{b.full || b.level >= 100 ? 'Done!' : b.minutesToFull !== null ? formatMinutes(b.minutesToFull) : formatMinutes(Math.round((100 - b.level) / 0.52))}</Text>
        </View>
        <View style={[styles.stat, shadows.card]}>
          <Text style={styles.statLabel}>Since plugged in</Text>
          <Text style={[styles.statValue, { color: colors.energyDeep }]}>+{b.gained}%</Text>
        </View>
      </View>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  pill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 7, paddingHorizontal: 14, borderRadius: radii.pill, backgroundColor: colors.pillCharging },
  pillText: { fontFamily: fonts.bodyBold, fontSize: 14, color: colors.pillChargingInk },
  disc: { position: 'absolute', backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', gap: 10 },
  number: { fontFamily: fonts.headingBold, color: colors.ink, letterSpacing: -2 },
  battery: { width: 50, height: 26, borderWidth: 3.5, borderColor: colors.ink, borderRadius: 7, padding: 3 },
  cap: { width: 4, height: 10, borderTopRightRadius: 3, borderBottomRightRadius: 3, backgroundColor: colors.ink },
  h: { textAlign: 'center', fontFamily: fonts.heading, fontSize: 24, color: colors.inkDeep },
  p: { marginTop: 4, textAlign: 'center', fontFamily: fonts.body, fontSize: 15, color: colors.body },
  stats: { marginTop: 18, marginHorizontal: 20, flexDirection: 'row', gap: 12 },
  stat: { flex: 1, borderRadius: radii.cardSm, backgroundColor: colors.cardSoft, paddingVertical: 14, paddingHorizontal: 16 },
  statLabel: { fontFamily: fonts.body, fontSize: 13, color: colors.body },
  statValue: { fontFamily: fonts.headingBold, fontSize: 26, color: colors.inkDeep },
});
