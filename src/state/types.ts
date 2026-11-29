import type { PetId } from '../data/pets';
import type { ThemeId } from '../theme/tokens';

export type Toggles = { low: boolean; full: boolean; anim: boolean; sound: boolean; haptic: boolean };

export type PersistedState = {
  onboarded: boolean;
  petId: PetId;
  themeId: ThemeId;
  petName: string;
  toggles: Toggles;
  sparks: number;
  unlockedPets: PetId[];
  unlockedThemes: ThemeId[];
  streak: { count: number; lastDay: string | null };
};

export const WELCOME_SPARKS = 340;

export const defaultState: PersistedState = {
  onboarded: false,
  petId: 'cat',
  themeId: 'lavender',
  petName: 'Mochi',
  toggles: { low: true, full: true, anim: true, sound: false, haptic: true },
  sparks: WELCOME_SPARKS,
  unlockedPets: ['cat', 'bunny', 'chick'],
  unlockedThemes: ['lavender', 'peach', 'mint'],
  streak: { count: 0, lastDay: null },
};
