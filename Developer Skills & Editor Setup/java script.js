//function 
 const printForecast = function (arr) {
    
    let str = "...";//empty string use panna number string change aagum
   
    //loop use panni array la iruka value edukanum
    for (let i = 0; i < arr.length; i++) {

        str = str + `${arr[i]}ºC in ${i + 1} days...`;
    }
  
    console.log(str);
};


//data 1
 const data1 = [17, 21, 23];
 console.log("---Forcast 1---");
 printForecast(data1);

 //data 2
 const data2 = [12, 5, -5, 0, 4];
 console.log("---Forcast 2---");
 printForecast(data2);

