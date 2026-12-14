import { useMemo } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { useLibrary } from '../../context/LibraryContext';
import { usePlaying } from '../../context/PlayingContext';
import LibraryCard from '../../entities/game/LibraryCard';
import styles from './LibraryGrid.module.css';

export default function LibraryGrid({ games }) {
  const { items, addPlaytime } = useLibrary();
  const { playingId, startedAt, play, stop } = usePlaying();

  const libraryGames = useMemo(() => {
    const byId = new Map(games.map((game) => [game.id, game]));
    return items
      .map((item) => ({
        game: byId.get(item.id),
        purchasedAt: item.purchasedAt,
        playedSeconds: item.playedSeconds,
      }))
      .filter((entry) => entry.game)
      .sort((a, b) => b.purchasedAt - a.purchasedAt);
  }, [games, items]);

  const count = libraryGames.length;

  // Сессия закончилась: сохраняем её время в общее
  function handleStop(id) {
    addPlaytime(id, stop(id));
  }

  return (
    <section className={styles.library} aria-labelledby="library-title">
      <header className={styles.header}>
        <h1 id="library-title">Library</h1>
        <span className={styles.count}>
          {count} {count === 1 ? 'game' : 'games'}
        </span>
      </header>

      {count > 0 ? (
        <div className={styles.grid}>
          {libraryGames.map(({ game, playedSeconds }) => (
            <LibraryCard
              key={game.id}
              game={game}
              playedSeconds={playedSeconds}
              startedAt={playingId === game.id ? startedAt : null}
              isPlaying={playingId === game.id}
              isBlocked={playingId !== null && playingId !== game.id}
              onPlay={play}
              onStop={handleStop}
            />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>Your library is empty</h2>
          <p>Games you buy will appear here.</p>
          <Link to={ROUTES.STORE} className={styles.browse}>Browse store</Link>
        </div>
      )}
    </section>
  );
}