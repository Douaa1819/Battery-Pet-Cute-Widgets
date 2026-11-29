import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card } from '../components/Card';
import { Toggle } from '../components/Toggle';
import { ChevronRight } from '../components/Icons';
import { AutoImage } from '../components/PetImage';
import { Screen, ScreenHeader } from '../components/Screen';
import { petById } from '../data/pets';
import { tapHaptic } from '../services/feedback';
import { useStore } from '../state/store';
import type { Toggles } from '../state/types';
import { colors, fonts, radii, toggleTints, type ThemeColors } from '../theme/tokens';
import { useThemedStyles } from '../theme/useTheme';

const ROWS: { id: keyof Toggles; label: string; sub: string; glyph: string }[] = [
  { id: 'low', label: 'Low battery alert', sub: 'When battery hits 20%', glyph: '!' },
  { id: 'full', label: 'Fully charged', sub: 'Mochi says when it’s 100%', glyph: '✓' },
  { id: 'anim', label: 'Charging animation', sub: 'Sparkles when you plug in', glyph: '⚡' },
  { id: 'sound', label: 'Cute sounds', sub: 'Tiny purrs and chirps', glyph: '♪' },
  { id: 'haptic', label: 'Haptics', sub: 'Gentle taps on tap', glyph: '≈' },
];

export default function Settings() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useStore();
  const pet = petById(store.petId);

  return (
    <Screen gradient={theme.gradients.standard}>
      <ScreenHeader title="Settings" />
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 16) + 24 }}>
        <Card style={styles.profile}>
          <View style={styles.avatar}>
            <AutoImage source={store.petId === 'cat' ? pet.poses('cozy') : pet.card} width={store.petId === 'cat' ? 60 : 44} style={{ maxHeight: 60 }} />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={styles.nameLabel}>Buddy’s name</Text>
            <TextInput
              value={store.petName}
              onChangeText={store.setPetName}
              onBlur={() => !store.petName.trim() && store.setPetName('Mochi')}
              maxLength={16}
              returnKeyType="done"
              accessibilityLabel="Buddy’s name"
              placeholderTextColor={colors.muted}
              style={styles.input}
            />
          </View>
        </Card>

        <Text style={styles.section}>Alerts &amp; animations</Text>
        <Card style={styles.group}>
          {ROWS.map((r, i) => {
            const tint = theme.toggles[r.id];
            const on = store.toggles[r.id];
            return (
              <View key={r.id} style={[styles.row, i < ROWS.length - 1 && styles.divider]}>
                <View style={[styles.glyph, { backgroundColor: tint.tint }]}>
                  <Text style={[styles.glyphText, { color: tint.ink }]}>{r.glyph}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowLabel}>{r.label}</Text>
                  <Text style={styles.rowSub}>{r.id === 'full' ? `${store.petName} says when it’s 100%` : r.sub}</Text>
                </View>
                <Toggle
                  label={r.label}
                  value={on}
                  onColor={theme.primary}
                  onValueChange={() => {
                    if (store.toggles.haptic || r.id === 'haptic') tapHaptic();
                    store.toggle(r.id);
                  }}
                />
              </View>
            );
          })}
        </Card>

        <Text style={styles.section}>More</Text>
        <Card style={styles.group}>
          <Pressable onPress={() => router.push('/widgets')} style={[styles.link, styles.divider]}>
            <Text style={styles.rowLabel}>Widgets</Text>
            <ChevronRight />
          </Pressable>
          <Pressable onPress={() => router.push('/collection')} style={styles.link}>
            <Text style={styles.rowLabel}>Unlocks &amp; rewards</Text>
            <ChevronRight />
          </Pressable>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  profile: { marginTop: 10, marginHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingHorizontal: 16, backgroundColor: colors.card },
  avatar: { width: 64, height: 64, borderRadius: 20, backgroundColor: colors.avatarBg, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  nameLabel: { fontFamily: fonts.body, fontSize: 13, color: colors.body },
  input: { fontFamily: fonts.heading, fontSize: 20, color: colors.inkDeep, borderWidth: 2, borderColor: colors.inputBorder, borderRadius: radii.input, paddingVertical: 6, paddingHorizontal: 10, backgroundColor: colors.inputBg },
  section: { marginTop: 18, marginBottom: 8, marginHorizontal: 28, fontFamily: fonts.bodyBold, fontSize: 13, letterSpacing: 0.6, textTransform: 'uppercase', color: colors.mutedHeading },
  group: { marginHorizontal: 20, paddingVertical: 4, backgroundColor: colors.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 16 },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.divider },
  glyph: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  glyphText: { fontFamily: fonts.headingBold, fontSize: 16 },
  rowLabel: { fontFamily: fonts.bodyBold, fontSize: 16, color: colors.inkDeep },
  rowSub: { fontFamily: fonts.body, fontSize: 13, color: colors.body },
  link: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, paddingHorizontal: 18 },
});
