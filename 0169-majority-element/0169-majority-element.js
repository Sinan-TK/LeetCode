/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
    let map = new Map()
    let res = nums[0];
    for (let i = 0; i < nums.length ; i++) {
        map.set(nums[i], (map.get(nums[i]) || 0) + 1);
        if (map.get(nums[i]) > map.get(res)){
            res = nums[i]
        }
    }
    return res;
};