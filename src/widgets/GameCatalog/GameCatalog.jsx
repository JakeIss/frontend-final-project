import { useSearchParams } from 'react-router';
import { games } from '../../data/games';
import GameCard from '../../entities/game/GameCard';
import styles from './GameCatalog.module.css';

export default function GameCatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = (searchParams.get('q') ?? '').trim();
  const normalizedQuery = query.toLowerCase();
  const visibleGames = games.filter((game) =>
    game.title.toLowerCase().includes(normalizedQuery)
  );

  function clearSearch() {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('q');
    setSearchParams(nextParams);
  }

  return (
    <section className={styles.catalog} aria-labelledby="catalog-title">
      <header className={styles.header}>
        <h1 id="catalog-title">Store</h1>
        <p>Discover your next favorite game.</p>
      </header>

      <div className={styles.toolbar}>
        <p role="status">
          {query ? `${visibleGames.length} results for “${query}”` : `${visibleGames.length} games`}
        </p>
        {query && (
          <button type="button" className={styles.clear} onClick={clearSearch}>
            Clear search
          </button>
        )}
      </div>

      {visibleGames.length > 0 ? (
        <div className={styles.grid}>
          {visibleGames.map((game) => <GameCard key={game.id} game={game} />)}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>No games found</h2>
          <p>Try a different game title using the search in the header.</p>
          {query && (
            <button type="button" className={styles.clear} onClick={clearSearch}>
              Show all games
            </button>
          )}
        </div>
      )}
    </section>
  );
}
