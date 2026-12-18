/**
 * @param {string[][]} paths
 * @return {string}
 */
var destCity = function(paths) {
    let x=[]
    let y=[]
    let j=""
    for(let key of paths){
    
            x.push(key[0])
            y.push(key.at(-1))
        
    }
    for(let ket of y){
        if(!x.includes(ket)){
               j=ket
        }
    }
    return j
};