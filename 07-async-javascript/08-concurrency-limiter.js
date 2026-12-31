async function mapWithConcurrency(items, limit, worker) {
  if (limit <= 0) throw new RangeError('Concurrency limit must be positive');
  const results = new Array(items.length);
  let nextIndex = 0;

  async function runner() {
    while (nextIndex < items.length) {
      const current = nextIndex;
      nextIndex += 1;
      results[current] = await worker(items[current], current);
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, () => runner());
  await Promise.all(workers);
  return results;
}

module.exports = { mapWithConcurrency };
