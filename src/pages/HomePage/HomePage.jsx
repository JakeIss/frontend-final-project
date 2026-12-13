import FeaturedCarousel from '../../widgets/FeaturedCarousel';
import GameCollection from '../../widgets/GameCollection';
import RecentlyViewed from '../../widgets/RecentlyViewed';
import GameDataState from '../../shared/GameDataState';
import useFetch from '../../hooks/useFetch';
import { GAMES_API_URL } from '../../constants/api';
import { ROUTES } from '../../constants/routes';
import styles from './HomePage.module.css';

function HomeContent({ games }) {
  const topRated = [...games].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const deals = games.filter((game) => game.discount > 0)
    .sort((a, b) => b.discount - a.discount).slice(0, 4);

  return (
    <div className={styles.page}>
      <FeaturedCarousel games={games} />
      <GameCollection title="Top rated" games={topRated} />
      {deals.length > 0 && <GameCollection title="Special offers" games={deals} browsePath={ROUTES.DEALS} />}
      <RecentlyViewed games={games} />
    </div>
  );
}

export default function HomePage() {
  const request = useFetch(GAMES_API_URL);
  return <GameDataState request={request}>{(games) => <HomeContent games={games} />}</GameDataState>;
}
