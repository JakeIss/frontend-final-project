import { createServer } from 'node:http';
import { getCatalog, getCatalogResponse } from './catalog.mjs';

// In-memory mock API for the course project. The existing catalog is its seed data.
export function createMockApi(catalog = getCatalog()) {
  return createServer((request, response) => {
    const pathname = request.url.split('?')[0];
    let result;
    if (request.method !== 'GET') {
      result = getCatalogResponse(request.method, undefined, catalog);
    } else if (pathname === '/api/games') {
      result = getCatalogResponse(request.method, undefined, catalog);
    } else if (pathname.startsWith('/api/games/')) {
      result = getCatalogResponse(request.method, pathname.slice('/api/games/'.length), catalog);
    } else {
      result = { status: 404, data: { message: 'Not found' } };
    }
    if (result.status === 405) response.setHeader('Allow', 'GET');
    response.writeHead(result.status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    response.end(JSON.stringify(result.data));
  });
}
