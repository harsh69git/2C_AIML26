const test = require('node:test');
const assert = require('node:assert/strict');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs/promises');
const { inspectPath, safeJoin } = require('../09-node-and-express/01-path-utils');
const { readJsonFile, writeJsonFile } = require('../09-node-and-express/02-fs-promises-demo');
const { TaskRunner } = require('../09-node-and-express/03-events-demo');
const { parseQueryString, buildQueryString } = require('../09-node-and-express/05-url-query-parser');
const { transformText } = require('../09-node-and-express/06-streams-demo');
const { loadConfig } = require('../09-node-and-express/07-env-config');

test('path, query, streams, and config', async () => {
  assert.equal(inspectPath('/tmp/demo.js').ext, '.js');
  assert.throws(() => safeJoin('/safe', '../secret'));
  assert.deepEqual(parseQueryString('?a=1&b=2&b=3'), { a: '1', b: ['2', '3'] });
  assert.equal(buildQueryString({ page: 2, tag: ['js', 'node'] }), 'page=2&tag=js&tag=node');
  assert.equal(await transformText('hello streams'), 'HELLO STREAMS');
  assert.deepEqual(loadConfig({ PORT: '8080', NODE_ENV: 'test', DEBUG: 'true' }), {
    port: 8080,
    nodeEnv: 'test',
    debug: true,
  });
});

test('fs promises and TaskRunner events', async () => {
  const tmpFile = path.join(os.tmpdir(), `aiml26-test-${Date.now()}.json`);
  await writeJsonFile(tmpFile, { ok: true });
  const data = await readJsonFile(tmpFile);
  assert.deepEqual(data, { ok: true });
  await fs.rm(tmpFile, { force: true });

  const runner = new TaskRunner();
  const events = [];
  runner.on('start', () => events.push('start'));
  runner.on('done', () => events.push('done'));
  assert.equal(await runner.run('job', async () => 7), 7);
  assert.deepEqual(events, ['start', 'done']);
});
