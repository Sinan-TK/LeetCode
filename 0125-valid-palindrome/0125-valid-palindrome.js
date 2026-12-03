/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function (s) {
    const isAlphanumeric = /[a-z0-9]/i;
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        if (!isAlphanumeric.test(s[left])) {
            left++;
            continue;
        }
        if (!isAlphanumeric.test(s[right])) {
            right--;
            continue;
        }
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }
        left++;
        right--;
    }
    return true;
};