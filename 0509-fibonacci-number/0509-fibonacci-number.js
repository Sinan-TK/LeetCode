/**
 * @param {number} n
 * @return {number}
 */
function fibonacci(n, arr) {
    if (n === 2) {
        return 1;
    }
    arr.push(fibonacci(n - 1, arr) + arr[n - 2]);
    return arr[n];
}

var fib = function (n) {//5
    if (n === 0) return 0;
    if (n <= 2) return 1;
    let fibo = [0, 1, 1];
    return fibonacci(n, fibo);
};