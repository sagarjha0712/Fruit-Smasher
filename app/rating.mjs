const RATING_SCALE = 1000;

function boundedRatio(value, maximum) {
  return maximum > 0 ? Math.min(1, Math.max(0, value / maximum)) : 0;
}

export function calculateMatchRating({
  score,
  target = 0,
  accuracy,
  highestCombo,
  comboSequences,
  slicedCount,
  missedFruits,
  specialsSliced,
  won,
  mode
}) {
  const values = [score, target, accuracy, highestCombo, comboSequences, slicedCount, missedFruits, specialsSliced];
  if (values.some(value => !Number.isFinite(value) || value < 0)) {
    throw new RangeError('Match rating inputs must be finite, non-negative numbers.');
  }

  const scorePerformance = target > 0
    ? boundedRatio(score, target)
    : score / (score + 1500);
  const accuracyPerformance = boundedRatio(accuracy, 100);
  const comboPerformance = boundedRatio(highestCombo, 10) * 0.75
    + boundedRatio(comboSequences, 5) * 0.25;
  const fruitAttempts = slicedCount + missedFruits;
  const fruitPerformance = fruitAttempts > 0 ? slicedCount / fruitAttempts : 0;
  const specialPerformance = boundedRatio(specialsSliced, 3);
  const completionPerformance = mode === 'endless' ? scorePerformance : won ? 1 : 0;

  const weightedScore = scorePerformance * 300
    + accuracyPerformance * 250
    + comboPerformance * 150
    + fruitPerformance * 150
    + specialPerformance * 100
    + completionPerformance * 50;

  return Math.round(Math.min(RATING_SCALE, Math.max(0, weightedScore)));
}
