import ProfilePage from './pages/ProfilePage';
import { BrowserRouter, Routes, Route } from 'react-router';
import { ROUTES } from './constants/routes';
import MainLayout from './layouts/MainLayout';
import GuestOnly from './layouts/GuestOnly';
import RequireAuth from './layouts/RequireAuth';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import DealsPage from './pages/DealsPage';
import NotFoundPage from './pages/NotFoundPage';
import RecentGameTracker from './widgets/RecentGameTracker';
import Register from './pages/Register';
import Login from './pages/Login';
import Placeholder from './pages/Placeholder';
import About from './pages/About';
import Contact from './pages/Contact';
import GamePage from './pages/GamePage';
import WishlistPage from './pages/WishlistPage';
import CartPage from './pages/CartPage';
import LibraryPage from './pages/LibraryPage';
import styles from './App.module.css';
import './App.module.css';

export default function App() {
  return (
    <BrowserRouter>
      <RecentGameTracker />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT} element={<About />} />
          <Route path={ROUTES.CONTACT} element={<Contact />} />
          <Route path={ROUTES.STORE} element={<StorePage />} />
          <Route path={ROUTES.GAME} element={<GamePage />} />
          <Route path={ROUTES.DEALS} element={<DealsPage />} />
          <Route path="*" element={<NotFoundPage />} />

          <Route element={<GuestOnly />}>
            <Route path={ROUTES.REGISTER} element={<Register />} />
            <Route path={ROUTES.LOGIN} element={<Login />} />
          </Route>

          <Route element={<RequireAuth />}>
            <Route path={ROUTES.LIBRARY} element={<LibraryPage />} />
            <Route path={ROUTES.WISHLIST} element={<WishlistPage />} />
            <Route path={ROUTES.CART} element={<CartPage />} />
            <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}