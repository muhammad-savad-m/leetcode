/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumCost = function(nums) {
    let arr = nums.slice(1).sort((a, b) => a - b);

    return nums[0] + arr[0] + arr[1];
};