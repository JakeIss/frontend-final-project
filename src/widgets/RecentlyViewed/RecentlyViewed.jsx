import { useState } from 'react';
import { games } from '../../data/games';
import { RECENT_GAMES_PREVIEW } from '../../constants/recentGames';
import { getRecentGames } from '../../utils/recentGames';
import GameCollection from '../GameCollection';

export default function RecentlyViewed() {
  const [recentGames] = useState(() => getRecentGames(games).slice(0, RECENT_GAMES_PREVIEW));
  if (!recentGames.length) return null;
  return <GameCollection title="Recently viewed" games={recentGames} />;
}
