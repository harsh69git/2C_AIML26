function ok(value) {
  return { ok: true, value };
}

function err(error) {
  return { ok: false, error };
}

function tryResult(fn) {
  try {
    return ok(fn());
  } catch (error) {
    return err(error);
  }
}

function wrapError(message, cause) {
  return new Error(message, { cause });
}

function mapResult(result, fn) {
  return result.ok ? tryResult(() => fn(result.value)) : result;
}

module.exports = { ok, err, tryResult, wrapError, mapResult };
