const square = (x) => x * x;
const makeUser = (id, name) => ({ id, name, active: true });
const sumAll = (...nums) => nums.reduce((acc, n) => acc + n, 0);

function lexicalThisExample() {
  const counter = {
    value: 10,
    getDelayedAdder(delta) {
      return () => {
        this.value += delta;
        return this.value;
      };
    },
  };
  return counter;
}

if (require.main === module) {
  console.log(square(6), makeUser(1, 'Amit'), sumAll(1, 2, 3, 4));
}

module.exports = { square, makeUser, sumAll, lexicalThisExample };
