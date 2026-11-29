/** Web preview: no OS notifications. */
export const LOW_THRESHOLD = 20;
export async function initNotifications() {}
export async function ensureNotificationPermission() {
  return false;
}
export type AlertInput = {
  level: number; charging: boolean; full: boolean; petName: string; lowEnabled: boolean; fullEnabled: boolean;
};
export async function evaluateAlerts(_i: AlertInput) {}
