const keyName = "status";

const task = {
  title: "Finish Coding",
  [keyName]: "completed"
   // Indha 'status' variable value key-ah maaridum.
};

console.log(task.status); // Output: In Progress




let proName ='loction'

let a = {[proName]:'aaa'}

console.log(a);



const user = {
  name: "Arun",
  address: {
    city: "Chennai",
    pincode: 604001
  }
};

console.log(user.address?.city);   // "Chennai"
console.log(user.address?.pincode); // undefined
console.log(user.contact?.phone);   // undefined (error வராது!)
