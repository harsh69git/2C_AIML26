function factorial(n) {
  if (n < 0) throw new RangeError('n must be non-negative');
  return n <= 1 ? 1 : n * factorial(n - 1);
}

function fibonacci(n) {
  if (n < 0) throw new RangeError('n must be non-negative');
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function power(base, exp) {
  if (exp === 0) return 1;
  if (exp < 0) return 1 / power(base, -exp);
  if (exp % 2 === 0) {
    const half = power(base, exp / 2);
    return half * half;
  }
  return base * power(base, exp - 1);
}

function deepSum(arr) {
  let sum = 0;
  for (const item of arr) {
    sum += Array.isArray(item) ? deepSum(item) : item;
  }
  return sum;
}

if (require.main === module) {
  console.log(factorial(5), fibonacci(7), power(2, 10), deepSum([1, [2, [3, 4]], 5]));
}

module.exports = { factorial, fibonacci, power, deepSum };
