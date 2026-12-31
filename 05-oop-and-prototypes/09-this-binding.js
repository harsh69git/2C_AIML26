function testImplicitBinding() {
  const obj = {
    label: 'implicit',
    read() {
      return this.label;
    },
  };
  return obj.read();
}

function testExplicitBinding() {
  function read() {
    return this.label;
  }
  return read.call({ label: 'explicit' });
}

function Person(name) {
  this.name = name;
}

function testNewBinding(name) {
  return new Person(name).name;
}

function testArrowBinding() {
  const obj = {
    prefix: 'JS',
    items: [1, 2, 3],
    format() {
      return this.items.map((i) => `${this.prefix}-${i}`);
    },
  };
  return obj.format();
}

module.exports = { testImplicitBinding, testExplicitBinding, testNewBinding, testArrowBinding };
