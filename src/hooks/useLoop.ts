import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

/** A looping 0→1 value. `mode: 'pingpong'` goes 0→1→0 so ease-in-out loops are smooth. */
export function useLoop(duration: number, opts: { easing?: (t: number) => number; pingpong?: boolean; delay?: number; native?: boolean; enabled?: boolean } = {}) {
  const v = useRef(new Animated.Value(0)).current;
  const { easing = Easing.linear, pingpong = false, delay = 0, native = true, enabled = true } = opts;
  useEffect(() => {
    if (!enabled) {
      v.setValue(0);
      return;
    }
    const step = pingpong
      ? Animated.sequence([
          Animated.timing(v, { toValue: 1, duration, easing, useNativeDriver: native }),
          Animated.timing(v, { toValue: 0, duration, easing, useNativeDriver: native }),
        ])
      : Animated.timing(v, { toValue: 1, duration, easing, useNativeDriver: native });
    const loop = Animated.loop(Animated.sequence([Animated.delay(delay), step, ...(pingpong ? [] : [Animated.timing(v, { toValue: 0, duration: 0, useNativeDriver: native })])]));
    loop.start();
    return () => loop.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, duration, delay]);
  return v;
}
