function createCounter(initial = 0, step = 1) {
  let count = initial;
  return {
    increment: () => {
      count += step;
      return count;
    },
    decrement: () => {
      count -= step;
      return count;
    },
    value: () => count,
    reset: () => {
      count = initial;
      return count;
    },
  };
}

function once(fn) {
  let called = false;
  let result;
  return function wrapped(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

function createSecretVault(initialSecret) {
  let secret = initialSecret;
  return {
    get: () => secret,
    update: (next) => {
      secret = next;
    },
  };
}

if (require.main === module) {
  const c = createCounter(10, 2);
  console.log(c.increment(), c.increment(), c.decrement());
}

module.exports = { createCounter, once, createSecretVault };
