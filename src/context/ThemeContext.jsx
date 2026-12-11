import { createContext, useContext, useLayoutEffect, useState } from 'react';
import {
  THEME,
  THEMES,
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
} from '../constants/themes';

const ThemeContext = createContext(null);

function isValidTheme(theme) {
  return THEMES.some((item) => item.id === theme);
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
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
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // The theme still works when storage is unavailable.
    }
  }, [theme]);

  function changeTheme(nextTheme) {
    if (isValidTheme(nextTheme)) setTheme(nextTheme);
  }

  function toggleTheme() {
    setTheme((prev) => (prev === THEME.DARK ? THEME.LIGHT : THEME.DARK));
  }

  return (
    <ThemeContext.Provider value={{ theme, changeTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}