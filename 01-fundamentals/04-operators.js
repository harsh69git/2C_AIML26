function arithmeticOps(a, b) {
  return {
    add: a + b,
    sub: a - b,
    mul: a * b,
    div: b !== 0 ? a / b : NaN,
    mod: b !== 0 ? a % b : NaN,
    pow: a ** b,
  };
}

function bitwiseFlags() {
  const READ = 1;
  const WRITE = 2;
  const EXEC = 4;
  const grant = (perms, flag) => perms | flag;
  const revoke = (perms, flag) => perms & ~flag;
  const has = (perms, flag) => (perms & flag) === flag;
  return { READ, WRITE, EXEC, grant, revoke, has };
}

function gradeWithTernary(score) {
  return score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : score >= 40 ? 'D' : 'F';
}

if (require.main === module) {
  console.log(arithmeticOps(10, 3));
  const f = bitwiseFlags();
  let p = f.grant(0, f.READ);
  p = f.grant(p, f.WRITE);
  console.log('Has WRITE:', f.has(p, f.WRITE));
}

module.exports = { arithmeticOps, bitwiseFlags, gradeWithTernary };
