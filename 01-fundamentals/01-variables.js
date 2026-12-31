function demonstrateBlockScope() {
  let blockScoped = 'inside';
  const results = [];
  if (true) {
    let blockScoped = 'inner-block';
    const constantVal = 42;
    var functionScoped = 'visible-outside-block';
    results.push(blockScoped, constantVal);
  }
  results.push(blockScoped, functionScoped);
  return results;
}

function demonstrateConstObject() {
  const user = { name: 'Harsh', role: 'student' };
  user.role = 'developer';
  return user;
}

function compareReassignment() {
  let count = 1;
  count = 2;
  const fixed = 10;
  return { count, fixed };
}

if (require.main === module) {
  console.log('Block scope:', demonstrateBlockScope());
  console.log('Const object mutation:', demonstrateConstObject());
  console.log('Reassignment:', compareReassignment());
}

module.exports = { demonstrateBlockScope, demonstrateConstObject, compareReassignment };
