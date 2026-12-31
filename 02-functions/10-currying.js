function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function next(...moreArgs) {
      return curried.apply(this, [...args, ...moreArgs]);
    };
  };
}

const add3 = (a) => (b) => (c) => a + b + c;
const tag = (prefix) => (msg) => `[${prefix}] ${msg}`;

function infiniteSum(a) {
  let total = a;
  const next = (b) => {
    if (b === undefined) return total;
    total += b;
    return next;
  };
  return next;
}

if (require.main === module) {
  const sum = curry((a, b, c) => a + b + c);
  console.log(sum(1)(2)(3), add3(10)(20)(30), infiniteSum(1)(2)(3)(4)());
}

module.exports = { curry, add3, tag, infiniteSum };
