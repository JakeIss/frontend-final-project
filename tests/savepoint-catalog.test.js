import { test } from 'vitest';
import assert from 'node:assert/strict';
import { games } from '../src/data/games.js';
import { filterGames, getCatalogFilters, getGameGenres, getGamePrice } from '../src/utils/catalog.js';

const genres = getGameGenres(games);
const filters = (query = '') => getCatalogFilters(new URLSearchParams(query), genres);

test('catalog IDs are unique and required data is present', () => {
  assert.equal(new Set(games.map((game) => game.id)).size, games.length);
  assert.ok(games.length > 0);
  for (const game of games) {
    assert.ok(game.id && game.title && game.genres.length);
    assert.ok(Number.isFinite(game.price) && game.price >= 0);
    assert.ok(Number.isFinite(game.discount) && game.discount >= 0 && game.discount <= 100);
    assert.ok(Number.isFinite(game.rating));
    assert.match(game.releaseDate, /^\d{4}-\d{2}-\d{2}$/);
  }
});

test('search ignores case and surrounding whitespace', () => {
  const result = filterGames(games, filters('q=%20CYBERPUNK%20'));
  assert.deepEqual(result.map((game) => game.id), ['cyberpunk-2077']);
});

test('discounted prices use cent rounding', () => {
  assert.equal(getGamePrice({ price: 59.99, discount: 50 }), 30);
  assert.equal(getGamePrice({ price: 59.99, discount: 35 }), 38.99);
  assert.equal(getGamePrice({ price: 59.99, discount: 0 }), 59.99);
});

test('combined filters and price sorting work together', () => {
  const result = filterGames(games, filters('genre=RPG&price=40&sale=1&sort=price-asc'));
  assert.ok(result.length > 0);
  assert.ok(result.every((game) => game.genres.includes('RPG') && game.discount > 0 && getGamePrice(game) <= 40));
  assert.deepEqual(result.map(getGamePrice), result.map(getGamePrice).sort((a, b) => a - b));
});

test('every sort is ordered and does not mutate the source catalog', () => {
  const before = games.map((game) => game.id);
  const comparators = {
    'price-asc': (a, b) => getGamePrice(a) - getGamePrice(b),
    'price-desc': (a, b) => getGamePrice(b) - getGamePrice(a),
    rating: (a, b) => b.rating - a.rating,
    newest: (a, b) => b.releaseDate.localeCompare(a.releaseDate),
    title: (a, b) => a.title.localeCompare(b.title),
  };
  for (const [sort, compare] of Object.entries(comparators)) {
    const result = filterGames(games, filters(`sort=${sort}`));
    assert.equal(result.length, games.length);
    assert.ok(result.slice(1).every((game, i) => compare(result[i], game) <= 0));
  }
  assert.deepEqual(games.map((game) => game.id), before);
});

test('invalid URL options are ignored and unmatched searches are empty', () => {
  assert.deepEqual(filters('genre=unknown&price=-1&sale=true&sort=invalid'), filters());
  assert.deepEqual(filterGames(games, filters('q=nonexistent-game-xyz')), []);
});

test('deals subset never includes full-price games, even after reset', () => {
  const deals = games.filter((game) => game.discount > 0);
  assert.ok(deals.length > 0);
  assert.deepEqual(filterGames(deals, filters()), deals);
  assert.ok(filterGames(deals, filters('sort=rating')).every((game) => game.discount > 0));
});
