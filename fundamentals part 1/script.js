/*
const country="india";
console.log(typeof country);

let continent= "Asia";
console.log( typeof continent);

let population=12109;
console.log( typeof population);
population=13505;
console.log(population)

const  islsand= false;
console.log(typeof islsand);

let language  ;
console.log(typeof language);
*/
 
/*Data-1*/
const markmass1 = 78;
const markheight1 = 1.69;
const johnmass1 = 92;
const johnheight1 = 1.95;

const markBMI1 = markmass1 / (markheight1 ** 2)
const johnBMI1 = johnmass1 / (johnheight1 * johnheight1)

console.log(markHigherBMI1 = markBMI1 > johnBMI1);

console.log("markmass1",markmass1);
console.log("markheight1",markheight1);
console.log("johnmass1",johnmass1);
console.log("jhonheight1",johnheight1);

console.log("markBMI1",markBMI1)
console.log("johnBMI1",johnBMI1)

// If...else statement
if (markBMI1 > johnBMI1) {
  console.log("Mark's BMI is higher than John's!");
} else {
  console.log(`John's BMI is higher than Mark's!`);
}

 



/*Data-2*/
const markmass2 = 95;
const markheight2 = 1.88;
const johnmass2 = 85;
const johnheight2 = 1.76;

const markBMI2 = markmass2 / (markheight2 ** 2)
const johnBMI2 = johnmass2 / (johnheight2 * johnheight2)

console.log(markHigherBMI2 = markBMI2 > johnBMI2);

console.log("markmass2",markmass2);
console.log("markheight2",markheight2);
console.log("johnmass2",johnmass2);
console.log("jhonheight2",johnheight2);

console.log("markBMI2",markBMI2)
console.log("johnBMI2",johnBMI2)


// If...else statement
if (markBMI2 > johnBMI2) {
  console.log("Mark's BMI is higher than John's!");
} else {
  console.log(`John's BMI is higher than Mark's!`);
}


//Coding Challenge #3

const scoreDolphins = (96 +108 + 89)/3;
const scoreKoalas =  (88 + 91 + 110)/3;

console.log("scoreDolphins", scoreDolphins)
console.log("scoreKoalas", scoreKoalas)

if(scoreDolphins > scoreKoalas){
  console.log("Dolphins win the trophy")
} 
 



  //bONUS
const scoreDolphins1 = (97 + 112 + 101) / 3;
const scoreKoalas1 = (109 + 95 + 123) / 3;

console.log("scoreDolphins1:", scoreDolphins1);
console.log("scoreKoalas1:", scoreKoalas1);

if(scoreKoalas1 > scoreDolphins1 ){
  console.log("Dolphins win the trophy")
} 
 else if (scoreKoalas1 > scoreDolphins1) {
  console.log("Koalas win the trophy ");
} 
else {
  console.log("It's a draw!");
}
//bONUS-2

const scoreDolphins2 = (97 + 112 +101)/3;
const scoreKoalals2 = (109 + 95+ 106)/3;

console.log("coreDolphins2", scoreDolphins2)
console.log("scoreKoalals2",scoreKoalals2)

if(scoreDolphins2 && scoreKoalals2 ==103){
  console.log("It's a draw!")
} 
 else if (scoreKoalals2 == scoreDolphins2) {
  console.log("Koalas && Dolphins  equal score ");
} 
else {
  console.log("It's a draw!");
}




const text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
console.log("text length",text)


//BigInt

const limit =  90071992547099n;
const periyaNumber =12345678910n;




console.log(limit + 5n);
console.log(periyaNumber + 2024n);

console.log(typeof limit)



//loop
let n1 = 4;

let ans1 = 0;

let i = 1;
while(i<=n1){
  ans1 += i;
  i++;

}
 console.log(ans1);



//FOR LOOP
let n = 5;

let ans = 1;

for (let i=1; i<=n; i++){
   ans *=  i;
}

console.log(ans);



// Challenge #4

const bill = 275;

const tip = bill >= 50  && bill <= 300 ? bill * 0.15 : bill *0.2 ;

console.log(`the bill was ${bill}, the tip was ${tip}, and the total value${bill+tip}`);



const bill2 = 40;

const tip2 = bill2 >= 50  && bill2 <= 300 ? bill2 * 0.15 : bill2 *0.2 ;

console.log(`the bill2 was ${bill2}, the tip2 was ${tip2}, and the total value${bill2+tip2}`);


const bill3 = 430;

const tip3 = bill3 >= 50  && bill3 <= 300 ? bill3 * 0.15 : bill3 *0.2 ;

console.log(`the bill3 was ${bill3}, the tip3 was ${tip3}, and the total value${bill3+tip3}`);