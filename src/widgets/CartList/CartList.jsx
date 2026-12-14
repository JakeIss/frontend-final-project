import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useLibrary } from '../../context/LibraryContext';
import CheckoutModal from './CheckoutModal';
import { getGamePrice } from '../../utils/catalog';
import CartItem from '../../entities/game/CartItem';
import styles from './CartList.module.css';

const toCents = (value) => Math.round(value * 100);
const formatCents = (cents) => `$${(cents / 100).toFixed(2)}`;

export default function CartList({ games }) {
  const { items, removeFromCart, removeManyFromCart, toggleSelected, setAllSelected } = useCart();
  const { addToWishlist, removeManyFromWishlist } = useWishlist();
  const { addManyToLibrary } = useLibrary();

  const entries = useMemo(() => {
    const byId = new Map(games.map((game) => [game.id, game]));
    return items
      .map((item) => ({ game: byId.get(item.id), selected: item.selected, addedAt: item.addedAt }))
      .filter((entry) => entry.game)
      .sort((a, b) => b.addedAt - a.addedAt);
  }, [games, items]);

  const count = entries.length;
  const selectedEntries = entries.filter((entry) => entry.selected);
  const selectedCount = selectedEntries.length;
  const allSelected = count > 0 && selectedCount === count;

  const originalCents = selectedEntries.reduce((sum, { game }) => sum + toCents(game.price), 0);
  const totalCents = selectedEntries.reduce((sum, { game }) => sum + toCents(getGamePrice(game)), 0);
  const discountCents = originalCents - totalCents;

  const [order, setOrder] = useState(null);

  function handleMoveToWishlist(id) {
    addToWishlist(id);
    removeFromCart(id);
  }

  function handleRemoveSelected() {
    removeManyFromCart(selectedEntries.map(({ game }) => game.id));
  }

  function handleBuy() {
    setOrder({
      games: selectedEntries.map(({ game }) => game),
      totalCents,
    });
  }

  function handleConfirm() {
    const ids = order.games.map((game) => game.id);
    addManyToLibrary(ids);
    removeManyFromCart(ids);
    removeManyFromWishlist(ids);
  }

  function handleCloseCheckout() {
    setOrder(null);
  }

  return (
    <section className={styles.cart} aria-labelledby="cart-title">
      <header className={styles.header}>
        <h1 id="cart-title">Cart</h1>
        <span className={styles.count}>
          {count} {count === 1 ? 'game' : 'games'}
        </span>
      </header>

      {count > 0 ? (
        <div className={styles.layout}>
          <div className={styles.main}>
            <div className={styles.toolbar}>
              <label className={styles.selectAll}>
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(element) => {
                    if (element) element.indeterminate = selectedCount > 0 && !allSelected;
                  }}
                  onChange={(event) => setAllSelected(event.target.checked)}
                />
                <span>Select all</span>
              </label>
              <span className={styles.selectedInfo} role="status">
                {selectedCount} of {count} selected
              </span>
              <button
                type="button"
                className={styles.removeSelected}
                disabled={selectedCount === 0}
                onClick={handleRemoveSelected}
              >
                Remove selected
              </button>
            </div>

            <ul className={styles.list}>
              {entries.map(({ game, selected }) => (
                <CartItem
                  key={game.id}
                  game={game}
                  selected={selected}
                  onToggle={toggleSelected}
                  onRemove={removeFromCart}
                  onMoveToWishlist={handleMoveToWishlist}
                />
              ))}
            </ul>
          </div>

          <aside className={styles.summary} aria-label="Order summary">
            <h2>Order summary</h2>
            <dl className={styles.rows}>
              <div className={styles.row}>
                <dt>Original price</dt>
                <dd>{formatCents(originalCents)}</dd>
              </div>
              <div className={styles.row}>
                <dt>Discount</dt>
                <dd className={discountCents > 0 ? styles.saving : ''}>
                  {discountCents > 0 ? `-${formatCents(discountCents)}` : formatCents(0)}
                </dd>
              </div>
              <div className={`${styles.row} ${styles.total}`}>
                <dt>Total</dt>
                <dd>{formatCents(totalCents)}</dd>
              </div>
            </dl>
            <button
              type="button"
              className={styles.buy}
              disabled={selectedCount === 0}
              onClick={handleBuy}
            >
              Buy {selectedCount > 0 ? `(${selectedCount})` : ''}
            </button>
            {selectedCount === 0 && (
              <p className={styles.hint}>Select at least one game to continue.</p>
            )}
          </aside>
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>Your cart is empty</h2>
          <p>Add games to your cart and they will appear here.</p>
          <Link to={ROUTES.STORE} className={styles.browse}>Browse store</Link>
        </div>
      )}

      {order && (
        <CheckoutModal
          games={order.games}
          totalCents={order.totalCents}
          onConfirm={handleConfirm}
          onClose={handleCloseCheckout}
        />
      )}
    </section>
  );
}