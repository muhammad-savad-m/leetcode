/**
 * @param {string[]} words
 * @param {character} x
 * @return {number[]}
 */
var findWordsContaining = function(words, x) {
    let y = [];

    for (let i = 0; i < words.length; i++) {
        if (words[i].includes(x)) {
            y.push(i);
        }
    }

    return y;
};