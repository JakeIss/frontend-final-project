import { test } from 'vitest';
import assert from 'node:assert/strict';
import { games } from '../src/data/games.js';
import { RECENT_GAMES_KEY, RECENT_GAMES_LIMIT } from '../src/constants/recentGames.js';
import { readRecentGameIds, rememberGame, getRecentGames } from '../src/utils/recentGames.js';

function memoryStorage() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

test('newest viewed games appear first and repeated visits move to the front', () => {
  const storage = memoryStorage();
  const [a, b] = games;
  rememberGame(a.id, storage);
  rememberGame(b.id, storage);
  rememberGame(a.id, storage);
  assert.deepEqual(readRecentGameIds(storage), [a.id, b.id]);
  assert.deepEqual(getRecentGames(games, storage), [a, b]);
});

test('history is limited and ignores games missing from the catalog', () => {
  const storage = memoryStorage();
  games.forEach((game) => rememberGame(game.id, storage));
  assert.equal(readRecentGameIds(storage).length, Math.min(games.length, RECENT_GAMES_LIMIT));
  rememberGame('removed-game', storage);
  assert.ok(getRecentGames(games, storage).every((game) => game.id !== 'removed-game'));
});

test('corrupt or unavailable browser storage is handled safely', () => {
  const storage = memoryStorage();
  storage.setItem(RECENT_GAMES_KEY, '{broken');
  assert.deepEqual(readRecentGameIds(storage), []);
  rememberGame(games[0].id, storage);
  assert.deepEqual(readRecentGameIds(storage), [games[0].id]);
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  assert.deepEqual(readRecentGameIds(blocked), []);
  assert.doesNotThrow(() => rememberGame(games[0].id, blocked));
});
