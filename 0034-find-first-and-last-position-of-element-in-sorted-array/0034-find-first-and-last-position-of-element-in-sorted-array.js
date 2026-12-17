/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function startIndex(nums, low, high, target) {
    if (low === high) {
        if (nums[high] === target) {
            return high
        }
        return -1
    }

    let mid = Math.floor((low + high) / 2);

    if (nums[mid] >= target) {
        return startIndex(nums, low, mid, target);
    }

    return startIndex(nums, mid + 1, high, target);
}

function endIndex(nums, low, high, target) {
    if (low === high) {
        return high
    }

    let mid = Math.floor((low + high) / 2);

    if (nums[mid] > target) {
        return endIndex(nums, low, mid, target);
    }

    return endIndex(nums, mid + 1, high, target);
}

var searchRange = function (nums, target) {
    if (nums.length < 1) {
        return [-1, -1]
    }
    let start = startIndex(nums, 0, nums.length - 1, target);
    if (start < 0) {
        return [-1, -1];
    } else if (nums[start + 1] !== target) {
        return [start, start];
    }

    return [start, endIndex(nums, 0, nums.length, target) - 1]
};