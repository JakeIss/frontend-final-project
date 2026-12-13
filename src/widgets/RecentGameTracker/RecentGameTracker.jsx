import { useEffect } from 'react';
import { useMatch } from 'react-router';
import { games } from '../../data/games';
import { rememberGame } from '../../utils/recentGames';

// Observe navigation without changing the game details page owned by the teammate.
export default function RecentGameTracker() {
  const match = useMatch('/games/:id');
  const id = match?.params.id;

  useEffect(() => {
    if (id && games.some((game) => game.id === id)) rememberGame(id);
  }, [id]);

  return null;
}
