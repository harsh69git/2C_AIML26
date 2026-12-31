function safeJsonParse(raw, fallback = null) {
  try {
    return { ok: true, value: JSON.parse(raw) };
  } catch (error) {
    return { ok: false, value: fallback, error: error.message };
  }
}

function safeJsonStringify(value, space = 0) {
  const seen = new WeakSet();
  return JSON.stringify(
    value,
    (_, current) => {
      if (typeof current === 'bigint') return current.toString();
      if (typeof current === 'object' && current !== null) {
        if (seen.has(current)) return '[Circular]';
        seen.add(current);
      }
      return current;
    },
    space
  );
}

module.exports = { safeJsonParse, safeJsonStringify };
