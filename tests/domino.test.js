const assert = require('node:assert/strict');
const test = require('node:test');
const { getDominoChainTargets } = require('../app/domino.mjs');

test('domino chains select nearby fruit and never select bombs', () => {
  const source = { x: 0, y: 0 };
  const nearest = { x: 10, y: 0 };
  const next = { x: 20, y: 0 };
  const bomb = { x: 5, y: 0, isBomb: true };
  const sliced = { x: 8, y: 0, sliced: true };
  const distant = { x: 100, y: 0 };

  assert.deepEqual(
    getDominoChainTargets([source, bomb, sliced, distant, next, nearest], source, 30, 2),
    [nearest, next]
  );
});

test('domino chain selection validates inputs', () => {
  assert.throws(() => getDominoChainTargets({}, { x: 0, y: 0 }, 20), TypeError);
  assert.throws(() => getDominoChainTargets([], { x: 0, y: 0 }, 0), RangeError);
  assert.throws(() => getDominoChainTargets([], { x: 0, y: 0 }, 20, 0), RangeError);
});
