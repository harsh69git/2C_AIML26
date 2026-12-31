function swapValues(a, b) {
  [a, b] = [b, a];
  return [a, b];
}

function headAndTail(arr) {
  const [head, ...tail] = arr;
  return { head, tail };
}

function formatUserProfile({ name = 'Guest', address: { city = 'Unknown', zip = '000000' } = {} } = {}) {
  return `${name} (${city} - ${zip})`;
}

function pickUserSummary(user) {
  const { id, name: fullName, role = 'member' } = user;
  return { id, fullName, role };
}

if (require.main === module) {
  console.log(swapValues(1, 2), formatUserProfile({ name: 'Harsh', address: { city: 'Delhi' } }));
}

module.exports = { swapValues, headAndTail, formatUserProfile, pickUserSummary };
