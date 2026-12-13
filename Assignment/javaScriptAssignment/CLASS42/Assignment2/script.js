let studentJSON = '{"name":"Rupesh", "age":20 ,"course":"Btech","marks":70}';

let student = JSON.parse(studentJSON);

console.log(student);
console.log(student.name);
console.log(student.marks);


let courseJSON = '["HTML","CSS","JavaScript","Java"]';

let course = JSON.parse(courseJSON);

console.log(course[0]);
console.log(course[course.length - 1]);

let numberJSON = "70";
let number = JSON.parse(numberJSON);

console.log(number);
console.log( typeof number);