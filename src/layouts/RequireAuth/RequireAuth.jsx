import { Navigate, Outlet, useLocation } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../context/AuthContext';

// Страницы только для авторизованных пользователей
function RequireAuth() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
}

export default RequireAuth;