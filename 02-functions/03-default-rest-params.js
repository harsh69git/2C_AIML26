function formatPrice(amount, currency = 'INR', decimals = 2) {
  return `${currency} ${amount.toFixed(decimals)}`;
}

function logEntry(level = 'INFO', ...messages) {
  return `[${level}] ${messages.join(' ')}`;
}

function average(first, ...rest) {
  const all = [first, ...rest];
  return all.reduce((sum, n) => sum + n, 0) / all.length;
}

function createOrder({ item, quantity = 1, unitPrice = 100 } = {}) {
  if (!item) throw new Error('Item name is required');
  return { item, quantity, unitPrice, total: quantity * unitPrice };
}

if (require.main === module) {
  console.log(formatPrice(199.5), average(10, 20, 30), createOrder({ item: 'Book', quantity: 2 }));
}

module.exports = { formatPrice, logEntry, average, createOrder };
