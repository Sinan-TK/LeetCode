/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function solve(nums, low, high, target) {
    //base case
    if (low > high) {
        return -1
    }
    let mid = Math.floor((low + high) / 2);

    if (nums[mid] === target) return mid;

    if (nums[mid] >= nums[low]) {
        if (nums[mid] > target && nums[low] <= target) {
            return solve(nums, low, mid - 1, target)
        }
        return solve(nums, mid + 1, high, target);
    }

    if (nums[mid] < target && nums[high] >= target) {
        return solve(nums, mid + 1, high, target);
    }
    return solve(nums, low, mid - 1, target);
}


var search = function (nums, target) {
    return solve(nums, 0, nums.length - 1, target)
};