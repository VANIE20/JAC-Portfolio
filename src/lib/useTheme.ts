import { useCallback, useEffect, useState } from 'react';
import {
  type Theme,
  persistTheme,
  readStoredTheme,
  resolveInitialTheme,
} from './theme';

function getHydratedTheme(): Theme {
  if (typeof document === 'undefined') return 'dark';
  const current = document.documentElement.dataset.theme;
  if (current === 'light' || current === 'dark') {
    return current;
  }
  return resolveInitialTheme(readStoredTheme(), true);
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getHydratedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next;
    persistTheme(next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      persistTheme(next);
      return next;
    });
  }, []);

  return { theme, setTheme, toggleTheme };
}
