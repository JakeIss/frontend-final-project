import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { WISHLIST_DEFAULT_SORT, WISHLIST_SORT_OPTIONS } from '../../constants/wishlist';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { filterGames } from '../../utils/catalog';
import WishlistItem from '../../entities/game/WishlistItem';
import styles from './WishlistList.module.css';

export default function WishlistList({ games }) {
  const { items, removeFromWishlist, removeManyFromWishlist } = useWishlist();
  const { addToCart, addManyToCart } = useCart();
  const [sort, setSort] = useState(WISHLIST_DEFAULT_SORT);

  const wishlistGames = useMemo(() => {
    const byId = new Map(games.map((game) => [game.id, game]));
    const entries = items
      .map((item) => ({ game: byId.get(item.id), addedAt: item.addedAt }))
      .filter((entry) => entry.game);

    if (sort === WISHLIST_DEFAULT_SORT) {
      return entries.sort((a, b) => b.addedAt - a.addedAt).map((entry) => entry.game);
    }
    return filterGames(entries.map((entry) => entry.game), {
      q: '', genre: '', price: '', sale: false, sort,
    });
  }, [games, items, sort]);

  const count = wishlistGames.length;

  function handleAddToCart(game) {
    if (addToCart(game.id)) removeFromWishlist(game.id);
  }

  function handleAddAll() {
    const added = addManyToCart(wishlistGames.map((game) => game.id));
    if (added.length > 0) removeManyFromWishlist(added);
  }

  return (
    <section className={styles.wishlist} aria-labelledby="wishlist-title">
      <header className={styles.header}>
        <h1 id="wishlist-title">Wishlist</h1>
        <span className={styles.count}>
          {count} {count === 1 ? 'game' : 'games'}
        </span>
      </header>

      {count > 0 ? (
        <>
          <div className={styles.toolbar}>
            <label className={styles.sort}>
              <span>Sort by</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                {WISHLIST_SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <button type="button" className={styles.addAll} onClick={handleAddAll}>
              Add all to cart
            </button>
          </div>

          <ul className={styles.list}>
            {wishlistGames.map((game) => (
              <WishlistItem
                key={game.id}
                game={game}
                onAddToCart={handleAddToCart}
                onRemove={removeFromWishlist}
              />
            ))}
          </ul>
        </>
      ) : (
        <div className={styles.empty}>
          <h2>Your wishlist is empty</h2>
          <p>Save games you like and find them here later.</p>
          <Link to={ROUTES.STORE} className={styles.browse}>Browse store</Link>
        </div>
      )}
    </section>
  );
}