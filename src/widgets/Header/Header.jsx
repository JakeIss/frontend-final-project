import { useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { NAV_LINKS } from '../../constants/navigation';
import { useAuth } from '../../context/AuthContext';
import useClickOutside from '../../hooks/useClickOutside';
import Logo from '../../shared/Logo';
import ThemeSwitcher from '../../shared/ThemeSwitcher';
import {
  SearchIcon,
  CloseIcon,
  HeartIcon,
  CartIcon,
  UserIcon,
  ChevronDownIcon,
} from '../../shared/Icons';
import styles from './Header.module.css';

function Header() {
  const { user, isAuthenticated, logout } = useAuth();

  const navigate = useNavigate();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const searchRef = useRef(null);
  const menuRef = useRef(null);

  useClickOutside(searchRef, () => setIsSearchOpen(false));
  useClickOutside(menuRef, () => setIsMenuOpen(false));

  // Для гостей защищённые страницы ведут на вход
  const getTarget = (to, requiresAuth) =>
    requiresAuth && !isAuthenticated ? ROUTES.LOGIN : to;

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`${ROUTES.STORE}?q=${encodeURIComponent(trimmed)}`);
    setIsSearchOpen(false);
    setQuery('');
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Escape') setIsSearchOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate(ROUTES.HOME);
  };

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />

        <nav className={styles.nav} aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={getTarget(link.to, link.requiresAuth)}
              end={link.to === ROUTES.HOME}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <div className={styles.search} ref={searchRef}>
            {isSearchOpen && (
              <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Search games..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  autoFocus
                />
              </form>
            )}
            <button
              type="button"
              className={styles.iconButton}
              onClick={() => setIsSearchOpen((prev) => !prev)}
              aria-label={isSearchOpen ? 'Close search' : 'Open search'}
            >
              {isSearchOpen ? <CloseIcon /> : <SearchIcon />}
            </button>
          </div>

          <Link
            to={getTarget(ROUTES.WISHLIST, true)}
            className={styles.iconButton}
            aria-label="Wishlist"
          >
            <HeartIcon />
          </Link>

          <Link
            to={getTarget(ROUTES.CART, true)}
            className={styles.iconButton}
            aria-label="Cart"
          >
            <CartIcon />
          </Link>

          <ThemeSwitcher />

          {isAuthenticated ? (
            <div className={styles.profile} ref={menuRef}>
              <button
                type="button"
                className={styles.profileButton}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label="Open profile menu"
                aria-haspopup="menu"
                aria-expanded={isMenuOpen}
              >
                <span className={styles.avatar}>
                  <UserIcon />
                </span>
                <span className={styles.nickname}>{user.nickname}</span>
                <span
                  className={`${styles.chevron} ${isMenuOpen ? styles.chevronOpen : ''}`}
                >
                  <ChevronDownIcon />
                </span>
              </button>

              {isMenuOpen && (
                <div className={styles.dropdown}>
                  <Link
                    to={ROUTES.PROFILE}
                    className={styles.dropdownItem}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <Link
                    to={ROUTES.PROFILE}
                    className={styles.dropdownItem}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Settings
                  </Link>
                  <button
                    type="button"
                    className={styles.dropdownItem}
                    onClick={handleLogout}
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authButtons}>
              <Link to={ROUTES.LOGIN} className={styles.loginButton}>
                Log in
              </Link>
              <Link to={ROUTES.REGISTER} className={styles.signupButton}>
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;