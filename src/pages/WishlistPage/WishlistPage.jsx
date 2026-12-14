import WishlistList from '../../widgets/WishlistList';
import GameDataState from '../../shared/GameDataState';
import useFetch from '../../hooks/useFetch';
import { GAMES_API_URL } from '../../constants/api';
import styles from './WishlistPage.module.css';

export default function WishlistPage() {
  const request = useFetch(GAMES_API_URL);

  return (
    <div className={styles.page}>
      <GameDataState request={request}>
        {(games) => <WishlistList games={games} />}
      </GameDataState>
    </div>
  );
}