function groupBy(items, keyFn) {
  return items.reduce((groups, item) => {
    const key = typeof keyFn === 'function' ? keyFn(item) : item[keyFn];
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});
}

function indexBy(items, keyFn) {
  return items.reduce((index, item) => {
    const key = typeof keyFn === 'function' ? keyFn(item) : item[keyFn];
    index[key] = item;
    return index;
  }, {});
}

function partition(items, predicate) {
  const pass = [];
  const fail = [];
  for (const item of items) {
    (predicate(item) ? pass : fail).push(item);
  }
  return [pass, fail];
}

if (require.main === module) {
  console.log(partition([1, 2, 3, 4, 5], (n) => n % 2 === 0));
}

module.exports = { groupBy, indexBy, partition };
