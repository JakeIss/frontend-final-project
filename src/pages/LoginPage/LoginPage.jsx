import { Link, useLocation } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { LOGIN_FIELDS } from '../../constants/authForms';
import { useAuth } from '../../context/AuthContext';
import { validateLoginForm } from '../../utils/validators';
import AuthForm from '../../widgets/AuthForm';

function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();

  return (
    <AuthForm
      title="Welcome back"
      subtitle="Log in to access your library, wishlist and cart."
      fields={LOGIN_FIELDS}
      validate={validateLoginForm}
      onSubmit={login}
      submitLabel="Log in"
      footer={
        <>
          Don't have an account?{' '}
          <Link to={ROUTES.REGISTER} state={location.state}>
            Sign up
          </Link>
        </>
      }
    />
  );
}

export default LoginPage;