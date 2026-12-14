import { useLocation, useNavigate } from 'react-router';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLibrary } from '../context/LibraryContext';

export default function useCartActions() {
  const { isAuthenticated } = useAuth();
  const { isInCart, addToCart } = useCart();
  const { isInLibrary } = useLibrary();
  const navigate = useNavigate();
  const location = useLocation();

  // Гость уходит на вход, после входа вернётся на эту страницу
  function onAddToCart(id) {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: location } });
      return;
    }
    addToCart(id);
  }

  return { isInCart, isInLibrary, onAddToCart };
}