import { BrowserRouter, Routes, Route } from 'react-router';
import MainLayout from './layouts/MainLayot';
import styles from './App.module.css';
import HomePage from './pages/HomePage';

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