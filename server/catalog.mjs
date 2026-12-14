import { games } from '../src/data/games.js';
import { gameDetails } from '../src/data/gameDetails.js';

export function getCatalog() {
  return games.map((game) => ({ ...game, ...(gameDetails[game.id] ?? {}) }));
}

export function getCatalogResponse(method, id, catalog = getCatalog()) {
  if (method !== 'GET') {
    return { status: 405, data: { message: 'Method not allowed' } };
  }
  if (id === undefined) return { status: 200, data: catalog };
  const game = catalog.find((item) => item.id === id);
  return game
    ? { status: 200, data: game }
    : { status: 404, data: { message: 'Not found' } };
}
