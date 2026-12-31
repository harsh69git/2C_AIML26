const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { EventEmitter } = require('node:events');
const { createHealthServer } = require('../09-node-and-express/04-http-server');
const { createLogger } = require('../09-node-and-express/11-logger-middleware');

test('createHealthServer responds on /health and 404 elsewhere', async () => {
  const server = createHealthServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();

  const get = (path) =>
    new Promise((resolve, reject) => {
      http.get({ host: '127.0.0.1', port, path }, (res) => {
        let body = '';
        res.on('data', (c) => { body += c; });
        res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body) }));
      }).on('error', reject);
    });

  try {
    const ok = await get('/health');
    assert.equal(ok.status, 200);
    assert.equal(ok.body.status, 'ok');
    const missing = await get('/unknown');
    assert.equal(missing.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('createLogger logs method, url, status, and duration on finish', () => {
  const lines = [];
  const logger = createLogger((msg) => lines.push(msg));
  const res = new EventEmitter();
  res.statusCode = 200;
  let nextCalled = false;
  logger({ method: 'GET', url: '/employees' }, res, () => { nextCalled = true; });
  res.emit('finish');
  assert.equal(nextCalled, true);
  assert.equal(lines.length, 1);
  assert.match(lines[0], /GET \/employees 200 - \d+ms/);
});
