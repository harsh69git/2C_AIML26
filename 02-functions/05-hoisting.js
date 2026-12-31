function demonstrateFunctionHoisting() {
  const value = hoistedFn(5);
  function hoistedFn(n) {
    return n * 2;
  }
  return value;
}

function demonstrateVarHoisting() {
  const before = typeof hoistedVar;
  var hoistedVar = 'assigned';
  const after = hoistedVar;
  return { before, after };
}

function demonstrateTDZ() {
  let caught = false;
  try {
    // Accessing let variable before declaration throws ReferenceError
    const read = (() => tdzVar)();
    void read;
  } catch (err) {
    caught = err instanceof ReferenceError;
  }
  let tdzVar = 10;
  return { caught, value: tdzVar };
}

if (require.main === module) {
  console.log(demonstrateFunctionHoisting(), demonstrateVarHoisting(), demonstrateTDZ());
}

module.exports = { demonstrateFunctionHoisting, demonstrateVarHoisting, demonstrateTDZ };
