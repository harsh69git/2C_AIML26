function extractNumbers(text) {
  const matches = text.match(/-?\d+(?:\.\d+)?/g);
  return matches ? matches.map(Number) : [];
}

function extractHashtags(text) {
  const matches = text.match(/#[a-zA-Z0-9_]+/g);
  return matches ? matches.map((tag) => tag.slice(1)) : [];
}

function collapseWhitespace(text) {
  return text.trim().replace(/\s+/g, ' ');
}

function stripHtmlTags(html) {
  return html.replace(/<[^>]*>/g, '').trim();
}

if (require.main === module) {
  console.log(extractNumbers('Items: 10, 20.5, -3'), extractHashtags('Learn #JS and #WebDev'));
}

module.exports = { extractNumbers, extractHashtags, collapseWhitespace, stripHtmlTags };
