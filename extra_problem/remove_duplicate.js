/* remove duplicates item from this array
['abul', 'babul', 'Kalub', 'abul', 'mockbul', 'babul']*/

function duplicates(arr){
    let unique = [];

    for(let item of arr){
        if(unique.includes(item) === false){
            unique.push(item);
        }
    }
    return unique;
}

let arr = duplicates(['abul', 'babul', 'Kalub', 'abul', 'mockbul', 'babul']);

console.log(arr);