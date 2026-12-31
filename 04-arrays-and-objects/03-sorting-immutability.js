function sortNumbersAsc(nums) {
  return [...nums].sort((a, b) => a - b);
}

function sortNumbersDesc(nums) {
  return [...nums].sort((a, b) => b - a);
}

function sortByKey(items, key, direction = 'asc') {
  const factor = direction === 'desc' ? -1 : 1;
  return [...items].sort((a, b) => {
    if (a[key] < b[key]) return -1 * factor;
    if (a[key] > b[key]) return 1 * factor;
    return 0;
  });
}

function insertAt(arr, index, value) {
  return [...arr.slice(0, index), value, ...arr.slice(index)];
}

function removeAt(arr, index) {
  return [...arr.slice(0, index), ...arr.slice(index + 1)];
}

if (require.main === module) {
  console.log(sortNumbersAsc([10, 2, 30, 4]));
}

module.exports = { sortNumbersAsc, sortNumbersDesc, sortByKey, insertAt, removeAt };
