/* 
calculate the odd number average using this list
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10] */

function oddAvg(arr){
    let odds = []
    for(let num of arr){
      if(num % 2 !== 0){
        odds.push(num);
      }
    }

    let sum = 0;
    for(let n of odds){
        sum = sum + n;
    }

    let avg = sum / odds.length;
    return avg;
}

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let odd = oddAvg(arr);

console.log(odd);
