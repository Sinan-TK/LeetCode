/**
 * @param {string} s
 * @return {boolean}
 */

function palindrome(s, i = 0, j = s.length - 1) {
    if (i >= j) {
        return true;
    }
    if (!/[a-zA-Z0-9]/.test(s[i])) {
        return palindrome(s, i + 1, j)
    }
    if (!/[a-zA-Z0-9]/.test(s[j])) {
        return palindrome(s, i, j - 1)
    }
    if (s[i].toLowerCase(s[i]) !== s[j].toLowerCase(s[j])) {
        return false;
    }
    return palindrome(s, i + 1, j - 1)
}

var isPalindrome = function (s) {
    // s = s.toLowerCase().replace(/[^a-z0-9]/g, '');
    // for (let i = 0; i < s.length / 2; i++) {
    //     if (s[i] !== s[s.length - i - 1]) {
    //         return false;
    //     }
    // }
    // return true;
    return palindrome(s)
};