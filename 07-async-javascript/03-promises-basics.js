function delay(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function chainSteps(initial, steps) {
  return steps.reduce((p, step) => p.then(step), Promise.resolve(initial));
}

module.exports = { delay, createDeferred, chainSteps };
