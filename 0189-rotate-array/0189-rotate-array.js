/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function (nums, k) {
    k = k % nums.length;
    if (k === 0) {
        return nums;
    };
    let n = nums.splice(nums.length - k, k);
    nums.splice(0,0,...n)

}
// let res = new Array(nums.length);// 7
// for (let i = 0; i < nums.length; i++) {// 3
//     // console.log(res)
//     if (i + k > nums.length - 1) {// 4 5 6
//         res[(k + i) - nums.length] = nums[i];//
//         continue;
//     }
//     res[i + k] = nums[i];// 0 , 1, 2, 3
// }

// nums = [...res]