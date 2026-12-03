/**
 * @param {string} num
 * @return {string}
 */
var largestOddNumber = function (num) {
    // const odd = new Set(["1", "3", "5", "7", "9"]);

    // console.log(odd)

    for (let i = num.length - 1; i >= 0; i--) {
        if (num[i] % 2 === 1) {
            // console.log(num[i])
            return num.slice(0,i+1)
        }
    }


    return "";
};