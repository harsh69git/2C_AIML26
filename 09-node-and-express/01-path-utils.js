const path = require('node:path');

function inspectPath(filePath) {
  return {
    dir: path.dirname(filePath),
    base: path.basename(filePath),
    name: path.basename(filePath, path.extname(filePath)),
    ext: path.extname(filePath),
    isAbsolute: path.isAbsolute(filePath),
  };
}

function safeJoin(baseDir, userRelativePath) {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(resolvedBase, userRelativePath);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep) && resolvedTarget !== resolvedBase) {
    throw new Error('Path traversal detected');
  }
  return resolvedTarget;
}

module.exports = { inspectPath, safeJoin };
