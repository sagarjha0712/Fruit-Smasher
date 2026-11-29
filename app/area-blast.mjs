export function getAreaBlastTargets(fruits, source, radius) {
  if (!Array.isArray(fruits) || !source
    || !Number.isFinite(source.x) || !Number.isFinite(source.y)
    || !Number.isFinite(radius) || radius < 0) {
    return [];
  }

  const radiusSquared = radius * radius;
  return fruits.filter(fruit => {
    if (!fruit || fruit === source || fruit.sliced || fruit.isBomb
      || !Number.isFinite(fruit.x) || !Number.isFinite(fruit.y)) {
      return false;
    }

    const dx = fruit.x - source.x;
    const dy = fruit.y - source.y;
    return dx * dx + dy * dy <= radiusSquared;
  });
}
