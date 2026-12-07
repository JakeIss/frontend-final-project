import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { FOOTER_COLUMNS } from '../../constants/navigation';
import Logo from '../../shared/Logo/Logo';
import styles from './Footer.module.css';

function Footer() {
  // TODO: заменить на значение из AuthContext, когда будет авторизация
  const isAuthenticated = false;

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.tagline}>Your next favorite game starts here.</p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className={styles.column}>
              <h3 className={styles.columnTitle}>{column.title}</h3>
              <ul className={styles.list}>
                {column.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a href={link.href} className={styles.link}>
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={
                          link.requiresAuth && !isAuthenticated
                            ? ROUTES.LOGIN
                            : link.to
                        }
                        className={styles.link}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © 2026 SavePoint. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;