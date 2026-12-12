
let child = document.getElementById("child");
let parent= document.getElementById("parent");

let grandparent= document.getElementById("grandparent");


child.addEventListener("click", function() {
    console.log("Child");
});

parent.addEventListener("click", function() {
    console.log("Parent");
});

grandparent.addEventListener("click", function() {
    console.log("Grandparent");
});



let grandparent2 = document.getElementById("grandparent2");
let parent2 = document.getElementById("parent2");
let child2= document.getElementById("child2");


grandparent2.addEventListener("click", function(event) {
    console.log("Grandparent: Student Dashboard clicked");
});


parent2.addEventListener("click", function(event) {
    console.log("Parent: Course Section clicked");
});


child2.addEventListener("click", function(event) {
    console.log("Child: View Course Details clicked");

    event.stopPropagation();
});
