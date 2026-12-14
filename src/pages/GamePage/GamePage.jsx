import { useEffect } from 'react';
import { useParams } from 'react-router';
import Breadcrumbs from '../../widgets/Breadcrumbs';
import GameHero from '../../widgets/GameHero';
import GameGallery from '../../widgets/GameGallery';
import GameAbout from '../../widgets/GameAbout';
import SystemRequirements from '../../widgets/SystemRequirements';
import GameCollection from '../../widgets/GameCollection';
import GameDataState from '../../shared/GameDataState';
import NotFoundPage from '../NotFoundPage';
import useFetch from '../../hooks/useFetch';
import { GAMES_API_URL } from '../../constants/api';
import { ROUTES } from '../../constants/routes';
import { rememberGame } from '../../utils/recentGames';
import { getSimilarGames } from '../../utils/similarGames';
import styles from './GamePage.module.css';

function GameContent({ games, id }) {
  const game = games.find((item) => item.id === id);

  useEffect(() => {
    if (game) rememberGame(game.id);
  }, [game]);

  if (!game) return <NotFoundPage />;

  const similarGames = getSimilarGames(games, game);
  const breadcrumbs = [
    { label: 'Home', to: ROUTES.HOME },
    { label: 'Store', to: ROUTES.STORE },
    { label: game.title },
  ];

  return (
    <div className={styles.page}>
      <Breadcrumbs items={breadcrumbs} />
      <GameHero game={game} />
      <GameGallery title={game.title} screenshots={game.screenshots ?? []} />
      <GameAbout game={game} />
      <SystemRequirements requirements={game.systemRequirements} />
      {similarGames.length > 0 && (
        <GameCollection title="Similar games" games={similarGames} />
      )}
    </div>
  );
}

export default function GamePage() {
  const { id } = useParams();
  const request = useFetch(GAMES_API_URL);

  return (
    <GameDataState request={request}>
      {(games) => <GameContent key={id} games={games} id={id} />}
    </GameDataState>
  );
}