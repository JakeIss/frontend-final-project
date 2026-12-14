import { getCatalogResponse } from '../server/catalog.mjs';

// Vercel uses the same mock catalog as the local HTTP server.
export default function handler(request, response) {
  const { status, data } = getCatalogResponse(request.method, request.query?.id);
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (status === 405) response.setHeader('Allow', 'GET');
  return response.status(status).json(data);
}
