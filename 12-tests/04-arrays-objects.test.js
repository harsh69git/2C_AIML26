const test = require('node:test');
const assert = require('node:assert/strict');
const { getPassingAverage, getCartTotal } = require('../04-arrays-and-objects/01-map-filter-reduce');
const { findById, hasAnyAdmin, collectAllTags } = require('../04-arrays-and-objects/02-find-some-every-flat');
const { sortNumbersAsc, insertAt, removeAt } = require('../04-arrays-and-objects/03-sorting-immutability');
const { swapValues, formatUserProfile } = require('../04-arrays-and-objects/04-destructuring');
const { omitKeys, pickKeys, concatUnique } = require('../04-arrays-and-objects/05-spread-rest');
const { invertObject, mapValues, deepFreeze } = require('../04-arrays-and-objects/06-object-methods');
const { deepClone } = require('../04-arrays-and-objects/07-deep-clone');
const { setUnion, setIntersection, setDifference, countByMap } = require('../04-arrays-and-objects/08-map-set');
const { attachInternalId, readInternalId, createRange } = require('../04-arrays-and-objects/09-symbols');
const { createRectangle } = require('../04-arrays-and-objects/10-descriptors-getters');
const { groupBy, indexBy, partition } = require('../04-arrays-and-objects/11-group-index');
const { chunk, uniqueBy, zip } = require('../04-arrays-and-objects/12-array-utils');

test('array pipelines and immutable operations', () => {
  assert.equal(getPassingAverage([{ score: 80 }, { score: 20 }, { score: 60 }]), 70);
  assert.equal(getCartTotal([{ price: 100, qty: 2 }, { price: 50, qty: 1 }]), 250);
  assert.equal(findById([{ id: 1 }], 1).id, 1);
  assert.equal(hasAnyAdmin([{ role: 'admin' }]), true);
  assert.deepEqual(collectAllTags([{ tags: ['a', 'b'] }, { tags: ['b', 'c'] }]), ['a', 'b', 'c']);
  assert.deepEqual(sortNumbersAsc([10, 2, 30]), [2, 10, 30]);
  assert.deepEqual(insertAt([1, 3], 1, 2), [1, 2, 3]);
  assert.deepEqual(removeAt([1, 2, 3], 1), [1, 3]);
  assert.deepEqual(swapValues(1, 2), [2, 1]);
  assert.equal(formatUserProfile({ name: 'A', address: { city: 'Delhi' } }), 'A (Delhi - 000000)');
});

test('objects, deepClone, sets, symbols, and utilities', () => {
  assert.deepEqual(omitKeys({ a: 1, b: 2 }, ['b']), { a: 1 });
  assert.deepEqual(pickKeys({ a: 1, b: 2 }, ['a']), { a: 1 });
  assert.deepEqual(concatUnique([1, 2], [2, 3]), [1, 2, 3]);
  assert.deepEqual(invertObject({ a: '1' }), { 1: 'a' });
  assert.deepEqual(mapValues({ x: 2 }, (v) => v * 3), { x: 6 });
  const frozen = deepFreeze({ nested: { a: 1 } });
  assert.equal(Object.isFrozen(frozen.nested), true);

  const orig = { a: { b: [1, 2] } };
  orig.self = orig;
  const cloned = deepClone(orig);
  assert.equal(cloned.self, cloned);
  assert.notEqual(cloned.a, orig.a);

  assert.deepEqual([...setUnion(new Set([1]), new Set([2]))], [1, 2]);
  assert.deepEqual([...setIntersection(new Set([1, 2]), new Set([2, 3]))], [2]);
  assert.deepEqual([...setDifference(new Set([1, 2]), new Set([2]))], [1]);
  assert.equal(countByMap(['a', 'a', 'b']).get('a'), 2);
  const tagged = attachInternalId({ name: 'x' }, 99);
  assert.equal(readInternalId(tagged), 99);
  assert.deepEqual([...createRange(1, 5, 2)], [1, 3, 5]);
  const rect = createRectangle(3, 4);
  rect.scale = 2;
  assert.equal(rect.area, 48);
  assert.equal(groupBy([{ k: 'a' }, { k: 'a' }], 'k').a.length, 2);
  assert.equal(indexBy([{ id: 7 }], 'id')[7].id, 7);
  assert.deepEqual(partition([1, 2, 3], (n) => n % 2 === 0), [[2], [1, 3]]);
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.equal(uniqueBy([{ id: 1 }, { id: 1 }, { id: 2 }], (x) => x.id).length, 2);
  assert.deepEqual(zip([1, 2], ['a', 'b']), [[1, 'a'], [2, 'b']]);
});
