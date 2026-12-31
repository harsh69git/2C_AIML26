function myMap(array, callback) {
  const out = [];
  for (let i = 0; i < array.length; i += 1) {
    out.push(callback(array[i], i, array));
  }
  return out;
}

function myFilter(array, predicate) {
  const out = [];
  for (let i = 0; i < array.length; i += 1) {
    if (predicate(array[i], i, array)) out.push(array[i]);
  }
  return out;
}

function myReduce(array, reducer, initialValue) {
  let hasInitial = arguments.length >= 3;
  let acc = initialValue;
  let startIndex = 0;
  if (!hasInitial) {
    if (array.length === 0) throw new TypeError('Reduce of empty array with no initial value');
    acc = array[0];
    startIndex = 1;
  }
  for (let i = startIndex; i < array.length; i += 1) {
    acc = reducer(acc, array[i], i, array);
  }
  return acc;
}

if (require.main === module) {
  console.log(myMap([1, 2, 3], (n) => n * 10));
  console.log(myFilter([1, 2, 3, 4], (n) => n % 2 === 0));
}

module.exports = { myMap, myFilter, myReduce };
