import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { ArrowRightIcon, GamepadIcon } from '../../shared/Icons';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <section className={styles.page} aria-labelledby="not-found-title">
      <div className={styles.panel}>
        <GamepadIcon className={styles.icon} size={38} />
        <p className={styles.code}>404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p className={styles.description}>This page does not exist or may have moved. Your next adventure is still waiting.</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to={ROUTES.HOME}>Back to home <ArrowRightIcon size={18} /></Link>
          <Link className={styles.secondary} to={ROUTES.STORE}>Browse store</Link>
        </div>
      </div>
    </section>
  );
}
