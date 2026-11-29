import { usePathname, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useBattery } from '../hooks/useBattery';
import { useStore } from '../state/store';
import { FULL_CHARGE_BONUS, SPARKS_PER_PERCENT } from '../data/economy';
import { ensureNotificationPermission, evaluateAlerts, initNotifications } from './alerts';
import { registerBackgroundCheck } from './backgroundTask';
import { emitBuddyFx } from './buddyFx';
import { playSound, successHaptic } from './feedback';
import { buildSnapshot } from './snapshot';
import { syncWidgets } from './widgets';

/**
 * Headless component: turns battery changes into side-effects —
 * sparks, streaks, alerts, haptics/sounds, widget refreshes, and the
 * charging animation screen.
 */
export function Engine() {
  const b = useBattery();
  const store = useStore();
  const router = useRouter();
  const pathname = usePathname();

  const prevLevel = useRef<number | null>(null);
  const prevCharging = useRef<boolean | null>(null);
  const prevFull = useRef<boolean | null>(null);
  const fullBonusPaid = useRef(false);
  const pathRef = useRef(pathname);
  pathRef.current = pathname;

  // one-time setup
  useEffect(() => {
    initNotifications().catch(() => {});
    registerBackgroundCheck();
  }, []);

  // ask for permission as soon as an alert is switched on
  useEffect(() => {
    if (store.ready && store.onboarded && (store.toggles.low || store.toggles.full)) ensureNotificationPermission().catch(() => {});
  }, [store.ready, store.onboarded, store.toggles.low, store.toggles.full]);

  // sparks: 1 per % gained while plugged in, bonus on a full charge
  useEffect(() => {
    if (!store.ready) return;
    const pl = prevLevel.current;
    if (b.charging && pl !== null && b.level > pl) store.addSparks((b.level - pl) * SPARKS_PER_PERCENT);
    if (b.charging && b.full && !fullBonusPaid.current) {
      fullBonusPaid.current = true;
      store.addSparks(FULL_CHARGE_BONUS);
    }
    if (!b.charging) fullBonusPaid.current = false;
    prevLevel.current = b.level;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [b.level, b.charging, b.full, store.ready]);

  // plug / unplug transitions
  useEffect(() => {
    if (!store.ready) return;
    const was = prevCharging.current;
    prevCharging.current = b.charging;
    if (was === null || was === b.charging) return;
    if (b.charging) {
      store.recordChargeDay();
      if (store.toggles.haptic) successHaptic();
      if (store.toggles.sound) playSound('plug');
      if (store.toggles.anim) emitBuddyFx('plug');
      if (store.toggles.anim && pathRef.current !== '/charging') router.push('/charging');
    } else if (pathRef.current === '/charging') {
      router.back();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [b.charging, store.ready]);

  // battery reaches 100% while plugged in → celebrate
  useEffect(() => {
    if (!store.ready) return;
    const was = prevFull.current;
    const nowFull = b.charging && b.full;
    prevFull.current = nowFull;
    if (was === null || was || !nowFull) return;
    if (store.toggles.haptic) successHaptic();
    if (store.toggles.sound) playSound('complete');
    if (store.toggles.anim) emitBuddyFx('full');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [b.charging, b.full, store.ready]);

  // low / fully-charged notifications
  useEffect(() => {
    if (!store.ready || !b.real) return;
    evaluateAlerts({
      level: b.level,
      charging: b.charging,
      full: b.full,
      petName: store.petName,
      lowEnabled: store.toggles.low,
      fullEnabled: store.toggles.full,
    }).catch(() => {});
  }, [b.level, b.charging, b.full, b.real, store.ready, store.petName, store.toggles.low, store.toggles.full]);

  // keep the home-screen / lock-screen widgets fresh
  useEffect(() => {
    if (!store.ready) return;
    syncWidgets(
      buildSnapshot({ level: b.level, charging: b.charging, petId: store.petId, petName: store.petName, themeId: store.themeId }),
    );
  }, [b.level, b.charging, store.ready, store.petId, store.petName, store.themeId]);

  return null;
}
