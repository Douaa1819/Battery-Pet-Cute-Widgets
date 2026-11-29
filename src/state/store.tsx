import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import type { PetId } from '../data/pets';
import { pets } from '../data/pets';
import { themeList, type ThemeId } from '../theme/tokens';
import { defaultState, type PersistedState, type Toggles } from './types';

const KEY = 'voltpuff:v1';
export const SETTINGS_KEY = KEY;

type State = PersistedState & { ready: boolean };
type Action =
  | { type: 'hydrate'; value: Partial<PersistedState> }
  | { type: 'patch'; value: Partial<PersistedState> }
  | { type: 'toggle'; key: keyof Toggles }
  | { type: 'sparks'; delta: number };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'hydrate':
      return { ...s, ...a.value, toggles: { ...s.toggles, ...(a.value.toggles ?? {}) }, ready: true };
    case 'patch':
      return { ...s, ...a.value };
    case 'toggle':
      return { ...s, toggles: { ...s.toggles, [a.key]: !s.toggles[a.key] } };
    case 'sparks':
      return { ...s, sparks: Math.max(0, s.sparks + a.delta) };
  }
}

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

type Ctx = State & {
  setOnboarded: () => void;
  setPet: (id: PetId) => void;
  setTheme: (id: ThemeId) => void;
  setPetName: (name: string) => void;
  toggle: (key: keyof Toggles) => void;
  addSparks: (n: number) => void;
  /** Spend sparks (or satisfy a streak) to unlock. Returns false if requirements are not met. */
  unlockPet: (id: PetId) => boolean;
  unlockTheme: (id: ThemeId) => boolean;
  /** Call when a charge session is observed so the daily streak advances. */
  recordChargeDay: () => void;
};

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { ...defaultState, ready: false });
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    // web design-QA preview (`?battery=..`) skips onboarding
    const skipWelcome = Platform.OS === 'web' && typeof window !== 'undefined' && window.location.search.includes('battery=');
    const extra: Partial<PersistedState> = skipWelcome ? { onboarded: true } : {};
    AsyncStorage.getItem(KEY)
      .then((raw) => dispatch({ type: 'hydrate', value: { ...(raw ? JSON.parse(raw) : {}), ...extra } }))
      .catch(() => dispatch({ type: 'hydrate', value: extra }));
  }, []);

  useEffect(() => {
    if (!state.ready) return;
    const { ready, ...persist } = state;
    AsyncStorage.setItem(KEY, JSON.stringify(persist)).catch(() => {});
  }, [state]);

  const unlockPet = useCallback((id: PetId) => {
    const s = stateRef.current;
    if (s.unlockedPets.includes(id)) return true;
    const cost = pets.find((p) => p.id === id)?.cost;
    if (!cost) return false;
    if ('sparks' in cost) {
      if (s.sparks < cost.sparks) return false;
      dispatch({ type: 'patch', value: { sparks: s.sparks - cost.sparks, unlockedPets: [...s.unlockedPets, id] } });
      return true;
    }
    if (s.streak.count < cost.streak) return false;
    dispatch({ type: 'patch', value: { unlockedPets: [...s.unlockedPets, id] } });
    return true;
  }, []);

  const unlockTheme = useCallback((id: ThemeId) => {
    const s = stateRef.current;
    if (s.unlockedThemes.includes(id)) return true;
    const cost = themeList.find((t) => t.id === id)?.cost;
    if (!cost) return false;
    if ('sparks' in cost) {
      if (s.sparks < cost.sparks) return false;
      dispatch({ type: 'patch', value: { sparks: s.sparks - cost.sparks, unlockedThemes: [...s.unlockedThemes, id] } });
      return true;
    }
    if (s.streak.count < cost.streak) return false;
    dispatch({ type: 'patch', value: { unlockedThemes: [...s.unlockedThemes, id] } });
    return true;
  }, []);

  const recordChargeDay = useCallback(() => {
    const s = stateRef.current;
    const today = dayKey();
    if (s.streak.lastDay === today) return;
    const y = new Date();
    y.setDate(y.getDate() - 1);
    const count = s.streak.lastDay === dayKey(y) ? s.streak.count + 1 : 1;
    dispatch({ type: 'patch', value: { streak: { count, lastDay: today } } });
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      setOnboarded: () => dispatch({ type: 'patch', value: { onboarded: true } }),
      setPet: (petId) => dispatch({ type: 'patch', value: { petId } }),
      setTheme: (themeId) => dispatch({ type: 'patch', value: { themeId } }),
      setPetName: (petName) => dispatch({ type: 'patch', value: { petName } }),
      toggle: (key) => dispatch({ type: 'toggle', key }),
      addSparks: (delta) => dispatch({ type: 'sparks', delta }),
      unlockPet,
      unlockTheme,
      recordChargeDay,
    }),
    [state, unlockPet, unlockTheme, recordChargeDay],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Ctx {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
