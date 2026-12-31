function invertObject(obj) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [v, k]));
}

function mapValues(obj, mapper) {
  return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, mapper(v, k)]));
}

function deepFreeze(obj) {
  Object.freeze(obj);
  for (const value of Object.values(obj)) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
      deepFreeze(value);
    }
  }
  return obj;
}

function countProperties(obj) {
  return Object.keys(obj).length;
}

if (require.main === module) {
  console.log(invertObject({ a: '1', b: '2' }), mapValues({ x: 2, y: 3 }, (v) => v * v));
}

module.exports = { invertObject, mapValues, deepFreeze, countProperties };
