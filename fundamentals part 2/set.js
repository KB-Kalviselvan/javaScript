// //Set object 

const dailyschedule = [
    '"wake up"',
    "exercies",
    "breackfast",
    "work",
    "lunch",
    "work",
    "break",
    "work",
    "dinner",
    "sleep"
];



// Array-vai Set-ukkul anupungual (Constructor passing)
const dailyscheduleSet = new Set(dailyschedule) ;
// Pudhusa "play"-vai add panrom
dailyscheduleSet.add("play")

dailyscheduleSet.add({meeting: ['friends']})

console.log( dailyscheduleSet);

console.log(dailyscheduleSet.play);


//set methods 

console.log(dailyscheduleSet.has('sports'));

console.log(dailyscheduleSet.entries());

console.log(dailyscheduleSet.keys());

console.log(dailyscheduleSet.values());

dailyscheduleSet.delete({meeting: ['friends']})

// console.log('after deleting',dailyschedule);


