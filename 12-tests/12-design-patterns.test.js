const test = require('node:test');
const assert = require('node:assert/strict');
const { Logger } = require('../11-design-patterns/01-singleton');
const { createNotification } = require('../11-design-patterns/02-factory');
const { ObservableStore } = require('../11-design-patterns/03-observer');
const { calculateFinalPrice } = require('../11-design-patterns/04-strategy');
const { withCallCount, withValidation } = require('../11-design-patterns/05-decorator');
const { createCart } = require('../11-design-patterns/06-module-pattern');
const { QueryBuilder } = require('../11-design-patterns/07-builder');
const { createValidatedObject } = require('../11-design-patterns/08-proxy-validation');

test('creational and structural design patterns', () => {
  const l1 = new Logger();
  const l2 = Logger.getInstance();
  assert.equal(l1, l2);
  l1.clear();
  l1.log('hi');
  assert.equal(l2.logs.length, 1);

  assert.equal(createNotification('email', 'a@b.com', 'hello').to, 'a@b.com');
  const sql = new QueryBuilder().from('employees').select('id', 'name').where('salary > 20000').limit(5).build();
  assert.equal(sql, 'SELECT id, name FROM employees WHERE salary > 20000 LIMIT 5');

  const user = createValidatedObject({ age: 20 }, { age: (v) => typeof v === 'number' && v >= 0 });
  user.age = 25;
  assert.throws(() => { user.age = -5; }, TypeError);
});

test('behavioral and module patterns', () => {
  const store = new ObservableStore({ count: 0 });
  let seen = 0;
  const unsub = store.subscribe((s) => { seen = s.count; });
  store.setState((s) => ({ count: s.count + 1 }));
  unsub();
  store.setState({ count: 99 });
  assert.equal(seen, 1);

  assert.equal(calculateFinalPrice(1000, 'percent', 20), 800);
  const counted = withCallCount((x) => x + 1);
  assert.equal(counted(1), 2);
  assert.equal(counted.getCalls(), 1);
  const safeAdd = withValidation((a, b) => a + b, (a, b) => { if (a < 0 || b < 0) throw new Error('neg'); });
  assert.throws(() => safeAdd(-1, 2));

  const cart = createCart();
  cart.add('book', 250, 2);
  assert.equal(cart.total(), 500);
});
