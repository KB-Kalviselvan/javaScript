//callback function
// function fetchData(callback) {
//     setTimeout(() => {
//         console.log("data fetched!");
//         callback();
//     }, 2000); 
// }

// fetchData(() => {
//     console.log("Next step after fetching.");
// });

//promises
// let myPromise = new Promise((resolve, reject) => {
//     let success = true;
//     if (success) resolve("success!");
//     else reject("Failed!");
// });

// myPromise
// .then(data => console.log(data))
// .catch(err => console.log(err));



//async/await
async function getDetails() {
    try {
        console.log("fetching...");
        let response = await fetch('https://api.example.com/data');
        let data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("Error logic here", error);
    }
}

getDetails();