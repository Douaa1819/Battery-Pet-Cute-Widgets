import type { ImageSourcePropType } from 'react-native';
import { images } from './images';
import type { MoodId } from './moods';

export type PetId = 'cat' | 'bunny' | 'chick' | 'fox' | 'panda' | 'pup';

export type PetDef = {
  id: PetId;
  name: string;
  tag: string;
  cardBg: string; // tile colour on the Collection screen
  cost: { sparks: number } | { streak: number } | null; // null = free
  /** image shown in the "Meet your pets" card */
  card: ImageSourcePropType;
  /** full card artwork with sparkles + glow (only the three launch pets have it) */
  cardArt?: ImageSourcePropType;
  /** hero artwork behind the battery ring on Home */
  hero: ImageSourcePropType;
  poses: (mood: MoodId) => ImageSourcePropType;
  /** pose when the phone is low on power (Low battery screen) */
  asleep: ImageSourcePropType;
};

const single = (normal: ImageSourcePropType, dim: ImageSourcePropType) => (m: MoodId) => (m === 'snoozing' ? dim : normal);

export const pets: PetDef[] = [
  {
    id: 'cat',
    name: 'Cloud Cat',
    tag: 'Cute & fluffy',
    cardBg: '#F4EEFF',
    cost: null,
    card: images.cat.card,
    cardArt: images.cards.cat,
    hero: images.heroCat,
    asleep: images.cat.sleeping,
    poses: (m) =>
      ({
        charging: images.cat.winking,
        happy: images.cat.laughing,
        cozy: images.cat.sitting,
        sleepy: images.cat.napping,
        snoozing: images.cat.nappingDim,
      })[m],
  },
  {
    id: 'bunny',
    name: 'Berry Bunny',
    tag: 'Sweet & happy',
    cardBg: '#FFF0F6',
    cost: null,
    card: images.pets.bunny,
    cardArt: images.cards.bunny,
    hero: images.heroEmpty,
    asleep: images.pets.bunnyDim,
    poses: single(images.pets.bunny, images.pets.bunnyDim),
  },
  {
    id: 'chick',
    name: 'Sunny Chick',
    tag: 'Cheerful & bright',
    cardBg: '#FFF8E1',
    cost: null,
    card: images.pets.chick,
    cardArt: images.cards.chick,
    hero: images.heroEmpty,
    asleep: images.pets.chickDim,
    poses: single(images.pets.chick, images.pets.chickDim),
  },
  {
    id: 'fox',
    name: 'Moon Fox',
    tag: 'Calm & clever',
    cardBg: '#FFF1E6',
    cost: { sparks: 500 },
    card: images.pets.fox,
    hero: images.heroEmpty,
    asleep: images.pets.foxDim,
    poses: single(images.pets.fox, images.pets.foxDim),
  },
  {
    id: 'panda',
    name: 'Boba Panda',
    tag: 'Chill & chewy',
    cardBg: '#F1F1F8',
    cost: { streak: 7 },
    card: images.pets.panda,
    hero: images.heroEmpty,
    asleep: images.pets.pandaDim,
    poses: single(images.pets.panda, images.pets.pandaDim),
  },
  {
    id: 'pup',
    name: 'Star Pup',
    tag: 'Loyal & bouncy',
    cardBg: '#FFF6E8',
    cost: { sparks: 800 },
    card: images.pets.pup,
    hero: images.heroEmpty,
    asleep: images.pets.pupDim,
    poses: single(images.pets.pup, images.pets.pupDim),
  },
];

export const petById = (id: PetId): PetDef => pets.find((p) => p.id === id) ?? pets[0];

/** Lower-case "cost" string used on locked tiles. */
export function costLabel(cost: PetDef['cost']): string {
  if (!cost) return 'Free';
  return 'sparks' in cost ? `${cost.sparks} sparks` : `${cost.streak}-day streak`;
}
