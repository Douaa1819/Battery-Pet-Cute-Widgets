import React from 'react';
import { Animated, Easing, View, type ViewStyle } from 'react-native';
import Svg, { Defs, G, Path, RadialGradient, Stop } from 'react-native-svg';
import { useLoop } from '../hooks/useLoop';
import { gradients } from '../theme/tokens';
import { StarIcon } from './Icons';

/** Soft white radial glow (replaces CSS radial-gradient / blurred ellipses). */
export function RadialGlow({ width, height, color = '#FFFFFF', inner = 1, mid = 0.6, midAt = 0.45, edgeAt = 0.7, style }: {
  width: number; height: number; color?: string; inner?: number; mid?: number; midAt?: number; edgeAt?: number; style?: ViewStyle;
}) {
  const id = React.useId().replace(/:/g, '');
  return (
    <View style={[{ width, height }, style]} pointerEvents="none">
      <Svg width={width} height={height}>
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" rx="50%" ry="50%" fx="50%" fy="50%">
            <Stop offset="0" stopColor={color} stopOpacity={inner} />
            <Stop offset={midAt} stopColor={color} stopOpacity={mid} />
            <Stop offset={edgeAt} stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <G>
          <Path d={`M0 ${height / 2}a${width / 2} ${height / 2} 0 1 0 ${width} 0a${width / 2} ${height / 2} 0 1 0 ${-width} 0z`} fill={`url(#${id})`} />
        </G>
      </Svg>
    </View>
  );
}

/** A gold star that gently twinkles. */
export function Twinkle({ size, style, delay = 0 }: { size: number; style?: ViewStyle; delay?: number }) {
  const v = useLoop(1100, { pingpong: true, easing: Easing.inOut(Easing.quad), delay });
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        { position: 'absolute', opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.55, 1] }), transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1.1] }) }] },
        style,
      ]}
    >
      <StarIcon size={size} />
    </Animated.View>
  );
}

/** Idle "floaty" bob: eased rise/fall with a soft squash & stretch and a tiny sway, pivoting from the feet. */
export function Bob({ children, style, enabled = true, distance = 10 }: { children: React.ReactNode; style?: ViewStyle; enabled?: boolean; distance?: number }) {
  const v = useLoop(1500, { pingpong: true, easing: Easing.inOut(Easing.sin), enabled });
  return (
    <Animated.View
      style={[
        style,
        {
          transformOrigin: '50% 100%',
          transform: [
            { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -distance] }) },
            { rotate: v.interpolate({ inputRange: [0, 0.5, 1], outputRange: ['-1.2deg', '0deg', '1.2deg'] }) },
            { scaleX: v.interpolate({ inputRange: [0, 1], outputRange: [1.015, 0.99] }) },
            { scaleY: v.interpolate({ inputRange: [0, 1], outputRange: [0.985, 1.015] }) },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Slow "breathing" scale used by the sleeping pet. */
export function Breathe({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const v = useLoop(1800, { pingpong: true, easing: Easing.inOut(Easing.sin) });
  return (
    <Animated.View
      style={[
        style,
        {
          transform: [
            { translateY: 0 },
            { scaleX: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] }) },
            { scaleY: v.interpolate({ inputRange: [0, 1], outputRange: [1, 0.97] }) },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Pulsing lightning bolt (scale + rotate). */
export function Zap({ children, style, delay = 0 }: { children: React.ReactNode; style?: ViewStyle; delay?: number }) {
  const v = useLoop(1000, { pingpong: true, easing: Easing.inOut(Easing.quad), delay });
  return (
    <Animated.View
      style={[
        { position: 'absolute' },
        style,
        {
          transform: [
            { rotate: v.interpolate({ inputRange: [0, 1], outputRange: ['14deg', '8deg'] }) },
            { scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.15] }) },
          ],
          opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }),
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/** Sparkle dot that rises and fades. */
export function RisingDot({ size, color, left, top, delay = 0 }: { size: number; color: string; left: number; top: number; delay?: number }) {
  const v = useLoop(2800, { easing: Easing.in(Easing.quad), delay });
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', left, top, width: size, height: size, borderRadius: size / 2, backgroundColor: color,
        opacity: v.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }),
        transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -220] }) }, { scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }],
      }}
    />
  );
}

/** Floating "Z" that drifts up while the pet sleeps. */
export function FloatingZ({ children, style, delay = 0 }: { children: React.ReactNode; style?: ViewStyle; delay?: number }) {
  const v = useLoop(2600, { easing: Easing.out(Easing.quad), delay });
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        { position: 'absolute' },
        style,
        {
          opacity: v.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 0] }),
          transform: [{ translateX: v.interpolate({ inputRange: [0, 1], outputRange: [0, 18] }) }, { translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, -46] }) }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

/* ───────── conic gradient disc, drawn as wedges ───────── */
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function conicColor(stops: readonly string[], t: number) {
  const n = stops.length - 1;
  const f = Math.min(t, 0.99999) * n;
  const i = Math.floor(f);
  const a = hex(stops[i]);
  const b = hex(stops[i + 1]);
  const k = f - i;
  return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * k)).join(',')})`;
}

export const ConicDisc = React.memo(function ConicDisc({ size, stops = gradients.ringConic, wedges = 120 }: { size: number; stops?: readonly string[]; wedges?: number }) {
  const r = size / 2;
  const paths = React.useMemo(() => {
    const out: { d: string; fill: string }[] = [];
    for (let i = 0; i < wedges; i++) {
      const a0 = (i / wedges) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1.6) / wedges) * Math.PI * 2 - Math.PI / 2; // slight overlap hides seams
      const p = (a: number) => `${(r + r * Math.cos(a)).toFixed(2)} ${(r + r * Math.sin(a)).toFixed(2)}`;
      out.push({ d: `M${r} ${r}L${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}Z`, fill: conicColor(stops, i / wedges) });
    }
    return out;
  }, [r, stops, wedges]);
  return (
    <Svg width={size} height={size}>
      {paths.map((p, i) => (
        <Path key={i} d={p.d} fill={p.fill} />
      ))}
    </Svg>
  );
});

