/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function (s, t) {
    let map1 = new Map();
    let map2 = new Map();
    const n = s.length;

    for (let i = 0; i < n / 2; i++) {

        if (map1.has(s[i]) && map1.get(s[i]) !== t[i]) {
            return false
        }

        if (map2.has(t[i]) && map2.get(t[i]) !== s[i]) {
            return false
        }

        map1.set(s[i], t[i])
        map2.set(t[i], s[i])

        if (map1.has(s[n-i-1]) && map1.get(s[n-i-1]) !== t[n-i-1]) {
            return false
        }

        if (map2.has(t[n-i-1]) && map2.get(t[n-i-1]) !== s[n-i-1]) {
            return false
        }

        map1.set(s[n-i-1], t[n-i-1])
        map2.set(t[n-1-i], s[n-1-i])
        
    }
    return true
};