import DealsSummary from '../../widgets/DealsSummary';
import GameCatalog from '../../widgets/GameCatalog';
import GameDataState from '../../shared/GameDataState';
import useFetch from '../../hooks/useFetch';
import { GAMES_API_URL } from '../../constants/api';
import styles from './DealsPage.module.css';

export default function DealsPage() {
  const request = useFetch(GAMES_API_URL);
  return (
    <GameDataState request={request}>
      {(games) => (
        <div className={styles.page}>
          <DealsSummary games={games} />
          <GameCatalog games={games} dealsOnly />
        </div>
      )}
    </GameDataState>
  );
}
