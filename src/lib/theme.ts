export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'jhuvanie-theme';

export function resolveInitialTheme(
  stored: string | null | undefined,
  _prefersDark = true,
): Theme {
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return 'dark';
}

export function readStoredTheme(): string | null {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function persistTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage write errors in restricted browsing modes.
  }
}
