import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gamepad2, Heart, ShoppingCart, Star } from 'lucide-react';
import styles from './GameCard.module.css';

export default function GameCard({
  game,
  detailsPath = `/games/${game.id}`,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
}) {
  const [failedCover, setFailedCover] = useState(null);
  const price = game.price * (1 - game.discount / 100);
  const formatPrice = (value) => `$${value.toFixed(2)}`;

  return (
    <article className={styles.card}>
      <div className={styles.artwork}>
        <Link to={detailsPath} className={styles.coverLink} aria-label={`View ${game.title}`}>
          {game.cover && failedCover !== game.cover ? (
            <img
              className={styles.cover}
              src={game.cover}
              alt={game.title}
              loading="lazy"
              onError={() => setFailedCover(game.cover)}
            />
          ) : (
            <div className={styles.placeholder} aria-hidden="true">
              <Gamepad2 size={40} />
              <span>{game.title}</span>
            </div>
          )}
        </Link>
        {game.discount > 0 && <span className={styles.discount}>-{game.discount}%</span>}
        {onToggleWishlist && (
          <button
            type="button"
            className={styles.wishlist}
            onClick={() => onToggleWishlist(game.id)}
            aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${game.title} ${isWishlisted ? 'from' : 'to'} wishlist`}
            aria-pressed={isWishlisted}
          >
            <Heart size={19} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.genre}>{game.genres.join(' / ')}</span>
          <span className={styles.rating}><Star size={14} /> {game.rating.toFixed(1)}</span>
        </div>
        <h3 className={styles.title}><Link to={detailsPath}>{game.title}</Link></h3>
        <div className={styles.bottom}>
          <div className={styles.prices}>
            {game.discount > 0 && <del className={styles.oldPrice}>{formatPrice(game.price)}</del>}
            <strong className={styles.price}>{formatPrice(price)}</strong>
          </div>
          {onAddToCart && (
            <button
              type="button"
              className={styles.cart}
              aria-label={`Add ${game.title} to cart`}
              onClick={() => onAddToCart(game.id)}
            >
              <ShoppingCart size={19} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
