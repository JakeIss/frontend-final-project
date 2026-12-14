import { useLocation, useNavigate } from 'react-router';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export default function useWishlistActions() {
  const { isAuthenticated } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  // Гость уходит на вход, после входа вернётся на эту страницу
  function onToggleWishlist(id) {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: location } });
      return;
    }
    toggleWishlist(id);
  }

  return { isWishlisted, onToggleWishlist };
}