function formatCurrency(amount, currency = 'INR', locale = 'en-IN') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
}

function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(Math.floor(Math.log(Math.abs(bytes)) / Math.log(k)), units.length - 1);
  return `${(bytes / k ** i).toFixed(decimals)} ${units[i]}`;
}

function formatPercent(value, decimals = 1) {
  return `${(value * 100).toFixed(decimals)}%`;
}

function nearlyEqual(a, b, epsilon = 1e-9) {
  return Math.abs(a - b) < epsilon;
}

if (require.main === module) {
  console.log(formatCurrency(123456.78), formatBytes(1536000), nearlyEqual(0.1 + 0.2, 0.3));
}

module.exports = { formatCurrency, formatBytes, formatPercent, nearlyEqual };
