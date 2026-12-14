import { useState } from 'react';
import { Link } from 'react-router';
import { getGamePath } from '../../../constants/routes';
import { GamepadIcon, HeartIcon, StarIcon, TrashIcon } from '../../../shared/Icons';
import { getGamePrice } from '../../../utils/catalog';
import styles from './CartItem.module.css';

const formatPrice = (value) => `$${value.toFixed(2)}`;

export default function CartItem({ game, selected, onToggle, onRemove, onMoveToWishlist }) {
  const [failedCover, setFailedCover] = useState(null);
  const price = getGamePrice(game);
  const path = getGamePath(game.id);

  return (
    <li className={`${styles.item} ${selected ? styles.selected : ''}`}>
      <input
        type="checkbox"
        className={styles.checkbox}
        checked={selected}
        onChange={() => onToggle(game.id)}
        aria-label={`Select ${game.title} for purchase`}
      />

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
            <GamepadIcon size={28} />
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
          <button
            type="button"
            className={styles.action}
            onClick={() => onMoveToWishlist(game.id)}
            aria-label={`Move ${game.title} to wishlist`}
            title="Move to wishlist"
          >
            <HeartIcon />
          </button>
          <button
            type="button"
            className={`${styles.action} ${styles.remove}`}
            onClick={() => onRemove(game.id)}
            aria-label={`Remove ${game.title} from cart`}
            title="Remove from cart"
          >
            <TrashIcon size={19} />
          </button>
        </div>
      </div>
    </li>
  );
}