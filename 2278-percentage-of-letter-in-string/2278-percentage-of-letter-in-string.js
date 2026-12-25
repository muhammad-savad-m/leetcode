/**
 * @param {string} s
 * @param {character} letter
 * @return {number}
 */
var percentageLetter = function(s, letter) {
    let count = 0;

    for (let key of s) {
        if (key === letter) {
            count++;
        }
    }

    return Math.floor((count / s.length) * 100);
};