import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { BatteryGlyph } from '../../components/BatteryGlyph';
import { RadialGlow } from '../../components/Decor';
import { BoltIcon, PlusIcon } from '../../components/Icons';
import { AutoImage } from '../../components/PetImage';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Screen, ScreenHeader } from '../../components/Screen';
import { getMood, moodForLevel } from '../../data/moods';
import { petById } from '../../data/pets';
import { useBattery } from '../../hooks/useBattery';
import { addWidgetToHomeScreen } from '../../services/pinWidget';
import { useStore } from '../../state/store';
import { colors, fonts, gradients, layout, shadows, themeById, widgetColors, type ThemeColors } from '../../theme/tokens';
import { useThemedStyles } from '../../theme/useTheme';

/** Gallery of the home-screen / lock-screen widgets, previewed with live data. */
export default function Widgets() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const b = useBattery();
  const { petId, petName } = useStore();
  const pet = petById(petId);
  const moodId = moodForLevel(b.level, b.charging);
  const pose = pet.poses(moodId);
  const smallPose = petId === 'cat' ? pet.poses('cozy') : pet.card;
  const mediumPose = petId === 'cat' ? pet.poses('happy') : pet.card;
  const lvl = b.level;
  const R = 29; // lock-screen ring (64px, 6px padding)
  const C = 2 * Math.PI * R;

  return (
    <Screen gradient={theme.gradients.standard}>
      <ScreenHeader title="Widgets" />
      <Text style={styles.sub}>Keep your buddy on your home screen</Text>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: layout.tabBarHeight + Math.max(insets.bottom, 18) + 16 }}>
        <View style={styles.board}>
          <LinearGradient colors={[theme.widgetBg, theme.gradients.widgetBoard.colors[1], theme.gradients.widgetBoard.colors[2]]} start={{ x: 0.1, y: 0 }} end={{ x: 0.9, y: 1 }} style={StyleSheet.absoluteFill} />
          <View style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
            <View style={{ alignItems: 'center', gap: 6 }}>
              <View style={[styles.small, shadows.widgetTile]}>
                <View style={{ position: 'absolute', left: 26, top: 6 }}>
                  <AutoImage source={smallPose} width={petId === 'cat' ? 98 : 60} style={{ maxHeight: 80 }} />
                </View>
                <Text style={styles.smallNum}>{lvl}%</Text>
                <View style={{ position: 'absolute', right: 14, bottom: 16 }}>
                  <BatteryGlyph level={lvl} size="sm" />
                </View>
              </View>
              <Text style={styles.label}>Small</Text>
            </View>

            <View style={{ flex: 1, gap: 14, alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={styles.circle}>
                  <Svg width={64} height={64} style={StyleSheet.absoluteFill}>
                    <Circle cx={32} cy={32} r={R} stroke="rgba(255,255,255,0.3)" strokeWidth={6} fill="none" />
                    <Circle cx={32} cy={32} r={R} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeDasharray={`${(C * lvl) / 100} ${C}`} transform="rotate(-90 32 32)" />
                  </Svg>
                  <View style={styles.circleInner}>
                    <AutoImage source={smallPose} width={petId === 'cat' ? 44 : 30} style={{ maxHeight: 40 }} />
                  </View>
                </View>
                <View style={[styles.circle, { backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' }]}>
                  <BoltIcon size={16} color="#FDE047" />
                  <Text style={styles.circleNum}>{lvl}</Text>
                </View>
              </View>
              <View style={styles.rect}>
                <AutoImage source={pose} width={petId === 'cat' ? 50 : 36} style={{ maxHeight: 40 }} />
                <View style={{ gap: 0 }}>
                  <Text style={styles.rectNum}>{lvl}%</Text>
                  <Text style={styles.rectSub}>
                    {petName} is {getMood(moodId).name === 'Super charged' ? 'charging' : getMood(moodId).id}
                  </Text>
                </View>
              </View>
              <Text style={styles.label}>Lock screen</Text>
            </View>
          </View>

          <View style={{ alignItems: 'center', gap: 6, marginTop: 16 }}>
            <View style={[styles.medium, shadows.widgetTile]}>
              <View style={styles.mediumArt}>
                <RadialGlow width={140} height={150} color={colors.glowSoft} inner={1} mid={0.6} midAt={0.5} edgeAt={1} style={{ position: 'absolute', left: 0, top: 20 }} />
                <AutoImage source={mediumPose} width={petId === 'cat' ? 124 : 80} style={{ maxHeight: 110 }} />
              </View>
              <View style={{ flex: 1, gap: 6, paddingRight: 18 }}>
                <Text style={styles.mTitle}>VoltPuff</Text>
                <Text style={styles.mNum}>{lvl}%</Text>
                <View style={styles.mTrack}>
                  <LinearGradient colors={themeById(theme.id).widgetBar as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: `${lvl}%`, height: '100%', borderRadius: 4 }} />
                </View>
                <Text style={styles.mSub}>
                  {petName} is {getMood(moodId).phrase}
                </Text>
              </View>
            </View>
            <Text style={styles.label}>Medium</Text>
          </View>
        </View>

        <PrimaryButton label="Add widget" icon={<PlusIcon />} style={{ marginTop: 20, marginHorizontal: 24 }} onPress={() => addWidgetToHomeScreen('VoltPuffMedium')} />
      </ScrollView>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  sub: { marginTop: 2, marginBottom: 12, textAlign: 'center', fontFamily: fonts.body, fontSize: 17, color: colors.bodySoft },
  board: { marginHorizontal: 20, borderRadius: 30, padding: 18, overflow: 'hidden' },
  label: { fontFamily: fonts.bodyBold, fontSize: 13, color: '#fff' },
  small: { width: 150, height: 150, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.88)', overflow: 'hidden' },
  smallNum: { position: 'absolute', left: 14, bottom: 10, fontFamily: fonts.headingBold, fontSize: 34, lineHeight: 36, color: colors.ink },
  circle: { width: 64, height: 64, borderRadius: 32, backgroundColor: 'transparent' },
  circleInner: { position: 'absolute', left: 6, top: 6, right: 6, bottom: 6, borderRadius: 26, backgroundColor: colors.ringDark, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  circleNum: { fontFamily: fonts.headingBold, fontSize: 18, lineHeight: 18, color: '#fff' },
  rect: { width: 150, height: 56, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.25)', flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 10 },
  rectNum: { fontFamily: fonts.headingBold, fontSize: 18, lineHeight: 20, color: '#fff' },
  rectSub: { fontFamily: fonts.body, fontSize: 11, color: '#fff' },
  medium: { width: '100%', maxWidth: 314, height: 150, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.88)', flexDirection: 'row', alignItems: 'center', overflow: 'hidden' },
  mediumArt: { width: 140, height: 150, alignItems: 'center', justifyContent: 'center', },
  mTitle: { fontFamily: fonts.bodyBold, fontSize: 13, color: widgetColors.title },
  mNum: { fontFamily: fonts.headingBold, fontSize: 40, lineHeight: 42, color: widgetColors.value },
  mTrack: { height: 8, borderRadius: 4, backgroundColor: widgetColors.track, overflow: 'hidden' },
  mSub: { fontFamily: fonts.body, fontSize: 13, color: widgetColors.sub },
});
