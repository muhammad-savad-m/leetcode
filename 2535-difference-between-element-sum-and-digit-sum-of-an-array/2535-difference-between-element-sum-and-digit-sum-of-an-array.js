/**
 * @param {number[]} nums
 * @return {number}
 */
var differenceOfSum = function(nums) {
    let x= nums.join("").split("").reduce((a,b)=>a+Number(b),0)
    let y= nums.reduce((a,b)=>a+b,0)
    return (y-x)

};