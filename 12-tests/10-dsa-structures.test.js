const test = require('node:test');
const assert = require('node:assert/strict');
const { Stack } = require('../10-dsa/01-stack');
const { Queue } = require('../10-dsa/02-queue');
const { LinkedList } = require('../10-dsa/03-linked-list');
const { BinarySearchTree } = require('../10-dsa/04-binary-search-tree');
const { HashMap } = require('../10-dsa/05-hash-map');
const { Graph } = require('../10-dsa/06-graph-traversal');
const { LRUCache } = require('../10-dsa/14-lru-cache');

test('Stack, Queue, LinkedList, and LRUCache', () => {
  const s = new Stack();
  s.push(1); s.push(2);
  assert.equal(s.pop(), 2);
  assert.equal(s.peek(), 1);

  const q = new Queue();
  q.enqueue('a'); q.enqueue('b');
  assert.equal(q.dequeue(), 'a');
  assert.equal(q.size, 1);

  const list = new LinkedList();
  list.append(1).append(2).prepend(0).reverse();
  assert.deepEqual(list.toArray(), [2, 1, 0]);

  const lru = new LRUCache(2);
  lru.put('a', 1); lru.put('b', 2); lru.get('a'); lru.put('c', 3);
  assert.equal(lru.get('b'), undefined);
  assert.equal(lru.get('a'), 1);
});

test('BST, HashMap, and Graph', () => {
  const bst = new BinarySearchTree();
  [10, 5, 15, 2, 7].forEach((v) => bst.insert(v));
  assert.equal(bst.contains(7), true);
  assert.deepEqual(bst.inorder(), [2, 5, 7, 10, 15]);

  const map = new HashMap();
  map.set('name', 'Harsh');
  assert.equal(map.get('name'), 'Harsh');
  assert.equal(map.delete('name'), true);
  assert.equal(map.get('name'), undefined);

  const g = new Graph();
  g.addEdge('A', 'B'); g.addEdge('A', 'C'); g.addEdge('B', 'D');
  assert.deepEqual(g.bfs('A'), ['A', 'B', 'C', 'D']);
  assert.equal(g.dfs('A').length, 4);
});
