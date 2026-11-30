//Generate a random number between 10 to 20.

function random(){
    let num = Math.floor(Math.random() * 11) + 10;
    return num
}

let result = random();
console.log(result);