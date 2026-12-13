import GameCatalog from '../../widgets/GameCatalog';
import GameDataState from '../../shared/GameDataState';
import useFetch from '../../hooks/useFetch';
import { GAMES_API_URL } from '../../constants/api';

export default function StorePage() {
  const request = useFetch(GAMES_API_URL);
  return <GameDataState request={request}>{(games) => <GameCatalog games={games} />}</GameDataState>;
}
