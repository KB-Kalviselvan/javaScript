//Functions
'use strict';

function logger(){
    console.log("My name is kalvi");
}

//Calling / Running / Invoking function
logger();
logger();
logger();

function fruitprocessor(apples , oranges){
    const Juice = `Juice with ${apples} apples and ${oranges} oranges.`;
    return Juice;
}
const applesJuice = fruitprocessor();
console.log(applesJuice);

const applesOrangesJuice = fruitprocessor(2, 3);
console.log(applesOrangesJuice);

//function declarition
function calcAge1(birthyear){
return 2025-birthyear;
}

const age1 = calcAge1(1999);
console.log(age1);

//Coding Challenge #1
//arrow function
const calcAverage = (a, b, c) => (a + b + c) / 3;

const avgDolphins = calcAverage(44, 23, 71); 
const avgKoalas = calcAverage(65, 54, 49);

console.log(avgDolphins, avgKoalas);


const checkWinner = function(avgDolphins, avgKoalas) {
    if (avgDolphins >= 2 * avgKoalas) {
        console.log(`Dolphins win (${avgDolphins} vs ${avgKoalas})`);
    } 
    else if (avgKoalas >= 2 * avgDolphins) {
        console.log(`Koalas win (${avgKoalas} vs. ${avgDolphins})`);
    } 
    else {
        console.log('No team wins...');
    }
} 

checkWinner(avgDolphins, avgKoalas);



//Coding Challenge #2
const calcTip = function(bill){
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
}
 console.log(calcTip(100));
 //arrays 
 const bill = [125, 555, 44];
//tips array 
const tip = [
    calcTip(bill[0]), //125
    calcTip(bill[0]),//555
    calcTip(bill[2]),//44
];
console.log(tip);
//total arrays
const total = [
    bill[0] + tip[0],
    bill[1] + tip[1],
    bill[2] + tip[2],
];
console.log(total);

//closure
function outer () {
var b =10;

function inner () {
    var a  =20;

  console.log(a+b);
} 
return inner;
}

let someFn = outer();
    someFn();


   //templet literals & multi-line string

 const name1 = "kalvi";
undefined
const age = 26;
undefined
console.log(`my name is ${name1}  I 'm ${age} year old`);




   const message = `This is a multi-line 
string IN javascript!`;

console.log(message);