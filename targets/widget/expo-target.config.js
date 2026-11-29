/** @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = (config) => ({
  type: 'widget',
  name: 'VoltPuffWidget',
  displayName: 'VoltPuff',
  deploymentTarget: '17.0',
  entitlements: {
    // same App Group the app writes the battery snapshot into
    'com.apple.security.application-groups': config.ios.entitlements['com.apple.security.application-groups'],
  },
  colors: {
    VoltPuffInk: '#1E1240',
    VoltPuffBody: '#4B3A78',
    VoltPuffTrack: '#EDE6FB',
    VoltPuffAccent: '#7C4DEB',
  },
  images: {
    pet_cat: '../../assets/images/cat-laughing.png',
    pet_cat_dim: '../../assets/images/cat-napping-dim.png',
    pet_bunny: '../../assets/images/pet-bunny.png',
    pet_bunny_dim: '../../assets/images/pet-bunny-dim.png',
    pet_chick: '../../assets/images/pet-chick.png',
    pet_chick_dim: '../../assets/images/pet-chick-dim.png',
    pet_fox: '../../assets/images/pet-fox.png',
    pet_fox_dim: '../../assets/images/pet-fox-dim.png',
    pet_panda: '../../assets/images/pet-panda.png',
    pet_panda_dim: '../../assets/images/pet-panda-dim.png',
    pet_pup: '../../assets/images/pet-pup.png',
    pet_pup_dim: '../../assets/images/pet-pup-dim.png',
  },
});
