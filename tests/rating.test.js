const assert = require('node:assert/strict');
const test = require('node:test');

const { calculateMatchRating } = require('../app/rating.mjs');

test('match ratings are bounded and use actual performance inputs', () => {
  const excellentRun = calculateMatchRating({
    score: 1200,
    target: 1000,
    accuracy: 100,
    highestCombo: 10,
    comboSequences: 6,
    slicedCount: 20,
    missedFruits: 0,
    specialsSliced: 4,
    won: true,
    mode: 'level'
  });
  const poorRun = calculateMatchRating({
    score: 120,
    target: 1000,
    accuracy: 20,
    highestCombo: 1,
    comboSequences: 0,
    slicedCount: 1,
    missedFruits: 8,
    specialsSliced: 0,
    won: false,
    mode: 'level'
  });

  assert.ok(excellentRun > poorRun);
  assert.ok(excellentRun <= 1000);
  assert.ok(poorRun >= 0);
});

test('endless ratings rise with score without requiring a target', () => {
  const common = {
    accuracy: 75,
    highestCombo: 3,
    comboSequences: 1,
    slicedCount: 8,
    missedFruits: 2,
    specialsSliced: 1,
    won: false,
    mode: 'endless'
  };

  assert.ok(
    calculateMatchRating({ ...common, score: 250, target: 0 })
      < calculateMatchRating({ ...common, score: 2500, target: 0 })
  );
});
