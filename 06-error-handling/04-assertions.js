function assertCondition(condition, message = 'Assertion failed') {
  if (!condition) {
    throw new Error(message);
  }
}

function assertDefined(value, name = 'value') {
  if (value === null || value === undefined) {
    throw new TypeError(`Expected ${name} to be defined`);
  }
  return value;
}

function assertNonEmptyArray(arr, name = 'array') {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new TypeError(`Expected ${name} to be a non-empty array`);
  }
  return arr;
}

module.exports = { assertCondition, assertDefined, assertNonEmptyArray };
