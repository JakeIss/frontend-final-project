import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import styles from './Logo.module.css';

function Logo() {
  return (
    <Link to={ROUTES.HOME} className={styles.logo}>
      Save<span>Point</span>
    </Link>
  );
}

export default Logo;