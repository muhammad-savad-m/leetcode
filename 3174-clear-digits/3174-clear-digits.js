/**
 * @param {string} s
 * @return {string}
 */
var clearDigits = function(s) {
    let res=""
    for(let key of s){
        
      if(!isNaN(Number(key))){
        res=res.slice(0,-1)
      }else{
        res+=key
      }
    }
    return res
};