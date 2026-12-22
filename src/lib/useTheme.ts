import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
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
    const toggle = () => setTheme(getHydratedTheme() === 'dark' ? 'light' : 'dark');
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toggle();
      return;
    }

    const button = document.getElementById('theme-toggle')?.getBoundingClientRect();
    if (button) {
      document.documentElement.style.setProperty(
        '--theme-origin',
        `${button.left + button.width / 2}px ${button.top + button.height / 2}px`,
      );
    }
    document.startViewTransition(() => flushSync(toggle));
  }, [setTheme]);

  return { theme, setTheme, toggleTheme };
}
