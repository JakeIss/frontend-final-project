import { createServer } from 'vite';
import { createMockApi } from '../server/mockApi.mjs';

const api = createMockApi();
let vite;

async function close() {
  if (vite) await vite.close();
  if (api.listening) await new Promise((resolve) => api.close(resolve));
}

try {
  await new Promise((resolve, reject) => {
    api.once('error', reject);
    api.listen(0, '127.0.0.1', resolve);
  });
  const target = `http://127.0.0.1:${api.address().port}`;
  vite = await createServer({ server: { proxy: { '/api': target } } });
  await vite.listen();
  console.log(`Mock REST API: ${target}/api/games`);
  vite.printUrls();
  vite.bindCLIShortcuts({ print: true });
  vite.httpServer?.once('close', () => {
    if (api.listening) api.close();
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.once(signal, async () => {
      await close();
      process.exit(0);
    });
  }
} catch (error) {
  console.error(error);
  await close();
  process.exitCode = 1;
}
