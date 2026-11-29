const assert = require('node:assert/strict');
const test = require('node:test');
const { getAreaBlastTargets } = require('../app/area-blast.mjs');

test('area blasts select every nearby fruit except bombs and already-sliced fruit', () => {
  const source = { x: 0, y: 0 };
  const inside = { x: 12, y: 0 };
  const edge = { x: 0, y: 20 };
  const bomb = { x: 3, y: 0, isBomb: true };
  const sliced = { x: 4, y: 0, sliced: true };
  const outside = { x: 21, y: 0 };

  assert.deepEqual(
    getAreaBlastTargets([source, outside, bomb, sliced, edge, inside], source, 20),
    [edge, inside]
  );
});

test('area blast targeting rejects invalid inputs', () => {
  assert.deepEqual(getAreaBlastTargets({}, { x: 0, y: 0 }, 20), []);
  assert.deepEqual(getAreaBlastTargets([], { x: 0, y: 0 }, -1), []);
  assert.deepEqual(getAreaBlastTargets([], { x: NaN, y: 0 }, 20), []);
});
