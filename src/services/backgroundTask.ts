/**
 * Periodic background check (≈ every 15 min, OS permitting) so alerts still
 * fire when the app is closed. Import this file once from the root layout.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Battery from 'expo-battery';
import * as BackgroundTask from 'expo-background-task';
import * as TaskManager from 'expo-task-manager';
import { SETTINGS_KEY } from '../state/store';
import { evaluateAlerts } from './alerts';

const TASK = 'voltpuff-battery-check';

TaskManager.defineTask(TASK, async () => {
  try {
    const [lvl, st, raw] = await Promise.all([
      Battery.getBatteryLevelAsync(),
      Battery.getBatteryStateAsync(),
      AsyncStorage.getItem(SETTINGS_KEY),
    ]);
    if (lvl < 0) return BackgroundTask.BackgroundTaskResult.Success;
    const s = raw ? JSON.parse(raw) : {};
    const charging = st === Battery.BatteryState.CHARGING || st === Battery.BatteryState.FULL;
    await evaluateAlerts({
      level: Math.round(lvl * 100),
      charging,
      full: st === Battery.BatteryState.FULL,
      petName: s.petName ?? 'Mochi',
      lowEnabled: s.toggles?.low ?? true,
      fullEnabled: s.toggles?.full ?? true,
    });
    return BackgroundTask.BackgroundTaskResult.Success;
  } catch {
    return BackgroundTask.BackgroundTaskResult.Failed;
  }
});

export async function registerBackgroundCheck() {
  try {
    if (await TaskManager.isTaskRegisteredAsync(TASK)) return;
    await BackgroundTask.registerTaskAsync(TASK, { minimumInterval: 15 });
  } catch {
    /* not available (Expo Go / simulator) – foreground alerts still work */
  }
}
