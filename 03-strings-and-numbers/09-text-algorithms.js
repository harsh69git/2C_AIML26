function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;
  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left += 1;
    right -= 1;
  }
  return true;
}

function isAnagram(a, b) {
  const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '').split('').sort().join('');
  return normalize(a) === normalize(b);
}

function countVowels(text) {
  const matches = text.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

function wordFrequency(text) {
  const counts = {};
  const words = text.toLowerCase().match(/[a-z0-9']+/g) ?? [];
  for (const w of words) {
    counts[w] = (counts[w] ?? 0) + 1;
  }
  return counts;
}

if (require.main === module) {
  console.log(isPalindrome('A man, a plan, a canal: Panama'), isAnagram('listen', 'silent'));
}

module.exports = { isPalindrome, isAnagram, countVowels, wordFrequency };
