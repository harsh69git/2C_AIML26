function rangeSum(start, end) {
  let sum = 0;
  for (let i = start; i <= end; i += 1) sum += i;
  return sum;
}

function factorialWhile(n) {
  if (n < 0) throw new RangeError('Negative input not allowed');
  let result = 1;
  let i = 2;
  while (i <= n) {
    result *= i;
    i += 1;
  }
  return result;
}

function countDigitsDoWhile(n) {
  let num = Math.abs(Math.trunc(n));
  let digits = 0;
  do {
    digits += 1;
    num = Math.floor(num / 10);
  } while (num > 0);
  return digits;
}

function sumValuesForOf(items) {
  let total = 0;
  for (const val of items) total += val;
  return total;
}

function listOwnKeysForIn(obj) {
  const keys = [];
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) keys.push(key);
  }
  return keys;
}

if (require.main === module) {
  console.log(rangeSum(1, 10), factorialWhile(5), countDigitsDoWhile(0));
}

module.exports = { rangeSum, factorialWhile, countDigitsDoWhile, sumValuesForOf, listOwnKeysForIn };
