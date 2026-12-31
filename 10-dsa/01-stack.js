class Stack {
  #items = [];
  push(value) { this.#items.push(value); return this.size; }
  pop() { return this.#items.pop(); }
  peek() { return this.#items[this.#items.length - 1]; }
  isEmpty() { return this.#items.length === 0; }
  get size() { return this.#items.length; }
  clear() { this.#items.length = 0; }
  toArray() { return [...this.#items]; }
}

module.exports = { Stack };
