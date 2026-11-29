export function getBonusMapMilestones(regularLevelCount) {
  if (!Number.isSafeInteger(regularLevelCount) || regularLevelCount < 0) {
    throw new RangeError('Regular level count must be a non-negative safe integer.');
  }

  return Array.from(
    { length: Math.floor(regularLevelCount / 10) },
    (_, index) => (index + 1) * 10
  );
}

export function isRegularLevelPlayable(index, previousLevel, bonusLevel, clearedLevelIds) {
  if (!Number.isSafeInteger(index) || index < 0) {
    throw new RangeError('Regular level index must be a non-negative safe integer.');
  }
  if (!Array.isArray(clearedLevelIds)) {
    throw new TypeError('Cleared level IDs must be an array.');
  }
  if (index === 0) return true;
  if (!previousLevel || typeof previousLevel.id !== 'string') {
    throw new TypeError('A previous level is required after the first level.');
  }
  if (bonusLevel && typeof bonusLevel.id !== 'string') {
    throw new TypeError('Bonus level ID must be a string.');
  }
  if (!clearedLevelIds.includes(previousLevel.id)) return false;
  return !bonusLevel || clearedLevelIds.includes(bonusLevel.id);
}

export function calculateLevelStars({ score, target, lives, maxLives, accuracy, highestCombo }) {
  const values = [score, target, lives, maxLives, accuracy, highestCombo];
  if (!values.every(Number.isSafeInteger) || score < 0 || target <= 0 || lives < 0 || maxLives < 1 || lives > maxLives ||
      accuracy < 0 || accuracy > 100 || highestCombo < 1) {
    throw new RangeError('Level star rating inputs must be valid game results.');
  }
  if (score < target) return 0;

  const scorePerformance = Math.min(score / target, 1.5) / 1.5 * 10;
  const accuracyPerformance = accuracy * 0.35;
  const livesPerformance = (lives / maxLives) * 25;
  const comboPerformance = Math.min(highestCombo / 8, 1) * 30;
  const performanceScore = scorePerformance + accuracyPerformance + livesPerformance + comboPerformance;

  if (performanceScore >= 90) return 5;
  if (performanceScore >= 75) return 4;
  if (performanceScore >= 55) return 3;
  if (performanceScore >= 35) return 2;
  return 1;
}
