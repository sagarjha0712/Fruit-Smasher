import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export async function GET() {
  const gameScript = await readFile(join(process.cwd(), 'app', 'game-engine.js'), 'utf8');

  return new Response(gameScript, {
    headers: {
      'Content-Type': 'text/javascript; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
