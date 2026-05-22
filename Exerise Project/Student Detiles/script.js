let studentsList = [];

// DOM Elements
const formWrapper = document.getElementById('formWrapper');
const tableWrapper = document.getElementById('tableWrapper');
const studentForm = document.getElementById('studentForm');
const tableBody = document.getElementById('tableBody');

// Buttons
const showDetailsBtn = document.getElementById('showDetailsBtn');
const backToFormBtn = document.getElementById('backToFormBtn');

// 1. Submit Data
studentForm.addEventListener('submit', function(e) {
    e.preventDefault(); 

    const newStudent = {
        name: document.getElementById('name').value,
        dob: document.getElementById('dob').value,
        age: document.getElementById('age').value,
        blood: document.getElementById('blood').value,
        qualification: document.getElementById('qualification').value
    };

    studentsList.push(newStudent);
    studentForm.reset();
    alert("Student Details Added!");
});

// 2. Show Table
showDetailsBtn.addEventListener('click', function() {
    if(studentsList.length === 0) {
        alert("No data available! Please add details first.");
        return;
    }

    tableBody.innerHTML = ""; 
    studentsList.forEach(student => {
        const row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.dob}</td>
                <td>${student.age}</td>
                <td>${student.blood}</td>
                <td>${student.qualification}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

    formWrapper.classList.add('hidden');
    tableWrapper.classList.remove('hidden');
});

// 3. Back to Form
backToFormBtn.addEventListener('click', function() {
    tableWrapper.classList.add('hidden');
    formWrapper.classList.remove('hidden');
});