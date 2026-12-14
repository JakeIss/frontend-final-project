import { createServer } from 'node:http';
import { games } from '../src/data/games.js';
import { gameDetails } from '../src/data/gameDetails.js';

// Screenshots and system requirements live in a generated file (see scripts/fetchSteamDetails.mjs).
function withDetails(list) {
  return list.map((game) => ({ ...game, ...(gameDetails[game.id] ?? {}) }));
}

// In-memory mock API for the course project. The existing catalog is its seed data.
export function createMockApi(catalog = withDetails(games)) {
  return createServer((request, response) => {
    function send(status, data) {
      response.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      response.end(JSON.stringify(data));
    }

    if (request.method !== 'GET') {
      response.setHeader('Allow', 'GET');
      return send(405, { message: 'Method not allowed' });
    }

    const pathname = request.url.split('?')[0];
    if (pathname === '/api/games') return send(200, catalog);

    if (pathname.startsWith('/api/games/')) {
      const id = pathname.slice('/api/games/'.length);
      const game = catalog.find((item) => item.id === id);
      if (game) return send(200, game);
    }

    return send(404, { message: 'Not found' });
  });
}