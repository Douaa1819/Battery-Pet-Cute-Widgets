import React, { useEffect, useId, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { batteryStateFor, batteryStates, type BatteryStateDef, type BatteryStateId } from '../data/batteryState';
import { useLoop } from '../hooks/useLoop';
import { fonts } from '../theme/tokens';

const EYE = '#3B1A55';
const BLUSH = '#FFB6CC';
const MOUTH = '#E0719B';

/** Tiny kawaii cat head. 32×28 artboard; expression follows the battery state. */
function CatFace({ face, blink, size }: { face: BatteryStateDef['face']; blink: boolean; size: number }) {
  const closed = blink && (face === 'calm' || face === 'happy' || face === 'worried');
  const eyes = () => {
    if (face === 'sleepy' || closed)
      return (
        <G stroke={EYE} strokeWidth={1.6} strokeLinecap="round" fill="none">
          <Path d="M9.5 16h3" />
          <Path d="M19.5 16h3" />
        </G>
      );
    if (face === 'happy' || face === 'joy')
      return (
        <G stroke={EYE} strokeWidth={1.7} strokeLinecap="round" fill="none">
          <Path d="M9.3 16.6q1.7-2.6 3.4 0" />
          <Path d="M19.3 16.6q1.7-2.6 3.4 0" />
        </G>
      );
    return (
      <G fill={EYE}>
        <Circle cx={11} cy={15.8} r={1.6} />
        <Circle cx={21} cy={15.8} r={1.6} />
        <Circle cx={11.5} cy={15.2} r={0.55} fill="#fff" />
        <Circle cx={21.5} cy={15.2} r={0.55} fill="#fff" />
      </G>
    );
  };
  return (
    <Svg width={size * (32 / 28)} height={size} viewBox="0 0 32 28">
      {/* ears */}
      <Path d="M4.5 13L5.6 2.2 14.2 7.2z" fill="#fff" stroke="#D9CBF3" strokeWidth={1} strokeLinejoin="round" />
      <Path d="M27.5 13L26.4 2.2 17.8 7.2z" fill="#fff" stroke="#D9CBF3" strokeWidth={1} strokeLinejoin="round" />
      <Path d="M7 9.4L7.5 5 11.2 7.2z" fill="#F8B4CB" />
      <Path d="M25 9.4L24.5 5 20.8 7.2z" fill="#F8B4CB" />
      {/* head */}
      <Ellipse cx={16} cy={16.5} rx={13} ry={10.5} fill="#fff" stroke="#D9CBF3" strokeWidth={1} />
      <Ellipse cx={16} cy={13} rx={8} ry={4} fill="#fff" opacity={0.9} />
      <Ellipse cx={8.2} cy={19} rx={2.5} ry={1.6} fill={BLUSH} opacity={0.9} />
      <Ellipse cx={23.8} cy={19} rx={2.5} ry={1.6} fill={BLUSH} opacity={0.9} />
      {eyes()}
      {face === 'worried' && (
        <G stroke={EYE} strokeWidth={1.1} strokeLinecap="round">
          <Path d="M9.2 12.6l3.2 0.9" />
          <Path d="M22.8 12.6l-3.2 0.9" />
        </G>
      )}
      <Path d="M15 17.6h2l-1 1.2z" fill="#F57FB0" />
      {face === 'joy' ? (
        <Path d="M14 19.4q2 2.8 4 0z" fill={MOUTH} />
      ) : face === 'worried' ? (
        <Path d="M14.4 20.4q1.6-1.1 3.2 0" stroke={MOUTH} strokeWidth={1.1} fill="none" strokeLinecap="round" />
      ) : face === 'sleepy' ? (
        <Circle cx={16} cy={20.2} r={1} stroke={MOUTH} strokeWidth={1} fill="none" />
      ) : (
        <Path d="M14.2 19.6q1.8 1.7 3.6 0" stroke={MOUTH} strokeWidth={1.1} fill="none" strokeLinecap="round" />
      )}
      {face === 'worried' && <Path d="M27.6 9.2q1.6 2.4 0 3.4-1.6-1-0-3.4z" fill="#8FD3FF" />}
    </Svg>
  );
}

const BOLT = 'M10.8 2.4L5.2 9.6h3.5l-.9 4 5.6-7.4H9.8z';

function Battery({ level, def, width, height, charging, full, uid }: { level: number; def: BatteryStateDef; width: number; height: number; charging: boolean; full: boolean; uid: string }) {
  const pct = Math.max(0, Math.min(100, level));
  const inner = { x: 2.2, y: 2.2, w: width - 6.8, h: height - 4.4 };
  const fillW = Math.max(pct > 0 ? 2.5 : 0, (inner.w * pct) / 100);
  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        <LinearGradient id={`f${uid}`} x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={def.fill[0]} />
          <Stop offset="1" stopColor={def.fill[1]} />
        </LinearGradient>
        <LinearGradient id={`s${uid}`} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#fff" stopOpacity={0.55} />
          <Stop offset="0.6" stopColor="#fff" stopOpacity={0} />
        </LinearGradient>
      </Defs>
      {/* body + cap */}
      <Rect x={0.9} y={0.9} width={width - 4.6} height={height - 1.8} rx={height * 0.3} fill="#fff" stroke={def.ink} strokeWidth={1.8} />
      <Rect x={width - 3} y={height / 2 - height * 0.18} width={2.2} height={height * 0.36} rx={1.1} fill={def.ink} />
      {/* fill + glossy top highlight */}
      <Rect x={inner.x} y={inner.y} width={fillW} height={inner.h} rx={(height - 4.4) * 0.28} fill={`url(#f${uid})`} />
      <Rect x={inner.x} y={inner.y} width={fillW} height={inner.h * 0.5} rx={(height - 4.4) * 0.28} fill={`url(#s${uid})`} />
      {charging && !full && (
        <G transform={`translate(${(width - 4.6) / 2 - 8}, ${(height - 16) / 2})`}>
          <Path d={BOLT} fill="#fff" stroke={def.ink} strokeWidth={0.9} strokeLinejoin="round" />
        </G>
      )}
      {full && (
        <Path
          d={`M${(width - 4.6) / 2 - 4} ${height / 2 + 0.3}l2.8 2.8 5.2-5.6`}
          stroke="#fff"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}
    </Svg>
  );
}

/**
 * The VoltPuff battery indicator: a tiny pet beside a crisp green battery and the real percentage.
 * `scale` 1 ≈ a 24dp status-bar row. Five looks: charging · full · normal · low · critical.
 */
export function StatusBarBattery({
  level,
  charging,
  full,
  state,
  scale = 1,
  animate = true,
  showPercent = true,
}: {
  level: number;
  charging: boolean;
  full?: boolean;
  /** force a state (used by the state gallery) */
  state?: BatteryStateId;
  scale?: number;
  animate?: boolean;
  showPercent?: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const id = state ?? batteryStateFor(level, charging, full);
  const def = batteryStates[id];
  const isCharging = id === 'charging' || id === 'full';

  // cat: soft idle bob, livelier while charging; urgent pulse when critical
  const bob = useLoop(id === 'charging' ? 520 : 1500, { pingpong: true, easing: Easing.inOut(Easing.sin), enabled: animate && id !== 'critical' });
  const pulse = useLoop(700, { pingpong: true, easing: Easing.inOut(Easing.sin), enabled: animate && (id === 'critical' || id === 'charging') });
  const glow = useLoop(1400, { pingpong: true, easing: Easing.inOut(Easing.sin), enabled: animate && isCharging });

  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (!animate) return;
    let t2: ReturnType<typeof setTimeout>;
    const t1 = setInterval(() => {
      setBlink(true);
      t2 = setTimeout(() => setBlink(false), 130);
    }, 3400);
    return () => {
      clearInterval(t1);
      clearTimeout(t2);
    };
  }, [animate]);

  const catH = 24 * scale;
  const bw = 36 * scale;
  const bh = 17 * scale;

  return (
    <View style={styles.row}>
      {isCharging && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.glow,
            {
              backgroundColor: def.glow,
              opacity: glow.interpolate({ inputRange: [0, 1], outputRange: [0.25, 0.6] }),
              transform: [{ scale: glow.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1.06] }) }],
            },
          ]}
        />
      )}
      <Animated.View
        style={{
          marginRight: 4 * scale,
          transform: [
            { translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, -1.6 * scale] }) },
            { rotate: bob.interpolate({ inputRange: [0, 1], outputRange: ['-3deg', '3deg'] }) },
          ],
        }}
      >
        <CatFace face={def.face} blink={blink} size={catH} />
      </Animated.View>
      <Animated.View style={{ opacity: id === 'critical' ? pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 0.55] }) : 1 }}>
        <Battery level={level} def={def} width={bw} height={bh} charging={isCharging} full={id === 'full'} uid={uid} />
      </Animated.View>
      {showPercent && (
        <Text style={[styles.pct, { fontSize: 15 * scale, marginLeft: 5 * scale, color: def.ink }]}>{Math.round(level)}%</Text>
      )}
    </View>
  );
}

/* ───────── mock status bar (design preview of the reference) ───────── */
const Signal = ({ c }: { c: string }) => (
  <Svg width={16} height={12} viewBox="0 0 16 12">
    {[0, 1, 2, 3].map((i) => (
      <Rect key={i} x={i * 4} y={9 - i * 3} width={2.6} height={3 + i * 3} rx={0.8} fill={c} />
    ))}
  </Svg>
);
const Wifi = ({ c }: { c: string }) => (
  <Svg width={16} height={12} viewBox="0 0 16 12">
    <Path d="M1 4.2a10 10 0 0 1 14 0M3.6 6.9a6.3 6.3 0 0 1 8.8 0M6.2 9.4a2.6 2.6 0 0 1 3.6 0" stroke={c} strokeWidth={1.6} strokeLinecap="round" fill="none" />
  </Svg>
);

/** A phone-status-bar-style strip that shows the indicator where a battery icon normally sits. */
export function StatusBarPreview({ level, charging, full, state, animate = true }: { level: number; charging: boolean; full?: boolean; state?: BatteryStateId; animate?: boolean }) {
  const ink = '#2A1660';
  return (
    <View style={styles.bar}>
      <Text style={styles.time}>9:41</Text>
      <View style={styles.barRight}>
        <Signal c={ink} />
        <Wifi c={ink} />
        <StatusBarBattery level={level} charging={charging} full={full} state={state} animate={animate} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  glow: { position: 'absolute', left: -6, right: -8, top: -4, bottom: -4, borderRadius: 20 },
  pct: { fontFamily: fonts.bodyBold, letterSpacing: 0.2 },
  bar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.78)' },
  barRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  time: { fontFamily: fonts.bodyBold, fontSize: 15, color: '#2A1660' },
});
