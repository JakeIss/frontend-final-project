import { games } from '../../data/games';
import { getGamePrice } from '../../utils/catalog';
import styles from './DealsSummary.module.css';

const deals = games.filter((game) => game.discount > 0);
const maxDiscount = Math.max(0, ...deals.map((game) => game.discount));
const bestSaving = Math.max(0, ...deals.map((game) => game.price - getGamePrice(game)));

export default function DealsSummary() {
  if (!deals.length) return null;

  return (
    <section className={styles.banner} aria-label="Current offers">
      <div>
        <p className={styles.eyebrow}>Special offers</p>
        <h2>More games. Less spending.</h2>
        <p className={styles.description}>Discover discounts across the SavePoint catalog.</p>
      </div>
      <div className={styles.stats}>
        <div><strong>{maxDiscount}%</strong><span>Maximum discount</span></div>
        <div><strong>{deals.length}</strong><span>Games on sale</span></div>
        <div><strong>${bestSaving.toFixed(2)}</strong><span>Max saving on one game</span></div>
      </div>
    </section>
  );
}
