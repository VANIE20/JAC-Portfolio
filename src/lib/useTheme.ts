import { useCallback, useEffect, useState } from 'react';
import {
  type Theme,
  persistTheme,
  readStoredTheme,
  resolveInitialTheme,
} from './theme';

function getHydratedTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  const current = document.documentElement.dataset.theme;
  if (current === 'light' || current === 'dark') {
    return current;
  }
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return resolveInitialTheme(readStoredTheme(), prefersDark);
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getHydratedTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event: MediaQueryListEvent) => {
      const stored = readStoredTheme();
      if (stored !== 'light' && stored !== 'dark') {
        const next: Theme = event.matches ? 'dark' : 'light';
        document.documentElement.dataset.theme = next;
        setThemeState(next);
      }
    };

    media.addEventListener('change', handleSystemChange);
    return () => media.removeEventListener('change', handleSystemChange);
  }, []);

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
