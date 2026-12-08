/**
 * @param {number[]} arr
 * @return {number}
 */
var findSpecialInteger = function(arr) {
    let x= Math.floor(arr.length/4)
    for(let key of arr){
        if((arr.lastIndexOf(key)-arr.indexOf(key))>=x){
            return key
        }
    }

};