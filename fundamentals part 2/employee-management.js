function Employee(id, name, department, salary) {
    this.id = id;
    this.name = name;
    this.department = department;
    this.salary= salary;

}

//create a simple employes data base(object)
const employeesDB = {};

//function to add employes to the database
function addEmployee(id, name, department, salary) {
const employee = new Employee(id, name, department, salary);
employeesDB[id] = employee;
console.log("Employee with ID "+id+" added")
}

//function to get all employee (object.values)
function getALLEmployees() {
    const employees =Object.values(employeesDB)
    console.log("List of Employees");
    employees.forEach((employee) => {
        console.log(`Name:${employee.name}, department:${employee.department},salary:${employee.salary}`)
    })
}

//function to get employee deteails by ID (object.entries)
function getEmployeeDetails(id) {
    if(employeesDB[id]) {
        return Object.entries(employeesDB[id])
    }
    return `Employee with ID ${id} is not found`;
}

//function to  update employee
function updateEmployee(id, updateDetails) {
    if (employeesDB[id]) {
        Object.assign(employeesDB[id], updateDetails)
    }
    else{
        console.log(`Employee with ID ${id} is not found`)
    }
}
 
//function to freeze employee data
function freezeEmployee(id) {
    if (employeesDB[id]) {
        Object.freeze(employeesDB[id])
        console.log(`employee data freezed`)
    }
    else{
        console.log(`employee with ID ${id} is not found`)
    }
}

//function to seal employee data
function seaEmployee(id) {
    if (employeesDB[id]) {
        Object.seal(employeesDB[id])
        console.log("Employee Data Sealed")

    }
    else{
        console.log(`Employee with ID ${id} is not found`)
    }
}
//usage 
addEmployee(1, "kalvi", "desiner", 25000)
addEmployee(2, "arun", "marketing", 30000)
addEmployee(3, "bharathi", "accuntent", 40000)
addEmployee(4, "jhon", "HR", 45000)


//view employee
console.log("\n");  //new line
getALLEmployees();


// get Employee Details
console.log("\n");
console.log(getEmployeeDetails(2));

//updateEmployee
console.log("\n");
console.log("update Employee Details");
updateEmployee(2, {salary: 100000});
console.log("After update");
getALLEmployees();


//freeze employee data 
console.log("\n");
console.log("Freezing Employee Data");
freezeEmployee(3);
//attempt to modify frozen data
employeesDB[3].salary = 70000 // this is won't work
console.log("After freeze");
getALLEmployees();

//seal employee data
console.log("\n")
console.log("sealing Employee Data")
seaEmployee(4);
employeesDB[4].salary = 50000 // this is work
console.log("After seal");
console.log(getEmployeeDetails(4))