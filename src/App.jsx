import { BrowserRouter, Routes, Route } from 'react-router';
import MainLayout from './layouts/MainLayot/MainLayout';
import ThemeSwitcher from './shared/ThemeSwitcher/ThemeSwitcher';
import styles from './App.module.css';
import HomePage from './pages/HomePage/HomePage.jsx';

function HomePlaceholder() {
  return (
    <div className={styles.root}>
      <h1 className={styles.logo}>Save<span>Point</span></h1>
      <ThemeSwitcher />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}