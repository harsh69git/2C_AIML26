function setUnion(a, b) {
  return new Set([...a, ...b]);
}

function setIntersection(a, b) {
  return new Set([...a].filter((x) => b.has(x)));
}

function setDifference(a, b) {
  return new Set([...a].filter((x) => !b.has(x)));
}

function countByMap(items, keyFn = (x) => x) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return map;
}

if (require.main === module) {
  console.log([...setIntersection(new Set([1, 2, 3]), new Set([2, 3, 4]))]);
}

module.exports = { setUnion, setIntersection, setDifference, countByMap };
