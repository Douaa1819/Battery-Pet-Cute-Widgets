import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import type { BuddyFxEvent } from '../services/buddyFx';
import { colors } from '../theme/tokens';
import { BoltIcon, StarIcon } from './Icons';

const CONFETTI = ['#FCD34D', '#F57FB0', '#4ADE80', '#A78BFA', '#FDE68A', '#FB7185'];

/**
 * Burst of particles around the buddy. Remounts per event (keyed by `event.id`) and plays once.
 * - `plug`: golden bolts pop up and float away, with a soft pulse ring.
 * - `full`: confetti + stars shoot out and fall, with a big celebratory ring.
 */
export function BuddyFxBurst({ event, size }: { event: BuddyFxEvent | null; size: number }) {
  if (!event) return null;
  return <Burst key={event.id} kind={event.kind} size={size} />;
}

function Burst({ kind, size }: { kind: BuddyFxEvent['kind']; size: number }) {
  const t = useRef(new Animated.Value(0)).current;
  const full = kind === 'full';

  useEffect(() => {
    Animated.timing(t, { toValue: 1, duration: full ? 2000 : 1500, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
  }, [t, full]);

  const particles = useMemo(() => {
    const n = full ? 18 : 7;
    return Array.from({ length: n }, (_, i) => {
      const a = full ? (i / n) * Math.PI * 2 + (i % 2) * 0.25 : -Math.PI / 2 + ((i - (n - 1) / 2) / n) * 2.2;
      const dist = (full ? 0.38 : 0.3) * size * (0.75 + ((i * 37) % 10) / 24);
      return {
        dx: Math.cos(a) * dist,
        dy: Math.sin(a) * dist * (full ? 0.9 : 1.1),
        rot: ((i * 53) % 360) - 180,
        color: CONFETTI[i % CONFETTI.length],
        shape: i % 3,
        s: full ? 9 + ((i * 7) % 8) : 18 + ((i * 5) % 10),
      };
    });
  }, [full, size]);

  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
      <Animated.View
        style={{
          position: 'absolute',
          width: size * 0.6,
          height: size * 0.6,
          borderRadius: size * 0.3,
          borderWidth: full ? 6 : 4,
          borderColor: full ? colors.goldSoft : colors.energyLight,
          opacity: t.interpolate({ inputRange: [0, 0.6, 1], outputRange: [0.9, 0.35, 0] }),
          transform: [{ scale: t.interpolate({ inputRange: [0, 1], outputRange: [0.4, full ? 1.9 : 1.5] }) }],
        }}
      />
      {particles.map((p, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            opacity: t.interpolate({ inputRange: [0, 0.08, 0.7, 1], outputRange: [0, 1, 1, 0] }),
            transform: [
              { translateX: t.interpolate({ inputRange: [0, 1], outputRange: [0, p.dx] }) },
              // confetti drifts down a little at the end (gravity)
              { translateY: t.interpolate({ inputRange: [0, 0.6, 1], outputRange: [0, p.dy, p.dy + (full ? size * 0.12 : -size * 0.08)] }) },
              { rotate: t.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${p.rot}deg`] }) },
              { scale: t.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0.2, 1.1, 0.9] }) },
            ],
          }}
        >
          {!full ? (
            <BoltIcon size={p.s} color={i % 2 ? colors.gold : colors.goldDeep} />
          ) : p.shape === 0 ? (
            <StarIcon size={p.s + 6} color={p.color} />
          ) : (
            <View style={{ width: p.s, height: p.shape === 1 ? p.s : p.s * 0.55, borderRadius: p.shape === 1 ? p.s / 2 : 2, backgroundColor: p.color }} />
          )}
        </Animated.View>
      ))}
    </View>
  );
}

/**
 * One-shot hop with real animation principles: anticipation (squash) → launch (stretch) →
 * fall → landing squash → settle. `plug` = one cheerful hop, `full` = a big double jump with a wiggle.
 */
export function useBuddyHop(event: BuddyFxEvent | null) {
  const v = useRef(new Animated.Value(0)).current; // keyframe index 0..5
  const amp = useRef(new Animated.Value(1)).current; // height multiplier
  useEffect(() => {
    if (!event) return;
    const full = event.kind === 'full';
    const stage = (to: number, d: number, easing: (t: number) => number) => Animated.timing(v, { toValue: to, duration: d, easing, useNativeDriver: true });
    const hop = () =>
      Animated.sequence([
        Animated.timing(v, { toValue: 0, duration: 0, useNativeDriver: true }),
        stage(1, 140, Easing.inOut(Easing.quad)), // anticipation squash
        stage(2, 250, Easing.out(Easing.cubic)), // launch + stretch
        stage(3, 210, Easing.in(Easing.quad)), // fall
        stage(4, 90, Easing.out(Easing.quad)), // landing squash
        stage(5, 200, Easing.out(Easing.back(2))), // springy settle
      ]);
    amp.setValue(full ? 1.15 : 0.6);
    const anim = full
      ? Animated.sequence([hop(), Animated.timing(amp, { toValue: 0.75, duration: 0, useNativeDriver: true }), hop()])
      : hop();
    anim.start();
    return () => anim.stop();
  }, [event, v, amp]);
  const kf = (vals: number[]) => v.interpolate({ inputRange: [0, 1, 2, 3, 4, 5], outputRange: vals });
  return {
    transformOrigin: '50% 100%',
    transform: [
      { translateY: Animated.multiply(kf([0, 4, -34, 0, 0, 0]), amp) },
      { scaleX: kf([1, 1.07, 0.95, 1, 1.07, 1]) },
      { scaleY: kf([1, 0.9, 1.07, 1, 0.92, 1]) },
    ],
  } as const;
}
