/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var findIntersectionValues = function(nums1, nums2) {
    let count1 = 0;
    let count2 = 0;

    for (let num of nums1) {
        if (nums2.includes(num)) {
            count1++;
        }
    }

    for (let num of nums2) {
        if (nums1.includes(num)) {
            count2++;
        }
    }

    return [count1, count2];
};
