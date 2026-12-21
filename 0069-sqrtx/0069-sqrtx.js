/**
 * @param {number} x
 * @return {number}
 */
// start from 1
// end x/2
// if x = 4
// end = 2
// mid = 1.5 = 1;
// mid * mid <= x

function solve(num, start, end) {
    if (start > end) return start - 1;

    let mid = Math.floor((start + end) / 2);

    if (mid * mid === num) return mid;

    if (mid * mid > num) {
        return solve(num, start, mid - 1)
    }
    return solve(num, mid + 1, end)
}

var mySqrt = function (x) {
    if (x === 0) return 0;
    if (x < 4) return 1;
    if (x < 9) return 2;
    return solve(x, 1, x / 3)
};