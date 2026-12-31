async function fetchAllValues(tasks) {
  return Promise.all(tasks.map((fn) => fn()));
}

async function summarizeSettled(tasks) {
  const results = await Promise.allSettled(tasks.map((fn) => fn()));
  return {
    fulfilled: results.filter((r) => r.status === 'fulfilled').map((r) => r.value),
    rejected: results.filter((r) => r.status === 'rejected').map((r) => r.reason),
  };
}

async function firstSettled(promises) {
  return Promise.race(promises);
}

async function firstFulfilled(promises) {
  return Promise.any(promises);
}

module.exports = { fetchAllValues, summarizeSettled, firstSettled, firstFulfilled };
