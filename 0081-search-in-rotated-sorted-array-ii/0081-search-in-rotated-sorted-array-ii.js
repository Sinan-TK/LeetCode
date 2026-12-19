/**
 * @param {number[]} nums
 * @param {number} target
 * @return {boolean}
 */
function searchNumber(nums, low, high, target) {
    if (low > high) {
        return false;
    }
    let mid = Math.floor((low + high) / 2);

    if (nums[mid] === target) {
        return true;
    }

    if (nums[mid] === nums[low]) {
        return searchNumber(nums, low + 1, high, target)
    }

    if (nums[mid] > nums[low]) {
        if (nums[low] <= target && nums[mid] > target) {
            return searchNumber(nums, low, mid - 1, target);
        }
        return searchNumber(nums, mid + 1, high, target)
    }

    if (nums[high] >= target && nums[mid] < target) {// nums[mid] < target
        return searchNumber(nums, mid + 1, high, target);
    }
    console.log(mid)
    return searchNumber(nums, low, mid - 1, target)
}


var search = function (nums, target) {
    return searchNumber(nums, 0, nums.length - 1, target)
};