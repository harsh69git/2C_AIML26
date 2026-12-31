const test = require('node:test');
const assert = require('node:assert/strict');
const { titleCase, countOccurrences, maskEmail } = require('../03-strings-and-numbers/01-string-methods');
const { escapeHtml } = require('../03-strings-and-numbers/02-template-literals');
const { extractNumbers, extractHashtags, collapseWhitespace } = require('../03-strings-and-numbers/03-regex-basics');
const { isEmail, isIndianPhone, isStrongPassword } = require('../03-strings-and-numbers/04-regex-validators');
const { clamp, gcd, lcm, isPrime } = require('../03-strings-and-numbers/05-math-utils');
const { formatBytes, nearlyEqual } = require('../03-strings-and-numbers/06-number-formatting');
const { bigFactorial, bigFibonacci } = require('../03-strings-and-numbers/07-bigint-demo');
const { formatISODate, daysBetween, isWeekend } = require('../03-strings-and-numbers/08-date-utils');
const { isPalindrome, isAnagram, countVowels, wordFrequency } = require('../03-strings-and-numbers/09-text-algorithms');
const { slugify, truncate, toCamelCase, toKebabCase } = require('../03-strings-and-numbers/10-slugify-truncate');

test('strings and regex', () => {
  assert.equal(titleCase('  hello   js '), 'Hello Js');
  assert.equal(countOccurrences('banana', 'na'), 2);
  assert.equal(maskEmail('harsh@example.com'), 'ha***@example.com');
  assert.equal(escapeHtml`<b>${'<x>'}</b>`, '<b>&lt;x&gt;</b>');
  assert.deepEqual(extractNumbers('a1 b-2.5 c3'), [1, -2.5, 3]);
  assert.deepEqual(extractHashtags('hi #js #ai'), ['js', 'ai']);
  assert.equal(collapseWhitespace('a   b\tc'), 'a b c');
  assert.equal(isEmail('a@b.co'), true);
  assert.equal(isIndianPhone('+91 9876543210'), true);
  assert.equal(isStrongPassword('Abcd@123'), true);
});

test('math, bigint, date, and text algorithms', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(gcd(12, 18), 6);
  assert.equal(lcm(4, 6), 12);
  assert.equal(isPrime(17), true);
  assert.equal(isPrime(18), false);
  assert.equal(formatBytes(1024), '1.00 KB');
  assert.equal(nearlyEqual(0.1 + 0.2, 0.3), true);
  assert.equal(bigFactorial(20), 2432902008176640000n);
  assert.equal(bigFibonacci(10), 55n);
  assert.equal(formatISODate('2026-12-31'), '2026-12-31');
  assert.equal(daysBetween('2026-01-01', '2026-01-11'), 10);
  assert.equal(isWeekend('2026-12-27'), true);
  assert.equal(isPalindrome('Madam'), true);
  assert.equal(isAnagram('Listen', 'Silent'), true);
  assert.equal(countVowels('education'), 5);
  assert.equal(wordFrequency('js JS web').js, 2);
  assert.equal(slugify('Hello World! 2026'), 'hello-world-2026');
  assert.equal(truncate('abcdefgh', 6), 'abc...');
  assert.equal(toCamelCase('hello_world-js'), 'helloWorldJs');
  assert.equal(toKebabCase('helloWorld'), 'hello-world');
});
