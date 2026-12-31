const FALSY_VALUES = [false, 0, -0, 0n, '', null, undefined, NaN];

function isTruthy(value) {
  return Boolean(value);
}

function filterTruthy(items) {
  return items.filter(Boolean);
}

function describeTruthiness(values) {
  return values.map((value) => ({
    label: Number.isNaN(value) ? 'NaN' : typeof value === 'bigint' ? `${value}n` : JSON.stringify(value),
    truthy: Boolean(value),
  }));
}

function firstNonEmptyString(...candidates) {
  for (const c of candidates) {
    if (typeof c === 'string' && c.trim().length > 0) return c.trim();
  }
  return '';
}

if (require.main === module) {
  console.log(describeTruthiness(FALSY_VALUES));
}

module.exports = { FALSY_VALUES, isTruthy, filterTruthy, describeTruthiness, firstNonEmptyString };
