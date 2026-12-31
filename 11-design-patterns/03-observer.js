class ObservableStore {
  #state;
  #subscribers = new Set();

  constructor(initialState) {
    this.#state = initialState;
  }

  getState() { return this.#state; }

  setState(updater) {
    this.#state = typeof updater === 'function' ? updater(this.#state) : updater;
    for (const fn of this.#subscribers) fn(this.#state);
  }

  subscribe(listener) {
    this.#subscribers.add(listener);
    return () => this.#subscribers.delete(listener);
  }
}

module.exports = { ObservableStore };
