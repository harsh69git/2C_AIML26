const { ValidationError } = require('./02-custom-errors');

function requireString(value, field, { min = 1, max = Infinity } = {}) {
  if (typeof value !== 'string') throw new ValidationError(`${field} must be a string`, field);
  const trimmed = value.trim();
  if (trimmed.length < min) throw new ValidationError(`${field} must be at least ${min} chars`, field);
  if (trimmed.length > max) throw new ValidationError(`${field} must be at most ${max} chars`, field);
  return trimmed;
}

function requireNumberInRange(value, field, min, max) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new ValidationError(`${field} must be a valid number`, field);
  }
  if (value < min || value > max) {
    throw new ValidationError(`${field} must be between ${min} and ${max}`, field);
  }
  return value;
}

function requireEnum(value, field, allowed) {
  if (!allowed.includes(value)) {
    throw new ValidationError(`${field} must be one of: ${allowed.join(', ')}`, field);
  }
  return value;
}

module.exports = { requireString, requireNumberInRange, requireEnum };
