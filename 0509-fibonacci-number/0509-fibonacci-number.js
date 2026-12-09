/**
 * @param {number} n
 * @return {number}
 */
function f(n, m) {
    if (n <= 1) {
        return 1 + 0;
    }
    return (f(n - 1, n - 2) + f(m - 1, m - 2))

}

var fib = function (n) {//5
    if (n === 0) return 0;
    if (n === 1) return 1;
    return f(n - 1, n - 2);
};