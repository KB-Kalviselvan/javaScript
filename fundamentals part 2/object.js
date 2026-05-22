//Coding Challenge #3  
//object
const mark = {
    fullname: "Mark Miller",
    mass: 78,
    height: 1.69,
    calcBMI: function() {
        this.BMI = this.mass / (this.height * this.height);
        return this.BMI;
    }
};

const john = {
    fullname: "John Smith",
    mass: 92,
    height: 1.95,
    calcBMI: function() {
        this.BMI = this.mass / (this.height * this.height);
        return this.BMI;
    }
};

// Function-ah run panna thaan BMI calculate aagum
mark.calcBMI();
john.calcBMI();

// Comparison (Corrected .BMI instead of .bmi)
if (mark.BMI > john.BMI) {
    console.log(`${mark.fullname}'s BMI (${mark.BMI.toFixed(1)}) is higher than ${john.fullname}'s (${john.BMI.toFixed(1)})!`);
} else if (john.BMI > mark.BMI) {
    console.log(`${john.fullname}'s BMI (${john.BMI.toFixed(1)}) is higher than ${mark.fullname}'s (${mark.BMI.toFixed(1)})!`);
}
 
//2 

const bike = {
    name : "apache",
    brand : "TVS",
    modal : "2004v",
    year : 2016,

}
console.log(bike);


const userName = {
    name1 : "kalviselvan",

}
 console.log(userName.name1); 


 //json- (javascript object natation)
 let user = {
    name$ :"kalvi",
    age :26,
    salary :10000,
 };

 console.log(JSON.stringify(user));

 
 
 let user$ = '{"name":"kalvi", "age":26}';

 console.log(typeof(JSON.parse(user$)));

 //DATE AND TIME

 let bday = new Date('1999-12-15');

 console.log(bday.getFullYear());

 //recursive function
 //3 imporent 
    //-1 bace case
    //-2 update statment
    //-3 recursive call

 function factorial(n){           //recursive call
    if (n ==0 ){                    //bace case
        return 1;
    }
    return n*factorial(n-1);       //update statment
 }
   console.log(factorial(5));
  


   //proto type


   const character = {
    attack : function() {
        console.log('swing!')
    },
   };

   const fighter = {
    name$:  'hulck', 
    __proto__: character
    
   };
   
  fighter.attack();


  //looping object ,key, values, entries.

  const car = {
   brand : "BNZ",
   Modeal: "b12",
   year : 2024
  };

  Object.keys(car).forEach(key => {
    console.log("Property name: "+ key);
  });


  Object.values(car).forEach(val => {
    console.log("Data value:"+val);
  });

  Object.entries(car).forEach(([key, value]) => {
    console.log(`${key} is ${value}`);
  });