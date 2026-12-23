/**
 * @param {string} s
 * @return {number}
 */
var countKeyChanges = function(s) {
    let count = 0;
    let x = s.toLowerCase();

    for (let i = 1; i < x.length; i++) {
        if (x[i] !== x[i - 1]) {
            count++;
        }
    }

    return count;
};