let grandparent = document.getElementById("grandparent");
let parent = document.getElementById("parent");
let child = document.getElementById("child");


grandparent.addEventListener("click", function() {
    console.log("Grandparent");
}, true);


parent.addEventListener("click", function() {
    console.log("Parent");
}, true);


child.addEventListener("click", function() {
    console.log("Child");
});

// project2

let cg = document.getElementById("captureGrandparent");
let cp = document.getElementById("captureParent");
let cc = document.getElementById("captureChild");



cg.addEventListener("click", function() {
    console.log("Capture: Grandparent");
}, {capture: true});

cp.addEventListener("click", function() {
    console.log("Capture: Parent");
}, true);

cc.addEventListener("click", function() {
    console.log("Capture: Child");
});




let bg = document.getElementById("bubbleGrandparent");
let bp = document.getElementById("bubbleParent");
let bc = document.getElementById("bubbleChild");


bg.addEventListener("click", function() {
    console.log("Bubble: Grandparent");
});

bp.addEventListener("click", function() {
    console.log("Bubble: Parent");
});

bc.addEventListener("click", function() {
    console.log("Bubble: Child");
});