import FeaturedCarousel from '../../widgets/FeaturedCarousel';
import GameCollection from '../../widgets/GameCollection';
import RecentlyViewed from '../../widgets/RecentlyViewed';
import { games } from '../../data/games';
import { ROUTES } from '../../constants/routes';
import styles from './HomePage.module.css';

const topRated = [...games].sort((a, b) => b.rating - a.rating).slice(0, 4);
const deals = games.filter((game) => game.discount > 0)
  .sort((a, b) => b.discount - a.discount).slice(0, 4);

export default function HomePage() {
  return (
    <div className={styles.page}>
      <FeaturedCarousel />
      <GameCollection title="Top rated" games={topRated} />
      <GameCollection title="Special offers" games={deals} browsePath={ROUTES.DEALS} />
      <RecentlyViewed />
    </div>
  );
}
