//FOR LOOPS
const kalvi = ['kalvi', 'progammar', 2026-1999, 'tindivanam'];
for (let i=0; i< kalvi.length; i++){
    console.log(kalvi[i]);
}



//BACKWORDS LOOPS
const kevin = ['kalvi', 'progammar', 2026-1999, 'tindivanam'];
for (let i= kevin.length -1; i >=0; i--){
    console.log(kevin[i]);
}




//Coding Challenge #4

const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];

// Function definition 
const calcTip = function(bill) {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
}

// Fixed Loop
for (let i = 0; i < bills.length; i++) {
    const tip = calcTip(bills[i]); 
    tips.push(tip);
    totals.push(bills[i] + tip); 
}

const calcAverage = function(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) { 
        sum += arr[i];
    }
    return sum / arr.length;
}

console.log('Totals:', totals);
console.log('Average:', calcAverage(totals));


//looping inside another loop

for (let exercise = 1; exercise <= 3; exercise++){
    console.log(`starting exercise ${exercise}`);
    for(let rep =1; rep <=5; rep++){
        console.log(`Lifting weights repetition ${rep}`);
    }
}

//WHILE LOOP

let rep = 1; 
    while (rep <=5){
        console.log(`kalvi is a develaper ${rep}`);
        rep++;
    }


    //for of loop

    const superHeroes = ['Iron Man', 'Batman', 'Thor', 222, true];

for (const hero of superHeroes) {
  console.log(hero);
}