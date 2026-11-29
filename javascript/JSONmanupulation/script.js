
let students = [
    { id: 1, name: "Rupesh", age: 18, course: "Java" },
    { id: 2, name: "Rahul", age: 20, course: "JavaScript" }
];

let studentForm = document.getElementById("studentForm");
let studentList = document.getElementById("studentList");

function displayStudents() {

    let jsonData = JSON.stringify(students);
    let parsedData = JSON.parse(jsonData);

    studentList.innerHTML = "";

    parsedData.forEach(function(student) {

        let div = document.createElement("div");

        div.innerHTML = `
            <h3>${student.name}</h3>
            <p>Age: ${student.age}</p>
            <p>Course: ${student.course}</p>
            <button onclick="deleteStudent(${student.id})">Delete</button>
            <hr>
        `;

        studentList.append(div);
    });
}

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value.trim();

    let newStudent = {
        id: Date.now(),
        name: name,
        age: Number(age),
        course: course
    };

    students.push(newStudent);

    displayStudents();

    studentForm.reset();
});

function deleteStudent(id) {

    students = students.filter(function(student) {
        return student.id !== id;
    });

    displayStudents();
}

displayStudents();
