/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function (nums, k) {
    k = k % nums.length;
    if (k === 0) {
        return nums;
    };
    let n = new Array(k);
    for (let i = 0; i < k; i++) {
        n[k - i - 1] = nums.pop();
    }
    nums.splice(0, 0, ...n)
}