function createRateLimiter({ maxRequests = 10, windowMs = 60_000, now = () => Date.now() } = {}) {
  const hits = new Map();

  return (req, res, next) => {
    const key = req.ip ?? 'global';
    const current = now();
    const record = hits.get(key);

    if (!record || current - record.start >= windowMs) {
      hits.set(key, { start: current, count: 1 });
      next();
      return;
    }

    if (record.count >= maxRequests) {
      res.status(429).json({ error: 'RATE_LIMITED', message: 'Too many requests' });
      return;
    }

    record.count += 1;
    next();
  };
}

module.exports = { createRateLimiter };
