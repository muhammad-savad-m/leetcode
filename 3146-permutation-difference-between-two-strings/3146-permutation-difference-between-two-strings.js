/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var findPermutationDifference = function(s, t) {
    let count = 0;

    for (let key of s) {
        let x = s.indexOf(key);
        let y = t.indexOf(key);

        count += Math.abs(x - y);
    }

    return count;
};