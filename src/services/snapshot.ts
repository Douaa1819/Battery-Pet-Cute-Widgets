import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Battery from 'expo-battery';
import { getMood, moodForLevel, type MoodId } from '../data/moods';
import type { PetId } from '../data/pets';
import { SETTINGS_KEY } from '../state/store';
import type { ThemeId } from '../theme/tokens';

/** Everything a widget needs to draw itself. Plain JSON so Swift & Kotlin-side code can read it. */
export type WidgetSnapshot = {
  level: number;
  charging: boolean;
  mood: MoodId;
  moodText: string; // "Mochi is feeling cozy"
  petId: PetId;
  petName: string;
  themeId: ThemeId;
};

export function buildSnapshot(i: { level: number; charging: boolean; petId: PetId; petName: string; themeId: ThemeId }): WidgetSnapshot {
  const mood = moodForLevel(i.level, i.charging);
  return { ...i, mood, moodText: `${i.petName} is ${getMood(mood).phrase}` };
}

/** Reads battery + saved settings directly — safe to call from a headless widget task. */
export async function readSnapshot(): Promise<WidgetSnapshot> {
  const [lvl, st, raw] = await Promise.all([
    Battery.getBatteryLevelAsync().catch(() => -1),
    Battery.getBatteryStateAsync().catch(() => Battery.BatteryState.UNKNOWN),
    AsyncStorage.getItem(SETTINGS_KEY).catch(() => null),
  ]);
  const s = raw ? JSON.parse(raw) : {};
  return buildSnapshot({
    level: lvl >= 0 ? Math.round(lvl * 100) : 78,
    charging: st === Battery.BatteryState.CHARGING || st === Battery.BatteryState.FULL,
    petId: s.petId ?? 'cat',
    petName: s.petName ?? 'Mochi',
    themeId: s.themeId ?? 'lavender',
  });
}
