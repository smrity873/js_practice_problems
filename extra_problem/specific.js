/* 

You are given an array of numbers. Count how many times the a number is repeated in the array.

sample-input: numbers = [5,6,11,12,98, 5]

find: 5

output: 2

*/

function specific(arr, num){
    let cnt = 0;
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === num){
            cnt++;
        }
    }
    return cnt;
}

let result = specific([5,6,11,12,98, 5], 5);
console.log(result);