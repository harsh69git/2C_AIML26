function loadConfig(env = process.env) {
  const port = Number(env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new RangeError(`Invalid PORT: ${env.PORT}`);
  }
  const nodeEnv = env.NODE_ENV ?? 'development';
  const debug = String(env.DEBUG ?? 'false').toLowerCase() === 'true';
  return Object.freeze({ port, nodeEnv, debug });
}

module.exports = { loadConfig };
