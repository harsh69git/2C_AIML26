const test = require('node:test');
const assert = require('node:assert/strict');
const { runWithCleanup, divideSafe } = require('../06-error-handling/01-try-catch-finally');
const { ValidationError, NotFoundError } = require('../06-error-handling/02-custom-errors');
const { requireString, requireNumberInRange, requireEnum } = require('../06-error-handling/03-input-validators');
const { assertCondition, assertDefined, assertNonEmptyArray } = require('../06-error-handling/04-assertions');
const { safeJsonParse, safeJsonStringify } = require('../06-error-handling/05-safe-json');
const { tryResult, mapResult } = require('../06-error-handling/06-error-propagation');

test('error handling and custom errors', () => {
  let cleaned = false;
  const okRes = runWithCleanup(() => 42, () => { cleaned = true; });
  assert.equal(okRes.value, 42);
  assert.equal(cleaned, true);
  assert.equal(divideSafe(10, 0).ok, false);
  assert.equal(new ValidationError('bad', 'email').statusCode, 400);
  assert.equal(new NotFoundError('Employee', 5).statusCode, 404);
});

test('validators, assertions, safe JSON, and Result', () => {
  assert.equal(requireString('  ok  ', 'name'), 'ok');
  assert.throws(() => requireNumberInRange(150, 'age', 0, 120), ValidationError);
  assert.equal(requireEnum('js', 'lang', ['js', 'py']), 'js');
  assert.doesNotThrow(() => assertCondition(true));
  assert.equal(assertDefined('v'), 'v');
  assert.deepEqual(assertNonEmptyArray([1]), [1]);
  assert.equal(safeJsonParse('not-json', { fallback: true }).value.fallback, true);
  const cyc = { a: 1 }; cyc.self = cyc;
  assert.ok(safeJsonStringify(cyc).includes('[Circular]'));
  const mapped = mapResult(tryResult(() => 5), (x) => x * 2);
  assert.equal(mapped.value, 10);
});
