import CartList from '../../widgets/CartList';
import GameDataState from '../../shared/GameDataState';
import useFetch from '../../hooks/useFetch';
import { GAMES_API_URL } from '../../constants/api';
import styles from './CartPage.module.css';

export default function CartPage() {
  const request = useFetch(GAMES_API_URL);

  return (
    <div className={styles.page}>
      <GameDataState request={request}>
        {(games) => <CartList games={games} />}
      </GameDataState>
    </div>
  );
}