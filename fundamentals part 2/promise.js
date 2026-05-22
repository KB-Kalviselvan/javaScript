/*isHalawaThere = true
function witeINQueue(){
    return new Promise((resolve, reject) =>{
   setTimeout(() => {
    if (isHalawaThere){
        resolve('Buy1/2KG Halaw');
    }
    else{
        reject('Halwa Finish');
    }
   }, 1000);
    });
}

function buyHalawa(){
    witeINQueue().then((message)=>{
   console.log(message);
    })
   .catch((error)=>{
    console.log(error);
   })
   .finally(()=>{
    console.log('go home');
   })
}

buyHalawa();
console.log('hello kalvi');


// why promise use 
 function getUsers() {
    return new Promise ((reslove, reject)) ;[];
    setTimeout(()  => { 
    users=  [
        {username:'kalvi', email:'kalvi99@gmail.com' },
        {username:'kevin', email:'kevin99@gmail.com' },
    ];
    }, 1000);
    return users;
 }

 function findUser(username) {
    const users = getUsers();
    const user = users.find((user) => user.username === username);
    return user;
 }//

 console.log(findUser('kalvi'));*/

 //promise then method

 /*const promise = new Promise ((resolve, reject) => {
    setTimeout(() => {let user = { name:'logesh'}; resolve('completed') }, 5000);
 });

 promisepromise.then(() => {console.log('then called')})




 const promise = new Promise ((resolve, reject) => {
    setTimeout(() => {let user = { name:'logesh'}; resolve('completed') }, 5000);
 });
promise.then((result) => {console.log('Result:',result)} )*/


//promise catch method

const promise = new Promise ((resolve, reject) => {
      setTimeout(() => { reject('we have failed') }, 2000);
    setTimeout(() => {let user = { name:'logesh'}; resolve('completed') }, 5000);
 });
promise.catch((reason) => { console.log(reason)})



//async/await

function fetchData() {
    return new Promise ( resolve => {
        setTimeout(() => {resolve("Data successfully fetched!")}, 2000)
    })
}

async function processData() {
    try {
  const data =  await fetchData();
  console.log(data)
} catch (error) {
console.log(error)
}
}
processData();





 


  