// There are three student Mina, Nina, Tina. they gets marks 98, 75, 90. who get the highest mask, Teacher give her a Strawberry. You find who will get the Strawberry?

function strawberry(n1,n2,n3){
    if(n1 > n2 && n1 > n3){
        return 'Mina get Strawberry';
    }
    else if(n2 > n1 && n2 > n3){
        return 'Nina get Strawberry';
    }
    else{
        return 'Tina get Strawberry';
    }

}

let minaMark = 98;
let ninaMark = 75;
let tinaMark = 90;

let strawBerry = strawberry(minaMark, ninaMark, tinaMark);
console.log(strawBerry);