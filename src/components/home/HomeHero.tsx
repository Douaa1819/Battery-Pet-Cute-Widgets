import { useThemedStyles } from '../../theme/useTheme';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Animated } from 'react-native';
import { BatteryGlyph } from '../BatteryGlyph';
import { BuddyFxBurst, useBuddyHop } from '../BuddyFx';
import { useBuddyFx } from '../../services/buddyFx';
import { AutoImage } from '../PetImage';
import { colors, fonts, type ThemeColors } from '../../theme/tokens';
import { petById, type PetId } from '../../data/pets';
import { themedArt } from '../../data/images';

/** Hero artwork is 848×780; coordinates below are in that space (measured from the design). */
const ART = { w: 848, h: 780 };
const NUMBER = { cx: 438, cy: 497 };
const BATTERY = { cx: 433, cy: 628 };

/**
 * Home hero: the pastel sky + rainbow ring artwork with live battery text on top.
 * Cloud Cat's artwork already includes the pet; other pets are placed over the
 * cat-free version of the same artwork.
 */
export function HomeHero({ level, petId, onPressPet }: { level: number; petId: PetId; onPressPet?: () => void }) {
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const { width } = useWindowDimensions();
  const W = width;
  const H = (W * ART.h) / ART.w;
  const k = W / ART.w;
  const pet = petById(petId);
  const isCat = petId === 'cat';
  const font = 72 * (W / 390);
  const petW = 330 * k;
  const fx = useBuddyFx();
  const hop = useBuddyHop(fx);
  return (
    <View style={{ width: W, height: H }}>
      <Animated.View style={[{ width: W, height: H }, isCat && hop]}>
        <Image source={isCat ? themedArt[theme.id].heroCat : themedArt[theme.id].heroEmpty} style={{ width: W, height: H }} accessibilityLabel="Battery buddy on a rainbow battery ring with stars and clouds" />
      </Animated.View>
      <View style={[styles.numberWrap, { left: NUMBER.cx * k - 130, top: NUMBER.cy * k - font * 0.62, width: 260 }]} pointerEvents="none">
        <Text style={[styles.number, { fontSize: font, lineHeight: font * 1.05 }]}>
          {level}
          <Text style={{ fontSize: font / 2 }}>%</Text>
        </Text>
      </View>
      <View style={{ position: 'absolute', left: BATTERY.cx * k - 30, top: BATTERY.cy * k - 13, width: 60, alignItems: 'center' }} pointerEvents="none">
        <BatteryGlyph level={level} fill={colors.energy} />
      </View>
      {!isCat && (
        <View style={{ position: 'absolute', left: 430 * k - petW / 2, top: 392 * k - petW * 1.05, width: petW, height: petW * 1.05, justifyContent: 'flex-end', alignItems: 'center' }}>
          <Animated.View style={hop}>
            <Pressable onPress={onPressPet} style={{ alignItems: 'center' }}>
              <AutoImage source={pet.card} width={petW * 0.95} style={{ maxHeight: petW * 1.05 }} />
            </Pressable>
          </Animated.View>
        </View>
      )}
      <View style={{ position: 'absolute', left: 215 * k, top: 30 * k, width: 440 * k, height: 340 * k }} pointerEvents="none">
        <BuddyFxBurst event={fx} size={440 * k} />
      </View>
      {isCat && <Pressable onPress={onPressPet} style={{ position: 'absolute', left: 215 * k, top: 30 * k, width: 440 * k, height: 340 * k }} accessibilityLabel="Pet your buddy" />}
    </View>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  numberWrap: { position: 'absolute', alignItems: 'center' },
  number: { fontFamily: fonts.numeral, color: colors.ink, letterSpacing: -1, textAlign: 'center' },
});
