// const users =[
//     {name: "alice", age:25 },
//     {name: "bob", age: 30 },
// ];

// console.table(users);


//Groups logs

// console.group("User Info");
// console.log("alice");
// console.log("bob");
// console.groupEnd();
// console.group("User Info");
// console.log("kalvi");
// console.log("selvan");
// console.groupEnd();

//3. count occurences

// console.count("step1");
// console.count("step1");
// console.count("step2");


//4.trace the call stack

function frist()  { second() ; }
function second() {
    console.trace("Trace here");
}

frist();

