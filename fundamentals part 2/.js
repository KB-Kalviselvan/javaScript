//Enhanced object literals

  //1. Property Shorthand
  //old way 
  const name = "Vijay";
const age = 30;

const user = {
  name: $name,
  age: age
};


//new shorthand

const $user = { $name, age }; // Idhuve podhum!





//2.Method Shorthand
//old method
const calculator = {
  add: function(a, b) {
    return a + b;
  }
};

//new mwethod
const calculator$ = {
  add(a, b) {
    return a + b; 
  } // No 'function' keyword, no colon (:).
};