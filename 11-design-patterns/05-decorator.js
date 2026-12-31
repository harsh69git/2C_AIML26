function withCallCount(fn) {
  let calls = 0;
  const wrapped = (...args) => {
    calls += 1;
    return fn(...args);
  };
  wrapped.getCalls = () => calls;
  return wrapped;
}

function withValidation(fn, validator) {
  return (...args) => {
    validator(...args);
    return fn(...args);
  };
}

module.exports = { withCallCount, withValidation };
