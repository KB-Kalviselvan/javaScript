// input button selet panrom
const itemInput = document.getElementById('Item');
const priceInput = document.getElementById('Price');

//admin function(add button click pannumpothu)
function admin() {
    const itemValue =itemInput.value.trim();
    const priceValue = priceInput.value.trim();

    if (itemValue === "" || priceValue === "") {
        alert("please enter both Item name and Price!");
        return;
    }

    //oru object data create panrom
    const product = {
        name: itemValue,
        price:priceValue,
        id: Date.now() 
    };

    //local Storage store panra logic
    let products = JSON.parse(localStorage.getItem('adminProducts')) || [];
    products.push(product);
    localStorage.setItem('adminProducts', JSON.stringify(products));

    alert(`${itemValue} added successfully!`);


    //Input clear panrom

    itemInput.value ="";
    priceInput.value="";
}

//Navigation function 
function home() {
    window.location.href ="index.html"; //home page link
}
 function bill() {
    window.location.href ="billing.html";
 }
  //bootstrap carousel automatic start 
document.addEventListener('DOMContentLoaded', function() {
    const mycarousel = document.querySelector('#demo');
    //3 second slide agum
    const carousel = new bootstrap.Carousel(mycarousel, {
        interval:1000,
        wrap:true
    });
});

