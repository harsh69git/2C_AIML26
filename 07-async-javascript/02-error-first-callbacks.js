function asyncDoubleCallback(value, cb) {
  setTimeout(() => {
    if (typeof value !== 'number') {
      cb(new TypeError('Expected a number'));
      return;
    }
    cb(null, value * 2);
  }, 5);
}

function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
    });
  };
}

module.exports = { asyncDoubleCallback, promisify };
