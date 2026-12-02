/* 
our task is to calculate the total budget required to buy electronics:

    laptop = 35000 tk
    tablet = 15000 tk
    mobile = 20000 tk
Write a JavaScript function named calculateElectronicsBudget that takes in the number of laptop, tablets, and mobile and returns the total money required.

*/

function calculateElectronicsBudget(num1, num2, num3){
    let laptop = 35000 * num1;
    let tablet = 15000 * num2;
    let mobile = 20000 * num3;

    let total = laptop + tablet + mobile;
    return total;
}

let numbers = calculateElectronicsBudget(5, 6, 10);
console.log(numbers);