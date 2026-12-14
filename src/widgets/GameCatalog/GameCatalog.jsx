import { memo, useId, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { CATALOG_PARAMS, SEARCH_DEBOUNCE_MS } from '../../constants/catalog';
import useDebouncedValue from '../../hooks/useDebouncedValue';
import useWishlistActions from '../../hooks/useWishlistActions';
import useCartActions from '../../hooks/useCartActions';
import { filterGames, getCatalogFilters, getGameGenres } from '../../utils/catalog';
import GameCard from '../../entities/game/GameCard';
import CatalogFilters from './CatalogFilters';
import styles from './GameCatalog.module.css';

const MemoizedGameCard = memo(GameCard);

export default function GameCatalog({ games, dealsOnly = false }) {
  const catalog = useMemo(() => (dealsOnly
    ? games.filter((game) => game.discount > 0).sort((a, b) => b.discount - a.discount)
    : games), [games, dealsOnly]);
  const availableGenres = useMemo(() => getGameGenres(catalog), [catalog]);
  const [searchParams, setSearchParams] = useSearchParams();
  const { isWishlisted, onToggleWishlist } = useWishlistActions();
  const { isInCart, isInLibrary, onAddToCart } = useCartActions();
  const searchId = useId();
  const searchValue = searchParams.get('q') ?? '';
  const filters = getCatalogFilters(searchParams, availableGenres);
  const { q, genre, price, sale, sort } = filters;
  const debouncedQuery = useDebouncedValue(q, SEARCH_DEBOUNCE_MS);
  const appliedQuery = q ? debouncedQuery : '';
  const isSearching = q !== appliedQuery;
  const visibleGames = useMemo(() => filterGames(catalog, {
    q: appliedQuery, genre, price, sale, sort,
  }), [catalog, appliedQuery, genre, price, sale, sort]);
  const hasFilters = CATALOG_PARAMS.some((key) => searchParams.has(key));

  function updateFilter(key, value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) nextParams.set(key, value);
    else nextParams.delete(key);
    setSearchParams(nextParams, { replace: key === 'q' });
  }

  function resetFilters() {
    const nextParams = new URLSearchParams(searchParams);
    CATALOG_PARAMS.forEach((key) => nextParams.delete(key));
    setSearchParams(nextParams);
  }

  return (
    <section className={styles.catalog} aria-labelledby="catalog-title">
      <header className={styles.header}>
        <h1 id="catalog-title">{dealsOnly ? 'Deals' : 'Store'}</h1>
        <p>{dealsOnly ? 'Find your next adventure for less.' : 'Discover your next favorite game.'}</p>
      </header>

      <label className={styles.search}>
        <span>Search games</span>
        <input
          type="search"
          value={searchValue}
          list={searchId}
          placeholder="Search by title..."
          onChange={(event) => updateFilter('q', event.target.value)}
        />
        <datalist id={searchId}>
          {catalog.map((game) => <option key={game.id} value={game.title} />)}
        </datalist>
      </label>

      <CatalogFilters
        dealsOnly={dealsOnly}
        filters={filters}
        onChange={updateFilter}
        onReset={resetFilters}
        hasFilters={hasFilters}
      >
        <CatalogFilters.Genre genres={availableGenres} />
        <CatalogFilters.Price />
        <CatalogFilters.Sort />
        {!dealsOnly && <CatalogFilters.Sale />}
        <CatalogFilters.Reset />
      </CatalogFilters>

      <div className={styles.toolbar}>
        <p role="status">
          {isSearching ? 'Updating search results...' : (appliedQuery
            ? `${visibleGames.length} results for “${appliedQuery}”`
            : `${visibleGames.length} games`)}
        </p>
        {filters.q && (
          <button type="button" className={styles.clear} onClick={() => updateFilter('q', '')}>
            Clear search
          </button>
        )}
      </div>

      {visibleGames.length > 0 ? (
        <div className={styles.grid} aria-busy={isSearching}>
          {visibleGames.map((game) => (
            <MemoizedGameCard
              key={game.id}
              game={game}
              isWishlisted={isWishlisted(game.id)}
              onToggleWishlist={onToggleWishlist}
              isInCart={isInCart(game.id)}
              isOwned={isInLibrary(game.id)}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : !isSearching && (
        <div className={styles.empty}>
          <h2>No games found</h2>
          <p>Try a different search or change your filters.</p>
          <button type="button" className={styles.clear} onClick={resetFilters}>
            {dealsOnly ? 'Show all deals' : 'Show all games'}
          </button>
        </div>
      )}
    </section>
  );
}
