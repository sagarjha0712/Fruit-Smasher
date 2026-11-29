export function getDominoChainTargets(fruits, source, radius, maxTargets = 3) {
  if (!Array.isArray(fruits)) {
    throw new TypeError('Fruit entities must be provided as an array.');
  }
  if (!source || !Number.isFinite(source.x) || !Number.isFinite(source.y)) {
    throw new TypeError('A source fruit with finite coordinates is required.');
  }
  if (!Number.isFinite(radius) || radius <= 0) {
    throw new RangeError('Domino chain radius must be positive.');
  }
  if (!Number.isSafeInteger(maxTargets) || maxTargets < 1) {
    throw new RangeError('Domino chain target count must be a positive safe integer.');
  }

  const radiusSquared = radius * radius;
  return fruits
    .filter(fruit => fruit && fruit !== source && !fruit.sliced && !fruit.dominoQueued && !fruit.isBomb)
    .map(fruit => ({
      fruit,
      distanceSquared: (fruit.x - source.x) ** 2 + (fruit.y - source.y) ** 2
    }))
    .filter(({ distanceSquared }) => distanceSquared <= radiusSquared)
    .sort((left, right) => left.distanceSquared - right.distanceSquared)
    .slice(0, maxTargets)
    .map(({ fruit }) => fruit);
}
