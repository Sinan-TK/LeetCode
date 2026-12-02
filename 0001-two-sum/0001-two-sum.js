/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    let res = new Map()
    for(let i = 0 ; i < nums.length ; i++ ){
       if(res.has(target - nums[i]) ){
        return [res.get(target - nums[i]),i]
       }
       res.set(nums[i],i);
    }
    return [];
};