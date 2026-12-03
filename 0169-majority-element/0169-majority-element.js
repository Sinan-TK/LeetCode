/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function (nums) {
    let map = new Map()
    let res = nums[0];
    const len = nums.length;

    for (let i = 0; i < len / 2; i++) {

        map.set(nums[i], (map.get(nums[i]) || 0) + 1);
        map.set(nums[len - i - 1], (map.get(nums[len - i - 1]) || 0) + 1);

        if (map.get(nums[i]) > map.get(res)) res = nums[i]

        if ((map.get(nums[len - i - 1]) > map.get(res)) && (map.get(nums[len - i - 1]) !== res)) res = nums[len - i - 1]

        if (map.get(res) > len / 2) {
            return res;
        }
        // console.log(i, map.get(res))
    }

    return res;
};

// var majorityElement = function (nums) {
//     let map = new Map();
//     for (let i = 0; i < nums.length; i++) {

//     }


// }