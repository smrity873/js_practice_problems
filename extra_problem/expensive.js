// Find the Expensive phone from an array of phone object.

function expensive(phones){

    let ex = 0;
    for(let phone of phones){
        if(phone.price > ex){
            ex = phone.price;
        }
    }
    return ex;
}

let phones = [
    {Name: 'samsung', price: 12000, color: 'Black'},
    {Name: 'OPPo', price: 40000, color: 'Black'},
    {Name: 'Iphone', price: 100000, color: 'Brawn'},
    {Name: 'Bring', price: 15000, color: 'Black'},
    {Name: 'POCO', price: 30000, color: 'Green'}
]

let exPensive = expensive(phones);
console.log(exPensive);
