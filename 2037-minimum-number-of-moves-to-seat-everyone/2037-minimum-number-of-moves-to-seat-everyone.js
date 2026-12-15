/**
 * @param {number[]} seats
 * @param {number[]} students
 * @return {number}
 */
var minMovesToSeat = function(seats, students) {
    let arr=[]
    let x= seats.sort((a,b)=>a-b)
    let y= students.sort((a,b)=>a-b)
   
        for(let i=0;i<x.length;i++){
            arr.push(Math.abs(x[i]-y[i]))
        }
        return arr.reduce((a,b)=>a+b,0)
    }
    