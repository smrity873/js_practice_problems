/* 
Find the friend with the smallest name.
const heights2 = ['rahim', 'robin', 'rafi', 'ron', 'rashed'];

*/

function smallest(arr){
    let str = arr[0];
    for(let i = 0; i < arr.length; i++){
        if(arr[i].length < str.length){
            str = arr[i];
        }
    }
    return str;
}

let nameArray = smallest(['rahim', 'robin', 'rafi', 'ron', 'rashed']);
console.log(nameArray);