import { useId } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import useWishlistActions from '../../hooks/useWishlistActions';
import useCartActions from '../../hooks/useCartActions';
import { ArrowRightIcon } from '../../shared/Icons';
import GameCard from '../../entities/game/GameCard';
import styles from './GameCollection.module.css';

export default function GameCollection({ title, games, browsePath = ROUTES.STORE }) {
  const headingId = useId();
  const { isWishlisted, onToggleWishlist } = useWishlistActions();
  const { isInCart, isInLibrary, onAddToCart } = useCartActions();
  

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div className={styles.sectionHeader}>
        <h2 id={headingId}>{title}</h2>
        <Link to={browsePath}>Browse all <ArrowRightIcon size={16} /></Link>
      </div>
      <div className={styles.grid}>
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            isWishlisted={isWishlisted(game.id)}
            onToggleWishlist={onToggleWishlist}
            isInCart={isInCart(game.id)}
            isOwned={isInLibrary(game.id)}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}