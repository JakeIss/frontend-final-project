import LibraryGrid from '../../widgets/LibraryGrid';
import GameDataState from '../../shared/GameDataState';
import useFetch from '../../hooks/useFetch';
import { GAMES_API_URL } from '../../constants/api';
import styles from './LibraryPage.module.css';

export default function LibraryPage() {
  const request = useFetch(GAMES_API_URL);

  return (
    <div className={styles.page}>
      <GameDataState request={request}>
        {(games) => <LibraryGrid games={games} />}
      </GameDataState>
    </div>
  );
}