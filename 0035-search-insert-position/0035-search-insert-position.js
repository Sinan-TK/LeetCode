/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */

function checkTarget(nums, low, high, target) {
    if (low === high) {
        return high;
    }
    let mid = Math.floor((low + high) / 2);
    console.log(mid)
    if (nums[mid] === target) {
        return mid;
    } else if (nums[mid] > target) {
        return checkTarget(nums, low, mid, target);
    }
    return checkTarget(nums, mid + 1, high, target);
}


var searchInsert = function (nums, target) {
    return checkTarget(nums, 0, nums.length, target);
};