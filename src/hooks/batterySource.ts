import * as Battery from 'expo-battery';

/** Raw OS battery reading: level 0–1 (−1 when unavailable) and state. */
export function useBatterySource(): { level: number; state: Battery.BatteryState } {
  return { level: Battery.useBatteryLevel(), state: Battery.useBatteryState() };
}
export { BatteryState } from 'expo-battery';
