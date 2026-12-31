function chunk(arr, size) {
  if (size <= 0) throw new RangeError('Chunk size must be positive');
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function uniqueBy(arr, keyFn = (x) => x) {
  const seen = new Set();
  return arr.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function zip(...arrays) {
  const minLen = Math.min(...arrays.map((a) => a.length));
  return Array.from({ length: minLen }, (_, i) => arrays.map((a) => a[i]));
}

function compact(arr) {
  return arr.filter(Boolean);
}

if (require.main === module) {
  console.log(chunk([1, 2, 3, 4, 5], 2), zip(['a', 'b'], [1, 2]));
}

module.exports = { chunk, uniqueBy, zip, compact };
