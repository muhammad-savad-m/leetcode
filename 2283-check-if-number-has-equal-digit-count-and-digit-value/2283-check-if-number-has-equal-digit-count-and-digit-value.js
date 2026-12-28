/**
 * @param {string} num
 * @return {boolean}
 */
 var digitCount = function(num) {
    for (let i = 0; i < num.length; i++) {
        let count = 0;

        for (let key of num) {
            if (Number(key) === i) {
                count++;
            }
        }

        if (count !== Number(num[i])) {
            return false;
        }
    }

    return true;
};