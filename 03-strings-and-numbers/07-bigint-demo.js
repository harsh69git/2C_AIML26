function bigFactorial(n) {
  if (n < 0) throw new RangeError('n must be non-negative');
  let res = 1n;
  for (let i = 2n; i <= BigInt(n); i += 1n) {
    res *= i;
  }
  return res;
}

function bigFibonacci(n) {
  if (n < 0) throw new RangeError('n must be non-negative');
  let a = 0n;
  let b = 1n;
  for (let i = 0; i < n; i += 1) {
    [a, b] = [b, a + b];
  }
  return a;
}

function parseBigInt(input) {
  if (typeof input === 'bigint') return input;
  if (typeof input === 'string' && /^-?\d+$/.test(input.trim())) {
    return BigInt(input.trim());
  }
  throw new TypeError(`Cannot parse BigInt from: ${input}`);
}

if (require.main === module) {
  console.log('50! =', bigFactorial(50).toString());
  console.log('fib(100) =', bigFibonacci(100).toString());
}

module.exports = { bigFactorial, bigFibonacci, parseBigInt };
