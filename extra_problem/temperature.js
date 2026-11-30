//Write a function to convert temperature from Celsius to Fahrenheit.

function converter(temp){

    let Fahrenheit = (((temp * 9) / 5) + 32);

    return Fahrenheit;
}

let Celsius = converter(97);

console.log(Celsius);