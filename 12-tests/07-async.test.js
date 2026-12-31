const test = require('node:test');
const assert = require('node:assert/strict');
const { runEventLoopOrderDemo } = require('../07-async-javascript/01-event-loop');
const { asyncDoubleCallback, promisify } = require('../07-async-javascript/02-error-first-callbacks');
const { delay, createDeferred, chainSteps } = require('../07-async-javascript/03-promises-basics');
const { summarizeSettled, firstFulfilled } = require('../07-async-javascript/04-promise-combinators');
const { runSequential, runParallel, asyncTry } = require('../07-async-javascript/05-async-await');
const { retryWithBackoff } = require('../07-async-javascript/06-retry-backoff');
const { withTimeout, TimeoutError } = require('../07-async-javascript/07-timeout-wrapper');
const { mapWithConcurrency } = require('../07-async-javascript/08-concurrency-limiter');
const { debounce, throttle } = require('../07-async-javascript/09-debounce-throttle');
const { abortableDelay, runWithAbort } = require('../07-async-javascript/10-abortable-tasks');

test('event loop, callbacks, and promises', async () => {
  const order = await runEventLoopOrderDemo();
  assert.deepEqual(order, ['sync-start', 'sync-end', 'microtask-promise', 'microtask-queue', 'macrotask-timeout']);
  const doubled = await promisify(asyncDoubleCallback)(21);
  assert.equal(doubled, 42);
  const d = createDeferred();
  d.resolve('ok');
  assert.equal(await d.promise, 'ok');
  assert.equal(await chainSteps(2, [(x) => x + 3, (x) => x * 4]), 20);
  const settled = await summarizeSettled([() => Promise.resolve(1), () => Promise.reject(new Error('x'))]);
  assert.deepEqual(settled.fulfilled, [1]);
  assert.equal(settled.rejected.length, 1);
  assert.equal(await firstFulfilled([Promise.reject(new Error('no')), Promise.resolve('yes')]), 'yes');
});

test('async-await, retry, timeout, concurrency, debounce, abort', async () => {
  assert.deepEqual(await runSequential([1, 2, 3], async (x) => x * 2), [2, 4, 6]);
  assert.deepEqual(await runParallel([1, 2, 3], async (x) => x + 1), [2, 3, 4]);
  const [err, val] = await asyncTry(Promise.resolve(9));
  assert.equal(err, null);
  assert.equal(val, 9);

  let tries = 0;
  const result = await retryWithBackoff(async () => {
    tries += 1;
    if (tries < 3) throw new Error('flaky');
    return 'ok';
  }, { retries: 3, baseDelayMs: 1 });
  assert.equal(result, 'ok');

  await assert.rejects(() => withTimeout(delay(50), 5), TimeoutError);
  assert.deepEqual(await mapWithConcurrency([1, 2, 3, 4], 2, async (x) => x * x), [1, 4, 9, 16]);

  let count = 0;
  const inc = debounce(() => { count += 1; }, 10);
  inc(); inc();
  await delay(25);
  assert.equal(count, 1);

  let tCount = 0;
  const tInc = throttle(() => { tCount += 1; }, 50);
  tInc(); tInc();
  assert.equal(tCount, 1);

  await assert.rejects(() => runWithAbort((sig) => abortableDelay(50, sig), 5));
});
