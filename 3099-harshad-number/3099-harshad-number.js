/**
 * @param {number} x
 * @return {number}
 */
var sumOfTheDigitsOfHarshadNumber = function(x) {
    let sum=0
    let digits=x.toString()
    for (let i=0;i<digits.length;i++){
         sum+=Number(digits[i])

    }
    if(x%sum===0){
        return sum
    }else{
        return -1
    }

    
};