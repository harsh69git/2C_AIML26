class Logger {
  static #instance = null;

  constructor() {
    if (Logger.#instance) return Logger.#instance;
    this.logs = [];
    Logger.#instance = this;
  }

  log(message) {
    this.logs.push({ message, at: Date.now() });
  }

  clear() {
    this.logs = [];
  }

  static getInstance() {
    if (!Logger.#instance) Logger.#instance = new Logger();
    return Logger.#instance;
  }
}

module.exports = { Logger };
