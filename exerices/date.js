//current time 
const now = new Date();
console.log(now); 

//String 

const bday = new Date("2026-05-20")
console.log(bday)

//Parameters 
const specificDate = new Date(2026, 4, 20); 
console.log(specificDate);

//Set Methods
const myDate = new Date();
myDate.setFullYear(2028);
myDate.setMonth(2);
myDate.setDate(1);


//fromatting
// const today = new Date();

// console.log(today.toDateString());
// console.log(today.toLocaleDateString());
// console.log(today.toUTCString());


//Operation with Dates
//1.Difference
const date1 = new Date("2026-03-24");
const date2 = new Date("2026-04-01");

const diffInMs = date2 - date1;

//milli sceand days change pannanum
//1000ms *60s * 60m * 24h = one day
const diffInDays = diffInMs/(1000 * 60 * 60 * 24);

console.log(diffInDays )


//2.Add/Subtract Days

const today = new Date();
const nextTenDays = new Date();

//current date irunthu 10 days add pannanum

nextTenDays.setDate(today.getDate() + 10);

console.log(nextTenDays.toDateString());

//3.Comparing Dates

const deadline = new Date("2026-03-31");
const $today = new Date();

if ($today > deadline) {
    console.log("deadline!");
} else {
    console.log("There is still time remaining.");
}