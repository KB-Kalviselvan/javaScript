//Arrays-la Spread Operator
const fruits = ["Apple", "Banana"];
const moreFruits = [...fruits, "Orange", "Mango"];

console.log(moreFruits); 
// Output: ["Apple", "Banana", "Orange", "Mango"]

//Objects-la Spread Operator
const person = { name: "Arjun", age: 25 };
const updatedPerson = { ...person, city: "Chennai" };

console.log(updatedPerson);
// Output: { name: "Arjun", age: 25, city: "Chennai" }

//Function Arguments-la

const numbers = [10, 20, 30];

console.log(...numbers, 40);


//Rest Parameters
function sum(...numbers) {
  // 'numbers' inga oru Array-va irukkum: [1, 2, 3, 4]
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3, 4)); // Output: 10

//Rest in Destructuring (Arrays)
const colors = ["Red", "Green", "Blue", "Yellow", "Pink"];

const [first, second, ...remaining] = colors;

console.log(first);     // "Red"
console.log(second);    // "Green"
console.log(remaining); // ["Blue", "Yellow", "Pink"]



//Rest in Destructuring (Objects)
const laptop = { brand: "Apple", model: "Air", year: 2024, price: 90000 };

const { brand, ...details } = laptop;

console.log(brand);   // "Apple"
console.log(details); // { model: "Air", year: 2024, price: 90000 }




// OR Operator use panna:
const result1 = score || 10; 
console.log(result1); // Output: 10 (ஏன்னா 0-va false-nu nenachidum)

// Nullish Coalescing use panna:
const result2 = score ?? 10;
console.log(result2); // Output: 0 (Correct! 0 is not null/undefined)




//Logical assignment operators 
//Logical OR Assignment (||=)
let userCount = 0;
userCount ||= 10; 

console.log(userCount); // Output: 10
// Inga 0 oru falsy value, adhunala 10 assign aagidichi.



//Logical AND Assignment (&&=)
let isLoggedIn = true;
isLoggedIn &&= "Active Session";

console.log(isLoggedIn); // Output: "Active Session"
// Inga isLoggedIn true-ah irundhadhala, string value update aagidichi.