import { useMemo } from 'react';
import { useStore } from '../state/store';
import { paletteFor, themeById, type ThemeColors } from './tokens';

/** The selected colour theme, with its derived colours / gradients / tints. */
export function useTheme() {
  const { themeId } = useStore();
  return useMemo(() => {
    const def = themeById(themeId);
    const p = paletteFor(themeId);
    return { ...def, colors: p.colors, gradients: p.gradients, moods: p.moods, toggles: p.toggles };
  }, [themeId]);
}

/** Theme-aware stylesheet: `const { styles, colors } = useThemedStyles(makeStyles)`. */
export function useThemedStyles<T>(make: (c: ThemeColors) => T) {
  const theme = useTheme();
  const styles = useMemo(() => make(theme.colors), [theme.colors]); // eslint-disable-line react-hooks/exhaustive-deps
  return { styles, colors: theme.colors, theme };
}
