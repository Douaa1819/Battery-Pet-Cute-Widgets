/** Every bundled image, in one place so screens never `require` ad hoc. */
/** Home hero + pet-card art, re-coloured per theme (cat, stars and bolt keep their own colours). */
export const themedArt = {
  lavender: {
    heroCat: require('../../assets/images/hero-cat-clean.png'),
    heroEmpty: require('../../assets/images/hero-empty.png'),
    card: { cat: require('../../assets/images/card-cat.png'), bunny: require('../../assets/images/card-bunny.png'), chick: require('../../assets/images/card-chick.png') },
  },
  peach: {
    heroCat: require('../../assets/images/themed/peach-hero-cat.png'),
    heroEmpty: require('../../assets/images/themed/peach-hero-empty.png'),
    card: { cat: require('../../assets/images/themed/peach-card-cat.png'), bunny: require('../../assets/images/themed/peach-card-bunny.png'), chick: require('../../assets/images/themed/peach-card-chick.png') },
  },
  mint: {
    heroCat: require('../../assets/images/themed/mint-hero-cat.png'),
    heroEmpty: require('../../assets/images/themed/mint-hero-empty.png'),
    card: { cat: require('../../assets/images/themed/mint-card-cat.png'), bunny: require('../../assets/images/themed/mint-card-bunny.png'), chick: require('../../assets/images/themed/mint-card-chick.png') },
  },
  midnight: {
    heroCat: require('../../assets/images/themed/midnight-hero-cat.png'),
    heroEmpty: require('../../assets/images/themed/midnight-hero-empty.png'),
    card: { cat: require('../../assets/images/themed/midnight-card-cat.png'), bunny: require('../../assets/images/themed/midnight-card-bunny.png'), chick: require('../../assets/images/themed/midnight-card-chick.png') },
  },
  sakura: {
    heroCat: require('../../assets/images/themed/sakura-hero-cat.png'),
    heroEmpty: require('../../assets/images/themed/sakura-hero-empty.png'),
    card: { cat: require('../../assets/images/themed/sakura-card-cat.png'), bunny: require('../../assets/images/themed/sakura-card-bunny.png'), chick: require('../../assets/images/themed/sakura-card-chick.png') },
  },
  sunset: {
    heroCat: require('../../assets/images/themed/sunset-hero-cat.png'),
    heroEmpty: require('../../assets/images/themed/sunset-hero-empty.png'),
    card: { cat: require('../../assets/images/themed/sunset-card-cat.png'), bunny: require('../../assets/images/themed/sunset-card-bunny.png'), chick: require('../../assets/images/themed/sunset-card-chick.png') },
  },
} as const;

export const images = {
  logoBolt: require('../../assets/images/logo-bolt.png'),
  heroCat: require('../../assets/images/hero-cat-clean.png'),
  heroEmpty: require('../../assets/images/hero-empty.png'),
  themePreview: {
    lavender: require('../../assets/images/theme-preview-lavender.png'),
    peach: require('../../assets/images/theme-preview-peach.png'),
    mint: require('../../assets/images/theme-preview-mint.png'),
    midnight: require('../../assets/images/theme-preview-midnight.png'),
    sakura: require('../../assets/images/theme-preview-sakura.png'),
    sunset: require('../../assets/images/theme-preview-sunset.png'),
  },
  themeIcon: {
    lavender: require('../../assets/images/theme-icon-cloud.png'),
    peach: require('../../assets/images/theme-icon-peach.png'),
    mint: require('../../assets/images/theme-icon-mint.png'),
  },
  cat: {
    winking: require('../../assets/images/cat-winking.png'),
    laughing: require('../../assets/images/cat-laughing.png'),
    sitting: require('../../assets/images/cat-sitting.png'),
    napping: require('../../assets/images/cat-napping.png'),
    nappingDim: require('../../assets/images/cat-napping-dim.png'),
    sleeping: require('../../assets/images/cat-sleeping.png'),
    card: require('../../assets/images/pet-cat-card.png'),
  },
  cards: {
    cat: require('../../assets/images/card-cat.png'),
    bunny: require('../../assets/images/card-bunny.png'),
    chick: require('../../assets/images/card-chick.png'),
  },
  pets: {
    bunny: require('../../assets/images/pet-bunny.png'),
    bunnyDim: require('../../assets/images/pet-bunny-dim.png'),
    chick: require('../../assets/images/pet-chick.png'),
    chickDim: require('../../assets/images/pet-chick-dim.png'),
    fox: require('../../assets/images/pet-fox.png'),
    foxDim: require('../../assets/images/pet-fox-dim.png'),
    panda: require('../../assets/images/pet-panda.png'),
    pandaDim: require('../../assets/images/pet-panda-dim.png'),
    pup: require('../../assets/images/pet-pup.png'),
    pupDim: require('../../assets/images/pet-pup-dim.png'),
  },
  sounds: {
    chirp: require('../../assets/sounds/chirp.wav'),
    purr: require('../../assets/sounds/purr.wav'),
    plug: require('../../assets/sounds/plug.wav'),
    complete: require('../../assets/sounds/complete.wav'),
  },
};
