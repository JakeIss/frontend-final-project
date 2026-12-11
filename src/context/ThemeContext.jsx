import { createContext, useContext, useLayoutEffect, useState } from 'react';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'game-store-theme';
const DEFAULT_THEME = 'volt';

export const THEMES = [
  { id: 'volt', label: 'Black & Volt' },
  { id: 'cherry', label: 'Black & Cherry' },
  { id: 'light', label: 'Light & Cobalt' },
];

function isValidTheme(theme) {
  return THEMES.some((item) => item.id === theme);
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isValidTheme(saved) ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // The theme still works when storage is unavailable.
    }
  }, [theme]);

  function changeTheme(nextTheme) {
    if (isValidTheme(nextTheme)) setTheme(nextTheme);
  }

  return (
    <ThemeContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}
