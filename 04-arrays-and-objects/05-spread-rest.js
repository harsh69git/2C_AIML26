function mergeConfigs(...configs) {
  return configs.reduce((acc, cfg) => ({ ...acc, ...cfg }), {});
}

function omitKeys(obj, keysToOmit) {
  const omitSet = new Set(keysToOmit);
  return Object.fromEntries(Object.entries(obj).filter(([k]) => !omitSet.has(k)));
}

function pickKeys(obj, keysToPick) {
  const out = {};
  for (const key of keysToPick) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      out[key] = obj[key];
    }
  }
  return out;
}

function concatUnique(...arrays) {
  return [...new Set([].concat(...arrays))];
}

if (require.main === module) {
  console.log(omitKeys({ a: 1, b: 2, c: 3 }, ['b']), concatUnique([1, 2], [2, 3]));
}

module.exports = { mergeConfigs, omitKeys, pickKeys, concatUnique };
