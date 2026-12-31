class BankWallet {
  #balance = 0;
  #history = [];

  constructor(owner, initialBalance = 0) {
    if (initialBalance < 0) throw new RangeError('Initial balance cannot be negative');
    this.owner = owner;
    this.#balance = initialBalance;
    if (initialBalance > 0) this.#history.push({ type: 'opening', amount: initialBalance });
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new RangeError('Deposit must be positive');
    this.#balance += amount;
    this.#history.push({ type: 'deposit', amount });
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) throw new RangeError('Withdrawal must be positive');
    if (amount > this.#balance) throw new Error('Insufficient funds');
    this.#balance -= amount;
    this.#history.push({ type: 'withdraw', amount });
    return this.#balance;
  }

  getStatement() {
    return this.#history.map((tx) => ({ ...tx }));
  }
}

if (require.main === module) {
  const w = new BankWallet('Harsh', 1000);
  w.deposit(500);
  console.log(w.balance, w.getStatement());
}

module.exports = { BankWallet };
