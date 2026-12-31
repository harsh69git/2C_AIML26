const strategies = {
  none: (price) => price,
  flat: (price, amount = 100) => Math.max(0, price - amount),
  percent: (price, pct = 10) => price * (1 - pct / 100),
  bogo: (price) => price / 2,
};

function calculateFinalPrice(price, strategyName = 'none', arg) {
  const strategy = strategies[strategyName];
  if (!strategy) throw new Error(`Unknown strategy: ${strategyName}`);
  return strategy(price, arg);
}

module.exports = { strategies, calculateFinalPrice };
