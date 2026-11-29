const assert = require('node:assert/strict');
const test = require('node:test');
const {
  calculateLevelStars,
  getBonusMapMilestones,
  isRegularLevelPlayable,
} = require('../app/progression.mjs');

test('bonus maps are placed after every tenth regular level', () => {
  assert.deepEqual(getBonusMapMilestones(9), []);
  assert.deepEqual(getBonusMapMilestones(10), [10]);
  assert.deepEqual(getBonusMapMilestones(25), [10, 20]);
  assert.throws(() => getBonusMapMilestones(-1), RangeError);
});

test('the first regular level is available and later levels follow the previous clear', () => {
  assert.equal(isRegularLevelPlayable(0, null, null, []), true);
  assert.equal(isRegularLevelPlayable(1, { id: 'level-1' }, null, []), false);
  assert.equal(isRegularLevelPlayable(1, { id: 'level-1' }, null, ['level-1']), true);
});

test('the regular level after a bonus milestone stays locked until the bonus is cleared', () => {
  const previousLevel = { id: 'level-10' };
  const bonusLevel = { id: 'bonus-10' };

  assert.equal(isRegularLevelPlayable(10, previousLevel, bonusLevel, ['level-10']), false);
  assert.equal(isRegularLevelPlayable(10, previousLevel, bonusLevel, ['level-10', 'bonus-10']), true);
});

test('level stars vary with score, accuracy, combo quality, and surviving lives', () => {
  const result = { target: 1000, lives: 3, maxLives: 3, accuracy: 85, highestCombo: 5 };

  assert.equal(calculateLevelStars({ ...result, score: 999 }), 0);
  assert.equal(calculateLevelStars({
    ...result, score: 1000, accuracy: 20, lives: 1, highestCombo: 1
  }), 1);
  assert.equal(calculateLevelStars({
    ...result, score: 1000, accuracy: 40, lives: 2, highestCombo: 2
  }), 2);
  assert.equal(calculateLevelStars({
    ...result, score: 1000, accuracy: 65, lives: 2, highestCombo: 3
  }), 3);
  assert.equal(calculateLevelStars({ ...result, score: 1000 }), 4);
  assert.equal(calculateLevelStars({
    ...result, score: 1500, accuracy: 90, highestCombo: 8
  }), 5);
  assert.equal(calculateLevelStars({
    ...result, score: 1000, lives: 2
  }), 3);
});

test('level star calculation rejects invalid game results', () => {
  assert.throws(() => calculateLevelStars({
    score: 100, target: 0, lives: 3, maxLives: 3, accuracy: 100, highestCombo: 1
  }), RangeError);
});
