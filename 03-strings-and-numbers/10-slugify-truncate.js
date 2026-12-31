function slugify(text) {
  return text
    .toString()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function truncate(text, maxLength, suffix = '...') {
  if (text.length <= maxLength) return text;
  if (maxLength <= suffix.length) return suffix.slice(0, maxLength);
  return text.slice(0, maxLength - suffix.length) + suffix;
}

function toCamelCase(text) {
  return text
    .toLowerCase()
    .replace(/[-_\s]+([a-z0-9])/g, (_, ch) => ch.toUpperCase());
}

function toKebabCase(text) {
  return text
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[_\s]+/g, '-')
    .toLowerCase();
}

if (require.main === module) {
  console.log(slugify('Hello World! JS 2026'), toCamelCase('hello_world-js'), toKebabCase('helloWorldJS'));
}

module.exports = { slugify, truncate, toCamelCase, toKebabCase };
