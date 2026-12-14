import { useState } from 'react';
import { Link } from 'react-router';
import { GamepadIcon, HeartIcon, CartIcon, StarIcon, CheckIcon } from '../../../shared/Icons';
import { getGamePrice } from '../../../utils/catalog';
import styles from './GameCard.module.css';

export default function GameCard({
  game,
  detailsPath = `/games/${game.id}`,
  onAddToCart,
  onToggleWishlist,
  isWishlisted = false,
  isInCart = false,
  isOwned = false,
}) {
  const [failedCover, setFailedCover] = useState(null);
  const price = getGamePrice(game);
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
              <GamepadIcon size={40} />
              <span>{game.title}</span>
            </div>
          )}
        </Link>
        {game.discount > 0 && <span className={styles.discount}>-{game.discount}%</span>}
        {onToggleWishlist && !isOwned && (
          <button
            type="button"
            className={styles.wishlist}
            onClick={() => onToggleWishlist(game.id)}
            aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${game.title} ${isWishlisted ? 'from' : 'to'} wishlist`}
            aria-pressed={isWishlisted}
          >
            <HeartIcon />
          </button>
        )}
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.genre}>{game.genres.join(' / ')}</span>
          <span className={styles.rating}><StarIcon size={14} /> {game.rating.toFixed(1)}</span>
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
              aria-label={
                isOwned
                  ? `${game.title} is in your library`
                  : isInCart
                    ? `${game.title} is in your cart`
                    : `Add ${game.title} to cart`
              }
              disabled={isInCart || isOwned}
              onClick={() => onAddToCart(game.id)}
            >
              {isInCart || isOwned ? <CheckIcon /> : <CartIcon />}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
