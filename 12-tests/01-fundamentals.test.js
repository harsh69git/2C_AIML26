const test = require('node:test');
const assert = require('node:assert/strict');
const { demonstrateBlockScope, demonstrateConstObject } = require('../01-fundamentals/01-variables');
const { inspectType, isPrimitive } = require('../01-fundamentals/02-data-types');
const { strictVsLooseExamples, safeToNumber } = require('../01-fundamentals/03-type-coercion');
const { arithmeticOps, bitwiseFlags, gradeWithTernary } = require('../01-fundamentals/04-operators');
const { classifyNumber, isLeapYear, calculateShipping } = require('../01-fundamentals/05-conditionals');
const { getDayName, calculate, getSeason } = require('../01-fundamentals/06-switch-case');
const { rangeSum, factorialWhile, countDigitsDoWhile } = require('../01-fundamentals/07-loops');
const { findFirstDivisible, collectOddNumbers, findInMatrix } = require('../01-fundamentals/08-loop-control');
const { filterTruthy, firstNonEmptyString } = require('../01-fundamentals/09-truthy-falsy');
const { getNestedCity, applyDefaults } = require('../01-fundamentals/10-nullish-optional');

test('variables and scope', () => {
  assert.deepEqual(demonstrateBlockScope(), ['inner-block', 42, 'inside', 'visible-outside-block']);
  assert.equal(demonstrateConstObject().role, 'developer');
});

test('data types and coercion', () => {
  assert.equal(inspectType(null), 'null');
  assert.equal(inspectType([1, 2]), 'array');
  assert.equal(isPrimitive('hi'), true);
  assert.equal(isPrimitive({}), false);
  const eq = strictVsLooseExamples();
  assert.equal(eq.looseZeroFalse, true);
  assert.equal(eq.strictZeroFalse, false);
  assert.equal(safeToNumber('abc', 99), 99);
});

test('operators and control flow', () => {
  assert.equal(arithmeticOps(2, 3).pow, 8);
  const flags = bitwiseFlags();
  assert.equal(flags.has(flags.grant(0, flags.READ), flags.READ), true);
  assert.equal(gradeWithTernary(82), 'B');
  assert.equal(classifyNumber(-2), 'negative');
  assert.equal(isLeapYear(2000), true);
  assert.equal(isLeapYear(1900), false);
  assert.equal(calculateShipping(500), 0);
  assert.equal(getDayName(5), 'Friday');
  assert.equal(calculate(10, 2, '/'), 5);
  assert.equal(getSeason(1), 'Winter');
});

test('loops, truthy-falsy, and optional chaining', () => {
  assert.equal(rangeSum(1, 5), 15);
  assert.equal(factorialWhile(5), 120);
  assert.equal(countDigitsDoWhile(0), 1);
  assert.equal(findFirstDivisible([3, 7, 12], 6), 12);
  assert.deepEqual(collectOddNumbers(5), [1, 3, 5]);
  assert.deepEqual(findInMatrix([[1, 2], [3, 4]], 4), { row: 1, col: 1 });
  assert.deepEqual(filterTruthy([0, '', 'ok', null, 1]), ['ok', 1]);
  assert.equal(firstNonEmptyString('', '  ', 'hello'), 'hello');
  assert.equal(getNestedCity({}), 'Unknown City');
  assert.equal(applyDefaults({ port: 0, debug: false }).port, 0);
});
