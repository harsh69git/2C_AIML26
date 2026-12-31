function createLogger(sink = console.log) {
  return (req, res, next) => {
    const start = Date.now();
    res.on?.('finish', () => {
      const ms = Date.now() - start;
      sink(`${req.method} ${req.url} ${res.statusCode} - ${ms}ms`);
    });
    next();
  };
}

module.exports = { createLogger };
