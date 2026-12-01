//Use add and multiplication to calculate  all requirement. shirt = 500 , 3 pics; pant = 1200, 2 pics and shoe = 2000, one pair.

function requirement(price1, price2, price3, p1, p2, p3 ){
    let shirt = price1 * p1;
    let pant = price2 * p2;
    let shoe = price3 * p3;

    let all = shirt + pant + shoe;

    return all;
}

let all = requirement(500, 1200, 2000, 3, 2, 1);
console.log(all);