const test = require('node:test');
const assert = require('node:assert/strict');
const { EmployeeRepository } = require('../09-node-and-express/08-employee-repository');
const { validateEmployeePayload } = require('../09-node-and-express/09-validate-middleware');
const { errorHandler, notFoundHandler } = require('../09-node-and-express/10-error-middleware');
const { createRateLimiter } = require('../09-node-and-express/12-rate-limiter');
const { paginateArray } = require('../09-node-and-express/13-pagination-helper');
const { createEmployeeController } = require('../09-node-and-express/14-employee-controller');

function mockRes() {
  return {
    statusCode: 200,
    body: null,
    ended: false,
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
    end() { this.ended = true; return this; },
  };
}

test('EmployeeRepository and controller CRUD', () => {
  const repo = new EmployeeRepository([{ name: 'Rahul', salary: 25000 }]);
  const ctrl = createEmployeeController(repo);

  const createRes = mockRes();
  ctrl.create({ body: { name: 'Amit', salary: 30000 } }, createRes);
  assert.equal(createRes.statusCode, 201);

  const listRes = mockRes();
  ctrl.list({ query: { q: 'am' } }, listRes);
  assert.equal(listRes.body.data.length, 1);

  const updateRes = mockRes();
  ctrl.update({ params: { id: 2 }, body: { salary: 35000 } }, updateRes);
  assert.equal(updateRes.body.salary, 35000);

  const delRes = mockRes();
  ctrl.remove({ params: { id: 2 } }, delRes);
  assert.equal(delRes.statusCode, 204);
});

test('validation, error handler, rate limiter, pagination', () => {
  const mw = validateEmployeePayload();
  const badRes = mockRes();
  let called = false;
  mw({ body: { name: 'A', salary: -1 } }, badRes, () => { called = true; });
  assert.equal(badRes.statusCode, 400);
  assert.equal(called, false);

  const errRes = mockRes();
  errorHandler({ statusCode: 400, code: 'BAD', message: 'oops' }, {}, errRes, () => {});
  assert.equal(errRes.statusCode, 400);

  const nfRes = mockRes();
  notFoundHandler({ method: 'GET', url: '/x' }, nfRes);
  assert.equal(nfRes.statusCode, 404);

  const limiter = createRateLimiter({ maxRequests: 2, windowMs: 1000, now: () => 0 });
  const r1 = mockRes(), r2 = mockRes(), r3 = mockRes();
  limiter({ ip: '1' }, r1, () => {});
  limiter({ ip: '1' }, r2, () => {});
  limiter({ ip: '1' }, r3, () => {});
  assert.equal(r3.statusCode, 429);

  const page = paginateArray([1, 2, 3, 4, 5], { page: 2, limit: 2 });
  assert.deepEqual(page.data, [3, 4]);
  assert.equal(page.meta.totalPages, 3);
});
