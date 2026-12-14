import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { useAuth } from '../../context/AuthContext';
import { getGamePrice } from '../../utils/catalog';
import { useCart } from '../../context/CartContext';
import { useLibrary } from '../../context/LibraryContext';
import {
  CalendarIcon,
  CartIcon,
  CheckIcon,
  CodeIcon,
  GamepadIcon,
  HeartIcon,
  StarIcon,
} from '../../shared/Icons';
import { useWishlist } from '../../context/WishlistContext';
import styles from './GameHero.module.css';

const formatPrice = (value) => `$${value.toFixed(2)}`;

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function GameHero({ game }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [failedCover, setFailedCover] = useState(null);
  const { isWishlisted: checkWishlisted, toggleWishlist } = useWishlist();
  const isWishlisted = checkWishlisted(game.id);

  const price = getGamePrice(game);
  const releaseDate = formatDate(game.releaseDate);
  const { isInCart, addToCart } = useCart();
  const { isInLibrary } = useLibrary();
  const owned = isInLibrary(game.id);
  const inCart = isInCart(game.id);

  // Гость уходит на вход, после входа вернётся на эту страницу
  function requireAuth(action) {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN, { state: { from: location } });
      return;
    }
    action();
  }

  function handleAddToCart() {
    requireAuth(() => addToCart(game.id));
  }

  function handleToggleWishlist() {
    requireAuth(() => toggleWishlist(game.id));
  }

  return (
    <section className={styles.hero} aria-labelledby="game-title">
      <div className={styles.artwork}>
        {game.cover && failedCover !== game.cover ? (
          <img
            src={game.cover}
            alt={game.title}
            onError={() => setFailedCover(game.cover)}
          />
        ) : (
          <div className={styles.placeholder} aria-hidden="true">
            <GamepadIcon size={56} />
          </div>
        )}
        {game.discount > 0 && <span className={styles.badge}>-{game.discount}%</span>}
      </div>

      <div className={styles.info}>
        <p className={styles.genres}>{game.genres.join(' / ')}</p>
        <h1 id="game-title" className={styles.title}>{game.title}</h1>

        <ul className={styles.facts}>
          <li>
            <StarIcon size={18} className={styles.star} />
            <span>{game.rating.toFixed(1)}</span>
          </li>
          {game.developer && (
            <li>
              <CodeIcon size={18} />
              <span>{game.developer}</span>
            </li>
          )}
          {releaseDate && (
            <li>
              <CalendarIcon size={18} />
              <span>{releaseDate}</span>
            </li>
          )}
        </ul>

        <div className={styles.purchase}>
          <div className={styles.prices}>
            {game.discount > 0 && (
              <>
                <span className={styles.discount}>-{game.discount}%</span>
                <del className={styles.oldPrice}>{formatPrice(game.price)}</del>
              </>
            )}
            <strong className={styles.price}>{formatPrice(price)}</strong>
          </div>

          <div className={styles.actions}>
            {owned ? (
              <span className={styles.owned}>
                <CheckIcon size={18} /> In library
              </span>
            ) : inCart ? (
              <Link to={ROUTES.CART} className={styles.inCart}>
                <CheckIcon size={18} /> In cart
              </Link>
            ) : (
              <button type="button" className={styles.primary} onClick={handleAddToCart}>
                <CartIcon /> Add to cart
              </button>
            )}
            {!owned && (
              <button
                type="button"
                className={styles.secondary}
                onClick={handleToggleWishlist}
                aria-pressed={isWishlisted}
              >
                <HeartIcon /> {isWishlisted ? 'In wishlist' : 'Add to wishlist'}
              </button>
            )}
          </div>
        </div>

        {game.description && (
          <div className={styles.about}>
            <h2 className={styles.aboutHeading}>About this game</h2>
            <p className={styles.description}>{game.description}</p>
          </div>
        )}
      </div>
    </section>
  );
}