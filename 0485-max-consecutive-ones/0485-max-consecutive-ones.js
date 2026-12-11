/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function (nums) {
    let count = 0;
    let max = 0;
    for (let i = 0; i < nums.length; i++) {
        if (!nums[i]) {

            count = 0;
        }
        if (nums[i]) {
            count++
            if (count > max) {
                max = count;
            }
        }
    }
    return max
};