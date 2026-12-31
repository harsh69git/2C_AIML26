function classifyNumber(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) return 'invalid';
  if (n > 0) return 'positive';
  if (n < 0) return 'negative';
  return 'zero';
}

function isLeapYear(year) {
  if (!Number.isInteger(year) || year <= 0) return false;
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function calculateShipping(orderTotal, isPrime = false) {
  if (orderTotal < 0) throw new RangeError('Order total cannot be negative');
  if (isPrime || orderTotal >= 500) return 0;
  if (orderTotal >= 200) return 40;
  return 80;
}

if (require.main === module) {
  console.log(classifyNumber(-5), isLeapYear(2024), calculateShipping(350));
}

module.exports = { classifyNumber, isLeapYear, calculateShipping };
