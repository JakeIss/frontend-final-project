import { useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { REGISTER_FIELDS } from '../../constants/authForms';
import { AUTH_SUCCESS } from '../../constants/authMessages';
import { useAuth } from '../../context/AuthContext';
import { validateRegisterForm } from '../../utils/validators';
import AuthForm from '../../widgets/AuthForm';

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const goToLogin = useCallback(() => {
    navigate(ROUTES.LOGIN, { state: location.state });
  }, [navigate, location.state]);

  return (
    <AuthForm
      title="Create account"
      subtitle="Join SavePoint to build your game library."
      fields={REGISTER_FIELDS}
      validate={validateRegisterForm}
      onSubmit={register}
      onSuccess={goToLogin}
      submitLabel="Sign up"
      successMessage={AUTH_SUCCESS.REGISTERED}
      footer={
        <>
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} state={location.state}>
            Log in
          </Link>
        </>
      }
    />
  );
}

export default RegisterPage;