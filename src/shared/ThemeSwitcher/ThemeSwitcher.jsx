import { THEMES, useTheme } from '../../context/ThemeContext';
import styles from './ThemeSwitcher.module.css';

export default function ThemeSwitcher() {
  const { theme, changeTheme } = useTheme();

  return (
    <label className={styles.root}>
      <span>Theme</span>
      <select
        className={styles.select}
        value={theme}
        onChange={(event) => changeTheme(event.target.value)}
      >
        {THEMES.map(({ id, label }) => (
          <option key={id} value={id}>{label}</option>
        ))}
      </select>
    </label>
  );
}
