class Queue {
  #items = new Map();
  #head = 0;
  #tail = 0;

  enqueue(value) {
    this.#items.set(this.#tail++, value);
    return this.size;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.#items.get(this.#head);
    this.#items.delete(this.#head++);
    return value;
  }

  peek() { return this.#items.get(this.#head); }
  isEmpty() { return this.size === 0; }
  get size() { return this.#tail - this.#head; }
}

module.exports = { Queue };
