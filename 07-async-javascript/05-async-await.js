async function runSequential(items, worker) {
  const results = [];
  for (const item of items) {
    results.push(await worker(item));
  }
  return results;
}

async function runParallel(items, worker) {
  return Promise.all(items.map((item) => worker(item)));
}

async function asyncTry(promise) {
  try {
    const data = await promise;
    return [null, data];
  } catch (err) {
    return [err, undefined];
  }
}

module.exports = { runSequential, runParallel, asyncTry };
