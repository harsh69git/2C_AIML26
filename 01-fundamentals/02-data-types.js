function inspectType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function listPrimitiveTypes() {
  return [
    'string',
    42,
    true,
    undefined,
    null,
    Symbol('id'),
    9007199254740993n,
  ].map((v) => inspectType(v));
}

function isPrimitive(value) {
  return value === null || (typeof value !== 'object' && typeof value !== 'function');
}

function cloneSummary(value) {
  return {
    type: inspectType(value),
    primitive: isPrimitive(value),
    stringified: typeof value === 'symbol' ? value.toString() : String(value),
  };
}

if (require.main === module) {
  console.log('Primitives:', listPrimitiveTypes());
  console.log('Array check:', inspectType([1, 2, 3]));
  console.log('Summary:', cloneSummary(null));
}

module.exports = { inspectType, listPrimitiveTypes, isPrimitive, cloneSummary };
