const test = require('node:test');
const assert = require('node:assert/strict');
const { binarySearch, lowerBound } = require('../10-dsa/07-binary-search');
const { bubbleSort, selectionSort, insertionSort } = require('../10-dsa/08-basic-sorts');
const { mergeSort } = require('../10-dsa/09-merge-sort');
const { quickSort } = require('../10-dsa/10-quick-sort');
const { twoSumSorted, maxSubarraySum } = require('../10-dsa/11-two-pointers');
const { findDuplicates, topKFrequent } = require('../10-dsa/12-frequency-counter');
const { isBalanced } = require('../10-dsa/13-balanced-parentheses');

test('searching and sorting algorithms', () => {
  assert.equal(binarySearch([1, 3, 5, 7, 9], 7), 3);
  assert.equal(lowerBound([1, 3, 5, 7], 4), 2);
  const unsorted = [5, 1, 4, 2, 8, 0];
  const expected = [0, 1, 2, 4, 5, 8];
  assert.deepEqual(bubbleSort(unsorted), expected);
  assert.deepEqual(selectionSort(unsorted), expected);
  assert.deepEqual(insertionSort(unsorted), expected);
  assert.deepEqual(mergeSort(unsorted), expected);
  assert.deepEqual(quickSort(unsorted), expected);
});

test('two pointers, frequency counter, and balanced parentheses', () => {
  assert.deepEqual(twoSumSorted([1, 2, 4, 6, 10], 8), [1, 3]);
  assert.equal(maxSubarraySum([2, 1, 5, 1, 3, 2], 3), 9);
  assert.deepEqual(findDuplicates([1, 2, 2, 3, 3, 3]), [2, 3]);
  assert.deepEqual(topKFrequent(['a', 'b', 'a', 'c', 'a', 'b'], 2), ['a', 'b']);
  assert.equal(isBalanced('({[]})'), true);
  assert.equal(isBalanced('([)]'), false);
});
