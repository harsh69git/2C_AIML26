const { delay } = require('./03-promises-basics');

async function retryWithBackoff(fn, { retries = 3, baseDelayMs = 10, factor = 2, shouldRetry = () => true } = {}) {
  let attempt = 0;
  let lastError;
  while (attempt <= retries) {
    try {
      return await fn(attempt);
    } catch (error) {
      lastError = error;
      if (attempt === retries || !shouldRetry(error, attempt)) {
        throw error;
      }
      await delay(baseDelayMs * factor ** attempt);
      attempt += 1;
    }
  }
  throw lastError;
}

module.exports = { retryWithBackoff };
