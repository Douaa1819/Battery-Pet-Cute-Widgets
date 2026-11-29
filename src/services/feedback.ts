import { createAudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { images } from '../data/images';

type SoundName = 'chirp' | 'purr' | 'plug' | 'complete';
const players: Partial<Record<SoundName, ReturnType<typeof createAudioPlayer>>> = {};

export function playSound(name: SoundName) {
  try {
    const p = (players[name] ??= createAudioPlayer(images.sounds[name]));
    p.seekTo(0);
    p.play();
  } catch {
    /* audio unavailable */
  }
}

export const tapHaptic = () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
export const successHaptic = () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
