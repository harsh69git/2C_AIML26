function createCart() {
  const items = new Map();

  function add(sku, price, qty = 1) {
    const existing = items.get(sku) ?? { sku, price, qty: 0 };
    existing.qty += qty;
    existing.price = price;
    items.set(sku, existing);
  }

  function remove(sku) {
    items.delete(sku);
  }

  function total() {
    let sum = 0;
    for (const it of items.values()) sum += it.price * it.qty;
    return sum;
  }

  function list() {
    return [...items.values()].map((it) => ({ ...it }));
  }

  return { add, remove, total, list };
}

module.exports = { createCart };
