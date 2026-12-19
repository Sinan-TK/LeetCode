/**
 * @param {number[]} nums
 * @return {number}
 */
function smallValue(nums, start, end) {
    if (start === end) {
        return nums[end];
    }

    let mid = Math.floor((start + end) / 2);

    if (nums[start] < nums[end]) {
        return nums[start];
    } else {
        if (nums[start] <= nums[mid]) {
            return smallValue(nums, mid + 1, end);
        }
        return smallValue(nums, start, mid);
    }
}


var findMin = function (nums) {
    return smallValue(nums, 0, nums.length - 1)
};