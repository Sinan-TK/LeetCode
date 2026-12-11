/**
 * @param {number[]} nums
 * @return {boolean}
 */
function checkRotation(arr, i = 0, x = false) {
    if (i === arr.length) {
        return true;
    }

    const isDrop = i + 1 < arr.length && arr[i] > arr[i + 1];

    if (x && (isDrop || arr[i] > arr[0])) {
        return false;
    }

    return checkRotation(arr, i + 1, x || isDrop);
}

var check = function (nums) {
    console.log(checkRotation(nums))
    return checkRotation(nums);
};