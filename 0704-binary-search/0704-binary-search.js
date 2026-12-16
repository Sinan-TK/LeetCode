/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function binarySearch(nums, low, high, target) {
    if (low > high) {
        return -1;
    }
    let mid = Math.floor((low + high) / 2);

    if (nums[mid] === target) {
        return mid;
    }
    else if (nums[mid] > target) {
        return binarySearch(nums, low, mid - 1, target);
    }
    return binarySearch(nums, mid + 1, high, target);
}

var search = function (nums, target) {
    return binarySearch(nums, 0, nums.length - 1, target)
};