function getPassingAverage(students, passMark = 40) {
  const passed = students.filter((s) => s.score >= passMark);
  if (passed.length === 0) return 0;
  const total = passed.reduce((sum, s) => sum + s.score, 0);
  return total / passed.length;
}

function getCartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function extractActiveNames(users) {
  return users.filter((u) => u.active).map((u) => u.name);
}

if (require.main === module) {
  console.log(getPassingAverage([{ name: 'A', score: 80 }, { name: 'B', score: 30 }, { name: 'C', score: 60 }]));
}

module.exports = { getPassingAverage, getCartTotal, extractActiveNames };
