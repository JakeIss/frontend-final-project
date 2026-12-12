import { PRICE_OPTIONS, SORT_OPTIONS } from '../constants/catalog.js';

export function getGameGenres(games) {
  return [...new Set(games.flatMap((game) => game.genres))].sort();
}

export function getGamePrice(game) {
  return Math.round(Math.round(game.price * 100) * (100 - game.discount) / 100) / 100;
}

export function getCatalogFilters(params, genres) {
  const genre = params.get('genre') ?? '';
  const price = params.get('price') ?? '';
  const sort = params.get('sort') ?? '';

  return {
    q: (params.get('q') ?? '').trim(),
    genre: genres.includes(genre) ? genre : '',
    price: PRICE_OPTIONS.some((option) => option.value === price) ? price : '',
    sale: params.get('sale') === '1',
    sort: SORT_OPTIONS.some((option) => option.value === sort) ? sort : '',
  };
}

export function filterGames(games, filters) {
  const query = filters.q.toLowerCase();
  const result = games.filter((game) => {
    return game.title.toLowerCase().includes(query)
      && (!filters.genre || game.genres.includes(filters.genre))
      && (!filters.price || getGamePrice(game) <= Number(filters.price))
      && (!filters.sale || game.discount > 0);
  });

  switch (filters.sort) {
    case 'price-asc': return result.sort((a, b) => getGamePrice(a) - getGamePrice(b));
    case 'price-desc': return result.sort((a, b) => getGamePrice(b) - getGamePrice(a));
    case 'rating': return result.sort((a, b) => b.rating - a.rating);
    case 'newest': return result.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    case 'title': return result.sort((a, b) => a.title.localeCompare(b.title));
    default: return result;
  }
}
