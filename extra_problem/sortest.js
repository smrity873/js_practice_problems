// You have a  hight of array like [40, 56, 78, 12, 35]. find the shortest hight

function hight(arr){

    let shortest = arr[0];

    for(let num of arr){
        if(shortest > num){
            shortest = num;
        }
    }
    return shortest;

}

let arr = hight([40, 56, 78, 12, 35]);
console.log(arr);