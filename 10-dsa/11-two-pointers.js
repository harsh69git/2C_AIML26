function twoSumSorted(sorted, target) {
  let l = 0;
  let r = sorted.length - 1;
  while (l < r) {
    const sum = sorted[l] + sorted[r];
    if (sum === target) return [l, r];
    if (sum < target) l += 1;
    else r -= 1;
  }
  return null;
}

function maxSubarraySum(nums, k) {
  if (k <= 0 || k > nums.length) return null;
  let windowSum = 0;
  for (let i = 0; i < k; i += 1) windowSum += nums[i];
  let best = windowSum;
  for (let i = k; i < nums.length; i += 1) {
    windowSum += nums[i] - nums[i - k];
    if (windowSum > best) best = windowSum;
  }
  return best;
}

module.exports = { twoSumSorted, maxSubarraySum };
