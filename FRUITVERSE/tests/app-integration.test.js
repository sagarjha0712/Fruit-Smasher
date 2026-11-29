const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');

const projectRoot = join(__dirname, '..');

test('React layout uses the application stylesheet', () => {
  const layout = readFileSync(join(projectRoot, 'app', 'layout.js'), 'utf8');

  assert.match(layout, /import ['"]\.\/globals\.css['"]/);
});

test('client runtime loads the app-local game engine', () => {
  const runtime = readFileSync(join(projectRoot, 'app', 'game-runtime.jsx'), 'utf8');

  assert.match(runtime, /import\(['"]\.\/game-engine\.js['"]\)/);
});

test('compatibility route serves the app-local engine', () => {
  const route = readFileSync(join(projectRoot, 'app', 'legacy-game.js', 'route.js'), 'utf8');

  assert.match(route, /join\(process\.cwd\(\), 'app', 'game-engine\.js'\)/);
});

test('migrated engine retains fruit juice splash behavior', () => {
  const engine = readFileSync(join(projectRoot, 'app', 'game-engine.js'), 'utf8');

  assert.match(engine, /function spawnJuiceSplat/);
  assert.match(engine, /splatters: \[\]/);
});
