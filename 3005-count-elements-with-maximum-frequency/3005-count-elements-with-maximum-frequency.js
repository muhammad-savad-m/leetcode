/**
 * @param {number[]} nums
 * @return {number}
 */
var maxFrequencyElements = function(nums) {
    let frequency = {};

    // Count frequency of each number
    for (let num of nums) {
        frequency[num] = (frequency[num] || 0) + 1;
    }

    // Find maximum frequency
    let max = Math.max(...Object.values(frequency));

    // Add all frequencies equal to maximum
    let count = 0;

    for (let key in frequency) {
        if (frequency[key] === max) {
            count += frequency[key];
        }
    }

    return count;
};