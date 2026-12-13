import { RECENT_GAMES_KEY, RECENT_GAMES_LIMIT } from '../constants/recentGames.js';

export function readRecentGameIds(storage) {
  try {
    const source = storage ?? globalThis.localStorage;
    const value = JSON.parse(source.getItem(RECENT_GAMES_KEY) ?? '[]');
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((id) => typeof id === 'string' && id))]
      .slice(0, RECENT_GAMES_LIMIT);
  } catch {
    return [];
  }
}

export function rememberGame(id, storage) {
  if (typeof id !== 'string' || !id) return;
  const ids = [id, ...readRecentGameIds(storage).filter((previous) => previous !== id)]
    .slice(0, RECENT_GAMES_LIMIT);
  try {
    const source = storage ?? globalThis.localStorage;
    source.setItem(RECENT_GAMES_KEY, JSON.stringify(ids));
  } catch {
    // The storefront remains usable when storage is unavailable.
  }
}

export function getRecentGames(games, storage) {
  const byId = new Map(games.map((game) => [game.id, game]));
  return readRecentGameIds(storage).map((id) => byId.get(id)).filter(Boolean);
}
