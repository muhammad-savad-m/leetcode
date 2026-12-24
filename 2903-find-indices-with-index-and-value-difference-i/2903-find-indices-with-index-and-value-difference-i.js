/**
 * @param {number[]} nums
 * @param {number} indexDifference
 * @param {number} valueDifference
 * @return {number[]}
 */
var findIndices = function(nums, indexDifference, valueDifference) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = 0; j < nums.length; j++) {

            let indexDiff = Math.abs(i - j);
            let valueDiff = Math.abs(nums[i] - nums[j]);

            if (indexDiff >= indexDifference && valueDiff >= valueDifference) {
                return [i, j];
            }
        }
    }

    return [-1, -1];
};