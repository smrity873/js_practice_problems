//Write a function to count the number of vowels in a string.

function vowel(str){
    let arr = str.split('');
    let cnt = 0;

    for(let s of arr){
        if( s === 'a' || s=== 'e' || s === 'i' || s === 'o' || s === 'u'){
            cnt++
        }
    }

    return cnt;
}

let str = vowel('programming');
console.log(str);