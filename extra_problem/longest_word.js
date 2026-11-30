/* 
Write a function to find the longest word in a given string.

sample-input: I am learning Programming to become a programmer

sample-output: Programming

*/

function longest(str){
    let arr = str.split(' ');
    let temp = '';

    for(let word of arr){
        if( temp.length < word.length){
            temp = word;
        }
    }

    return temp;

}

let sentence = longest("I am learning Programming to become a programmer");
console.log(sentence);