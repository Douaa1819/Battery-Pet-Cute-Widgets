import React from 'react';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { colors as lavender } from '../theme/tokens';
import { useTheme } from '../theme/useTheme';
const colors = lavender; // fixed (non-theme) accents like gold / rose

type P = { size?: number; color?: string };

export const BackIcon = ({ size = 20, color }: P) => {
  const c = useTheme().colors;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="M15 5l-7 7 7 7" fill="none" stroke={color ?? c.title} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></Svg>
  );
};
export const ChevronRight = ({ size = 16, color, width = 3 }: P & { width?: number }) => {
  const c = useTheme().colors;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="M9 5l7 7-7 7" fill="none" stroke={color ?? c.accentChevron} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" /></Svg>
  );
};
export const CheckIcon = ({ size = 15, color = '#fff', width = 3.6 }: P & { width?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
export const HeartIcon = ({ width = 17, height = 15, color = colors.pink }: { width?: number; height?: number; color?: string }) => (
  <Svg width={width} height={height} viewBox="0 0 24 22"><Path d="M12 21S2 14.5 2 7.8A5 5 0 0 1 12 5a5 5 0 0 1 10 2.8C22 14.5 12 21 12 21z" fill={color} /></Svg>
);
export const GearIcon = ({ size = 30, color }: P) => {
  const c = useTheme().colors;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path fill={color ?? c.gear} fillRule="evenodd" d="M10.3 1.8h3.4l.5 2.7c.7.2 1.4.5 2 .9l2.3-1.6 2.4 2.4-1.6 2.3c.4.6.7 1.3.9 2l2.7.5v3.4l-2.7.5c-.2.7-.5 1.4-.9 2l1.6 2.3-2.4 2.4-2.3-1.6c-.6.4-1.3.7-2 .9l-.5 2.7h-3.4l-.5-2.7c-.7-.2-1.4-.5-2-.9l-2.3 1.6-2.4-2.4 1.6-2.3c-.4-.6-.7-1.3-.9-2l-2.7-.5v-3.4l2.7-.5c.2-.7.5-1.4.9-2L3.5 6.2l2.4-2.4 2.3 1.6c.6-.4 1.3-.7 2-.9zM12 15.6a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2z" />
    </Svg>
  );
};
export const HomeIcon = ({ size = 26, color }: P) => {
  const c = useTheme().colors;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="M3 11l9-7.5 9 7.5v9a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z" fill={color ?? c.accent} /></Svg>
  );
};
export const PawIcon = ({ size = 26, color }: P) => {
  const c = useTheme().colors;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <G fill={color ?? c.accent}>
        <Ellipse cx={12} cy={16} rx={5} ry={4.2} />
        <Circle cx={5} cy={10} r={2.3} />
        <Circle cx={9.2} cy={5.6} r={2.3} />
        <Circle cx={14.8} cy={5.6} r={2.3} />
        <Circle cx={19} cy={10} r={2.3} />
      </G>
    </Svg>
  );
};
export const PaletteIcon = ({ size = 26, color }: P) => {
  const c = useTheme().colors;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path fill={color ?? c.accent} d="M12 2.5a9.5 9.5 0 0 0 0 19c1.2 0 1.8-.8 1.8-1.7 0-1-.8-1.4-.8-2.3 0-1 .8-1.6 1.8-1.6h2.1a4.6 4.6 0 0 0 4.6-4.6C21.5 6.4 17.3 2.5 12 2.5zM6.5 12.5a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zm3-4a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zm5 0a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2zm3 4a1.6 1.6 0 1 1 0-3.2 1.6 1.6 0 0 1 0 3.2z" />
    </Svg>
  );
};
export const BoltIcon = ({ size = 16, color = colors.goldDeep }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="M13 2L4 14h7l-1 8 9-12h-7z" fill={color} /></Svg>
);
export const BoltOffIcon = ({ size = 20 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M13 2L4 14h7l-1 8 9-12h-7z" fill={colors.rose} />
    <Path d="M3 3.5l18 17" stroke={colors.roseDeep} strokeWidth={2.4} strokeLinecap="round" />
  </Svg>
);
/** big decorative lightning bolt used on Welcome / Charging */
export const BigBolt = ({ width, height, fill = colors.gold }: { width: number; height: number; fill?: string }) => (
  <Svg width={width} height={height} viewBox="0 0 24 40">
    <Path d="M15 1L2 22h9L7 39 22 15h-9z" fill={fill} stroke={colors.goldDeep} strokeWidth={1.4} strokeLinejoin="round" />
  </Svg>
);
export const StarIcon = ({ size = 24, color = colors.gold }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z" fill={color} stroke={colors.goldDeep} strokeLinejoin="round" />
  </Svg>
);
export const MoonIcon = ({ size = 26 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill={colors.goldSoft} stroke={colors.goldDeep} strokeLinejoin="round" />
  </Svg>
);
export const LockIcon = ({ size = 24, color, width = 2.4 }: P & { width?: number }) => {
  const c = useTheme().colors;
  const col = color ?? c.lock;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Rect x={4} y={10} width={16} height={11} rx={3} fill={col} />
      <Path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke={col} strokeWidth={width} />
    </Svg>
  );
};
export const BarsIcon = () => {
  const c = useTheme().colors;
  return (
    <Svg width={30} height={27} viewBox="0 0 30 27">
      <Rect x={1} y={15} width={7} height={11} rx={1.8} fill={c.barLight} />
      <Rect x={11} y={8} width={7} height={18} rx={1.8} fill={c.barMid} />
      <Rect x={21} y={1} width={7} height={25} rx={1.8} fill={c.accent} />
    </Svg>
  );
};
export const LowBatteryIcon = ({ size = 20, color = colors.pillLowInk }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Rect x={2} y={7} width={17} height={10} rx={2.5} fill="none" stroke={color} strokeWidth={2.2} />
    <Rect x={4.5} y={9.5} width={3} height={5} rx={1} fill={color} />
    <Rect x={20} y={10} width={2} height={4} rx={1} fill={color} />
  </Svg>
);
export const HomeAddIcon = ({ size = 24 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M2.5 11.5L12 3.5l9.5 8-1.3 1.5-1.2-1V20a1 1 0 0 1-1 1h-4.5v-5.5h-3V21H6a1 1 0 0 1-1-1v-8l-1.2 1z" fill="#fff" />
  </Svg>
);
export const PlusIcon = ({ size = 22 }: P) => (
  <Svg width={size} height={size} viewBox="0 0 24 24"><Path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth={3} strokeLinecap="round" /></Svg>
);
export const PawGlyph = ({ size = 24, color = colors.accent }: P) => <PawIcon size={size} color={color} />;

/** four-point sparkle used as a faint accent on theme swatches */
export const SparkleIcon = ({ size = 16, color = '#fff', opacity = 1 }: P & { opacity?: number }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24">
    <Path d="M12 1c1 6 5 10 11 11-6 1-10 5-11 11-1-6-5-10-11-11 6-1 10-5 11-11z" fill={color} opacity={opacity} />
  </Svg>
);
