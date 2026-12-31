function findById(items, id) {
  return items.find((item) => item.id === id) ?? null;
}

function hasAnyAdmin(users) {
  return users.some((u) => u.role === 'admin');
}

function allPositive(nums) {
  return nums.every((n) => n > 0);
}

function flattenOnce(arr) {
  return arr.flat(1);
}

function collectAllTags(posts) {
  return [...new Set(posts.flatMap((p) => p.tags ?? []))];
}

if (require.main === module) {
  console.log(collectAllTags([{ tags: ['js', 'web'] }, { tags: ['js', 'node'] }]));
}

module.exports = { findById, hasAnyAdmin, allPositive, flattenOnce, collectAllTags };
