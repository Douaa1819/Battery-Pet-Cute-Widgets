import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CheckIcon, BackIcon, HeartIcon } from '../../components/Icons';
import { AutoImage } from '../../components/PetImage';
import { PrimaryButton } from '../../components/PrimaryButton';
import { Screen } from '../../components/Screen';
import { SoftCloud } from '../../components/Cloud';
import { pets, type PetId } from '../../data/pets';
import { themedArt } from '../../data/images';
import { tapHaptic } from '../../services/feedback';
import { useStore } from '../../state/store';
import { colors, fonts, layout, radii, shadows, type ThemeColors } from '../../theme/tokens';
import { useThemedStyles } from '../../theme/useTheme';

export default function Pets() {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const store = useStore();
  const [picked, setPicked] = useState<PetId>(store.petId);
  const owned = pets.filter((p) => store.unlockedPets.includes(p.id));

  return (
    <Screen gradient={theme.gradients.pets}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: layout.tabBarHeight + Math.max(insets.bottom, 18) + 16 }}>
        <View style={{ height: 64 }}>
          <Pressable accessibilityLabel="Back" onPress={() => router.replace('/')} style={[styles.back, shadows.back]} hitSlop={8}>
            <BackIcon size={18} color={colors.titleAlt} />
          </Pressable>
          <Text style={styles.title}>Meet your pets</Text>
        </View>
        <View style={styles.subRow}>
          <SoftCloud style={{ position: 'absolute', left: -6, top: 19 }} width={46} height={20} />
          <SoftCloud style={{ position: 'absolute', right: -4, top: 15 }} width={50} height={22} />
          <Text style={styles.sub}>Choose your buddy</Text>
          <HeartIcon />
        </View>

        <View style={{ marginTop: 28, marginHorizontal: 16, gap: 18 }}>
          {owned.map((p) => {
            const on = p.id === picked;
            return (
              <Pressable
                key={p.id}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                onPress={() => {
                  if (store.toggles.haptic) tapHaptic();
                  setPicked(p.id);
                }}
                style={[
                  styles.card,
                  on ? shadows.cardSelected : shadows.petIdle,
                  { backgroundColor: on ? colors.petCardSelected : colors.petCardIdle, borderWidth: on ? 2.5 : 2, borderColor: on ? colors.selected : colors.petCardIdleBorder },
                ]}
              >
                <View style={styles.art}>
                  <AutoImage source={p.cardArt && (p.id === 'cat' || p.id === 'bunny' || p.id === 'chick') ? themedArt[theme.id].card[p.id] : p.card} width={p.cardArt ? 170 : 112} style={{ maxHeight: 143 }} />
                </View>
                <Text style={styles.name}>{p.name}</Text>
                <Text style={styles.tag}>{p.tag}</Text>
                <View style={[styles.radio, on ? { backgroundColor: colors.accent } : { borderWidth: 2, borderColor: colors.radioRing }]}>{on && <CheckIcon />}</View>
              </Pressable>
            );
          })}
        </View>

        <PrimaryButton
          label="Use this pet"
          variant="gradient"
          height={56}
          fontSize={20}
          style={{ marginTop: 24, marginHorizontal: 28 }}
          onPress={() => {
            store.setPet(picked);
            router.replace('/');
          }}
        />
      </ScrollView>
    </Screen>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  back: { position: 'absolute', left: 16, top: 8, width: 44, height: 44, borderRadius: 22, backgroundColor: colors.backBtnPale, alignItems: 'center', justifyContent: 'center' },
  title: { position: 'absolute', left: 0, right: 0, top: 4, textAlign: 'center', fontFamily: fonts.heading, fontSize: 28, lineHeight: 36, color: colors.titleAlt },
  subRow: { marginTop: 3, height: 26, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  sub: { fontFamily: fonts.body, fontSize: 18.5, lineHeight: 26, color: colors.ink },
  card: { height: 149, borderRadius: radii.pet, overflow: 'hidden' },
  art: { position: 'absolute', left: 6, top: 3, width: 170, height: 143, alignItems: 'center', justifyContent: 'center' },
  name: { position: 'absolute', left: 193, top: 48 - 2, fontFamily: fonts.heading, fontSize: 22, lineHeight: 28, color: colors.ink },
  tag: { position: 'absolute', left: 193, top: 80 - 2, fontFamily: fonts.body, fontSize: 15.5, lineHeight: 20, color: colors.tagInk },
  radio: { position: 'absolute', right: 13, top: 59 - 2, width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
});
