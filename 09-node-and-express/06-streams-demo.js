const { Readable, Transform } = require('node:stream');

function createUpperCaseTransform() {
  return new Transform({
    transform(chunk, _encoding, callback) {
      callback(null, chunk.toString().toUpperCase());
    },
  });
}

function transformText(input) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    Readable.from([input])
      .pipe(createUpperCaseTransform())
      .on('data', (chunk) => chunks.push(chunk.toString()))
      .on('end', () => resolve(chunks.join('')))
      .on('error', reject);
  });
}

module.exports = { createUpperCaseTransform, transformText };
