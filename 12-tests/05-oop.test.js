const test = require('node:test');
const assert = require('node:assert/strict');
const { createDog, getPrototypeChain } = require('../05-oop-and-prototypes/01-prototypes');
const { Student } = require('../05-oop-and-prototypes/02-constructor-functions');
const { ElectricCar } = require('../05-oop-and-prototypes/03-es6-classes');
const { BankWallet } = require('../05-oop-and-prototypes/04-private-fields');
const { Temperature } = require('../05-oop-and-prototypes/05-static-factory');
const { Circle, Rectangle, totalArea } = require('../05-oop-and-prototypes/06-polymorphism');
const { Note } = require('../05-oop-and-prototypes/07-mixins');
const { demonstrateCallApplyBind, customBind } = require('../05-oop-and-prototypes/08-call-apply-bind');
const { testImplicitBinding, testExplicitBinding, testNewBinding, testArrowBinding } = require('../05-oop-and-prototypes/09-this-binding');
const { EventEmitter } = require('../05-oop-and-prototypes/10-event-emitter');

test('prototypes, constructors, and classes', () => {
  const dog = createDog('Max', 'Beagle');
  assert.equal(dog.speak(), 'Max barks');
  assert.ok(getPrototypeChain(dog).length >= 1);
  const s = new Student('A', 1, [80, 100]);
  assert.equal(s.average(), 90);
  const ev = new ElectricCar('Tata', 'Nexon', 2026, 40);
  assert.equal(ev.estimateRange(5), 200);
  const w = new BankWallet('Harsh', 100);
  w.deposit(50);
  w.withdraw(30);
  assert.equal(w.balance, 120);
  assert.equal(Temperature.fromFahrenheit(32).celsius, 0);
  assert.ok(totalArea([new Circle(1), new Rectangle(2, 3)]) > 9);
  const n = new Note('T', 'B');
  n.touch();
  assert.ok(JSON.parse(n.toJSONString()).updatedAt);
});

test('this binding and EventEmitter', () => {
  const cab = demonstrateCallApplyBind({ name: 'JS' });
  assert.equal(cab.viaCall, 'Hello, JS.');
  assert.equal(customBind(function (x) { return this.a + x; }, { a: 5 })(3), 8);
  assert.equal(testImplicitBinding(), 'implicit');
  assert.equal(testExplicitBinding(), 'explicit');
  assert.equal(testNewBinding('Bob'), 'Bob');
  assert.deepEqual(testArrowBinding(), ['JS-1', 'JS-2', 'JS-3']);

  const ee = new EventEmitter();
  let sum = 0;
  const off = ee.on('add', (v) => { sum += v; });
  ee.once('add', (v) => { sum += v * 10; });
  ee.emit('add', 2);
  ee.emit('add', 2);
  off();
  ee.emit('add', 2);
  assert.equal(sum, 24);
});
