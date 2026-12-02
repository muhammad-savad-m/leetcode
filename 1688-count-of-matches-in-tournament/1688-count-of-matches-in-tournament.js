/**
 * @param {number} n
 * @return {number}
 */
var numberOfMatches = function(n) {
    let count =0
     
   while(n>1){
  let matches = Math.floor(n / 2);
count += matches;
n = n - matches;
   }
   return count
};