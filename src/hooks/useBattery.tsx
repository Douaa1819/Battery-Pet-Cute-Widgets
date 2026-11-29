import { BatteryState, useBatterySource } from './batterySource';
import { Platform } from 'react-native';
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type BatterySnapshot = {
  /** 0–100, rounded */
  level: number;
  charging: boolean;
  /** battery is full while plugged in */
  full: boolean;
  /** false when the OS gives no battery info (simulator / web) — we then show a demo value */
  real: boolean;
  /** when the current plug-in session began */
  session: { startedAt: number; startLevel: number } | null;
  /** percent gained since plugged in */
  gained: number;
  /** estimated minutes until 100% (charging) */
  minutesToFull: number | null;
  /** estimated minutes of battery left (discharging) */
  minutesLeft: number | null;
};

const DEMO_LEVEL = 78;
const FALLBACK_CHARGE_RATE = 0.52; // % per minute → 22% ≈ 42 min
const FALLBACK_DRAIN_RATE = 0.214; // % per minute → 15% ≈ 1 h 10 min

/**
 * Design-QA helper for the web preview only: open e.g. `/?battery=15&charging=0`
 * to see the app at a specific level/state. Never active on iOS / Android.
 */
function useWebDemo(): { level: number; charging: boolean } | null {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  const q = new URLSearchParams(window.location.search);
  const level = Number(q.get('battery'));
  if (!q.has('battery') || Number.isNaN(level)) return null;
  return { level: Math.max(0, Math.min(100, level)), charging: q.get('charging') === '1' };
}

const Ctx = createContext<BatterySnapshot | null>(null);

export function BatteryProvider({ children }: { children: React.ReactNode }) {
  const { level: hookLevel, state: hookState } = useBatterySource();
  const demo = useWebDemo();
  const rawLevel = demo ? demo.level / 100 : hookLevel;
  const rawState = demo ? (demo.charging ? BatteryState.CHARGING : BatteryState.UNPLUGGED) : hookState;

  const real = rawLevel >= 0;
  const level = real ? Math.round(rawLevel * 100) : DEMO_LEVEL;
  const charging = rawState === BatteryState.CHARGING || rawState === BatteryState.FULL;
  const full = rawState === BatteryState.FULL || (charging && level >= 100);

  const [session, setSession] = useState<BatterySnapshot['session']>(null);
  const samples = useRef<{ t: number; level: number }[]>([]);

  useEffect(() => {
    setSession(charging ? { startedAt: Date.now(), startLevel: level } : null);
    samples.current = [{ t: Date.now(), level }];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charging]);

  useEffect(() => {
    const last = samples.current[samples.current.length - 1];
    if (!last || last.level !== level) samples.current = [...samples.current.slice(-30), { t: Date.now(), level }];
  }, [level]);

  const value = useMemo<BatterySnapshot>(() => {
    const first = samples.current[0];
    const now = Date.now();
    let rate: number | null = null;
    if (first) {
      const mins = (now - first.t) / 60000;
      const delta = charging ? level - first.level : first.level - level;
      if (mins >= 2 && delta > 0) rate = delta / mins;
    }
    const gained = session ? Math.max(0, level - session.startLevel) : 0;
    return {
      level,
      charging,
      full,
      real,
      session,
      gained,
      minutesToFull: charging ? Math.round((100 - level) / (rate ?? FALLBACK_CHARGE_RATE)) : null,
      minutesLeft: !charging ? Math.round(level / (rate ?? FALLBACK_DRAIN_RATE)) : null,
    };
  }, [level, charging, full, real, session]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBattery(): BatterySnapshot {
  const v = useContext(Ctx);
  if (!v) throw new Error('useBattery must be used inside <BatteryProvider>');
  return v;
}

export function formatMinutes(min: number): string {
  if (min >= 60) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return m ? `${h} h ${m} min` : `${h} h`;
  }
  return `${min} min`;
}
