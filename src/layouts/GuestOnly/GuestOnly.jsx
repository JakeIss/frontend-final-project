import { Navigate, Outlet, useLocation } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../context/AuthContext';

// Страницы только для гостей (вход, регистрация)
function GuestOnly() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (isAuthenticated) {
    const from = location.state?.from;
    const redirectTo = from ? `${from.pathname}${from.search}` : ROUTES.HOME;
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
}

export default GuestOnly;