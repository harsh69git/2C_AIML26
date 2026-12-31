function errorHandler(err, _req, res, _next) {
  const status = Number.isInteger(err.statusCode) ? err.statusCode : 500;
  res.status(status).json({
    error: err.code ?? 'INTERNAL_ERROR',
    message: status >= 500 ? 'Internal server error' : err.message,
  });
}

function notFoundHandler(req, res) {
  res.status(404).json({
    error: 'NOT_FOUND',
    message: `Route ${req.method} ${req.url} not found`,
  });
}

module.exports = { errorHandler, notFoundHandler };
