/**
 * Low-battery / fully-charged alerts. Shared by the foreground engine and the
 * background task so both de-duplicate through the same persisted flags.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

const FLAGS_KEY = 'voltpuff:alertFlags';
const CHANNEL = 'voltpuff-alerts';
export const LOW_THRESHOLD = 20;

type Flags = { lowSent: boolean; fullSent: boolean };

export async function initNotifications() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Battery buddy',
      importance: Notifications.AndroidImportance.DEFAULT,
      lightColor: '#7C4DEB',
    });
  }
}

export async function ensureNotificationPermission(): Promise<boolean> {
  const cur = await Notifications.getPermissionsAsync();
  if (cur.granted) return true;
  if (!cur.canAskAgain) return false;
  return (await Notifications.requestPermissionsAsync()).granted;
}

async function readFlags(): Promise<Flags> {
  try {
    const raw = await AsyncStorage.getItem(FLAGS_KEY);
    return raw ? JSON.parse(raw) : { lowSent: false, fullSent: false };
  } catch {
    return { lowSent: false, fullSent: false };
  }
}

async function send(title: string, body: string) {
  await Notifications.scheduleNotificationAsync({
    content: { title, body },
    trigger: Platform.OS === 'android' ? { channelId: CHANNEL } : null,
  });
}

export type AlertInput = {
  level: number;
  charging: boolean;
  full: boolean;
  petName: string;
  lowEnabled: boolean;
  fullEnabled: boolean;
};

/** Fires at most one low alert per discharge and one full alert per charge. */
export async function evaluateAlerts(i: AlertInput) {
  const flags = await readFlags();
  const next = { ...flags };

  if (!i.charging && i.level <= LOW_THRESHOLD) {
    if (!flags.lowSent && i.lowEnabled) {
      await send(`${i.petName} is getting sleepy…`, `Battery is at ${i.level}%. Plug me in soon!`);
    }
    next.lowSent = true;
  } else if (i.level > LOW_THRESHOLD + 5 || i.charging) {
    next.lowSent = false;
  }

  if (i.charging && (i.full || i.level >= 100)) {
    if (!flags.fullSent && i.fullEnabled) {
      await send(`${i.petName} is fully charged!`, 'Zoomies unlocked — you can unplug now.');
    }
    next.fullSent = true;
  } else if (!i.charging || i.level < 95) {
    next.fullSent = false;
  }

  if (next.lowSent !== flags.lowSent || next.fullSent !== flags.fullSent) {
    await AsyncStorage.setItem(FLAGS_KEY, JSON.stringify(next)).catch(() => {});
  }
}
