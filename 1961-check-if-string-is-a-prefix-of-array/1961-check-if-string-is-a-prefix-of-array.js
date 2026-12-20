/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let h=""
    for(let key of words){
       h+=key
       if(h===s){
        return true
       }
    }
    return false
    
};