function runWithCleanup(task, cleanup) {
  const outcome = { ok: false, cleaned: false };
  try {
    outcome.value = task();
    outcome.ok = true;
  } catch (error) {
    outcome.error = error.message;
  } finally {
    cleanup?.();
    outcome.cleaned = true;
  }
  return outcome;
}

function divideSafe(a, b) {
  try {
    if (typeof a !== 'number' || typeof b !== 'number') {
      throw new TypeError('Operands must be numbers');
    }
    if (b === 0) throw new RangeError('Cannot divide by zero');
    return { ok: true, value: a / b };
  } catch (err) {
    return { ok: false, name: err.name, message: err.message };
  }
}

module.exports = { runWithCleanup, divideSafe };
