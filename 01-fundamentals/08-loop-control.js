function findFirstDivisible(nums, divisor) {
  let found = null;
  for (const n of nums) {
    if (n % divisor === 0) {
      found = n;
      break;
    }
  }
  return found;
}

function collectOddNumbers(limit) {
  const odds = [];
  for (let i = 1; i <= limit; i += 1) {
    if (i % 2 === 0) continue;
    odds.push(i);
  }
  return odds;
}

function findInMatrix(matrix, target) {
  outer: for (let r = 0; r < matrix.length; r += 1) {
    for (let c = 0; c < matrix[r].length; c += 1) {
      if (matrix[r][c] === target) {
        return { row: r, col: c };
      }
      if (matrix[r][c] === null) continue outer;
    }
  }
  return null;
}

if (require.main === module) {
  console.log(findFirstDivisible([3, 7, 12, 18], 6));
  console.log(collectOddNumbers(9));
}

module.exports = { findFirstDivisible, collectOddNumbers, findInMatrix };
