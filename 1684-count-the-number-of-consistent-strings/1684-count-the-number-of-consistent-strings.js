/**
 * @param {string} allowed
 * @param {string[]} words
 * @return {number}
 */
var countConsistentStrings = function(allowed, words) {
    
    let count=0
    for(let key of words){
        let yes=true
        for(let kes of key){
           if(!allowed.includes(kes)){
            yes=false
            break;
           }
          
           }
            if(yes){
            count++
        }
    }
    return count
};