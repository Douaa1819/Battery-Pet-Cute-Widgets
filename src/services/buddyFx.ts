import { useEffect, useState } from 'react';

/** One-shot visual events the Engine fires and the buddy screens react to. */
export type BuddyFxKind = 'plug' | 'full';
export type BuddyFxEvent = { kind: BuddyFxKind; id: number };

const listeners = new Set<(e: BuddyFxEvent) => void>();
let counter = 0;

export function emitBuddyFx(kind: BuddyFxKind) {
  const e = { kind, id: ++counter };
  listeners.forEach((l) => l(e));
}

/** Latest event (or null) — changes identity on every emit, so effects can key off `event.id`. */
export function useBuddyFx(): BuddyFxEvent | null {
  const [event, setEvent] = useState<BuddyFxEvent | null>(null);
  useEffect(() => {
    listeners.add(setEvent);
    return () => {
      listeners.delete(setEvent);
    };
  }, []);
  return event;
}
