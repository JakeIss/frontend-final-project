import ThemeSwitcher from './shared/ThemeSwitcher';
import styles from './App.module.css';

export default function App() {
  return (
    <main className={styles.root}>
      <h1 className={styles.logo}>Save<span>Point</span></h1>
      <ThemeSwitcher />
    </main>
  );
}
