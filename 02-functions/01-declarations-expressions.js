function greetDeclaration(name) {
  return `Hello, ${name}!`;
}

const greetExpression = function greet(name) {
  return `Hi, ${name}!`;
};

function factorialNamedExpr(n) {
  const calc = function fact(k) {
    return k <= 1 ? 1 : k * fact(k - 1);
  };
  return calc(n);
}

if (require.main === module) {
  console.log(greetDeclaration('Harsh'), greetExpression('AIML'), factorialNamedExpr(5));
}

module.exports = { greetDeclaration, greetExpression, factorialNamedExpr };
