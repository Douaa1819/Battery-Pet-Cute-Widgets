/**
 * VoltPuff design tokens — the single source of truth for colours, type,
 * spacing, radii, shadows, gradients and the unlockable colour themes.
 * Every value below was taken from the design files.
 */
import type { ViewStyle } from 'react-native';
import { retintDeep } from './retint';

/* ───────────── Fonts (loaded in app/_layout.tsx) ───────────── */
export const fonts = {
  heading: 'Fredoka_600SemiBold', // Fredoka 600 – titles
  headingBold: 'Fredoka_700Bold', // Fredoka 700 – logo, big numbers
  body: 'Nunito_700Bold', // Nunito 700 – body copy
  bodyBold: 'Nunito_800ExtraBold', // Nunito 800 – buttons, labels
  numeral: 'Nunito_900Black', // Nunito 900 – the big percentage on Home (matches the artwork)
} as const;

/* ───────────── Colours ───────────── */
export const colors = {
  white: '#FFFFFF',
  ink: '#1E1240', // headings on cards, battery strokes
  inkDeep: '#2A1660', // default text
  title: '#3A1C82', // screen titles
  titleAlt: '#3B1A7E', // home / themes titles
  logo: '#3A1C82',
  body: '#4B3A78', // secondary text
  bodySoft: '#3A2A68',
  muted: '#6B6480', // inactive tab
  mutedHeading: '#5B4A86',
  statusInk: '#111018',

  primary: '#7C4DEB', // solid CTA / toggle on
  primaryTop: '#8E5CE8', // CTA gradient (top)
  primaryBottom: '#7D49DF', // CTA gradient (bottom)
  accent: '#7C4BE4', // active tab / paw
  accentLink: '#5B2BC9',
  accentChevron: '#6D3FD9',
  selected: '#8A5CE6', // selected card border
  violet: '#8B5CF6',

  tabBar: '#FCF5FD',
  cardSolid: '#FEFBFE',
  card: 'rgba(255,255,255,0.94)',
  cardSoft: 'rgba(255,255,255,0.92)',
  backBtn: '#FFFFFF',
  backBtnPale: '#FBF6FE',
  divider: '#F0EAFB',
  track: '#EDE6FB',
  toggleOff: '#D9D2E8',
  inputBg: '#FBF8FF',
  inputBorder: '#E3D8FA',
  radioRing: '#CDC6D6',
  dotInactive: '#CDBDF5',

  petCardSelected: '#F9EFFE',
  petCardIdle: '#FEF6F7',
  petCardIdleBorder: '#F8EDF3',

  gold: '#FCD34D',
  goldDeep: '#F59E0B',
  goldSoft: '#FDE68A',
  mint: '#5EEAD4',
  /* crisp energy greens — battery fills, charging glow (no teal/gold mixing) */
  energy: '#2FD070',
  energyDeep: '#12A150',
  energyLight: '#8CF0B4',
  energyMint: '#D4FBE3',
  amber: '#FFB020',
  critical: '#FF4D6A',
  mintSoft: '#A7F3D0',
  pink: '#F57FB0',
  rose: '#FB7185',
  roseDeep: '#E11D48',
  teal: '#0F766E',

  pillCharging: '#FFF4CC',
  pillChargingInk: '#7A4A00',
  pillLow: '#FFE4E9',
  pillLowInk: '#9F1239',
  pillNotCharging: '#F5E1F1',

  device: '#FEF6F0', // page behind phone frame (tablet fallback)
  lock: '#6B5A96',
  gear: '#4A1FA8',
  barLight: '#9D79F0',
  barMid: '#8A62EC',
  tagInk: '#2E2250',
  avatarBg: '#EFE6FF',
  trackLow: '#E7DDF7',
  glowSoft: '#EDE4FF',
  ringDark: '#5A3BC4',
  zInk: '#6D3FD9',
  previewBg: '#B79CF3',
  bannerSub: '#EDE4FF',
  lockBg: '#E9E1F8',
} as const;

/* ───────────── Gradients ───────────── */
export type GradientStops = { colors: readonly [string, string, ...string[]]; locations: readonly [number, number, ...number[]] };

export const gradients = {
  welcome: {
    colors: ['#D9C8FF', '#E8DDFF', '#F6EFFF', '#FFF6FB'],
    locations: [0, 0.4, 0.75, 1],
  },
  standard: {
    colors: ['#D1C3FC', '#DCCAFD', '#EEDAFA', '#F2DFFB', '#F4E4FB'],
    locations: [0, 0.2, 0.62, 0.8, 1],
  },
  pets: {
    colors: ['#E4D2FC', '#F3E1FB', '#FAEAF9', '#FDEFF6', '#FDF0F5', '#F6E9FA'],
    locations: [0, 0.14, 0.24, 0.45, 0.8, 1],
  },
  themes: {
    colors: ['#D8C9FC', '#E8D5FC', '#F1E2FB', '#FDEFF7', '#FEF1F6', '#F8EAFA'],
    locations: [0, 0.1, 0.2, 0.42, 0.75, 1],
  },
  charging: {
    colors: ['#C9B2FF', '#DCCBFF', '#F0E7FF', '#FFF6EA'],
    locations: [0, 0.35, 0.7, 1],
  },
  low: {
    colors: ['#CFC3EE', '#E2D8F6', '#F4ECF8', '#FFEFEA'],
    locations: [0, 0.4, 0.72, 1],
  },
  cta: { colors: ['#8E5CE8', '#7D49DF'], locations: [0, 1] },
  widgetBoard: { colors: ['#6A47E6', '#9B7BF5', '#F2B8DA'], locations: [0, 0.5, 1] },
  bar: { colors: ['#8B5CF6', '#4ADE80'], locations: [0, 1] },
  batteryFill: { colors: ['#8CF0B4', '#2FD070'], locations: [0, 1] },
  goldBar: { colors: ['#FCD34D', '#F59E0B'], locations: [0, 1] },
  ringConic: ['#FCD34D', '#FDE68A', '#B6F5CF', '#4ADE80', '#A78BFA', '#F0ABFC', '#FCD34D'],
} as const;

/* ───────────── Layout / spacing / radii ───────────── */
export const layout = {
  designWidth: 390, // the artboard every pixel value was measured on
  gutter: 20,
  tabBarHeight: 88,
  headerHeight: 64,
  backButton: 46,
} as const;

export const radii = {
  card: 24,
  cardSm: 20,
  cardLg: 30,
  pet: 22,
  button: 30,
  pill: 999,
  tabBar: 26,
  tile: 16,
  input: 12,
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24 } as const;

/* ───────────── Shadows ───────────── */
export const shadows = {
  card: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cardSelected: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.16,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  petIdle: {
    shadowColor: '#AA78B4',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  button: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.3,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  cta: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.38,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  buttonStrong: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.35,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  back: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  tabBar: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: -6 },
    elevation: 12,
  },
  banner: {
    shadowColor: '#7C4DEB',
    shadowOpacity: 0.3,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  themePreview: {
    shadowColor: '#5B2BC9',
    shadowOpacity: 0.18,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  // no `elevation`: Android draws elevation shadows through translucent fills, which shows as a box
  widgetTile: {
    shadowColor: '#280A6E',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
  },
} satisfies Record<string, ViewStyle>;

/* ───────────── Mood palette (battery level → mood) ───────────── */
export const moodPalette = {
  charging: { bar: ['#FCD34D', '#F59E0B'], tint: '#EFE6FF', rangeInk: '#8A5300', rangeBg: '#FFF1C7' },
  happy: { bar: ['#2FD070', '#2FD070'], tint: '#E6FBEF', rangeInk: '#5B2BC9', rangeBg: '#EFE8FF' },
  cozy: { bar: ['#8B5CF6', '#8B5CF6'], tint: '#F1EBFF', rangeInk: '#5B2BC9', rangeBg: '#EFE8FF' },
  sleepy: { bar: ['#FBBF24', '#FBBF24'], tint: '#FFF6E5', rangeInk: '#8A5300', rangeBg: '#FFF1C7' },
  snoozing: { bar: ['#FB7185', '#FB7185'], tint: '#FFECEF', rangeInk: '#A3123A', rangeBg: '#FFE1E7' },
} as const;

/* ───────────── Settings toggle glyph tints ───────────── */
export const toggleTints = {
  low: { tint: '#FFE4E9', ink: '#9F1239' },
  full: { tint: '#DDF7EF', ink: '#0F766E' },
  anim: { tint: '#FFF4CC', ink: '#8A5300' },
  sound: { tint: '#EFE6FF', ink: '#5B2BC9' },
  haptic: { tint: '#E6EEFF', ink: '#1D4ED8' },
} as const;

/* ───────────── Colour themes ───────────── */
export type ThemeId = 'lavender' | 'peach' | 'mint' | 'midnight' | 'sakura' | 'sunset';

export type ThemeDef = {
  id: ThemeId;
  name: string;
  /** swatch card background & selected border (Themes screen) */
  swatchBg: string;
  swatchEdge: string;
  /** background used on the Collection screen locked card */
  lockedBg: string;
  lockedInk: string;
  /** sparks needed, or a streak (days) */
  cost: { sparks: number } | { streak: number } | null;
  /** hue the lavender palette is moved to (lavender itself is the untouched original) */
  tint: { hue: number; spread: number } | null;
  accent: string; // tab + paw + links
  primary: string; // CTA fill
  ctaTop: string;
  ctaBottom: string;
  /** widget accent colours (also read by the native widgets) */
  widgetBg: string;
  widgetBar: [string, string];
};

export const themeList: ThemeDef[] = [
  {
    id: 'lavender',
    name: 'Lavender',
    swatchBg: '#E2D3FC',
    swatchEdge: '#A584EE',
    lockedBg: '#E2D3FC',
    lockedInk: '#1E1240',
    cost: null,
    tint: null,
    accent: '#7C4BE4',
    primary: '#7C4DEB',
    ctaTop: '#8E5CE8',
    ctaBottom: '#7D49DF',
    widgetBg: '#6A47E6',
    widgetBar: ['#8B5CF6', '#4ADE80'],
  },
  {
    id: 'peach',
    name: 'Peach',
    swatchBg: '#FEDECE',
    swatchEdge: '#F2A27E',
    lockedBg: '#FEDECE',
    lockedInk: '#1E1240',
    cost: null,
    tint: { hue: 18, spread: 0.35 },
    accent: '#E4693E',
    primary: '#EC7A52',
    ctaTop: '#F28A62',
    ctaBottom: '#E96F46',
    widgetBg: '#E4693E',
    widgetBar: ['#F59E7B', '#FCD34D'],
  },
  {
    id: 'mint',
    name: 'Mint',
    swatchBg: '#D8EFD2',
    swatchEdge: '#7CC88E',
    lockedBg: '#D8EFD2',
    lockedInk: '#1E1240',
    cost: null,
    tint: { hue: 150, spread: 0.35 },
    accent: '#2F9E6B',
    primary: '#38A877',
    ctaTop: '#46B887',
    ctaBottom: '#2E9D6C',
    widgetBg: '#2F9E6B',
    widgetBar: ['#2FD070', '#8CF0B4'],
  },
  {
    id: 'midnight',
    name: 'Midnight',
    swatchBg: '#E2D3FC',
    swatchEdge: '#6D28D9',
    lockedBg: '#4B3BB5',
    lockedInk: '#FFFFFF',
    cost: { sparks: 300 },
    tint: { hue: 248, spread: 0.5 },
    accent: '#4F3FD0',
    primary: '#5B49DD',
    ctaTop: '#6A58E8',
    ctaBottom: '#4F3FD0',
    widgetBg: '#312E81',
    widgetBar: ['#818CF8', '#A78BFA'],
  },
  {
    id: 'sakura',
    name: 'Sakura',
    swatchBg: '#E2D3FC',
    swatchEdge: '#F29BC1',
    lockedBg: '#FBCFE8',
    lockedInk: '#831843',
    cost: { sparks: 400 },
    tint: { hue: 335, spread: 0.35 },
    accent: '#D9468B',
    primary: '#E0559A',
    ctaTop: '#EA6AA9',
    ctaBottom: '#D9468B',
    widgetBg: '#D9468B',
    widgetBar: ['#F29BC1', '#FCD34D'],
  },
  {
    id: 'sunset',
    name: 'Sunset',
    swatchBg: '#E2D3FC',
    swatchEdge: '#FCA5A5',
    lockedBg: '#FED7AA',
    lockedInk: '#7C2D12',
    cost: { streak: 5 },
    tint: { hue: 10, spread: 0.35 },
    accent: '#E2553F',
    primary: '#EA6A4F',
    ctaTop: '#F27E5E',
    ctaBottom: '#E2553F',
    widgetBg: '#E2553F',
    widgetBar: ['#FB923C', '#FCD34D'],
  },
];

/** gradient swatches for themes whose card is a 135° gradient (Collection screen). */
export const themeSwatchGradients: Record<ThemeId, readonly [string, string]> = {
  lavender: ['#E2D3FC', '#E2D3FC'],
  peach: ['#FEDECE', '#FEDECE'],
  mint: ['#D8EFD2', '#D8EFD2'],
  midnight: ['#312E81', '#6D28D9'],
  sakura: ['#FBCFE8', '#FDE2E4'],
  sunset: ['#FED7AA', '#FCA5A5'],
};

export const themeById = (id: ThemeId): ThemeDef => themeList.find((t) => t.id === id) ?? themeList[0];

/* ───────────── Phone-home-screen widget colours ───────────── */
export const widgetColors = {
  cardBg: '#FFFFFF',
  title: '#4B3A78',
  value: '#1E1240',
  sub: '#2A1660',
  track: '#EDE6FB',
  glow: '#EDE4FF',
} as const;

/* ───────────── Theme-derived palettes ─────────────
 * The tokens above are the Lavender design. Every other theme is the same design
 * with the purples moved to the theme's hue — colours, gradients, tints and text.
 */
export type ThemeColors = { -readonly [K in keyof typeof colors]: string };
export type ThemeGradients = typeof gradients;

const cache = new Map<ThemeId, { colors: ThemeColors; gradients: ThemeGradients; moods: typeof moodPalette; toggles: typeof toggleTints }>();

export function paletteFor(id: ThemeId) {
  let hit = cache.get(id);
  if (!hit) {
    const t = themeById(id);
    if (!t.tint) {
      hit = { colors: colors as ThemeColors, gradients, moods: moodPalette, toggles: toggleTints };
    } else {
      const c = retintDeep(colors, t.tint) as ThemeColors;
      // explicit, hand-picked brand colours for the theme
      c.primary = t.primary;
      c.accent = t.accent;
      c.primaryTop = t.ctaTop;
      c.primaryBottom = t.ctaBottom;
      c.accentLink = t.accent;
      c.accentChevron = t.accent;
      hit = { colors: c, gradients: retintDeep(gradients, t.tint), moods: retintDeep(moodPalette, t.tint), toggles: retintDeep(toggleTints, t.tint) };
    }
    cache.set(id, hit);
  }
  return hit;
}
