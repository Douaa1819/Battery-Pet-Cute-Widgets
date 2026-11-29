/** Web preview has no battery API; the provider falls back to `?battery=` demo values. */
export enum BatteryState {
  UNKNOWN = 0,
  UNPLUGGED = 1,
  CHARGING = 2,
  FULL = 3,
  NOT_CHARGING = 4,
}
export function useBatterySource() {
  return { level: -1, state: BatteryState.UNKNOWN };
}
