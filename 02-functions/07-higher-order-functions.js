const pipe = (...fns) => (initial) => fns.reduce((acc, fn) => fn(acc), initial);
const compose = (...fns) => (initial) => fns.reduceRight((acc, fn) => fn(acc), initial);

function repeat(times, action) {
  const results = [];
  for (let i = 0; i < times; i += 1) {
    results.push(action(i));
  }
  return results;
}

function negate(predicate) {
  return (...args) => !predicate(...args);
}

function partial(fn, ...presetArgs) {
  return (...laterArgs) => fn(...presetArgs, ...laterArgs);
}

if (require.main === module) {
  const transform = pipe((x) => x + 1, (x) => x * 3);
  console.log('pipe(4):', transform(4));
}

module.exports = { pipe, compose, repeat, negate, partial };
