/* 
Find the lowest number in the array below.
const heights2 = [167, 190, 120, 165, 137];
*/

function lowest(arr){
    let low = arr[0]
     for(let num of arr){
        if(num < low){
            low = num;
        }
     }
     return low;
}

let array = lowest([167, 190, 120, 165, 137])
console.log(array);