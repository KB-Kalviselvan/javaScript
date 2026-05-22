const colors = ['red', 'blue', 'black'];

colors.length
3

if(colors.length > 0) {
    console.log("'red', 'blue', 'black'")
}

//push
const colors1 = ['red', 'blue', 'black'];

colors1.push("YELLOW")
4

if(colors1.length > 0) {
    console.log(colors1)
}

//unshift
const colors2 = ['red', 'blue', 'black'];

colors2.unshift("yellow")
4

if(colors2.length > 0) {
    console.log (colors2);
}

//pop
const colors3 = ['red', 'blue', 'black'];

colors3.pop()
4

if(colors2.length > 0) {
    console.log (colors3);
}

//shift
const colors4 = ['red', 'blue', 'black'];

colors4.shift()
4

if(colors4.length > 0) {
    console.log (colors4);
}

//indexOf
const colors5 = ['red', 'blue', 'black'];

colors5.indexOf("black")
4

if(colors5.length > 0) {
    console.log (colors5);
}

//forEach()

const number = [1,2,3,];
number.forEach(function(Element) {
    console.log(Element * 2)
    
})

//array map

const products = ['beans', 'pizza', 'chicken', 'salmon']

 const newproducts = products.map((el) => {return el+' *';})

console.log(newproducts);


//2

const products1 = ['beans', 'pizza', 'chicken', 'salmon']

 const newproducts1 = products1.map((el) => {return el+' *';})

newproducts1.forEach((el) => { console.log(el) }) 

//MAP3

const prices = [2,5,7,50,38];

const disconuntAmount = 1;
const disconuntprices = prices.map((price) => 
{
return price - disconuntAmount 
}
);

console.log(disconuntprices);

//filter

var number1 = [1,3,6,8,11];

var greatherThanSeven = number1.filter((number1) => {return number1 > 7;});

console.log(greatherThanSeven);

//sortinG & REVERS  

const names = ["kalvi", "arun", "iniyan"];

console.log(names.sort()); 


const numbers2 =  [200, 50, 5, 150, 15];
console.log(numbers2.sort((a,b) => a-b));


 // REVERS 

 const numbers3 =  [200, 50, 5, 150, 15];
console.log(numbers3.reverse()); 


//Coding Challenge #1

const printForecast = function (arr) {
  
  let str = "... ";

  for (let i = 0; i < arr.length; i++) {
  
    str = str + `${arr[i]}ºC in ${i + 1} days ... `;
  }

  
  console.log(str);
};


const data1 = [17, 21, 23];
printForecast(data1);

const data2 = [12, 5, -5, 0, 4];
printForecast(data2);

console.log(printForecast(data1));


//reduce

const number5 = [1, 2, 3, 4];

number5.reduce((acc, current) => {
    return acc + current 
}, 0)