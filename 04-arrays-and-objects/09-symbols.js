const INTERNAL_ID = Symbol('internalId');

function attachInternalId(obj, id) {
  return { ...obj, [INTERNAL_ID]: id };
}

function readInternalId(obj) {
  return obj[INTERNAL_ID];
}

function createRange(start, end, step = 1) {
  return {
    [Symbol.iterator]() {
      let current = start;
      return {
        next() {
          if (current <= end) {
            const value = current;
            current += step;
            return { value, done: false };
          }
          return { value: undefined, done: true };
        },
      };
    },
  };
}

if (require.main === module) {
  console.log([...createRange(1, 10, 2)]);
}

module.exports = { INTERNAL_ID, attachInternalId, readInternalId, createRange };
