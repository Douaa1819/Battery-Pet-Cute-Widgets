import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, ScreenHeader } from '../../components/Screen';
import { AutoImage } from '../../components/PetImage';
import { moods, moodForLevel } from '../../data/moods';
import { petById } from '../../data/pets';
import { useBattery } from '../../hooks/useBattery';
import { useStore } from '../../state/store';
import { colors, fonts, layout, radii, shadows, type ThemeColors } from '../../theme/tokens';
import { useThemedStyles } from '../../theme/useTheme';

export default function Moods() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const b = useBattery();
  const { petId, petName } = useStore();
  const pet = petById(petId);
  const current = moodForLevel(b.level, b.charging);

  return (
    <Screen gradient={theme.gradients.standard}>
      <ScreenHeader title={`${petName}’s moods`} />
      <Text style={styles.sub}>Your buddy changes with your battery</Text>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 10, paddingBottom: layout.tabBarHeight + Math.max(insets.bottom, 18) + 16 }}>
        {moods.map((m) => {
          const now = m.id === current;
          return (
            <View key={m.id} style={[styles.row, shadows.card, { borderColor: now ? colors.violet : 'transparent', borderWidth: now ? 2.5 : 2 }]}>
              <View style={[styles.tint, { backgroundColor: theme.moods[m.id].tint }]}>
                <AutoImage source={pet.poses(m.id)} width={petId === 'cat' ? 84 : 60} style={{ maxHeight: 76 }} />
              </View>
              <View style={{ flex: 1, gap: 3 }}>
                <View style={styles.nameRow}>
                  <Text style={styles.name}>{m.name}</Text>
                  <Text style={[styles.range, { color: theme.moods[m.id].rangeInk, backgroundColor: theme.moods[m.id].rangeBg }]}>{m.range}</Text>
                </View>
                <Text style={styles.desc}>{now ? `${m.desc}. Right now!` : m.desc}</Text>
                <View style={styles.track}>
                  <LinearGradient colors={theme.moods[m.id].bar as any} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width: `${m.bar}%`, height: '100%', borderRadius: 4 }} />
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  sub: { marginTop: 2, marginBottom: 14, textAlign: 'center', fontFamily: fonts.body, fontSize: 17, color: colors.bodySoft },
  row: { height: 104, borderRadius: radii.cardSm + 2, backgroundColor: colors.cardSoft, flexDirection: 'row', alignItems: 'center', gap: 12, paddingLeft: 10, paddingRight: 16 },
  tint: { width: 96, height: 86, borderRadius: 18, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { fontFamily: fonts.heading, fontSize: 20, color: colors.inkDeep },
  range: { fontFamily: fonts.bodyBold, fontSize: 13, paddingVertical: 3, paddingHorizontal: 9, borderRadius: 999, overflow: 'hidden' },
  desc: { fontFamily: fonts.body, fontSize: 14, color: colors.body },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.track, marginTop: 4, overflow: 'hidden' },
});
