import { useState } from 'react';
import { Link } from 'react-router';
import { getGamePath } from '../../../constants/routes';
import { CartIcon, GamepadIcon, StarIcon, TrashIcon } from '../../../shared/Icons';
import { getGamePrice } from '../../../utils/catalog';
import styles from './WishlistItem.module.css';

const formatPrice = (value) => `$${value.toFixed(2)}`;

export default function WishlistItem({ game, onAddToCart, onRemove }) {
  const [failedCover, setFailedCover] = useState(null);
  const price = getGamePrice(game);
  const path = getGamePath(game.id);

  return (
    <li className={styles.item}>
      <Link to={path} className={styles.cover} aria-label={`View ${game.title}`}>
        {game.cover && failedCover !== game.cover ? (
          <img
            src={game.cover}
            alt={game.title}
            loading="lazy"
            onError={() => setFailedCover(game.cover)}
          />
        ) : (
          <span className={styles.placeholder} aria-hidden="true">
            <GamepadIcon size={32} />
          </span>
        )}
      </Link>

      <div className={styles.info}>
        <p className={styles.genres}>{game.genres.join(' / ')}</p>
        <h2 className={styles.title}>
          <Link to={path}>{game.title}</Link>
        </h2>
        <span className={styles.rating}>
          <StarIcon size={14} /> {game.rating.toFixed(1)}
        </span>
      </div>

      <div className={styles.buy}>
        <div className={styles.prices}>
          {game.discount > 0 && (
            <span className={styles.oldRow}>
              <span className={styles.discount}>-{game.discount}%</span>
              <del className={styles.oldPrice}>{formatPrice(game.price)}</del>
            </span>
          )}
          <strong className={styles.price}>{formatPrice(price)}</strong>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.cart} onClick={() => onAddToCart(game)}>
            <CartIcon /> Add to cart
          </button>
          <button
            type="button"
            className={styles.remove}
            onClick={() => onRemove(game.id)}
            aria-label={`Remove ${game.title} from wishlist`}
            title="Remove from wishlist"
          >
            <TrashIcon size={19} />
          </button>
        </div>
      </div>
    </li>
  );
}