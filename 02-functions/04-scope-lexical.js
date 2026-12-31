function createMultiplierFactory(factor) {
  const base = factor;
  return function multiply(value) {
    return value * base;
  };
}

function shadowExample() {
  const x = 'outer';
  function inner() {
    const x = 'inner';
    return x;
  }
  return { outer: x, inner: inner() };
}

function loopClosureWithLet(n) {
  const fns = [];
  for (let i = 0; i < n; i += 1) {
    fns.push(() => i);
  }
  return fns.map((fn) => fn());
}

if (require.main === module) {
  console.log(shadowExample(), loopClosureWithLet(4));
}

module.exports = { createMultiplierFactory, shadowExample, loopClosureWithLet };
