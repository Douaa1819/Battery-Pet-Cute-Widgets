import type { Tabs } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fonts, layout, radii, shadows, type ThemeColors } from '../theme/tokens';
import { useThemedStyles } from '../theme/useTheme';
import { tapHaptic } from '../services/feedback';
import { useStore } from '../state/store';
import { HomeIcon, PaletteIcon, PawIcon } from './Icons';

type BottomTabBarProps = Parameters<NonNullable<React.ComponentProps<typeof Tabs>['tabBar']>>[0];

const TABS = [
  { name: 'index', label: 'Home', Icon: HomeIcon },
  { name: 'pets', label: 'Pets', Icon: PawIcon },
  { name: 'themes', label: 'Themes', Icon: PaletteIcon },
] as const;

/** Rounded lavender tab bar with Home / Pets / Themes. */
export function TabBar({ state, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { styles, colors, theme } = useThemedStyles(makeStyles);
  const { toggles } = useStore();
  // Collection highlights Pets; Moods / Charging / Widgets highlight Home (as in the design)
  const current = state.routes[state.index]?.name;
  const activeName = current === 'pets' || current === 'themes' ? current : current === 'collection' ? 'pets' : 'index';
  return (
    <View style={[styles.bar, shadows.tabBar, { height: layout.tabBarHeight - 18 + Math.max(insets.bottom, 18) }]}>
      <View style={styles.row}>
        {TABS.map(({ name, label, Icon }) => {
          const active = activeName === name;
          const color = active ? theme.accent : colors.muted;
          return (
            <Pressable
              key={name}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              style={styles.tab}
              onPress={() => {
                if (toggles.haptic) tapHaptic();
                const route = state.routes.find((r) => r.name === name);
                if (route && !active) navigateToTab(route.key);
              }}
            >
              <Icon color={color} />
              <Text style={[styles.label, { color, fontFamily: active ? fonts.bodyBold : fonts.body }]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const makeStyles = (colors: ThemeColors) => StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.tabBar,
    borderTopLeftRadius: radii.tabBar,
    borderTopRightRadius: radii.tabBar,
    paddingTop: 10,
    paddingHorizontal: 12,
  },
  row: { flexDirection: 'row' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4, height: 60 },
  label: { fontSize: 15 },
});
