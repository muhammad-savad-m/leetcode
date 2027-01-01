/**
 * @param {number[]} nums
 * @return {number[]}
 */
var getSneakyNumbers = function(nums) {
    let result = [];

    for (let num of nums) {
        if (nums.indexOf(num) !== nums.lastIndexOf(num)) {
            if (!result.includes(num)) {
                result.push(num);
            }
        }
    }

    return result;
};